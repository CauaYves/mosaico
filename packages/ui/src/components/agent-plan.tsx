"use client";

import { ArrowClockwiseIcon, CheckIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import * as React from "react";
import {
  AgentStatus,
  type AgentStatusValue,
} from "@/registry/mosaico/components/mosaico/agent-status";
import { Button } from "@/registry/mosaico/components/mosaico/button";
import { Progress, ProgressLabel } from "@/registry/mosaico/components/mosaico/progress";

// Plano de um agente para a pessoa revisar: etapas numeradas, cada uma com o status (ícone e
// palavra), o tempo e, na que falhou, o erro e o botão para retomar dali. No topo, o progresso.

export type AgentPlanStep = {
  id: string;
  title: React.ReactNode;
  /** Linha de apoio, abaixo do título. */
  detail?: React.ReactNode;
  status: AgentStatusValue;
  /** Início da etapa que está rodando: o tempo corre a partir daqui. */
  startedAt?: number | Date;
  /** Duração da etapa encerrada, em milissegundos. */
  duration?: number;
  /** O que deu errado, na etapa que falhou. */
  error?: React.ReactNode;
};

/** 42s, 1m 05s, 1h 02m. */
function formatDuration(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h) return `${h}h ${String(m).padStart(2, "0")}m`;
  if (m) return `${m}m ${String(s).padStart(2, "0")}s`;
  return `${s}s`;
}

/** Tempo que corre desde `startedAt`, atualizado a cada segundo. */
function ElapsedTime({ startedAt }: { startedAt: number | Date }) {
  const start = typeof startedAt === "number" ? startedAt : startedAt.getTime();
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span data-slot="agent-plan-step-time" className="tabular-nums" suppressHydrationWarning>
      {formatDuration(now - start)}
    </span>
  );
}

const MARKER: Record<AgentStatusValue, string> = {
  running: "bg-primary text-primary-foreground",
  waiting: "bg-highlight text-highlight-foreground",
  done: "bg-success/10 text-success dark:bg-success/20",
  failed: "bg-destructive/10 text-destructive dark:bg-destructive/20",
  queued: "bg-muted text-muted-foreground",
  stopped: "bg-muted text-muted-foreground",
};

function AgentPlan({
  title = "Plano",
  steps,
  onRetry,
  onApprove,
  awaitingApproval = false,
  approveLabel = "Aprovar plano",
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  /** Nome do plano, que também nomeia a barra de progresso. */
  title?: React.ReactNode;
  steps: AgentPlanStep[];
  /** Mostra "Tentar desta etapa" nas etapas que falharam. */
  onRetry?: (stepId: string) => void;
  /** Ação de aprovar, mostrada com `awaitingApproval`. */
  onApprove?: () => void;
  /** O plano espera a revisão da pessoa antes de começar. */
  awaitingApproval?: boolean;
  approveLabel?: string;
}) {
  const titleId = React.useId();
  const done = steps.filter((step) => step.status === "done").length;
  const total = steps.length;
  const progressText = `${done} de ${total} ${total === 1 ? "etapa" : "etapas"}`;

  return (
    <section
      data-slot="agent-plan"
      aria-labelledby={titleId}
      className={cn(
        "flex w-full flex-col gap-5 rounded-surface bg-card p-5 text-sm text-card-foreground shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10",
        className,
      )}
      {...props}
    >
      <Progress
        data-slot="agent-plan-progress"
        value={total ? (done / total) * 100 : 0}
        getAriaValueText={() => progressText}
        className="gap-x-3 gap-y-2.5 *:data-[slot=progress-track]:h-2"
      >
        <ProgressLabel id={titleId} className="text-base font-semibold">
          {title}
        </ProgressLabel>
        <span
          data-slot="agent-plan-count"
          className="ml-auto self-center text-sm text-muted-foreground tabular-nums"
        >
          {progressText}
        </span>
      </Progress>

      <ol data-slot="agent-plan-steps" className="flex flex-col">
        {steps.map((step, index) => (
          <li
            key={step.id}
            data-slot="agent-plan-step"
            data-status={step.status}
            className="group/step relative flex gap-3 pb-5 last:pb-0"
          >
            {/* Fio entre os números: liga uma etapa à seguinte. */}
            <span
              aria-hidden="true"
              className="absolute top-8 bottom-1 left-3 w-px -translate-x-1/2 bg-border group-last/step:hidden"
            />
            <span
              aria-hidden="true"
              data-slot="agent-plan-step-number"
              className={cn(
                "relative flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors duration-200 ease-out motion-reduce:transition-none",
                MARKER[step.status],
              )}
            >
              {step.status === "done" ? (
                <CheckIcon weight="bold" className="size-3.5" />
              ) : (
                index + 1
              )}
            </span>

            <div className="flex min-w-0 flex-1 flex-col gap-1.5 pt-0.5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span
                  data-slot="agent-plan-step-title"
                  className={cn("font-medium", step.status === "queued" && "text-muted-foreground")}
                >
                  <span className="sr-only">Etapa {index + 1}: </span>
                  {step.title}
                </span>
                <span className="flex items-center gap-2 text-xs text-muted-foreground">
                  {step.status === "running" && step.startedAt != null ? (
                    <ElapsedTime startedAt={step.startedAt} />
                  ) : step.duration != null ? (
                    <span data-slot="agent-plan-step-time" className="tabular-nums">
                      {formatDuration(step.duration)}
                    </span>
                  ) : null}
                  <AgentStatus status={step.status} />
                </span>
              </div>

              {step.detail ? (
                <p data-slot="agent-plan-step-detail" className="text-muted-foreground">
                  {step.detail}
                </p>
              ) : null}

              {step.status === "failed" && (step.error || onRetry) ? (
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2">
                  {step.error ? (
                    <p
                      data-slot="agent-plan-step-error"
                      className="flex min-w-0 items-start gap-1.5 text-destructive"
                    >
                      <WarningCircleIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                      {step.error}
                    </p>
                  ) : null}
                  {onRetry ? (
                    <Button
                      variant="outline"
                      size="sm"
                      data-slot="agent-plan-retry"
                      className="rounded-full"
                      onClick={() => onRetry(step.id)}
                    >
                      <ArrowClockwiseIcon data-icon="inline-start" aria-hidden="true" />
                      Tentar desta etapa
                    </Button>
                  ) : null}
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      {awaitingApproval ? (
        <div
          data-slot="agent-plan-review"
          className="flex flex-wrap items-center justify-between gap-3 rounded-field bg-muted/60 p-3 pl-4"
        >
          <p className="text-muted-foreground">Revise as etapas antes de o agente começar.</p>
          <Button className="rounded-full" onClick={onApprove}>
            {approveLabel}
          </Button>
        </div>
      ) : null}
    </section>
  );
}

export { AgentPlan };
