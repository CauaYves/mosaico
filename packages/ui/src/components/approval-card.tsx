"use client";

import {
  CheckIcon,
  ClockIcon,
  ShieldCheckIcon,
  WarningIcon,
  WarningOctagonIcon,
  XIcon,
} from "@phosphor-icons/react";
import { cn } from "cn";
import * as React from "react";
import { Badge } from "@/registry/mosaico/components/mosaico/badge";
import { Button } from "@/registry/mosaico/components/mosaico/button";
import { CodeBlock, CodeBlockContent } from "@/registry/mosaico/components/mosaico/code-block";

// Pedido de permissão de um agente: quem pede, o que vai fazer, o risco (ícone e palavra), uma
// prévia do que muda e Aprovar/Recusar. Com `expiresIn`, conta o prazo e, no zero, trava as ações.

export const APPROVAL_RISKS = ["low", "medium", "high"] as const;

export type ApprovalRisk = (typeof APPROVAL_RISKS)[number];

const RISK_LABELS: Record<ApprovalRisk, string> = {
  low: "Baixo risco",
  medium: "Médio risco",
  high: "Alto risco",
};

function RiskBadge({ risk }: { risk: ApprovalRisk }) {
  return (
    <Badge
      data-slot="approval-card-risk"
      data-risk={risk}
      variant={risk === "high" ? "destructive" : risk === "low" ? "success" : "secondary"}
      className={cn("rounded-full", risk === "medium" && "bg-highlight text-highlight-foreground")}
    >
      {risk === "high" ? (
        <WarningOctagonIcon weight="bold" aria-hidden />
      ) : risk === "medium" ? (
        <WarningIcon weight="bold" aria-hidden />
      ) : (
        <ShieldCheckIcon weight="bold" aria-hidden />
      )}
      {RISK_LABELS[risk]}
    </Badge>
  );
}

/** 45 → "0:45"; 125 → "2:05". */
function formatCountdown(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

type Decision = "approved" | "rejected" | "expired";

function ApprovalCard({
  agent,
  title,
  description,
  risk = "low",
  preview,
  expiresIn,
  approveLabel = "Aprovar",
  rejectLabel = "Recusar",
  onApprove,
  onReject,
  onExpire,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title" | "children"> & {
  /** Nome do agente que pede. */
  agent: string;
  /** A ação pedida, como "Estornar R$ 180,00 do sócio 4471". */
  title: string;
  /** Contexto curto do pedido. */
  description?: React.ReactNode;
  risk?: ApprovalRisk;
  /** O que muda: texto (payload, diff) ou linhas do `code-block`. Sai em fonte mono. */
  preview?: React.ReactNode;
  /** Prazo para decidir, em segundos. No zero, o pedido expira e as ações travam. */
  expiresIn?: number;
  approveLabel?: string;
  rejectLabel?: string;
  onApprove?: () => void;
  onReject?: () => void;
  onExpire?: () => void;
}) {
  const titleId = React.useId();
  const [remaining, setRemaining] = React.useState(expiresIn);
  const [decision, setDecision] = React.useState<Decision | null>(null);
  const onExpireRef = React.useRef(onExpire);
  onExpireRef.current = onExpire;

  const ticking = remaining !== undefined && remaining > 0 && decision === null;

  React.useEffect(() => {
    if (!ticking) {
      return;
    }
    const timeout = setTimeout(() => {
      setRemaining((value) => Math.max(0, (value ?? 0) - 1));
    }, 1000);
    return () => clearTimeout(timeout);
  }, [ticking, remaining]);

  React.useEffect(() => {
    if (remaining === 0 && decision === null) {
      setDecision("expired");
      onExpireRef.current?.();
    }
  }, [remaining, decision]);

  const decide = (value: "approved" | "rejected") => {
    setDecision(value);
    if (value === "approved") {
      onApprove?.();
    } else {
      onReject?.();
    }
  };

  const decided = decision !== null;
  const urgent = ticking && remaining !== undefined && remaining <= 10;

  return (
    <section
      data-slot="approval-card"
      data-risk={risk}
      data-state={decision ?? "pending"}
      aria-labelledby={titleId}
      className={cn(
        "flex w-full min-w-0 flex-col gap-4 rounded-surface bg-card p-5 text-sm text-card-foreground shadow-md ring-1 ring-foreground/5 dark:ring-foreground/10",
        className,
      )}
      {...props}
    >
      <header data-slot="approval-card-header" className="flex flex-wrap items-start gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p data-slot="approval-card-agent" className="text-xs text-muted-foreground">
            {agent} pede permissão
          </p>
          <h3
            id={titleId}
            data-slot="approval-card-title"
            className="text-base leading-snug font-medium text-balance"
          >
            {title}
          </h3>
        </div>
        <RiskBadge risk={risk} />
      </header>

      {description ? (
        <div data-slot="approval-card-description" className="text-muted-foreground">
          {description}
        </div>
      ) : null}

      {preview ? (
        <CodeBlock data-slot="approval-card-preview" size="sm" aria-label="Prévia da ação">
          <CodeBlockContent wrap className="max-h-48">
            {preview}
          </CodeBlockContent>
        </CodeBlock>
      ) : null}

      <footer
        data-slot="approval-card-footer"
        className="flex flex-wrap items-center justify-end gap-x-3 gap-y-2"
      >
        {decision === "approved" || decision === "rejected" ? (
          <p
            data-slot="approval-card-decision"
            className="me-auto inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
          >
            {decision === "approved" ? (
              <CheckIcon weight="bold" aria-hidden className="size-3.5" />
            ) : (
              <XIcon weight="bold" aria-hidden className="size-3.5" />
            )}
            {decision === "approved" ? "Aprovado" : "Recusado"}
          </p>
        ) : remaining !== undefined ? (
          <p
            data-slot="approval-card-countdown"
            data-urgent={urgent || undefined}
            role="timer"
            className="me-auto inline-flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums transition-colors duration-200 ease-out data-urgent:font-medium data-urgent:text-destructive motion-reduce:transition-none"
          >
            <ClockIcon weight="bold" aria-hidden className="size-3.5" />
            {decision === "expired" ? "Expirou" : `Expira em ${formatCountdown(remaining)}`}
          </p>
        ) : null}
        {/* O leitor de tela não ouve o relógio a cada segundo, só o fim do prazo. */}
        <span aria-live="polite" className="sr-only">
          {decision === "expired" ? "Pedido expirado" : ""}
        </span>
        <div data-slot="approval-card-actions" className="flex items-center gap-2">
          <Button
            variant="secondary"
            className="rounded-full"
            disabled={decided}
            aria-describedby={titleId}
            onClick={() => decide("rejected")}
          >
            {rejectLabel}
          </Button>
          <Button
            variant={risk === "high" ? "destructive" : "default"}
            className="rounded-full"
            disabled={decided}
            aria-describedby={titleId}
            onClick={() => decide("approved")}
          >
            {approveLabel}
          </Button>
        </div>
      </footer>
    </section>
  );
}

export { ApprovalCard };
