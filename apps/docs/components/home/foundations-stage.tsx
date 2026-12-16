"use client";

import { cn } from "cn";
import Link from "next/link";
import * as React from "react";
import { FoundationArt } from "@/components/design-system/foundation-tile-art";
import type { Foundation } from "@/lib/design-system";

/**
 * Palco dos fundamentos na home: um fundamento por vez, trocando sozinho, como a seção de
 * identidade. Para com mouse ou foco; com menos movimento, fica no primeiro.
 */
export function FoundationsStage({ items }: { items: Foundation[] }) {
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [reduced, setReduced] = React.useState(true);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  React.useEffect(() => {
    if (paused || reduced || items.length < 2) return;
    const id = window.setTimeout(() => setIndex((index + 1) % items.length), 2400);
    return () => window.clearTimeout(id);
  }, [paused, reduced, index, items.length]);

  const current = items[index] ?? items[0];
  if (!current) return null;

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: só pausa a troca automática
    <div
      className="grid min-w-0 gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Link
        href={current.url}
        aria-label={`${current.title}: ${current.count} ${current.countLabel}`}
        className="relative mx-auto flex aspect-square w-full max-w-lg items-center justify-center overflow-hidden rounded-surface bg-muted/60 ring-1 ring-foreground/5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-muted/30"
      >
        {/* A ilustração é a mesma do card do design system, ampliada para o palco. */}
        <span
          key={current.slug}
          aria-hidden
          className="flex animate-showcase-in items-center justify-center [zoom:1.6] sm:[zoom:2.1] motion-reduce:animate-none"
        >
          <FoundationArt slug={current.slug} />
        </span>
      </Link>
      <div className="flex flex-col items-center gap-2 text-center">
        <p key={current.slug} className="animate-fluid-in-sm text-sm motion-reduce:animate-none">
          <span className="font-medium">{current.title}</span>
          <span className="text-muted-foreground">
            {" "}
            · {current.count} {current.countLabel}
          </span>
        </p>
        <span aria-hidden className="flex gap-1.5">
          {items.map((item, i) => (
            <span
              key={item.slug}
              className={cn(
                "h-1.5 rounded-full transition-[width,background-color] duration-(--duration-fluid-fast) ease-(--ease-out-fluid) motion-reduce:transition-none",
                i === index ? "w-5 bg-foreground" : "w-1.5 bg-foreground/20",
              )}
            />
          ))}
        </span>
      </div>
    </div>
  );
}
