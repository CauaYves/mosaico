import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AgentInbox, type AgentInboxTask } from "./agent-inbox";

const TASKS: AgentInboxTask[] = [
  {
    id: "1",
    title: "Enviar 312 lembretes de mensalidade",
    agent: "Cobrança",
    status: "waiting",
    time: "há 2 min",
  },
  {
    id: "2",
    title: "Conciliar extrato de novembro",
    agent: "Financeiro",
    status: "running",
    time: "há 5 min",
  },
  {
    id: "3",
    title: "Responder 14 chamados",
    agent: "Atendimento",
    status: "done",
    time: "há 1 h",
  },
  {
    id: "4",
    title: "Gerar boletos de dezembro",
    agent: "Cobrança",
    status: "failed",
    time: "há 3 h",
  },
];

describe("AgentInbox", () => {
  it("renderiza as abas com as contagens e todas as tarefas", () => {
    const { container } = render(<AgentInbox tasks={TASKS} className="max-w-xl" />);

    expect(container.querySelector('[data-slot="agent-inbox"]')).toHaveClass("max-w-xl");
    expect(screen.getByRole("tab", { name: "Todas 4" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "Precisa de você 1" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Rodando 1" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Concluídas 1" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Falharam 1" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
  });

  it("mostra o status com palavra, o agente e o tempo em cada linha", () => {
    render(<AgentInbox tasks={TASKS} />);

    const [linha] = screen.getAllByRole("listitem") as [HTMLElement];
    expect(linha).toHaveAttribute("data-status", "waiting");
    expect(within(linha).getByText("Precisa de você")).toBeInTheDocument();
    expect(within(linha).getByText("Cobrança")).toBeInTheDocument();
    expect(within(linha).getByText("há 2 min")).toBeInTheDocument();
  });

  it("dá a ação certa para cada status e passa a tarefa no callback", async () => {
    const user = userEvent.setup();
    const onApprove = vi.fn();
    const onReject = vi.fn();
    const onRetry = vi.fn();
    const onOpen = vi.fn();
    render(
      <AgentInbox
        tasks={TASKS}
        onApprove={onApprove}
        onReject={onReject}
        onRetry={onRetry}
        onOpen={onOpen}
      />,
    );

    const aprovar = screen.getByRole("button", { name: "Aprovar" });
    expect(aprovar).toHaveAccessibleDescription("Enviar 312 lembretes de mensalidade");
    await user.click(aprovar);
    expect(onApprove).toHaveBeenCalledWith(TASKS[0]);

    await user.click(screen.getByRole("button", { name: "Recusar" }));
    expect(onReject).toHaveBeenCalledWith(TASKS[0]);

    await user.click(screen.getByRole("button", { name: "Tentar de novo" }));
    expect(onRetry).toHaveBeenCalledWith(TASKS[3]);

    const abrir = screen.getAllByRole("button", { name: "Abrir" });
    expect(abrir).toHaveLength(2);
    await user.click(abrir[1] as HTMLElement);
    expect(onOpen).toHaveBeenCalledWith(TASKS[2]);
  });

  it("filtra pela aba e avisa a troca", async () => {
    const user = userEvent.setup();
    const onFilterChange = vi.fn();
    render(<AgentInbox tasks={TASKS} onFilterChange={onFilterChange} />);

    await user.click(screen.getByRole("tab", { name: "Falharam 1" }));

    expect(onFilterChange).toHaveBeenCalledWith("failed");
    const itens = screen.getAllByRole("listitem");
    expect(itens).toHaveLength(1);
    expect(itens[0]).toHaveTextContent("Gerar boletos de dezembro");
  });

  it("mostra um aviso quando a aba está vazia", () => {
    render(<AgentInbox tasks={TASKS.slice(1)} defaultFilter="waiting" />);

    expect(screen.getByRole("tab", { name: "Precisa de você 0" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByText("Nada esperando por você.")).toBeInTheDocument();
    expect(screen.queryByRole("listitem")).toBeNull();
  });
});
