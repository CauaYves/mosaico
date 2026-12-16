"use client";

import { AgentStatus, type AgentStatusValue } from "@multiclubes/ui/components/agent-status";
import { Button } from "@multiclubes/ui/components/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@multiclubes/ui/components/item";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@multiclubes/ui/components/tabs";
import {
  ArrowClockwiseIcon,
  ArrowRightIcon,
  CheckIcon,
  PlusIcon,
  XIcon,
} from "@phosphor-icons/react";
import { cn } from "cn";
import * as React from "react";

// Caixa de entrada das tarefas que os agentes tocam em segundo plano: abas por status, com a
// contagem, e a ação de cada linha conforme o status (aprovar, tentar de novo ou abrir).

type AgentInboxTask = {
  id: string;
  /** O que a tarefa faz, como "Enviar 312 lembretes de mensalidade". */
  title: string;
  /** Nome do agente que toca a tarefa. */
  agent: string;
  status: AgentStatusValue;
  /** Quando a tarefa mudou pela última vez, já escrito: "há 3 min". */
  time: string;
};

const AGENT_INBOX_FILTERS = ["all", "waiting", "running", "done", "failed"] as const;

type AgentInboxFilter = (typeof AGENT_INBOX_FILTERS)[number];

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

export default function Agents01() {
  const [tasks, setTasks] = React.useState(TASKS);

  const update = (task: AgentInboxTask, status: AgentInboxTask["status"]) =>
    setTasks((current) =>
      current.map((item) => (item.id === task.id ? { ...item, status, time: "agora" } : item)),
    );

  return (
    <main className="min-h-svh bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-10">
        <header className="flex flex-wrap items-end gap-4">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h1 className="text-2xl font-semibold tracking-tight">Agentes</h1>
            <p className="text-sm text-muted-foreground">
              O que os agentes estão fazendo em segundo plano e o que espera por você.
            </p>
          </div>
          <Button className="rounded-full">
            <PlusIcon data-icon="inline-start" aria-hidden />
            Nova tarefa
          </Button>
        </header>
        <AgentInbox
          tasks={tasks}
          onApprove={(task) => update(task, "running")}
          onReject={(task) => update(task, "stopped")}
          onRetry={(task) => update(task, "running")}
          onOpen={() => {}}
        />
      </div>
    </main>
  );
}
