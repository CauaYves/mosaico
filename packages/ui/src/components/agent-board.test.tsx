import { render, screen, within } from "@testing-library/react";
import { AgentBoard, AgentBoardCard, AgentBoardColumn } from "./agent-board";

describe("AgentBoard", { timeout: 20000 }, () => {
  it("nomeia cada coluna pelo status e conta os cartões", () => {
    render(
      <AgentBoard>
        <AgentBoardColumn status="running">
          <AgentBoardCard agent="Pesquisa" />
          <AgentBoardCard agent="Financeiro" />
        </AgentBoardColumn>
        <AgentBoardColumn status="queued" />
      </AgentBoard>,
    );

    const running = screen.getByRole("region", { name: "Rodando (2)" });
    expect(within(running).getAllByRole("listitem")).toHaveLength(2);
    expect(running.querySelector('[data-slot="agent-board-column-count"]')).toHaveTextContent("2");

    const queued = screen.getByRole("region", { name: "Na fila (0)" });
    expect(queued).toHaveTextContent("Nenhum agente aqui");
    expect(within(queued).queryByRole("list")).toBeNull();
  });

  it("aceita título e contagem próprios", () => {
    render(
      <AgentBoardColumn status="done" title="Entregues" count={12}>
        <AgentBoardCard agent="Cobrança" />
      </AgentBoardColumn>,
    );

    expect(screen.getByRole("region", { name: "Entregues (12)" })).toHaveTextContent("Entregues");
  });

  it("mostra agente, iniciais, projeto, saída, tempo e custo no cartão", () => {
    render(
      <AgentBoardColumn status="running">
        <AgentBoardCard
          agent="Relatório Financeiro"
          project="Conciliação de mensalidades"
          output="Cruzou 318 boletos com o extrato"
          elapsed="4 min"
          cost="US$ 0,42"
        />
      </AgentBoardColumn>,
    );

    const card = screen.getByRole("listitem");
    expect(card).toHaveTextContent("RF");
    expect(card).toHaveTextContent("Relatório Financeiro");
    expect(card).toHaveTextContent("Conciliação de mensalidades");
    expect(card).toHaveTextContent("Cruzou 318 boletos com o extrato");
    expect(card).toHaveTextContent("Tempo: 4 min");
    expect(card).toHaveTextContent("Custo: US$ 0,42");
  });

  it("destaca em amarelo os cartões que esperam a pessoa, com o status em palavra", () => {
    render(
      <AgentBoardColumn status="waiting">
        <AgentBoardCard agent="Cobrança" />
      </AgentBoardColumn>,
    );

    const column = screen.getByRole("region", { name: "Precisa de você (1)" });
    expect(column).toHaveAttribute("data-status", "waiting");
    expect(column.querySelector('[data-slot="agent-status"]')).toHaveTextContent("Precisa de você");
    const card = screen.getByRole("listitem");
    expect(card.className).toContain("ring-highlight");
    expect(card.className).not.toContain("destructive");
  });
});
