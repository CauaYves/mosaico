import { ClockIcon } from "@phosphor-icons/react/dist/ssr";
import { cn } from "cn";
import type * as React from "react";
import { Children } from "react";
import {
  AGENT_STATUS_LABELS,
  AgentStatus,
  type AgentStatusValue,
} from "@/registry/mosaico/components/mosaico/agent-status";
import { Avatar, AvatarFallback, AvatarImage } from "@/registry/mosaico/components/mosaico/avatar";

// Quadro de agentes: uma coluna por status, com a contagem, e um cartão por trabalho.
// Os cartões da coluna "waiting" ganham o contorno amarelo do destaque: esperam a pessoa.
// Vermelho fica só para falha, nunca para aprovação.

function AgentBoard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="agent-board"
      className={cn(
        "grid w-full min-w-0 grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] items-start gap-4",
        className,
      )}
      {...props}
    />
  );
}

function AgentBoardColumn({
  status,
  title,
  count,
  empty = "Nenhum agente aqui",
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & {
  /** Status dos cartões da coluna: define o chip do título e o destaque dos cartões. */
  status: AgentStatusValue;
  /** Troca o nome da coluna. Padrão: o nome do status, como "Rodando". */
  title?: string;
  /** Total mostrado ao lado do título. Padrão: o número de cartões. */
  count?: number;
  /** Texto da coluna vazia. */
  empty?: React.ReactNode;
}) {
  const total = count ?? Children.toArray(children).length;
  const name = title ?? AGENT_STATUS_LABELS[status];

  return (
    <section
      data-slot="agent-board-column"
      data-status={status}
      aria-label={`${name} (${total})`}
      className={cn(
        "group/agent-board-column flex min-w-0 flex-col gap-3 rounded-surface bg-muted/60 p-3",
        className,
      )}
      {...props}
    >
      <header data-slot="agent-board-column-header" className="flex items-center gap-2 px-1">
        <AgentStatus status={status} label={name} />
        <span
          data-slot="agent-board-column-count"
          aria-hidden="true"
          className="ml-auto text-xs font-medium text-muted-foreground tabular-nums"
        >
          {total}
        </span>
      </header>
      {total > 0 ? (
        <ul role="list" className="flex flex-col gap-2">
          {children}
        </ul>
      ) : (
        <p
          data-slot="agent-board-column-empty"
          className="px-1 py-4 text-center text-xs text-muted-foreground"
        >
          {empty}
        </p>
      )}
    </section>
  );
}

/** Duas primeiras iniciais do nome, para o avatar sem imagem. */
function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function AgentBoardCard({
  agent,
  avatar,
  initials,
  project,
  output,
  elapsed,
  cost,
  className,
  children,
  ...props
}: React.ComponentProps<"li"> & {
  /** Nome do agente. */
  agent: string;
  /** Endereço da imagem do agente. Sem ela, aparecem as iniciais. */
  avatar?: string;
  /** Troca as iniciais do avatar. */
  initials?: string;
  /** Projeto em que o agente trabalha. */
  project?: React.ReactNode;
  /** Resumo do que o agente entregou ou está fazendo, numa linha. */
  output?: React.ReactNode;
  /** Tempo decorrido, como "4 min". */
  elapsed?: React.ReactNode;
  /** Custo já formatado, como "US$ 0,42". */
  cost?: React.ReactNode;
}) {
  return (
    <li
      data-slot="agent-board-card"
      className={cn(
        "flex min-w-0 flex-col gap-2.5 rounded-field bg-card p-3 text-sm text-card-foreground shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10 group-data-[status=waiting]/agent-board-column:ring-2 group-data-[status=waiting]/agent-board-column:ring-highlight",
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <Avatar size="sm">
          {avatar ? <AvatarImage src={avatar} alt="" /> : null}
          <AvatarFallback>{initials ?? initialsOf(agent)}</AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-col">
          <span data-slot="agent-board-card-agent" className="truncate font-medium">
            {agent}
          </span>
          {project ? (
            <span
              data-slot="agent-board-card-project"
              className="truncate text-xs text-muted-foreground"
            >
              {project}
            </span>
          ) : null}
        </div>
      </div>
      {output ? (
        <p
          data-slot="agent-board-card-output"
          className="line-clamp-2 leading-relaxed text-muted-foreground"
        >
          {output}
        </p>
      ) : null}
      {children}
      {elapsed || cost ? (
        <div
          data-slot="agent-board-card-meta"
          className="flex items-center gap-3 text-xs text-muted-foreground tabular-nums"
        >
          {elapsed ? (
            <span className="inline-flex items-center gap-1">
              <ClockIcon aria-hidden className="size-3.5" />
              <span className="sr-only">Tempo: </span>
              {elapsed}
            </span>
          ) : null}
          {cost ? (
            <span className="ml-auto font-mono">
              <span className="sr-only">Custo: </span>
              {cost}
            </span>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}

export { AgentBoard, AgentBoardCard, AgentBoardColumn };
