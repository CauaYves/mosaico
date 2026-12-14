"use client";

import { AgentPlan, type AgentPlanStep } from "@multiclubes/ui/components/agent-plan";
import * as React from "react";

const FAILED: AgentPlanStep[] = [
  { id: "extratos", title: "Ler extratos do mês", status: "done", duration: 42_000 },
  { id: "conciliar", title: "Conciliar mensalidades", status: "done", duration: 135_000 },
  {
    id: "lembretes",
    title: "Enviar lembretes por WhatsApp",
    detail: "38 sócios com mensalidade vencida há mais de 10 dias.",
    status: "failed",
    duration: 6_000,
    error: "O WhatsApp recusou o modelo de mensagem. Revise o texto e tente de novo.",
  },
  { id: "inadimplencia", title: "Gerar relatório de inadimplência", status: "queued" },
];

const REVIEW: AgentPlanStep[] = [
  { id: "extratos", title: "Ler extratos do mês", status: "queued" },
  { id: "conciliar", title: "Conciliar mensalidades", status: "queued" },
  { id: "inadimplencia", title: "Gerar relatório de inadimplência", status: "queued" },
];

export default function AgentPlanReview() {
  const [approved, setApproved] = React.useState(false);
  const [retried, setRetried] = React.useState<string | null>(null);

  return (
    <div className="grid w-full max-w-4xl gap-6 md:grid-cols-2 md:items-start">
      <AgentPlan
        title="Conciliação de dezembro"
        steps={REVIEW}
        awaitingApproval={!approved}
        onApprove={() => setApproved(true)}
      />
      <div className="grid gap-2">
        <AgentPlan title="Cobrança de novembro" steps={FAILED} onRetry={(id) => setRetried(id)} />
        <p aria-live="polite" className="px-2 text-xs text-muted-foreground">
          {retried ? `Retomando de "${FAILED.find((step) => step.id === retried)?.title}".` : null}
        </p>
      </div>
    </div>
  );
}
