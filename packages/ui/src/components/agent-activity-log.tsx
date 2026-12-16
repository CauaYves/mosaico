import {
  ArrowBendDownRightIcon,
  ArrowClockwiseIcon,
  CheckIcon,
  HandIcon,
  PlayIcon,
  WarningCircleIcon,
  WrenchIcon,
} from "@phosphor-icons/react/dist/ssr";
import { cn } from "cn";
import type * as React from "react";

// Registro da execução de um agente, linha a linha: hora, agente, tipo do evento e texto.
// Os eventos de subagentes ficam numa raia recuada, com uma linha-guia à esquerda.
// O tipo aparece sempre em palavra, além do ícone e da cor.

export const AGENT_ACTIVITY_KINDS = [
  "start",
  "handoff",
  "tool",
  "question",
  "error",
  "retry",
  "done",
] as const;

export type AgentActivityKind = (typeof AGENT_ACTIVITY_KINDS)[number];

export const AGENT_ACTIVITY_KIND_LABELS: Record<AgentActivityKind, string> = {
  start: "Início",
  handoff: "Repasse",
  tool: "Ferramenta",
  question: "Pergunta",
  error: "Erro",
  retry: "Nova tentativa",
  done: "Concluído",
};

const KIND_TONES: Record<AgentActivityKind, string> = {
  start: "bg-primary/10 text-primary dark:bg-primary/20",
  handoff: "bg-muted text-foreground",
  tool: "bg-muted text-muted-foreground",
  question: "bg-highlight text-highlight-foreground",
  error: "bg-destructive/10 text-destructive dark:bg-destructive/20",
  retry: "bg-muted text-muted-foreground",
  done: "bg-success/10 text-success dark:bg-success/20",
};

function KindIcon({ kind }: { kind: AgentActivityKind }) {
  switch (kind) {
    case "start":
      return <PlayIcon weight="bold" />;
    case "handoff":
      return <ArrowBendDownRightIcon weight="bold" />;
    case "tool":
      return <WrenchIcon weight="bold" />;
    case "question":
      return <HandIcon weight="bold" />;
    case "error":
      return <WarningCircleIcon weight="bold" />;
    case "retry":
      return <ArrowClockwiseIcon weight="bold" />;
    case "done":
      return <CheckIcon weight="bold" />;
  }
}

function AgentActivityLog({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="agent-activity-log"
      role="list"
      className={cn("flex w-full min-w-0 flex-col gap-3", className)}
      {...props}
    />
  );
}

function AgentActivityLogItem({
  kind,
  time,
  agent,
  label,
  className,
  children,
  ...props
}: React.ComponentProps<"li"> & {
  /** Tipo do evento: define o ícone, a palavra e o tom. */
  kind: AgentActivityKind;
  /** Hora do evento, relativa ao início, como "00:12". */
  time?: React.ReactNode;
  /** Nome do agente que gerou o evento. */
  agent?: React.ReactNode;
  /** Troca a palavra do tipo do evento. */
  label?: string;
}) {
  return (
    <li
      data-slot="agent-activity-log-item"
      data-kind={kind}
      className={cn(
        "grid grid-cols-[2.75rem_1.5rem_minmax(0,1fr)] items-start gap-x-3 text-sm data-[kind=question]:-mx-2 data-[kind=question]:rounded-field data-[kind=question]:bg-muted data-[kind=question]:px-2 data-[kind=question]:py-2.5 dark:data-[kind=question]:bg-muted/60",
        className,
      )}
      {...props}
    >
      <span
        data-slot="agent-activity-log-time"
        className="pt-0.5 font-mono text-xs leading-5 text-muted-foreground tabular-nums"
      >
        {time}
      </span>
      <span
        data-slot="agent-activity-log-icon"
        aria-hidden="true"
        className={cn(
          "flex size-6 items-center justify-center rounded-full [&_svg]:size-3.5",
          KIND_TONES[kind],
        )}
      >
        <KindIcon kind={kind} />
      </span>
      <div data-slot="agent-activity-log-content" className="flex min-w-0 flex-col gap-0.5">
        <div className="flex flex-wrap items-baseline gap-x-2 leading-6">
          {agent ? (
            <span data-slot="agent-activity-log-agent" className="font-medium">
              {agent}
            </span>
          ) : null}
          <span
            data-slot="agent-activity-log-kind"
            className={cn(
              "text-xs text-muted-foreground",
              kind === "error" && "font-medium text-destructive",
            )}
          >
            {label ?? AGENT_ACTIVITY_KIND_LABELS[kind]}
          </span>
        </div>
        <div
          data-slot="agent-activity-log-text"
          className={cn(
            "leading-relaxed wrap-break-word text-muted-foreground",
            (kind === "question" || kind === "error") && "text-foreground",
          )}
        >
          {children}
        </div>
      </div>
    </li>
  );
}

/** Raia recuada com os eventos de um subagente. Vai dentro do AgentActivityLog. */
function AgentActivityLogLane({
  label,
  className,
  children,
  ...props
}: React.ComponentProps<"ol"> & {
  /** Nome da raia para o leitor de tela, como "Eventos do agente Pesquisa". */
  label?: string;
}) {
  return (
    <li data-slot="agent-activity-log-lane" className="min-w-0">
      <ol
        role="list"
        aria-label={label}
        className={cn(
          "ml-[calc(2.75rem+0.75rem+0.75rem-1px)] flex min-w-0 flex-col gap-3 border-l-2 border-border py-1 pl-4",
          className,
        )}
        {...props}
      >
        {children}
      </ol>
    </li>
  );
}

/** Botões de resposta de uma pergunta, abaixo do texto. */
function AgentActivityLogActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="agent-activity-log-actions"
      className={cn("mt-2.5 flex flex-wrap items-center gap-2", className)}
      {...props}
    />
  );
}

export { AgentActivityLog, AgentActivityLogActions, AgentActivityLogItem, AgentActivityLogLane };
