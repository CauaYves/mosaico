"use client";

import { AgentMonitor } from "@multiclubes/ui/components/agent-monitor";
import * as React from "react";

export default function AgentMonitorDemo() {
  // Os inícios ficam fixos na montagem, para os relógios correrem a partir dali.
  const [now] = React.useState(() => Date.now());
  const [answer, setAnswer] = React.useState<"approved" | "rejected" | null>(null);

  return (
    <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-2">
      <AgentMonitor
        name="Cobrança"
        status={answer ? (answer === "approved" ? "running" : "stopped") : "waiting"}
        step={
          answer === "approved"
            ? "Enviando lembretes por WhatsApp"
            : answer === "rejected"
              ? "Envio cancelado por você"
              : "Lembretes prontos para envio"
        }
        startedAt={now - 4 * 60_000}
        cost={0.86}
        tokens={18_420}
        approval={{
          question: "Enviar lembrete de mensalidade para 38 sócios por WhatsApp?",
          onApprove: () => setAnswer("approved"),
          onReject: () => setAnswer("rejected"),
        }}
      />
      <AgentMonitor
        name="Financeiro"
        status="running"
        step="Conciliando mensalidades de novembro"
        startedAt={now - 95_000}
        cost={0.42}
        tokens={9_870}
      />
      <AgentMonitor
        name="Relatórios"
        status="done"
        step="Relatório de inadimplência gerado"
        duration={192_000}
        cost={0.31}
        tokens={7_240}
      />
      <AgentMonitor
        name="Orquestrador"
        status="failed"
        step="Não conseguiu ler o extrato do Itaú"
        duration={28_000}
        cost={0.05}
        tokens={1_130}
      />
    </div>
  );
}
