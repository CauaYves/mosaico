"use client";

import { ClockIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import * as React from "react";
import {
  AGENT_STATUS_LABELS,
  AgentStatus,
  type AgentStatusValue,
} from "@/registry/mosaico/components/mosaico/agent-status";

// Árvore de agentes: o orquestrador no topo e os subagentes abaixo, ligados por linhas.
// O custo de quem tem filhos é a soma do ramo. É uma árvore (role="tree") navegável pelas setas:
// cima e baixo andam na ordem de leitura, direita desce ao primeiro filho, esquerda sobe ao pai.

export type AgentTreeCurrency = "USD" | "BRL";

export type AgentTreeTool = {
  /** Nome da ferramenta, lido pelo leitor de tela. */
  label: string;
  /** Ícone da ferramenta. */
  icon: React.ReactNode;
};

export type AgentTreeNode = {
  id: string;
  name: string;
  /** O que o agente faz, como "Pesquisa de pagamentos". */
  role?: string;
  status: AgentStatusValue;
  tools?: AgentTreeTool[];
  /** Custo do próprio agente, sem os filhos. */
  cost?: number;
  /** Tempo decorrido, como "1 min 20 s". */
  time?: string;
  children?: AgentTreeNode[];
};

const formatters = new Map<AgentTreeCurrency, Intl.NumberFormat>();

/** Formata um custo em pt-BR, como "US$ 0,42" ou "R$ 2,10". */
export function formatAgentCost(value: number, currency: AgentTreeCurrency = "USD") {
  let formatter = formatters.get(currency);
  if (!formatter) {
    formatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency });
    formatters.set(currency, formatter);
  }
  // O Intl separa o símbolo com espaço inseparável; troca pelo espaço comum.
  return formatter.format(value).replace(/ /g, " ");
}

/** Custo do agente somado ao dos descendentes. Undefined se ninguém no ramo tem custo. */
export function agentBranchCost(node: AgentTreeNode): number | undefined {
  let total = node.cost;
  for (const child of node.children ?? []) {
    const cost = agentBranchCost(child);
    if (cost !== undefined) total = (total ?? 0) + cost;
  }
  return total;
}

/** Nome do cartão para o leitor de tela, com as partes separadas por vírgula. */
function labelOf(node: AgentTreeNode, branch: number | undefined, currency: AgentTreeCurrency) {
  const parts = [node.name, node.role, AGENT_STATUS_LABELS[node.status]];
  if (node.tools?.length) parts.push(`ferramentas: ${node.tools.map((t) => t.label).join(", ")}`);
  if (node.time) parts.push(`tempo: ${node.time}`);
  if (branch !== undefined) {
    const kind = node.children?.length ? "custo do ramo" : "custo";
    parts.push(`${kind}: ${formatAgentCost(branch, currency)}`);
  }
  return parts.filter(Boolean).join(", ");
}

type FlatNode = { id: string; parent?: string; firstChild?: string };

/** Lista os nós na ordem de leitura, com o pai e o primeiro filho de cada um. */
function flatten(node: AgentTreeNode, parent?: string, out: FlatNode[] = []) {
  out.push({ id: node.id, parent, firstChild: node.children?.[0]?.id });
  for (const child of node.children ?? []) flatten(child, node.id, out);
  return out;
}

function AgentTree({
  root,
  currency = "USD",
  className,
  "aria-label": ariaLabel = "Agentes",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** O orquestrador, com os subagentes em children. */
  root: AgentTreeNode;
  /** Moeda dos custos. */
  currency?: AgentTreeCurrency;
}) {
  const flat = React.useMemo(() => flatten(root), [root]);
  const [activeId, setActiveId] = React.useState(root.id);
  const items = React.useRef(new Map<string, HTMLDivElement>());

  // Se o nó ativo sumir da árvore, a vez volta para a raiz.
  const current = flat.some((entry) => entry.id === activeId) ? activeId : root.id;

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const index = flat.findIndex((entry) => entry.id === current);
    const entry = flat[index];
    if (!entry) return;
    const targets: Record<string, string | undefined> = {
      ArrowDown: flat[index + 1]?.id,
      ArrowUp: flat[index - 1]?.id,
      ArrowRight: entry.firstChild,
      ArrowLeft: entry.parent,
      Home: flat[0]?.id,
      End: flat[flat.length - 1]?.id,
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    const target = targets[event.key];
    if (!target) return;
    setActiveId(target);
    items.current.get(target)?.focus();
  }

  function renderNode(node: AgentTreeNode, level: number, index: number, size: number) {
    const children = node.children ?? [];
    const branch = agentBranchCost(node);
    const hasChildren = children.length > 0;

    return (
      <div
        key={node.id}
        ref={(element) => {
          if (element) items.current.set(node.id, element);
          else items.current.delete(node.id);
        }}
        role="treeitem"
        aria-level={level}
        aria-setsize={size}
        aria-posinset={index + 1}
        aria-label={labelOf(node, branch, currency)}
        tabIndex={node.id === current ? 0 : -1}
        data-slot="agent-tree-item"
        data-status={node.status}
        onFocus={(event) => {
          if (event.target === event.currentTarget) setActiveId(node.id);
        }}
        className={cn(
          "relative flex flex-col items-center outline-none [&:focus-visible>[data-slot=agent-tree-card]]:ring-3 [&:focus-visible>[data-slot=agent-tree-card]]:ring-ring/30",
          level > 1 && "px-2 pt-4",
        )}
      >
        {/* Linhas até o pai: o trecho horizontal acima do cartão e a descida até ele. */}
        {level > 1 && size > 1 ? (
          <span
            aria-hidden="true"
            data-slot="agent-tree-connector"
            className={cn(
              "absolute top-0 h-px bg-border",
              index === 0 ? "left-1/2" : "left-0",
              index === size - 1 ? "right-1/2" : "right-0",
            )}
          />
        ) : null}
        {level > 1 ? (
          <span aria-hidden="true" className="absolute top-0 left-1/2 h-4 w-px bg-border" />
        ) : null}
        <div
          data-slot="agent-tree-card"
          className={cn(
            "flex w-56 flex-col gap-2 rounded-field bg-card p-3 text-sm text-card-foreground shadow-sm ring-1 ring-foreground/5 transition-shadow duration-200 ease-out motion-reduce:transition-none dark:ring-foreground/10",
            level === 1 && "shadow-md",
          )}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 flex-col">
              <span data-slot="agent-tree-name" className="truncate font-medium">
                {node.name}
              </span>
              {node.role ? (
                <span
                  data-slot="agent-tree-role"
                  className="truncate text-xs text-muted-foreground"
                >
                  {node.role}
                </span>
              ) : null}
            </div>
            <AgentStatus status={node.status} />
          </div>
          {node.tools?.length ? (
            <div data-slot="agent-tree-tools" className="flex flex-wrap gap-1">
              <span className="sr-only">
                Ferramentas: {node.tools.map((tool) => tool.label).join(", ")}.
              </span>
              {node.tools.map((tool) => (
                <span
                  key={tool.label}
                  title={tool.label}
                  aria-hidden="true"
                  className="flex size-6 items-center justify-center rounded-full bg-muted text-muted-foreground [&_svg]:size-3.5"
                >
                  {tool.icon}
                </span>
              ))}
            </div>
          ) : null}
          {node.time || branch !== undefined ? (
            <div
              data-slot="agent-tree-meta"
              className="flex items-center gap-3 text-xs text-muted-foreground tabular-nums"
            >
              {node.time ? (
                <span className="inline-flex items-center gap-1">
                  <ClockIcon aria-hidden className="size-3.5" />
                  <span className="sr-only">Tempo: </span>
                  {node.time}
                </span>
              ) : null}
              {branch !== undefined ? (
                <span data-slot="agent-tree-cost" className="ml-auto text-right">
                  <span className={hasChildren ? "mr-1" : "sr-only"}>
                    {hasChildren ? "Ramo" : "Custo: "}
                  </span>
                  <span className="font-mono font-medium text-foreground">
                    {formatAgentCost(branch, currency)}
                  </span>
                </span>
              ) : null}
            </div>
          ) : null}
        </div>
        {hasChildren ? (
          <div
            role="group"
            data-slot="agent-tree-group"
            className="relative flex justify-center pt-4 before:absolute before:top-0 before:left-1/2 before:h-4 before:w-px before:bg-border"
          >
            {children.map((child, childIndex) =>
              renderNode(child, level + 1, childIndex, children.length),
            )}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div
      data-slot="agent-tree"
      className={cn("w-full min-w-0 overflow-x-auto py-1", className)}
      {...props}
    >
      <div
        role="tree"
        aria-label={ariaLabel}
        onKeyDown={handleKeyDown}
        className="mx-auto flex w-fit justify-center px-2"
      >
        {renderNode(root, 1, 0, 1)}
      </div>
    </div>
  );
}

export { AgentTree };
