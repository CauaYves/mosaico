"use client";

import { ToolCallCard } from "@multiclubes/ui/components/tool-call-card";
import * as React from "react";

export default function ToolCallCardDemo() {
  // Começa 4 segundos atrás, para o relógio já mostrar o tempo correndo.
  const [startedAt] = React.useState(() => Date.now() - 4000);

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <ToolCallCard
        name="socios.buscar_inadimplentes"
        status="done"
        duration={1840}
        args={{ mes: "2026-11", diasEmAtraso: 5 }}
        result={{ total: 312, valorEmAberto: "R$ 108.888,00" }}
        tokens={1240}
        cost="R$ 0,02"
      />
      <ToolCallCard
        name="cobranca.enviar_lembretes"
        status="running"
        startedAt={startedAt}
        args={{ canal: "whatsapp", destinatarios: 312 }}
      />
      <ToolCallCard
        name="banco.gerar_boletos"
        status="failed"
        duration={30_000}
        error="Tempo esgotado ao falar com o banco. Nenhum boleto foi gerado."
        args={{ competencia: "2026-12", quantidade: 1180 }}
      />
    </div>
  );
}
