import { render, screen, within } from "@testing-library/react";
import { AgentLanes, type AgentLanesLane } from "./agent-lanes";

const LANES: AgentLanesLane[] = [
  {
    id: "orquestrador",
    label: "Orquestrador",
    blocks: [{ id: "o1", label: "Planejar", status: "done", start: 0, end: 30_000 }],
  },
  {
    id: "cobranca",
    label: "Cobrança",
    blocks: [
      { id: "c1", label: "Conciliar mensalidades", status: "done", start: 30_000, end: 60_000 },
      { id: "c2", label: "Enviar lembretes", status: "waiting", start: 60_000, approval: true },
    ],
  },
];

const slots = (container: HTMLElement, name: string) =>
  [...container.querySelectorAll(`[data-slot="${name}"]`)] as HTMLElement[];

const slot = (container: HTMLElement, name: string, index = 0) =>
  slots(container, name)[index] as HTMLElement;

describe("AgentLanes", () => {
  // O ScrollArea do Base UI pede getAnimations, que o jsdom não tem.
  beforeAll(() => {
    Element.prototype.getAnimations ??= () => [];
  });

  it("é uma lista de faixas, cada uma com a lista dos seus blocos", async () => {
    const { container } = render(<AgentLanes lanes={LANES} now={90_000} />);

    expect(screen.getByRole("group", { name: "Linha do tempo dos agentes" })).toBeInTheDocument();
    expect(slots(container, "agent-lanes-lane")).toHaveLength(2);
    const lane = slot(container, "agent-lanes-lane", 1);
    expect(lane).toHaveTextContent("Cobrança");
    expect(within(lane).getAllByRole("listitem")).toHaveLength(2);
    await expect(container).toHaveNoAxeViolations();
  }, 20_000);

  it("cada bloco diz nome, status e tempo em texto, além da cor", () => {
    const { container } = render(<AgentLanes lanes={LANES} now={90_000} />);

    const [, done, waiting] = slots(container, "agent-lanes-block");
    expect(done).toHaveAttribute("title", "Conciliar mensalidades, Concluído, de 30s a 1m");
    expect(done).toHaveClass("bg-success/10");
    expect(waiting).toHaveAttribute("data-approval");
    expect(waiting).toHaveTextContent(
      "Enviar lembretes, Precisa de você, pedido de aprovação, de 1m a 1m 30s",
    );
    expect(waiting).toHaveClass("bg-highlight");
  });

  it("posiciona os blocos e a linha de agora no eixo comum", () => {
    const { container } = render(<AgentLanes lanes={LANES} now={90_000} duration={120_000} />);

    expect(slot(container, "agent-lanes-block", 0).style.left).toBe("0%");
    expect(slot(container, "agent-lanes-block", 1).style.left).toBe("25%");
    expect(slot(container, "agent-lanes-now").style.left).toBe("75%");
    expect(screen.getByText("Agora: 1m 30s")).toHaveClass("sr-only");
  });

  it("o eixo marca o tempo em intervalos legíveis e fica fora da leitura", () => {
    const { container } = render(<AgentLanes lanes={LANES} duration={120_000} />);

    const axis = slot(container, "agent-lanes-axis");
    expect(axis).toHaveAttribute("aria-hidden", "true");
    expect([...axis.children].map((tick) => tick.textContent)).toEqual([
      "0s",
      "15s",
      "30s",
      "45s",
      "1m",
      "1m 15s",
      "1m 30s",
      "1m 45s",
      "2m",
    ]);
    expect(slots(container, "agent-lanes-now")).toHaveLength(0);
  });
});
