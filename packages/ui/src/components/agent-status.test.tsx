import { render, screen } from "@testing-library/react";
import { AGENT_STATUS_LABELS, AGENT_STATUSES, AgentStatus, AgentStatusDot } from "./agent-status";

describe("AgentStatus", () => {
  it("mostra a palavra de cada status", () => {
    for (const status of AGENT_STATUSES) {
      const { unmount } = render(<AgentStatus status={status} />);
      expect(screen.getByText(AGENT_STATUS_LABELS[status])).toBeInTheDocument();
      unmount();
    }
  });

  it("aceita outra palavra", () => {
    render(<AgentStatus status="done" label="Pronto" />);
    expect(screen.getByText("Pronto")).toBeInTheDocument();
  });

  it("o ponto leva a palavra para o leitor de tela", () => {
    render(<AgentStatusDot status="waiting" />);
    expect(screen.getByRole("img", { name: "Precisa de você" })).toBeInTheDocument();
  });
});
