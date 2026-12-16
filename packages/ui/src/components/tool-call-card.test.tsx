import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { formatToolCallDuration, ToolCallCard } from "./tool-call-card";

describe("ToolCallCard", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("mostra o nome em mono, o status e a duração quando termina", () => {
    const { container } = render(
      <ToolCallCard
        name="cobranca.enviar_lembretes"
        status="done"
        duration={4200}
        className="max-w-lg"
      />,
    );

    const card = container.querySelector('[data-slot="tool-call-card"]');
    expect(card).toHaveAttribute("data-status", "done");
    expect(card).toHaveClass("max-w-lg");
    expect(screen.getByText("cobranca.enviar_lembretes")).toHaveClass("font-mono");
    expect(screen.getByText("Concluído")).toBeInTheDocument();
    expect(screen.getByText("4,2 s")).toBeInTheDocument();
  });

  it("conta o tempo ao vivo enquanto roda", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-01T10:00:00Z"));
    render(
      <ToolCallCard name="financeiro.conciliar" status="running" startedAt={Date.now() - 3000} />,
    );

    expect(screen.getByText("Rodando")).toBeInTheDocument();
    expect(screen.getByRole("timer")).toHaveTextContent("3 s");

    act(() => vi.advanceTimersByTime(2000));
    expect(screen.getByRole("timer")).toHaveTextContent("5 s");

    act(() => vi.advanceTimersByTime(60_000));
    expect(screen.getByRole("timer")).toHaveTextContent("1 min 05 s");
  });

  it("mostra o erro à vista quando falha", () => {
    render(
      <ToolCallCard
        name="cobranca.gerar_boletos"
        status="failed"
        duration={320}
        error="Tempo esgotado ao falar com o banco."
      />,
    );

    expect(screen.getByText("Falhou")).toBeInTheDocument();
    expect(screen.getByText("320 ms")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Tempo esgotado ao falar com o banco.");
  });

  it("abre e fecha argumentos e resultado", async () => {
    const user = userEvent.setup();
    render(
      <ToolCallCard
        name="socios.buscar"
        status="done"
        duration={800}
        args={{ socio: 4471 }}
        result="Sócio encontrado"
      />,
    );

    const argumentos = screen.getByRole("button", { name: "Argumentos" });
    expect(argumentos).toHaveAttribute("aria-expanded", "false");
    await user.click(argumentos);
    expect(argumentos).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/"socio": 4471/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Resultado" }));
    expect(screen.getByText("Sócio encontrado")).toBeInTheDocument();
  });

  it("só mostra o resultado depois que termina", () => {
    render(<ToolCallCard name="socios.buscar" status="running" args="4471" result="ok" />);

    expect(screen.getByRole("button", { name: "Argumentos" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Resultado" })).toBeNull();
  });

  it("mostra tokens e custo", () => {
    render(<ToolCallCard name="socios.buscar" status="done" tokens={1240} cost="R$ 0,02" />);

    expect(screen.getByText("1.240 tokens · R$ 0,02")).toBeInTheDocument();
  });

  it("formata durações", () => {
    expect(formatToolCallDuration(320)).toBe("320 ms");
    expect(formatToolCallDuration(4200)).toBe("4,2 s");
    expect(formatToolCallDuration(65_000)).toBe("1 min 05 s");
  });
});
