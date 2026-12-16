import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  AGENT_ACTIVITY_KIND_LABELS,
  AGENT_ACTIVITY_KINDS,
  AgentActivityLog,
  AgentActivityLogActions,
  AgentActivityLogItem,
  AgentActivityLogLane,
} from "./agent-activity-log";
import { Button } from "./button";

describe("AgentActivityLog", { timeout: 20000 }, () => {
  it("mostra hora, agente, tipo em palavra e texto de cada evento", () => {
    render(
      <AgentActivityLog aria-label="Execução">
        <AgentActivityLogItem kind="start" time="00:00" agent="Orquestrador">
          Começou a conciliação
        </AgentActivityLogItem>
      </AgentActivityLog>,
    );

    const list = screen.getByRole("list", { name: "Execução" });
    const item = screen.getByRole("listitem");
    expect(list).toContainElement(item);
    expect(item).toHaveAttribute("data-kind", "start");
    expect(item).toHaveTextContent("00:00");
    expect(item).toHaveTextContent("Orquestrador");
    expect(item).toHaveTextContent("Início");
    expect(item).toHaveTextContent("Começou a conciliação");
  });

  it("dá palavra e ícone para todos os tipos, e o erro usa o tom destrutivo", () => {
    const { container } = render(
      <AgentActivityLog>
        {AGENT_ACTIVITY_KINDS.map((kind) => (
          <AgentActivityLogItem key={kind} kind={kind}>
            {kind}
          </AgentActivityLogItem>
        ))}
      </AgentActivityLog>,
    );

    for (const kind of AGENT_ACTIVITY_KINDS) {
      const item = container.querySelector(`[data-kind="${kind}"]`);
      expect(item).toHaveTextContent(AGENT_ACTIVITY_KIND_LABELS[kind]);
      expect(item?.querySelector('[data-slot="agent-activity-log-icon"] svg')).not.toBeNull();
    }
    const error = container.querySelector(
      '[data-kind="error"] [data-slot="agent-activity-log-kind"]',
    );
    expect(error).toHaveClass("text-destructive");
  });

  it("agrupa os eventos de um subagente numa raia com nome", () => {
    render(
      <AgentActivityLog>
        <AgentActivityLogItem kind="handoff" agent="Orquestrador">
          Passou para Pesquisa
        </AgentActivityLogItem>
        <AgentActivityLogLane label="Eventos de Pesquisa">
          <AgentActivityLogItem kind="tool" agent="Pesquisa">
            Consultou o extrato
          </AgentActivityLogItem>
        </AgentActivityLogLane>
      </AgentActivityLog>,
    );

    const lane = screen.getByRole("list", { name: "Eventos de Pesquisa" });
    expect(lane).toHaveTextContent("Consultou o extrato");
    expect(lane.closest('[data-slot="agent-activity-log-lane"]')).not.toBeNull();
  });

  it("a pergunta mostra as ações, que respondem ao clique", async () => {
    const onApprove = vi.fn();
    render(
      <AgentActivityLog>
        <AgentActivityLogItem kind="question" agent="Cobrança">
          Posso enviar 12 lembretes?
          <AgentActivityLogActions>
            <Button size="sm" onClick={onApprove}>
              Aprovar
            </Button>
            <Button size="sm" variant="outline">
              Recusar
            </Button>
          </AgentActivityLogActions>
        </AgentActivityLogItem>
      </AgentActivityLog>,
    );

    expect(screen.getByText("Pergunta")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Aprovar" }));
    expect(onApprove).toHaveBeenCalledOnce();
    expect(screen.getByRole("button", { name: "Recusar" })).toBeInTheDocument();
  });
});
