import {
  AGENT_STATUS_LABELS,
  AgentStatus,
  type AgentStatusValue,
} from "@multiclubes/ui/components/agent-status";
import { Avatar, AvatarFallback, AvatarImage } from "@multiclubes/ui/components/avatar";
import { Button } from "@multiclubes/ui/components/button";
import { ClockIcon, PlusIcon } from "@phosphor-icons/react/dist/ssr";
import { cn } from "cn";
import type * as React from "react";
import { Children } from "react";

// Quadro dos agentes por status: o que está na fila, rodando, esperando a pessoa e concluído,
// com agente, projeto, saída, tempo e custo em cada cartão. Os que esperam ganham o destaque.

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
        // biome-ignore lint/a11y/noRedundantRoles: sem marcadores, o Safari/VoiceOver deixa de anunciar a lista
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

export default function Agents02() {
  return (
    <main className="min-h-svh bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10">
        <header className="flex flex-wrap items-end gap-4">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h1 className="text-2xl font-semibold tracking-tight">Quadro dos agentes</h1>
            <p className="text-sm text-muted-foreground">
              Cada agente na coluna do seu status, com o que entregou, o tempo e o custo.
            </p>
          </div>
          <Button className="rounded-full">
            <PlusIcon data-icon="inline-start" aria-hidden />
            Novo agente
          </Button>
        </header>
        <AgentBoard>
          <AgentBoardColumn status="queued">
            <AgentBoardCard
              agent="Pesquisa"
              project="Pesquisa de satisfação"
              output="Aguardando as respostas da semana"
            />
          </AgentBoardColumn>
          <AgentBoardColumn status="running">
            <AgentBoardCard
              agent="Financeiro"
              project="Conciliação de mensalidades"
              output="Cruzando 318 boletos com o extrato de novembro"
              elapsed="4 min"
              cost="US$ 0,42"
            />
            <AgentBoardCard
              agent="Relatórios"
              project="Relatório de inadimplência"
              output="Agrupando os atrasos por categoria de sócio"
              elapsed="2 min"
              cost="US$ 0,18"
            />
          </AgentBoardColumn>
          <AgentBoardColumn status="waiting">
            <AgentBoardCard
              agent="Cobrança"
              project="Lembretes de vencimento"
              output="12 e-mails prontos para enviar aos sócios em atraso"
              elapsed="6 min"
              cost="US$ 0,31"
            >
              <Button size="sm" className="w-fit">
                Revisar e aprovar
              </Button>
            </AgentBoardCard>
          </AgentBoardColumn>
          <AgentBoardColumn status="done">
            <AgentBoardCard
              agent="Orquestrador"
              project="Fechamento de outubro"
              output="Fechamento conferido e enviado à diretoria"
              elapsed="11 min"
              cost="US$ 1,07"
            />
          </AgentBoardColumn>
        </AgentBoard>
      </div>
    </main>
  );
}
