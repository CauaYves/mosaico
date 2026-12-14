import { AgentLanes, type AgentLanesLane } from "@multiclubes/ui/components/agent-lanes";

// Tempos em milissegundos desde o começo da execução.
const LANES: AgentLanesLane[] = [
  {
    id: "orquestrador",
    label: "Orquestrador",
    blocks: [
      { id: "o1", label: "Montar o plano", status: "done", start: 0, end: 20_000 },
      { id: "o2", label: "Acompanhar", status: "running", start: 20_000 },
    ],
  },
  {
    id: "financeiro",
    label: "Financeiro",
    blocks: [
      { id: "f1", label: "Ler extratos do mês", status: "done", start: 20_000, end: 62_000 },
      { id: "f2", label: "Conciliar mensalidades", status: "done", start: 62_000, end: 140_000 },
    ],
  },
  {
    id: "cobranca",
    label: "Cobrança",
    blocks: [
      { id: "c1", label: "Separar vencidos", status: "done", start: 140_000, end: 165_000 },
      {
        id: "c2",
        label: "Aprovar lembretes",
        status: "waiting",
        start: 165_000,
        approval: true,
      },
    ],
  },
  {
    id: "relatorios",
    label: "Relatórios",
    blocks: [
      { id: "r1", label: "Ler o extrato do Itaú", status: "failed", start: 30_000, end: 48_000 },
      {
        id: "r2",
        label: "Gerar relatório de inadimplência",
        status: "running",
        start: 140_000,
      },
    ],
  },
];

export default function AgentLanesDemo() {
  return <AgentLanes lanes={LANES} now={210_000} duration={240_000} className="max-w-3xl" />;
}
