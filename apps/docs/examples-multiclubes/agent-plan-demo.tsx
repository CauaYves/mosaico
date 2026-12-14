"use client";

import { AgentPlan, type AgentPlanStep } from "@multiclubes/ui/components/agent-plan";
import * as React from "react";

// O início da etapa que está rodando fica fixo na montagem, para o tempo correr a partir dali.
function useSteps(): AgentPlanStep[] {
  const [startedAt] = React.useState(() => Date.now() - 38_000);
  return [
    {
      id: "extratos",
      title: "Ler extratos do mês",
      detail: "Banco do Brasil e Itaú, de 1 a 30 de novembro.",
      status: "done",
      duration: 42_000,
    },
    {
      id: "conciliar",
      title: "Conciliar mensalidades",
      detail: "1.284 títulos comparados com os pagamentos recebidos.",
      status: "done",
      duration: 135_000,
    },
    {
      id: "boletos",
      title: "Baixar boletos pagos",
      status: "done",
      duration: 18_000,
    },
    {
      id: "inadimplencia",
      title: "Gerar relatório de inadimplência",
      detail: "Sócios com duas ou mais mensalidades em aberto.",
      status: "running",
      startedAt,
    },
    {
      id: "lembretes",
      title: "Enviar lembretes por WhatsApp",
      status: "queued",
    },
    {
      id: "diretoria",
      title: "Mandar o resumo para a diretoria",
      status: "queued",
    },
  ];
}

export default function AgentPlanDemo() {
  return <AgentPlan title="Fechamento de novembro" steps={useSteps()} className="max-w-xl" />;
}
