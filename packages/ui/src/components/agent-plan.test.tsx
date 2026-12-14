import { act, fireEvent, render, screen } from "@testing-library/react";
import { AgentPlan, type AgentPlanStep } from "./agent-plan";

const STEPS: AgentPlanStep[] = [
  { id: "ler", title: "Ler extratos do mês", status: "done", duration: 42_000 },
  { id: "conciliar", title: "Conciliar mensalidades", status: "done", duration: 75_000 },
  {
    id: "lembrar",
    title: "Enviar lembretes",
    status: "failed",
    duration: 3_000,
    error: "O WhatsApp recusou a mensagem.",
  },
  { id: "relatorio", title: "Gerar relatório de inadimplência", status: "queued" },
];

const slots = (container: HTMLElement, name: string) =>
  [...container.querySelectorAll(`[data-slot="${name}"]`)] as HTMLElement[];

describe("AgentPlan", () => {
  afterEach(() => vi.useRealTimers());

  it("mostra o progresso em texto e na barra, e as etapas numa lista ordenada", async () => {
    const { container } = render(<AgentPlan title="Cobrança de novembro" steps={STEPS} />);

    expect(screen.getByText("2 de 4 etapas")).toBeInTheDocument();
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuenow", "50");
    expect(bar).toHaveAttribute("aria-valuetext", "2 de 4 etapas");
    expect(screen.getByRole("region", { name: "Cobrança de novembro" })).toBeInTheDocument();

    const steps = slots(container, "agent-plan-step");
    expect(steps.map((step) => step.dataset.status)).toEqual(["done", "done", "failed", "queued"]);
    expect(steps[0]).toHaveTextContent("Etapa 1: Ler extratos do mês");
    expect(steps[0]).toHaveTextContent("42s");
    expect(steps[1]).toHaveTextContent("1m 15s");
    expect(steps[2]).toHaveTextContent("Falhou");
    await expect(container).toHaveNoAxeViolations();
  }, 20_000);

  it("na etapa que falhou, mostra o erro e retoma dali", () => {
    const onRetry = vi.fn();
    render(<AgentPlan steps={STEPS} onRetry={onRetry} />);

    expect(screen.getByText("O WhatsApp recusou a mensagem.")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Tentar desta etapa" })).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "Tentar desta etapa" }));
    expect(onRetry).toHaveBeenCalledWith("lembrar");
  });

  it("sem onRetry, não há botão de retomar", () => {
    render(<AgentPlan steps={STEPS} />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("o tempo da etapa que está rodando corre a cada segundo", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-11-10T10:00:00Z"));
    const { container } = render(
      <AgentPlan
        steps={[
          {
            id: "ler",
            title: "Ler extratos do mês",
            status: "running",
            startedAt: new Date("2026-11-10T09:59:50Z"),
          },
        ]}
      />,
    );

    const time = slots(container, "agent-plan-step-time")[0];
    expect(time).toHaveTextContent("10s");
    act(() => vi.advanceTimersByTime(55_000));
    expect(time).toHaveTextContent("1m 05s");
  });

  it("à espera de revisão, mostra a ação de aprovar o plano", () => {
    const onApprove = vi.fn();
    const { rerender } = render(<AgentPlan steps={STEPS} onApprove={onApprove} />);
    expect(screen.queryByRole("button", { name: "Aprovar plano" })).toBeNull();

    rerender(
      <AgentPlan steps={STEPS} onApprove={onApprove} awaitingApproval className="max-w-lg" />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Aprovar plano" }));
    expect(onApprove).toHaveBeenCalledOnce();
    expect(document.querySelector('[data-slot="agent-plan"]')).toHaveClass("max-w-lg");
  });
});
