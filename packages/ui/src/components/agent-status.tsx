import { CheckIcon, ClockIcon, HandIcon, PauseIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { cn } from "cn";
import type * as React from "react";
import { Spinner } from "@/registry/mosaico/components/mosaico/spinner";

// Vocabulário de status dos componentes de agentes. Fonte única: todos os componentes de agentes
// mostram o status por aqui, sempre com ícone e palavra, para a cor nunca ser a única pista.
// Azul para o que está rodando, amarelo (o destaque da marca) para o que espera a pessoa,
// verde para o concluído, vermelho para a falha e neutro para fila e parado.

export const AGENT_STATUSES = [
  "running",
  "waiting",
  "done",
  "failed",
  "queued",
  "stopped",
] as const;

export type AgentStatusValue = (typeof AGENT_STATUSES)[number];

export const AGENT_STATUS_LABELS: Record<AgentStatusValue, string> = {
  running: "Rodando",
  waiting: "Precisa de você",
  done: "Concluído",
  failed: "Falhou",
  queued: "Na fila",
  stopped: "Parado",
};

/** Cor de texto e de fundo de cada status, para chips, pontos e barras. */
export const AGENT_STATUS_TONES: Record<AgentStatusValue, { chip: string; dot: string }> = {
  running: { chip: "bg-primary/10 text-primary dark:bg-primary/20", dot: "bg-primary" },
  waiting: {
    chip: "bg-highlight text-highlight-foreground",
    dot: "bg-highlight ring-1 ring-highlight-foreground/20",
  },
  done: { chip: "bg-success/10 text-success dark:bg-success/20", dot: "bg-success" },
  failed: {
    chip: "bg-destructive/10 text-destructive dark:bg-destructive/20",
    dot: "bg-destructive",
  },
  queued: { chip: "bg-muted text-muted-foreground", dot: "bg-muted-foreground/40" },
  stopped: { chip: "bg-muted text-muted-foreground", dot: "bg-muted-foreground/70" },
};

function StatusIcon({ status }: { status: AgentStatusValue }) {
  switch (status) {
    case "running":
      return (
        // O chip já diz "Rodando": o spinner fica fora da árvore de acessibilidade.
        <span aria-hidden className="contents">
          <Spinner className="size-3" />
        </span>
      );
    case "waiting":
      return <HandIcon weight="bold" aria-hidden />;
    case "done":
      return <CheckIcon weight="bold" aria-hidden />;
    case "failed":
      return <XIcon weight="bold" aria-hidden />;
    case "queued":
      return <ClockIcon weight="bold" aria-hidden />;
    case "stopped":
      return <PauseIcon weight="bold" aria-hidden />;
  }
}

/** Chip de status de um agente, uma tarefa ou uma etapa: ícone e palavra. */
function AgentStatus({
  status,
  label,
  className,
  ...props
}: React.ComponentProps<"span"> & {
  status: AgentStatusValue;
  /** Troca a palavra do status, por exemplo para traduzir. */
  label?: string;
}) {
  return (
    <span
      data-slot="agent-status"
      data-status={status}
      className={cn(
        "inline-flex h-5 w-fit shrink-0 items-center gap-1 rounded-full px-2 text-xs font-medium whitespace-nowrap [&>svg]:size-3 [&>svg]:shrink-0",
        AGENT_STATUS_TONES[status].chip,
        className,
      )}
      {...props}
    >
      <StatusIcon status={status} />
      {label ?? AGENT_STATUS_LABELS[status]}
    </span>
  );
}

/** Ponto de status, para listas densas: a palavra vai para o leitor de tela. */
function AgentStatusDot({
  status,
  label,
  className,
  ...props
}: React.ComponentProps<"span"> & { status: AgentStatusValue; label?: string }) {
  return (
    <span
      data-slot="agent-status-dot"
      data-status={status}
      role="img"
      aria-label={label ?? AGENT_STATUS_LABELS[status]}
      className={cn(
        "relative inline-flex size-2 shrink-0 rounded-full",
        AGENT_STATUS_TONES[status].dot,
        className,
      )}
      {...props}
    >
      {status === "running" ? (
        <span
          aria-hidden
          className="absolute inset-0 animate-ping rounded-full bg-primary/60 motion-reduce:hidden"
        />
      ) : null}
    </span>
  );
}

export { AgentStatus, AgentStatusDot };
