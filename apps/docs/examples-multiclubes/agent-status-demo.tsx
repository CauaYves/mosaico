import { AGENT_STATUSES, AgentStatus } from "@multiclubes/ui/components/agent-status";

export default function AgentStatusDemo() {
  return (
    <div className="flex max-w-md flex-wrap justify-center gap-2">
      {AGENT_STATUSES.map((status) => (
        <AgentStatus key={status} status={status} />
      ))}
    </div>
  );
}
