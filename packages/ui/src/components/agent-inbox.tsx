"use client";

import { ArrowClockwiseIcon, ArrowRightIcon, CheckIcon, XIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import * as React from "react";
import {
  AgentStatus,
  type AgentStatusValue,
} from "@/registry/mosaico/components/mosaico/agent-status";
import { Button } from "@/registry/mosaico/components/mosaico/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/registry/mosaico/components/mosaico/item";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/mosaico/components/mosaico/tabs";

// Caixa de entrada das tarefas que os agentes tocam em segundo plano: abas por status, com a
// contagem, e a ação de cada linha conforme o status (aprovar, tentar de novo ou abrir).

export type AgentInboxTask = {
  id: string;
  /** O que a tarefa faz, como "Enviar 312 lembretes de mensalidade". */
  title: string;
  /** Nome do agente que toca a tarefa. */
  agent: string;
  status: AgentStatusValue;
  /** Quando a tarefa mudou pela última vez, já escrito: "há 3 min". */
  time: string;
};

export const AGENT_INBOX_FILTERS = ["all", "waiting", "running", "done", "failed"] as const;

export type AgentInboxFilter = (typeof AGENT_INBOX_FILTERS)[number];

const FILTER_LABELS: Record<AgentInboxFilter, string> = {
  all: "Todas",
  waiting: "Precisa de você",
  running: "Rodando",
  done: "Concluídas",
  failed: "Falharam",
};

const EMPTY_LABELS: Record<AgentInboxFilter, string> = {
  all: "Nenhuma tarefa por aqui.",
  waiting: "Nada esperando por você.",
  running: "Nenhuma tarefa rodando agora.",
  done: "Nenhuma tarefa concluída ainda.",
  failed: "Nenhuma tarefa falhou.",
};

function matches(task: AgentInboxTask, filter: AgentInboxFilter) {
  return filter === "all" || task.status === filter;
}

type TaskHandler = (task: AgentInboxTask) => void;

function AgentInboxRow({
  task,
  onApprove,
  onReject,
  onRetry,
  onOpen,
}: {
  task: AgentInboxTask;
  onApprove?: TaskHandler;
  onReject?: TaskHandler;
  onRetry?: TaskHandler;
  onOpen?: TaskHandler;
}) {
  // Os botões repetem em todas as linhas: o título da tarefa vai como descrição de cada um.
  const titleId = React.useId();

  return (
    <Item
      data-slot="agent-inbox-row"
      data-status={task.status}
      size="sm"
      className="rounded-item bg-muted/50 data-[status=waiting]:bg-muted"
    >
      <ItemContent className="min-w-0">
        <ItemTitle id={titleId} className="line-clamp-2 w-auto">
          {task.title}
        </ItemTitle>
        <ItemDescription className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <AgentStatus status={task.status} />
          <span>{task.agent}</span>
          <span aria-hidden>·</span>
          <span className="tabular-nums">{task.time}</span>
        </ItemDescription>
      </ItemContent>
      <ItemActions data-slot="agent-inbox-actions">
        {task.status === "waiting" ? (
          <>
            <Button
              size="sm"
              variant="secondary"
              aria-describedby={titleId}
              onClick={() => onReject?.(task)}
            >
              <XIcon data-icon="inline-start" aria-hidden />
              Recusar
            </Button>
            <Button size="sm" aria-describedby={titleId} onClick={() => onApprove?.(task)}>
              <CheckIcon data-icon="inline-start" aria-hidden />
              Aprovar
            </Button>
          </>
        ) : task.status === "failed" ? (
          <Button
            size="sm"
            variant="outline"
            aria-describedby={titleId}
            onClick={() => onRetry?.(task)}
          >
            <ArrowClockwiseIcon data-icon="inline-start" aria-hidden />
            Tentar de novo
          </Button>
        ) : (
          <Button
            size="sm"
            variant="ghost"
            aria-describedby={titleId}
            onClick={() => onOpen?.(task)}
          >
            Abrir
            <ArrowRightIcon data-icon="inline-end" aria-hidden />
          </Button>
        )}
      </ItemActions>
    </Item>
  );
}

function AgentInbox({
  tasks,
  filter,
  defaultFilter = "all",
  onFilterChange,
  onApprove,
  onReject,
  onRetry,
  onOpen,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  tasks: AgentInboxTask[];
  /** Aba aberta, controlada. */
  filter?: AgentInboxFilter;
  /** Aba aberta no começo. */
  defaultFilter?: AgentInboxFilter;
  onFilterChange?: (filter: AgentInboxFilter) => void;
  /** Aprovar uma tarefa que precisa da pessoa. */
  onApprove?: TaskHandler;
  /** Recusar uma tarefa que precisa da pessoa. */
  onReject?: TaskHandler;
  /** Tentar de novo uma tarefa que falhou. */
  onRetry?: TaskHandler;
  /** Abrir uma tarefa rodando, concluída, na fila ou parada. */
  onOpen?: TaskHandler;
}) {
  const [innerFilter, setInnerFilter] = React.useState<AgentInboxFilter>(defaultFilter);
  const current = filter ?? innerFilter;

  return (
    <div
      data-slot="agent-inbox"
      className={cn("flex w-full min-w-0 flex-col gap-3", className)}
      {...props}
    >
      <Tabs
        value={current}
        onValueChange={(value) => {
          setInnerFilter(value as AgentInboxFilter);
          onFilterChange?.(value as AgentInboxFilter);
        }}
        className="gap-3"
      >
        <div className="scrollbar-thin max-w-full overflow-x-auto">
          <TabsList data-slot="agent-inbox-filters">
            {AGENT_INBOX_FILTERS.map((value) => {
              const count = tasks.filter((task) => matches(task, value)).length;
              return (
                <TabsTrigger key={value} value={value} data-slot="agent-inbox-filter">
                  {FILTER_LABELS[value]}{" "}
                  <span
                    data-slot="agent-inbox-count"
                    className={cn(
                      "min-w-5 rounded-full px-1.5 text-xs tabular-nums",
                      value === "waiting" && count > 0
                        ? "bg-highlight text-highlight-foreground"
                        : "bg-foreground/5 text-muted-foreground",
                    )}
                  >
                    {count}
                  </span>
                </TabsTrigger>
              );
            })}
          </TabsList>
        </div>
        {AGENT_INBOX_FILTERS.map((value) => {
          const visible = tasks.filter((task) => matches(task, value));
          return (
            <TabsContent key={value} value={value} data-slot="agent-inbox-panel">
              {visible.length > 0 ? (
                <ItemGroup className="gap-2">
                  {visible.map((task) => (
                    <AgentInboxRow
                      key={task.id}
                      task={task}
                      onApprove={onApprove}
                      onReject={onReject}
                      onRetry={onRetry}
                      onOpen={onOpen}
                    />
                  ))}
                </ItemGroup>
              ) : (
                <p
                  data-slot="agent-inbox-empty"
                  className="rounded-item bg-muted/50 px-4 py-8 text-center text-sm text-muted-foreground"
                >
                  {EMPTY_LABELS[value]}
                </p>
              )}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}

export { AgentInbox };
