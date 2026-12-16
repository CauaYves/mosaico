"use client";

import { CoinsIcon, HashIcon, TimerIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import * as React from "react";
import {
  AgentStatus,
  type AgentStatusValue,
} from "@/registry/mosaico/components/mosaico/agent-status";
import { Avatar, AvatarFallback, AvatarImage } from "@/registry/mosaico/components/mosaico/avatar";
import { Button } from "@/registry/mosaico/components/mosaico/button";
import { Kbd } from "@/registry/mosaico/components/mosaico/kbd";

// Um agente num cartão compacto: quem é, o que está fazendo, há quanto tempo, quanto custou e,
// quando espera a pessoa, a pergunta com Aprovar e Recusar. Com o cartão em foco, Enter aprova
// e Esc recusa; nos botões, o teclado funciona como em qualquer botão.

export type AgentMonitorApproval = {
  /** O que o agente quer fazer, como pergunta. */
  question: React.ReactNode;
  onApprove?: () => void;
  onReject?: () => void;
  approveLabel?: string;
  rejectLabel?: string;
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

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? (parts.at(-1)?.[0] ?? "") : ""))
    .toUpperCase()
    .slice(0, 2);
}

/** Relógio da execução: corre a cada segundo enquanto `live`. */
function useElapsed(startedAt: number | Date | undefined, live: boolean) {
  const start = startedAt == null ? null : new Date(startedAt).getTime();
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    if (!live || start == null) return;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [live, start]);
  return start == null ? null : now - start;
}

function Metric({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-1 [&>svg]:size-3.5 [&>svg]:shrink-0">
      {icon}
      <dt className="sr-only">{label}</dt>
      <dd className="tabular-nums">{children}</dd>
    </div>
  );
}

function AgentMonitor({
  name,
  avatarSrc,
  initials,
  status,
  step,
  startedAt,
  duration,
  cost,
  currency = "BRL",
  tokens,
  approval,
  className,
  onKeyDown,
  ...props
}: React.ComponentProps<"article"> & {
  name: string;
  /** Imagem do agente. Sem ela, ou enquanto carrega, aparecem as iniciais. */
  avatarSrc?: string;
  /** Troca as iniciais tiradas do nome. */
  initials?: string;
  status: AgentStatusValue;
  /** O que o agente está fazendo agora. */
  step?: React.ReactNode;
  /** Início da execução: o relógio corre enquanto o agente roda ou espera. */
  startedAt?: number | Date;
  /** Duração fixa, em milissegundos. Tem prioridade sobre `startedAt`. */
  duration?: number;
  /** Custo da execução até agora, na moeda de `currency`. */
  cost?: number;
  currency?: string;
  tokens?: number;
  /** Pedido de aprovação, mostrado quando o status é `waiting`. */
  approval?: AgentMonitorApproval;
}) {
  const live = duration == null && (status === "running" || status === "waiting");
  const elapsed = useElapsed(startedAt, live);
  const time = duration ?? elapsed;
  const pending = status === "waiting" && approval ? approval : null;

  return (
    <article
      data-slot="agent-monitor"
      data-status={status}
      aria-label={name}
      tabIndex={pending ? 0 : undefined}
      aria-keyshortcuts={pending ? "Enter Escape" : undefined}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        // Só com o próprio cartão em foco: dentro dos botões, o teclado é o dos botões.
        if (!pending || event.defaultPrevented || event.target !== event.currentTarget) return;
        if (event.key === "Enter") {
          event.preventDefault();
          pending.onApprove?.();
        } else if (event.key === "Escape") {
          event.preventDefault();
          pending.onReject?.();
        }
      }}
      className={cn(
        "flex w-full flex-col gap-3 rounded-surface bg-card p-4 text-sm text-card-foreground shadow-sm ring-1 ring-foreground/5 transition-shadow duration-200 ease-out outline-none focus-visible:ring-3 focus-visible:ring-ring/30 motion-reduce:transition-none dark:ring-foreground/10",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-3">
        <Avatar data-slot="agent-monitor-avatar" size="lg">
          {avatarSrc ? <AvatarImage src={avatarSrc} alt="" /> : null}
          <AvatarFallback className="bg-primary/10 font-medium text-primary dark:bg-primary/20">
            {initials ?? initialsOf(name)}
          </AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span data-slot="agent-monitor-name" className="truncate font-medium">
            {name}
          </span>
          {step ? (
            <span
              data-slot="agent-monitor-step"
              aria-live="polite"
              className="truncate text-muted-foreground"
            >
              {step}
            </span>
          ) : null}
        </div>
        <AgentStatus status={status} />
      </div>

      {time != null || cost != null || tokens != null ? (
        <dl
          data-slot="agent-monitor-metrics"
          className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground"
        >
          {time != null ? (
            <Metric label="Tempo" icon={<TimerIcon aria-hidden="true" />}>
              <span suppressHydrationWarning>{formatDuration(time)}</span>
            </Metric>
          ) : null}
          {cost != null ? (
            <Metric label="Custo" icon={<CoinsIcon aria-hidden="true" />}>
              {new Intl.NumberFormat("pt-BR", { style: "currency", currency }).format(cost)}
            </Metric>
          ) : null}
          {tokens != null ? (
            <Metric label="Tokens" icon={<HashIcon aria-hidden="true" />}>
              {new Intl.NumberFormat("pt-BR", {
                notation: "compact",
                maximumFractionDigits: 1,
              }).format(tokens)}{" "}
              tokens
            </Metric>
          ) : null}
        </dl>
      ) : null}

      {pending ? (
        <div
          data-slot="agent-monitor-approval"
          role="group"
          aria-label="Pedido de aprovação"
          className="flex flex-col gap-3 rounded-field bg-muted/60 p-3 animate-in fade-in-0 zoom-in-95 duration-200 ease-out motion-reduce:animate-none"
        >
          <p className="font-medium">{pending.question}</p>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              data-slot="agent-monitor-approve"
              className="rounded-full pr-1.5"
              onClick={pending.onApprove}
            >
              {pending.approveLabel ?? "Aprovar"}
              <Kbd aria-hidden="true" className="bg-primary-foreground/15 text-primary-foreground">
                Enter
              </Kbd>
            </Button>
            <Button
              size="sm"
              variant="outline"
              data-slot="agent-monitor-reject"
              className="rounded-full pr-1.5"
              onClick={pending.onReject}
            >
              {pending.rejectLabel ?? "Recusar"}
              <Kbd aria-hidden="true">Esc</Kbd>
            </Button>
          </div>
        </div>
      ) : null}
    </article>
  );
}

export { AgentMonitor };
