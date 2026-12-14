"use client";

import { CaretRightIcon, WrenchIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import * as React from "react";
import { AgentStatus } from "@/registry/mosaico/components/mosaico/agent-status";
import { CodeBlock, CodeBlockContent } from "@/registry/mosaico/components/mosaico/code-block";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/mosaico/components/mosaico/collapsible";

// Uma chamada de ferramenta de um agente: nome em mono, status com tempo (ao vivo enquanto roda),
// argumentos e resultado recolhíveis, o erro à vista quando falha e, se houver, custo e tokens.

export const TOOL_CALL_STATUSES = ["queued", "running", "done", "failed"] as const;

export type ToolCallStatus = (typeof TOOL_CALL_STATUSES)[number];

const numberFormat = new Intl.NumberFormat("pt-BR");
const secondsFormat = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

/** Duração em ms, para leitura: "320 ms", "4,2 s", "1 min 05 s". */
export function formatToolCallDuration(ms: number) {
  if (ms < 1000) {
    return `${Math.round(ms)} ms`;
  }
  if (ms < 60_000) {
    return `${secondsFormat.format(ms / 1000)} s`;
  }
  const total = Math.floor(ms / 1000);
  return `${Math.floor(total / 60)} min ${String(total % 60).padStart(2, "0")} s`;
}

/** Relógio ao vivo, em segundos inteiros: "12 s", "1 min 05 s". */
function formatElapsed(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  if (total < 60) {
    return `${total} s`;
  }
  return `${Math.floor(total / 60)} min ${String(total % 60).padStart(2, "0")} s`;
}

function toText(value: unknown) {
  return typeof value === "string" ? value : JSON.stringify(value, null, 2);
}

function useElapsed(running: boolean, startedAt?: number) {
  const [start] = React.useState(() => startedAt ?? Date.now());
  const origin = startedAt ?? start;
  const [now, setNow] = React.useState(() => Date.now());

  React.useEffect(() => {
    if (!running) {
      return;
    }
    setNow(Date.now());
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [running]);

  return now - origin;
}

function ToolCallSection({
  label,
  value,
  defaultOpen,
}: {
  label: string;
  value: unknown;
  defaultOpen?: boolean;
}) {
  return (
    <Collapsible data-slot="tool-call-card-section" defaultOpen={defaultOpen}>
      <CollapsibleTrigger
        data-slot="tool-call-card-section-trigger"
        className="group/tool-call-trigger flex w-fit cursor-pointer items-center gap-1 rounded-lg text-xs font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/30"
      >
        <CaretRightIcon
          aria-hidden
          weight="bold"
          className="size-3 transition-transform duration-150 ease-out group-aria-expanded/tool-call-trigger:rotate-90 motion-reduce:transition-none"
        />
        {label}
      </CollapsibleTrigger>
      <CollapsibleContent className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none">
        <CodeBlock size="sm" className="mt-2">
          <CodeBlockContent wrap className="max-h-56">
            {toText(value)}
          </CodeBlockContent>
        </CodeBlock>
      </CollapsibleContent>
    </Collapsible>
  );
}

function ToolCallCard({
  name,
  icon,
  status,
  startedAt,
  duration,
  error,
  args,
  result,
  tokens,
  cost,
  defaultOpen = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** Nome da ferramenta, como "cobranca.enviar_lembretes". */
  name: string;
  /** Ícone da ferramenta. Padrão: chave inglesa. */
  icon?: React.ReactNode;
  status: ToolCallStatus;
  /** Início da chamada (ms desde 1970), para o relógio ao vivo. Sem ele, conta da montagem. */
  startedAt?: number;
  /** Quanto a chamada levou, em ms. Aparece quando ela termina. */
  duration?: number;
  /** Mensagem de erro, mostrada quando a chamada falha. */
  error?: React.ReactNode;
  /** Argumentos: texto ou objeto (vira JSON). */
  args?: unknown;
  /** Resultado: texto ou objeto (vira JSON). Aparece quando a chamada termina. */
  result?: unknown;
  /** Tokens gastos. */
  tokens?: number;
  /** Custo, já escrito: "R$ 0,02". */
  cost?: string;
  /** Abre argumentos e resultado no começo. */
  defaultOpen?: boolean;
}) {
  const running = status === "running";
  const elapsed = useElapsed(running, startedAt);

  const time = running
    ? formatElapsed(elapsed)
    : (status === "done" || status === "failed") && duration !== undefined
      ? formatToolCallDuration(duration)
      : null;

  const meta = [
    tokens !== undefined ? `${numberFormat.format(tokens)} tokens` : null,
    cost ?? null,
  ].filter(Boolean);

  return (
    <div
      data-slot="tool-call-card"
      data-status={status}
      className={cn(
        "flex w-full min-w-0 flex-col gap-3 rounded-field bg-card p-4 text-sm text-card-foreground ring-1 ring-foreground/5 dark:ring-foreground/10",
        className,
      )}
      {...props}
    >
      <div
        data-slot="tool-call-card-header"
        className="flex flex-wrap items-center gap-x-3 gap-y-2"
      >
        <span
          data-slot="tool-call-card-icon"
          aria-hidden
          className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground [&_svg:not([class*='size-'])]:size-4"
        >
          {icon ?? <WrenchIcon />}
        </span>
        <span
          data-slot="tool-call-card-name"
          className="min-w-0 flex-1 truncate font-mono text-sm font-medium"
        >
          {name}
        </span>
        <span className="flex shrink-0 items-center gap-2">
          {time ? (
            <span
              data-slot="tool-call-card-time"
              role={running ? "timer" : undefined}
              className="text-xs text-muted-foreground tabular-nums"
            >
              {time}
            </span>
          ) : null}
          <AgentStatus status={status} />
        </span>
      </div>

      {status === "failed" && error ? (
        <CodeBlock data-slot="tool-call-card-error" size="sm" variant="destructive" role="alert">
          <CodeBlockContent wrap>{error}</CodeBlockContent>
        </CodeBlock>
      ) : null}

      {args !== undefined || (status === "done" && result !== undefined) ? (
        <div data-slot="tool-call-card-sections" className="flex flex-col gap-2">
          {args !== undefined ? (
            <ToolCallSection label="Argumentos" value={args} defaultOpen={defaultOpen} />
          ) : null}
          {status === "done" && result !== undefined ? (
            <ToolCallSection label="Resultado" value={result} defaultOpen={defaultOpen} />
          ) : null}
        </div>
      ) : null}

      {meta.length > 0 ? (
        <p data-slot="tool-call-card-meta" className="text-xs text-muted-foreground tabular-nums">
          {meta.join(" · ")}
        </p>
      ) : null}
    </div>
  );
}

export { ToolCallCard };
