import { WrenchIcon } from "@phosphor-icons/react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AgentTree, type AgentTreeNode, agentBranchCost, formatAgentCost } from "./agent-tree";

const root: AgentTreeNode = {
  id: "orq",
  name: "Orquestrador",
  role: "Coordena a conciliação",
  status: "running",
  cost: 0.1,
  time: "3 min",
  children: [
    {
      id: "pes",
      name: "Pesquisa",
      status: "done",
      cost: 0.2,
      tools: [{ label: "Extrato bancário", icon: <WrenchIcon /> }],
      children: [{ id: "val", name: "Validação", status: "queued", cost: 0.05 }],
    },
    { id: "cob", name: "Cobrança", status: "waiting", cost: 0.12 },
  ],
};

describe("AgentTree", () => {
  it("monta a árvore com níveis, posições e nomes dos cartões", { timeout: 20000 }, () => {
    render(<AgentTree root={root} />);

    expect(screen.getByRole("tree", { name: "Agentes" })).toBeInTheDocument();
    const items = screen.getAllByRole("treeitem");
    expect(items).toHaveLength(4);

    const orchestrator = screen.getByRole("treeitem", { name: /Orquestrador/ });
    expect(orchestrator).toHaveAttribute("aria-level", "1");
    const cobranca = screen.getByRole("treeitem", { name: /Cobrança/ });
    expect(cobranca).toHaveAttribute("aria-level", "2");
    expect(cobranca).toHaveAttribute("aria-posinset", "2");
    expect(cobranca).toHaveAttribute("aria-setsize", "2");
    expect(cobranca).toHaveAccessibleName(/Precisa de você/);
    expect(screen.getByRole("treeitem", { name: /Validação/ })).toHaveAttribute("aria-level", "3");
    expect(screen.getAllByRole("group")).toHaveLength(2);
  });

  it("formata o custo em pt-BR e soma o ramo no pai", { timeout: 20000 }, () => {
    expect(formatAgentCost(0.42)).toBe("US$ 0,42");
    expect(formatAgentCost(2.1, "BRL")).toBe("R$ 2,10");
    expect(agentBranchCost(root)).toBeCloseTo(0.47);

    render(<AgentTree root={root} />);
    expect(screen.getByRole("treeitem", { name: /^Orquestrador/ })).toHaveAccessibleName(
      "Orquestrador, Coordena a conciliação, Rodando, tempo: 3 min, custo do ramo: US$ 0,47",
    );
    expect(screen.getByRole("treeitem", { name: /^Pesquisa/ })).toHaveAccessibleName(
      "Pesquisa, Concluído, ferramentas: Extrato bancário, custo do ramo: US$ 0,25",
    );
    expect(screen.getByRole("treeitem", { name: /^Cobrança/ })).toHaveAccessibleName(
      "Cobrança, Precisa de você, custo: US$ 0,12",
    );
    expect(screen.getAllByText("Ramo")).toHaveLength(2);
  });

  it("anda pela árvore com as setas, Home e End, com uma parada só no Tab", {
    timeout: 20000,
  }, async () => {
    const user = userEvent.setup();
    render(<AgentTree root={root} />);

    // Ordem de leitura: Orquestrador, Pesquisa, Validação, Cobrança.
    const [orq, pes, val, cob] = screen.getAllByRole("treeitem");
    expect(orq).toHaveAttribute("tabindex", "0");
    expect(pes).toHaveAttribute("tabindex", "-1");

    await user.tab();
    expect(orq).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(pes).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(val).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(cob).toHaveFocus();
    expect(cob).toHaveAttribute("tabindex", "0");
    expect(orq).toHaveAttribute("tabindex", "-1");
    await user.keyboard("{ArrowUp}{ArrowLeft}");
    expect(pes).toHaveFocus();
    await user.keyboard("{End}");
    expect(cob).toHaveFocus();
    await user.keyboard("{Home}");
    expect(orq).toHaveFocus();
  });
});
