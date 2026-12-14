"use client";

import { AgentInbox, type AgentInboxTask } from "@multiclubes/ui/components/agent-inbox";
import * as React from "react";

const TASKS: AgentInboxTask[] = [
  {
    id: "t1",
    title: "Enviar 312 lembretes de mensalidade",
    agent: "Cobrança",
    status: "waiting",
    time: "há 2 min",
  },
  {
    id: "t2",
    title: "Estornar R$ 180,00 do sócio 4471",
    agent: "Financeiro",
    status: "waiting",
    time: "há 6 min",
  },
  {
    id: "t3",
    title: "Conciliar o extrato de novembro",
    agent: "Financeiro",
    status: "running",
    time: "há 9 min",
  },
  {
    id: "t4",
    title: "Responder 14 chamados sobre reserva de quadra",
    agent: "Atendimento",
    status: "done",
    time: "há 1 h",
  },
  {
    id: "t5",
    title: "Gerar os boletos de dezembro",
    agent: "Cobrança",
    status: "failed",
    time: "há 3 h",
  },
];

export default function AgentInboxDemo() {
  const [tasks, setTasks] = React.useState(TASKS);

  const update = (task: AgentInboxTask, status: AgentInboxTask["status"]) =>
    setTasks((current) =>
      current.map((item) => (item.id === task.id ? { ...item, status, time: "agora" } : item)),
    );

  return (
    <AgentInbox
      tasks={tasks}
      className="max-w-2xl"
      onApprove={(task) => update(task, "running")}
      onReject={(task) => update(task, "stopped")}
      onRetry={(task) => update(task, "running")}
      onOpen={() => {}}
    />
  );
}
