"use client";

import { Badge } from "@multiclubes/ui/components/badge";
import {
  BookmarkSimpleIcon,
  CheckIcon,
  CopyIcon,
  type Icon,
  RobotIcon,
  SquaresFourIcon,
  StackIcon,
} from "@phosphor-icons/react";
import { cn } from "cn";
import Link from "next/link";
import * as React from "react";
import { type GalleryItem, LivePreview } from "@/components/components-gallery";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { findExample } from "@/lib/examples";
import { HomeSection } from "./home-section";
import { Reveal } from "./reveal";

type Tab = { id: string; label: string; icon: Icon; items: GalleryItem[]; href: string };

const LIMIT = 6;

function CopyInstall({ name }: { name: string }) {
  const { isCopied, copyToClipboard } = useCopyToClipboard();
  return (
    <button
      type="button"
      onClick={() => copyToClipboard(`npx shadcn@latest add CauaYves/mosaico/${name}`)}
      className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <span className="sr-only">
        {isCopied ? "Comando copiado" : `Copiar o comando para instalar ${name}`}
      </span>
      {isCopied ? (
        <CheckIcon className="size-4" aria-hidden />
      ) : (
        <CopyIcon className="size-4" aria-hidden />
      )}
    </button>
  );
}

/** Largura da janela em que o bloco é desenhado na prévia, antes de reduzir. */
const BLOCK_WIDTH = 1280;
/** Quanto da largura do bloco cabe no cartão: o resto some no degradê da direita. */
const BLOCK_VISIBLE = 0.7;

/**
 * Prévia de bloco: a própria página /view do bloco num iframe, reduzida, cortada à direita e
 * embaixo com degradê. É o bloco de verdade, não um redesenho; o clique abre ele inteiro.
 */
function BlockPreview({ name }: { name: string }) {
  const [box, setBox] = React.useState<HTMLDivElement | null>(null);
  const [scale, setScale] = React.useState(0);

  React.useEffect(() => {
    if (!box) return;
    const update = () => setScale(box.clientWidth / (BLOCK_WIDTH * BLOCK_VISIBLE));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(box);
    return () => observer.disconnect();
  }, [box]);

  return (
    <div
      ref={setBox}
      aria-hidden
      className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(90deg,#000_62%,transparent),linear-gradient(#000_58%,transparent)] [mask-composite:intersect]"
    >
      {scale ? (
        <iframe
          title={name}
          src={`/view/${name}`}
          loading="lazy"
          tabIndex={-1}
          style={{ width: BLOCK_WIDTH, height: 900, scale: String(scale) }}
          className="pointer-events-none absolute top-6 left-6 origin-top-left rounded-xl border-0 bg-background shadow-[0_0_0_1px_var(--border),0_12px_32px_-12px_rgb(0_0_0/0.18)]"
        />
      ) : null}
    </div>
  );
}

function Card({ item, block }: { item: GalleryItem; block?: boolean }) {
  const [saved, setSaved] = React.useState(false);
  return (
    <div className="group relative flex min-w-0 flex-col rounded-surface bg-card p-1.5 ring-1 ring-foreground/5 transition-shadow focus-within:ring-3 focus-within:ring-ring/50 hover:shadow-md">
      <div
        className={cn(
          "relative overflow-hidden rounded-field bg-muted/50",
          block ? "h-80" : "h-64",
        )}
      >
        {block ? (
          <BlockPreview name={item.name} />
        ) : (
          <LivePreview
            name={item.preview ?? `${item.name}-demo`}
            base={item.preview ? undefined : item.name}
            getExample={findExample}
          />
        )}
        <button
          type="button"
          aria-pressed={saved}
          onClick={() => setSaved((value) => !value)}
          className="absolute top-3 left-3 z-10 flex size-8 items-center justify-center rounded-full bg-card text-muted-foreground shadow-sm ring-1 ring-foreground/10 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:text-primary"
        >
          <span className="sr-only">
            {saved ? `Remover ${item.title} dos salvos` : `Salvar ${item.title}`}
          </span>
          <BookmarkSimpleIcon weight={saved ? "fill" : "regular"} className="size-4" aria-hidden />
        </button>
      </div>
      <div className="flex items-end gap-3 px-3 pt-3.5 pb-2.5">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="flex items-center gap-2">
            <Link
              href={item.url}
              className="font-medium outline-none after:absolute after:inset-0 after:content-['']"
            >
              {item.title}
            </Link>
            {item.isNew ? <Badge variant="secondary">Novo</Badge> : null}
          </p>
          <p className="truncate text-sm text-muted-foreground">{item.need ?? item.description}</p>
        </div>
        <CopyInstall name={item.name} />
      </div>
    </div>
  );
}

export function HomeGallery({
  n,
  agents,
  components,
  blocks,
}: {
  n: number;
  agents: GalleryItem[];
  components: GalleryItem[];
  blocks: GalleryItem[];
}) {
  const tabs: Tab[] = [
    { id: "agentes", label: "Agentes", icon: RobotIcon, items: agents, href: "/docs/components" },
    {
      id: "componentes",
      label: "Componentes",
      icon: SquaresFourIcon,
      items: components,
      href: "/docs/components",
    },
    { id: "blocos", label: "Blocos", icon: StackIcon, items: blocks, href: "/blocks" },
  ];
  // Abre na primeira aba com itens (Agentes, quando os componentes de agentes existem).
  const [active, setActive] = React.useState(
    () => tabs.find((entry) => entry.items.length > 0)?.id ?? "agentes",
  );
  const tab = tabs.find((entry) => entry.id === active) ?? tabs[0];
  if (!tab) return null;
  const visible = tab.items.slice(0, LIMIT);

  return (
    <HomeSection
      n={n}
      id="galeria"
      eyebrow="Acervo"
      variant="split"
      title={"Para quem atende o clube,\ne para os agentes também"}
      description="De um lado, as telas e os componentes que os clientes usam. Do outro, as peças dos agentes: as que eles usam para trabalhar e as que mostram o trabalho deles a você."
    >
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <Reveal>
          <div
            role="tablist"
            aria-label="Acervo"
            aria-orientation="vertical"
            className="flex gap-1 overflow-x-auto lg:sticky lg:top-24 lg:flex-col"
          >
            {tabs.map((entry) => {
              const selected = entry.id === tab.id;
              const Glyph = entry.icon;
              return (
                <button
                  key={entry.id}
                  type="button"
                  role="tab"
                  id={`galeria-tab-${entry.id}`}
                  aria-selected={selected}
                  aria-controls="galeria-painel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(entry.id)}
                  onKeyDown={(event) => {
                    const index = tabs.findIndex((t) => t.id === entry.id);
                    const step =
                      event.key === "ArrowDown" || event.key === "ArrowRight"
                        ? 1
                        : event.key === "ArrowUp" || event.key === "ArrowLeft"
                          ? -1
                          : 0;
                    if (!step) return;
                    event.preventDefault();
                    const next = tabs[(index + step + tabs.length) % tabs.length];
                    if (!next) return;
                    setActive(next.id);
                    document.getElementById(`galeria-tab-${next.id}`)?.focus();
                  }}
                  className={cn(
                    "flex h-10 shrink-0 items-center gap-2.5 rounded-full px-4 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    selected
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-muted",
                  )}
                >
                  <Glyph className="size-4" aria-hidden />
                  {entry.label}
                  <span className="ml-auto pl-3 text-xs text-muted-foreground tabular-nums">
                    {entry.items.length}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>
        <div
          id="galeria-painel"
          role="tabpanel"
          aria-labelledby={`galeria-tab-${tab.id}`}
          className="flex min-w-0 flex-col gap-6"
        >
          <div
            key={tab.id}
            className="fluid-stagger grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2"
          >
            {visible.map((item) => (
              <Card key={item.name} item={item} block={tab.id === "blocos"} />
            ))}
          </div>
          {tab.items.length > LIMIT ? (
            <Link
              href={tab.href}
              className="self-center text-sm font-medium text-primary underline underline-offset-4"
            >
              Ver {tab.items.length} {tab.label.toLowerCase()}
            </Link>
          ) : null}
        </div>
      </div>
    </HomeSection>
  );
}
