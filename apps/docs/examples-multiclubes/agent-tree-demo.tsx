import { AgentTree, type AgentTreeNode } from "@multiclubes/ui/components/agent-tree";
import {
  BankIcon,
  ChartBarIcon,
  EnvelopeSimpleIcon,
  FileCsvIcon,
  MagnifyingGlassIcon,
} from "@phosphor-icons/react/dist/ssr";

const orquestrador: AgentTreeNode = {
  id: "orquestrador",
  name: "Orquestrador",
  role: "Conciliação de mensalidades",
  status: "running",
  cost: 0.08,
  time: "6 min",
  children: [
    {
      id: "pesquisa",
      name: "Pesquisa",
      role: "Lê o extrato bancário",
      status: "done",
      tools: [
        { label: "Extrato bancário", icon: <BankIcon /> },
        { label: "Busca", icon: <MagnifyingGlassIcon /> },
      ],
      cost: 0.21,
      time: "2 min",
    },
    {
      id: "financeiro",
      name: "Financeiro",
      role: "Cruza boletos e pagamentos",
      status: "running",
      tools: [{ label: "Planilha", icon: <FileCsvIcon /> }],
      cost: 0.13,
      time: "3 min",
      children: [
        {
          id: "relatorios",
          name: "Relatórios",
          role: "Relatório de inadimplência",
          status: "queued",
          tools: [{ label: "Gráficos", icon: <ChartBarIcon /> }],
        },
      ],
    },
    {
      id: "cobranca",
      name: "Cobrança",
      role: "Lembretes aos sócios",
      status: "waiting",
      tools: [{ label: "E-mail", icon: <EnvelopeSimpleIcon /> }],
      cost: 0.05,
      time: "1 min",
    },
  ],
};

export default function AgentTreeDemo() {
  return <AgentTree root={orquestrador} aria-label="Agentes da conciliação" />;
}
