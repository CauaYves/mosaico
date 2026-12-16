import { AgentStatusDot } from "@multiclubes/ui/components/agent-status";

const agents = [
  { name: "Conciliação de mensalidades", status: "running" },
  { name: "Cobrança de inadimplentes", status: "waiting" },
  { name: "Relatório semanal", status: "done" },
  { name: "Importação de sócios", status: "failed" },
] as const;

export default function AgentStatusDotExample() {
  return (
    <ul className="flex w-full max-w-xs flex-col gap-3 text-sm">
      {agents.map((agent) => (
        <li key={agent.name} className="flex items-center gap-3">
          <AgentStatusDot status={agent.status} />
          {agent.name}
        </li>
      ))}
    </ul>
  );
}
