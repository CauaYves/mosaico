import { act, fireEvent, render, screen } from "@testing-library/react";
import { AgentMonitor } from "./agent-monitor";

describe("AgentMonitor", () => {
  afterEach(() => vi.useRealTimers());

  it("mostra nome, iniciais, etapa, status e as métricas com rótulo", async () => {
    const { container } = render(
      <AgentMonitor
        name="Financeiro"
        status="done"
        step="Relatório enviado"
        duration={125_000}
        cost={1.5}
        tokens={12_840}
        className="max-w-sm"
      />,
    );

    const card = screen.getByRole("article", { name: "Financeiro" });
    expect(card).toHaveAttribute("data-status", "done");
    expect(card).toHaveClass("max-w-sm");
    expect(card).not.toHaveAttribute("tabindex");
    expect(screen.getByText("F")).toBeInTheDocument();
    expect(screen.getByText("Relatório enviado")).toBeInTheDocument();
    expect(screen.getByText("Concluído")).toBeInTheDocument();
    expect(screen.getByText("Tempo").nextElementSibling).toHaveTextContent("2m 05s");
    expect(screen.getByText("Custo").nextElementSibling).toHaveTextContent(/R\$\s1,50/);
    expect(screen.getByText("Tokens").nextElementSibling).toHaveTextContent("12,8 mil tokens");
    await expect(container).toHaveNoAxeViolations();
  }, 20_000);

  it("o relógio corre enquanto o agente roda", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-11-10T10:00:00Z"));
    render(
      <AgentMonitor
        name="Cobrança"
        status="running"
        startedAt={new Date("2026-11-10T09:59:30Z")}
      />,
    );

    const clock = screen.getByText("Tempo").nextElementSibling;
    expect(clock).toHaveTextContent("30s");
    act(() => vi.advanceTimersByTime(45_000));
    expect(clock).toHaveTextContent("1m 15s");
  });

  it("esperando, mostra a pergunta e aprova ou recusa pelos botões", async () => {
    const onApprove = vi.fn();
    const onReject = vi.fn();
    const { container } = render(
      <AgentMonitor
        name="Cobrança"
        status="waiting"
        approval={{ question: "Enviar 38 lembretes por WhatsApp?", onApprove, onReject }}
      />,
    );

    expect(screen.getByRole("group", { name: "Pedido de aprovação" })).toHaveTextContent(
      "Enviar 38 lembretes por WhatsApp?",
    );
    fireEvent.click(screen.getByRole("button", { name: "Aprovar" }));
    fireEvent.click(screen.getByRole("button", { name: "Recusar" }));
    expect(onApprove).toHaveBeenCalledOnce();
    expect(onReject).toHaveBeenCalledOnce();
    expect(container.querySelector('[data-slot="kbd"]')).toHaveTextContent("Enter");
    await expect(container).toHaveNoAxeViolations();
  }, 20_000);

  it("com o cartão em foco, Enter aprova e Esc recusa", () => {
    const onApprove = vi.fn();
    const onReject = vi.fn();
    render(
      <AgentMonitor
        name="Cobrança"
        status="waiting"
        approval={{ question: "Enviar lembretes?", onApprove, onReject }}
      />,
    );

    const card = screen.getByRole("article");
    expect(card).toHaveAttribute("tabindex", "0");
    fireEvent.keyDown(card, { key: "Enter" });
    fireEvent.keyDown(card, { key: "Escape" });
    expect(onApprove).toHaveBeenCalledOnce();
    expect(onReject).toHaveBeenCalledOnce();

    // Nos botões, o Enter é o do próprio botão.
    fireEvent.keyDown(screen.getByRole("button", { name: "Recusar" }), { key: "Enter" });
    expect(onApprove).toHaveBeenCalledOnce();
  });

  it("sem esperar a pessoa, a aprovação não aparece", () => {
    render(
      <AgentMonitor name="Relatórios" status="running" approval={{ question: "Publicar?" }} />,
    );
    expect(screen.queryByRole("group", { name: "Pedido de aprovação" })).toBeNull();
  });
});
