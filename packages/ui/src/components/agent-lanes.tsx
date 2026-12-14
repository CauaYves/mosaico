"use client";

import { HandIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type * as React from "react";
import {
  AGENT_STATUS_LABELS,
  AGENT_STATUS_TONES,
  type AgentStatusValue,
} from "@/registry/mosaico/components/mosaico/agent-status";
import { ScrollArea, ScrollBar } from "@/registry/mosaico/components/mosaico/scroll-area";

// Linha do tempo de vários agentes: uma faixa por agente e, nela, os blocos de trabalho no
// mesmo eixo de tempo. A cor do bloco é a do status, mas cada bloco também tem o nome e o
// status em texto (dica ao passar o mouse e texto para o leitor de tela). O eixo e a linha de
// "agora" são desenho; o momento atual vai em texto no começo.

export type AgentLanesBlock = {
  id: string;
  label: string;
  status: AgentStatusValue;
  /** Início, em milissegundos desde o começo da execução. */
  start: number;
  /** Fim, em milissegundos. Sem ele, o bloco vai até `now`. */
  end?: number;
  /** Momento em que o agente pediu aprovação a uma pessoa. */
  approval?: boolean;
};

export type AgentLanesLane = {
  id: string;
  label: React.ReactNode;
  blocks: AgentLanesBlock[];
};

/** 0s, 30s, 1m, 1m 30s, 1h 05m. */
function formatTime(ms: number) {
  const total = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h) return m ? `${h}h ${String(m).padStart(2, "0")}m` : `${h}h`;
  if (m) return s ? `${m}m ${String(s).padStart(2, "0")}s` : `${m}m`;
  return `${s}s`;
}

const STEPS = [5, 10, 15, 30, 60, 120, 300, 600, 900, 1800, 3600].map((s) => s * 1000);

/** O menor intervalo que deixa no máximo oito marcas no eixo. */
function pickTick(span: number) {
  return STEPS.find((step) => span / step <= 8) ?? 3_600_000;
}

function AgentLanes({
  lanes,
  now,
  duration,
  tickEvery,
  label = "Linha do tempo dos agentes",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  lanes: AgentLanesLane[];
  /** Momento atual, em milissegundos desde o começo. Sem ele, não há linha de "agora". */
  now?: number;
  /** Comprimento do eixo, em milissegundos. Padrão: o maior entre `now` e o fim dos blocos. */
  duration?: number;
  /** Intervalo entre as marcas do eixo, em milissegundos. */
  tickEvery?: number;
  /** Nome da linha do tempo para o leitor de tela. */
  label?: string;
}) {
  const latest = Math.max(
    now ?? 0,
    ...lanes.flatMap((lane) => lane.blocks.map((block) => block.end ?? block.start)),
  );
  const span = Math.max(1000, duration ?? latest);
  const tick = tickEvery ?? pickTick(span);
  const ticks = Array.from({ length: Math.floor(span / tick) + 1 }, (_, i) => i * tick);
  const at = (ms: number) => `${(Math.min(Math.max(ms, 0), span) / span) * 100}%`;

  return (
    <div
      data-slot="agent-lanes"
      role="group"
      aria-label={label}
      className={cn(
        "w-full rounded-surface bg-card p-4 text-sm text-card-foreground shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10",
        className,
      )}
      {...props}
    >
      {now != null ? (
        <p className="sr-only" data-slot="agent-lanes-now-text">
          Agora: {formatTime(now)}
        </p>
      ) : null}
      <ScrollArea data-slot="agent-lanes-scroll" className="w-full">
        <div className="grid min-w-160 grid-cols-[8rem_1fr] grid-rows-[auto_auto] gap-y-2 pb-3">
          {/* Eixo: marcas de tempo, só visuais. */}
          <div aria-hidden="true" />
          <div
            aria-hidden="true"
            data-slot="agent-lanes-axis"
            className="relative h-5 text-xs text-muted-foreground tabular-nums"
          >
            {ticks.map((t, i) => (
              <span
                key={t}
                className={cn(
                  "absolute top-0 -translate-x-1/2 whitespace-nowrap",
                  i === 0 && "translate-x-0",
                  t === span && i > 0 && "-translate-x-full",
                )}
                style={{ left: at(t) }}
              >
                {formatTime(t)}
              </span>
            ))}
          </div>

          <ul data-slot="agent-lanes-list" className="col-span-2 grid grid-cols-subgrid gap-y-2">
            {lanes.map((lane) => (
              <li
                key={lane.id}
                data-slot="agent-lanes-lane"
                className="col-span-2 grid grid-cols-subgrid items-center"
              >
                <span
                  data-slot="agent-lanes-label"
                  className="sticky left-0 z-10 truncate bg-card pr-3 font-medium"
                >
                  {lane.label}
                </span>
                <ul
                  data-slot="agent-lanes-track"
                  className="relative h-9 rounded-item bg-muted/50"
                  style={{
                    backgroundImage: `repeating-linear-gradient(to right, var(--border) 0 1px, transparent 1px ${(tick / span) * 100}%)`,
                  }}
                >
                  {lane.blocks.map((block) => {
                    const end = block.end ?? now ?? block.start;
                    const text = `${block.label}, ${AGENT_STATUS_LABELS[block.status]}${block.approval ? ", pedido de aprovação" : ""}, de ${formatTime(block.start)} a ${formatTime(end)}`;
                    return (
                      <li
                        key={block.id}
                        data-slot="agent-lanes-block"
                        data-status={block.status}
                        data-approval={block.approval ? "" : undefined}
                        title={text}
                        className={cn(
                          "absolute inset-y-1 flex min-w-2 items-center gap-1 overflow-hidden rounded-full px-2 text-xs font-medium whitespace-nowrap",
                          AGENT_STATUS_TONES[block.status].chip,
                        )}
                        style={{
                          left: at(block.start),
                          width: `calc(${at(end)} - ${at(block.start)})`,
                        }}
                      >
                        <span className="sr-only">{text}</span>
                        {block.approval ? (
                          <HandIcon weight="bold" aria-hidden="true" className="size-3 shrink-0" />
                        ) : null}
                        <span aria-hidden="true" className="truncate">
                          {block.label}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>

          {now != null ? (
            <div
              aria-hidden="true"
              className="pointer-events-none relative z-20 col-start-2 row-span-full row-start-1"
            >
              <span
                data-slot="agent-lanes-now"
                className="absolute inset-y-0 w-0.5 -translate-x-1/2 rounded-full bg-primary"
                style={{ left: at(now) }}
              />
            </div>
          ) : null}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}

export { AgentLanes };
