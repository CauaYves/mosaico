import { AgentTree, type AgentTreeNode } from "@multiclubes/ui/components/agent-tree";

const fechamento: AgentTreeNode = {
  id: "orquestrador",
  name: "Orquestrador",
  role: "Fechamento do mês",
  status: "done",
  cost: 0.4,
  time: "9 min",
  children: [
    {
      id: "financeiro",
      name: "Financeiro",
      role: "Lançamentos",
      status: "done",
      cost: 1.2,
      time: "5 min",
    },
    {
      id: "cobranca",
      name: "Cobrança",
      role: "Boletos em aberto",
      status: "failed",
      cost: 0.35,
      time: "2 min",
    },
  ],
};

export default function AgentTreeBrl() {
  return <AgentTree root={fechamento} currency="BRL" aria-label="Agentes do fechamento" />;
}
