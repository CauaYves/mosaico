"use client";

import { DiamondIcon, HeartIcon, StarIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type * as React from "react";
import { Cota, pingPong, useTicker } from "@/components/home/showcase-kit";
import type { FoundationSlug } from "@/lib/docs";

/*
 * Ilustrações animadas dos cards de fundamentos. Reaproveitam o relógio das demos da home
 * (useTicker): andam só na tela, pausam no hover/foco e ficam paradas com movimento reduzido.
 */

const EASE = "duration-250 ease-out motion-reduce:transition-none";

type Bind = ReturnType<typeof useTicker>["bind"];

function Stage({ bind, children }: { bind: Bind; children: React.ReactNode }) {
  return (
    <span {...bind} className="flex size-full items-center justify-center">
      {children}
    </span>
  );
}

/* Cores: o destaque passa de amostra em amostra, como as linhas da demo de números. */
const DOTS = [
  "bg-primary",
  "bg-foreground",
  "bg-muted-foreground",
  "bg-success",
  "bg-destructive",
  "bg-chart-3",
  "bg-border",
  "bg-highlight",
];

function Colors() {
  const { tick, playing, bind } = useTicker({ interval: 900, length: DOTS.length });
  const active = playing ? tick : -1;
  return (
    <Stage bind={bind}>
      <span className="grid grid-cols-4 gap-2.5">
        {DOTS.map((dot, index) => (
          <span
            key={dot}
            className={cn(
              "size-4 rounded-full ring-1 ring-foreground/10 transition-[transform,box-shadow]",
              EASE,
              dot,
              active === index && "scale-125 ring-2 ring-ring/50",
            )}
          />
        ))}
      </span>
    </Stage>
  );
}

/* Tipografia: o peso percorre 400 → 700 e o tamanho vai e volta, como na demo original. */
const WEIGHTS = [400, 500, 600, 700];
const SIZES = [36, 42, 48];

function Typography() {
  const { tick, playing, bind } = useTicker({
    interval: 700,
    length: SIZES.length * WEIGHTS.length,
  });
  const weight = playing ? (WEIGHTS[Math.floor(tick / SIZES.length)] ?? 600) : 600;
  const size = playing ? (SIZES[tick % SIZES.length] ?? 48) : 48;
  return (
    <Stage bind={bind}>
      <span className="flex items-baseline gap-3 leading-none">
        <span
          className={cn("tracking-tight transition-[font-size,font-weight]", EASE)}
          style={{ fontWeight: weight, fontSize: size }}
        >
          Aa
        </span>
        <span className="font-mono text-2xl text-muted-foreground">Aa</span>
      </span>
    </Stage>
  );
}

/* Raio: o --radius vai e volta de 0 a 24 px, e os três níveis acompanham. */
const RADII = [0, 6, 12, 18, 24];

function Radius() {
  const { tick, playing, bind } = useTicker({ interval: 1100, length: (RADII.length - 1) * 2 });
  const radius = playing ? (RADII[pingPong(tick, 1, RADII.length)] ?? 10) : 10;
  const corners = ["rounded-tl-item", "rounded-tl-field", "rounded-tl-surface"];
  return (
    <Stage bind={bind}>
      <span
        className="flex items-end gap-3"
        style={{ "--surface-radius": `${radius * 3.2}px` } as React.CSSProperties}
      >
        {corners.map((corner) => (
          <span
            key={corner}
            className={cn(
              "size-10 border-t-2 border-l-2 border-muted-foreground/60 transition-[border-radius]",
              EASE,
              corner,
            )}
          />
        ))}
      </span>
    </Stage>
  );
}

/* Sombras: cada nível sobe por vez, com a cota em cima; os outros esmaecem. */
const ELEVATION = [
  "ring-1 ring-foreground/10",
  "bg-card shadow-md ring-1 ring-foreground/5 dark:bg-accent",
  "bg-card shadow-xl ring-1 ring-foreground/5 dark:bg-accent dark:ring-foreground/10",
];

function Shadows() {
  const { tick, playing, bind } = useTicker({ interval: 1400, length: ELEVATION.length });
  const active = playing ? tick : -1;
  return (
    <Stage bind={bind}>
      <span className="flex items-center gap-3">
        {ELEVATION.map((level, index) => (
          <span key={level} className="relative block">
            {active === index && <Cota key={tick} side="top" />}
            <span
              className={cn(
                "block size-9 rounded-field transition-[transform,opacity]",
                EASE,
                level,
                active >= 0 && active !== index && "opacity-50",
                active === index && "-translate-y-1",
              )}
            />
          </span>
        ))}
      </span>
    </Stage>
  );
}

/* Espaçamento: o degrau da vez fica azul e ganha a cota, como na demo original. */
const STEPS = [1, 2, 3, 4, 6, 8];

function Spacing() {
  const { tick, playing, bind } = useTicker({ interval: 900, length: STEPS.length });
  const active = playing ? tick : -1;
  return (
    <Stage bind={bind}>
      <span className="flex items-end gap-1.5">
        {STEPS.map((step, index) => (
          <span key={step} className="relative block">
            {active === index && <Cota key={tick} side="top" />}
            <span
              className={cn(
                "block w-2.5 rounded-full transition-colors",
                EASE,
                active === index ? "bg-primary" : "bg-muted-foreground/50",
              )}
              style={{ height: step * 4 + 4 }}
            />
          </span>
        ))}
      </span>
    </Stage>
  );
}

/* Movimento: as barras entram de novo com a transição fluida do kit (fluid-stagger). */
function Motion() {
  const { tick, playing, bind } = useTicker({ interval: 2400, length: 1000 });
  return (
    <Stage bind={bind}>
      <span className="flex items-center gap-4">
        <svg viewBox="0 0 48 40" className="h-10 w-12 overflow-visible" aria-hidden="true">
          <path
            d="M2 38 C 18 38, 22 2, 46 2"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            className="stroke-muted-foreground/60"
          />
          <circle cx="46" cy="2" r="3.5" className="fill-primary" />
        </svg>
        <span key={playing ? tick : "parado"} className="fluid-stagger flex flex-col gap-1.5">
          {[40, 28, 34].map((width) => (
            <span
              key={width}
              className="block h-2 animate-fluid-in-sm rounded-full bg-muted-foreground/50"
              style={{ width }}
            />
          ))}
        </span>
      </span>
    </Stage>
  );
}

/* Iconografia: o ícone do meio percorre os pesos do Phosphor. */
const ICON_WEIGHTS = ["thin", "light", "regular", "bold", "fill"] as const;

function Icons() {
  const { tick, playing, bind } = useTicker({ interval: 900, length: ICON_WEIGHTS.length });
  const weight = playing ? ICON_WEIGHTS[tick] : "regular";
  return (
    <Stage bind={bind}>
      <span className="flex items-center gap-3 text-muted-foreground [&_svg]:size-7">
        <StarIcon weight="thin" />
        <HeartIcon weight={weight} className="text-foreground" />
        <DiamondIcon weight="fill" />
      </span>
    </Stage>
  );
}

/* Foco: o anel passa de um controle a outro, como a navegação por Tab. */
function Focus() {
  const { tick, playing, bind } = useTicker({ interval: 1200, length: 2 });
  const active = playing ? tick : 0;
  return (
    <Stage bind={bind}>
      <span className="flex items-center gap-3">
        {[0, 1].map((index) => (
          <span
            key={index}
            className={cn(
              "h-7 rounded-full bg-card ring-offset-2 ring-offset-muted transition-[box-shadow]",
              EASE,
              index === 0 ? "w-16" : "w-10",
              active === index ? "ring-2 ring-ring" : "ring-1 ring-foreground/10",
            )}
          />
        ))}
      </span>
    </Stage>
  );
}

/* Camadas: cada camada sobe à frente por vez, como os níveis da demo de sombras. */
function Layers() {
  const { tick, playing, bind } = useTicker({ interval: 1400, length: 3 });
  const active = playing ? tick : -1;
  return (
    <Stage bind={bind}>
      <span className="relative block h-14 w-20">
        {[0, 1, 2].map((layer) => (
          <span
            key={layer}
            className={cn(
              "absolute inset-x-0 h-9 rounded-field bg-card ring-1 ring-foreground/10 transition-[transform,opacity]",
              EASE,
              active === layer && "-translate-y-1 shadow-md",
            )}
            style={{
              top: layer * 8,
              left: layer * 6,
              zIndex: active === layer ? 4 : 3 - layer,
              opacity: active === layer ? 1 : 1 - layer * 0.25,
            }}
          />
        ))}
      </span>
    </Stage>
  );
}

const ART: Record<FoundationSlug, () => React.ReactNode> = {
  cores: Colors,
  tipografia: Typography,
  raio: Radius,
  sombras: Shadows,
  espacamento: Spacing,
  movimento: Motion,
  iconografia: Icons,
  foco: Focus,
  camadas: Layers,
};

/** Ilustração animada de um fundamento (componente de cliente usado pelos cards). */
export function FoundationArt({ slug }: { slug: FoundationSlug }) {
  const Art = ART[slug];
  return <Art />;
}
