"use client";

import { DiamondIcon, HeartIcon, StarIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type * as React from "react";
import { pingPong, useTicker } from "@/components/home/showcase-kit";
import type { FoundationSlug } from "@/lib/docs";

/*
 * Ilustrações animadas dos cards de fundamentos. Reaproveitam o relógio das demos da home
 * (useTicker): andam só na tela, pausam no hover/foco e ficam paradas com movimento reduzido.
 */

// Mola do kit: as peças crescem e assentam, em vez de só trocar de estado.
const EASE = "duration-(--duration-fluid-fast) ease-(--ease-fluid) motion-reduce:transition-none";

type Bind = ReturnType<typeof useTicker>["bind"];

function Stage({ bind, children }: { bind: Bind; children: React.ReactNode }) {
  return (
    <span {...bind} className="flex size-full items-center justify-center">
      {children}
    </span>
  );
}

/** Valor que acompanha a peça, em mono, trocando com um leve desfoque. */
function Value({ children, id }: { children: React.ReactNode; id: React.Key }) {
  return (
    <span
      key={id}
      className="animate-fluid-in-sm font-mono text-xs text-muted-foreground tabular-nums motion-reduce:animate-none"
    >
      {children}
    </span>
  );
}

/* Cores: uma amostra grande passa pelos tokens do tema; os pontos mostram onde ela está. */
const SWATCHES = [
  { token: "primary", className: "bg-primary" },
  { token: "highlight", className: "bg-highlight" },
  { token: "success", className: "bg-success" },
  { token: "destructive", className: "bg-destructive" },
  { token: "foreground", className: "bg-foreground" },
  { token: "muted", className: "bg-muted-foreground" },
];

function Colors() {
  const { tick, playing, bind } = useTicker({ interval: 1100, length: SWATCHES.length });
  const active = playing ? tick : 0;
  const swatch = SWATCHES[active] ?? SWATCHES[0];
  return (
    <Stage bind={bind}>
      <span className="flex items-center gap-4">
        <span
          className={cn(
            "block size-16 rounded-surface shadow-md ring-1 ring-foreground/10 transition-[background-color,scale]",
            EASE,
            swatch?.className,
          )}
        />
        <span className="flex flex-col gap-2">
          <span className="flex gap-1.5">
            {SWATCHES.map((entry, index) => (
              <span
                key={entry.token}
                className={cn(
                  "size-2.5 rounded-full transition-[scale,opacity]",
                  EASE,
                  entry.className,
                  index === active ? "scale-125" : "opacity-40",
                )}
              />
            ))}
          </span>
          <Value id={swatch?.token ?? "primary"}>--{swatch?.token}</Value>
        </span>
      </span>
    </Stage>
  );
}

/* Tipografia: o peso percorre 300 → 800 e o tamanho vai e volta, com mola. */
const WEIGHTS = [300, 400, 500, 600, 700, 800];
const SIZES = [34, 44, 54, 44];

function Typography() {
  const { tick, playing, bind } = useTicker({
    interval: 650,
    length: SIZES.length * WEIGHTS.length,
  });
  const weight = playing ? (WEIGHTS[tick % WEIGHTS.length] ?? 600) : 600;
  const size = playing ? (SIZES[Math.floor(tick / WEIGHTS.length) % SIZES.length] ?? 48) : 48;
  return (
    <Stage bind={bind}>
      <span className="flex items-baseline gap-3 leading-none">
        <span
          className={cn("tracking-tight transition-[font-size,font-weight]", EASE)}
          style={{ fontWeight: weight, fontSize: size }}
        >
          Aa
        </span>
        <span className="flex flex-col gap-1">
          <span className="font-mono text-2xl text-muted-foreground">Aa</span>
          <Value id={weight}>{weight}</Value>
        </span>
      </span>
    </Stage>
  );
}

/* Raio: um cartão com campo e item dentro; o --radius vai e volta e os três acompanham. */
const RADII = [0, 4, 8, 12, 16];

function Radius() {
  const { tick, playing, bind } = useTicker({ interval: 900, length: (RADII.length - 1) * 2 });
  const radius = playing ? (RADII[pingPong(tick, 1, RADII.length)] ?? 10) : 10;
  return (
    <Stage bind={bind}>
      <span
        className="flex items-center gap-4"
        style={{ "--surface-radius": `${radius * 3.2}px` } as React.CSSProperties}
      >
        <span
          className={cn(
            "flex w-24 flex-col gap-1.5 rounded-surface bg-card p-2 shadow-sm ring-1 ring-foreground/10 transition-[border-radius]",
            EASE,
          )}
        >
          <span
            className={cn("block h-6 rounded-field bg-muted transition-[border-radius]", EASE)}
          />
          <span
            className={cn(
              "block h-4 w-2/3 rounded-item bg-primary transition-[border-radius]",
              EASE,
            )}
          />
        </span>
        <Value id={radius}>{radius * 3.2}px</Value>
      </span>
    </Stage>
  );
}

/* Sombras: um cartão sobe e desce de nível, e a sombra cresce com ele. */
const ELEVATION = [
  { name: "plano", className: "translate-y-0 shadow-none" },
  { name: "sm", className: "-translate-y-0.5 shadow-sm" },
  { name: "md", className: "-translate-y-1.5 shadow-md" },
  { name: "xl", className: "-translate-y-3 shadow-xl" },
];

function Shadows() {
  const { tick, playing, bind } = useTicker({ interval: 900, length: (ELEVATION.length - 1) * 2 });
  const level = ELEVATION[playing ? pingPong(tick, 1, ELEVATION.length) : 2] ?? ELEVATION[2];
  return (
    <Stage bind={bind}>
      <span className="flex items-center gap-4">
        <span
          className={cn(
            "flex h-14 w-20 flex-col justify-end gap-1 rounded-field bg-card p-2 ring-1 ring-foreground/5 transition-[translate,box-shadow] dark:bg-accent",
            EASE,
            level?.className,
          )}
        >
          <span className="block h-1.5 w-3/4 rounded-full bg-muted-foreground/40" />
          <span className="block h-1.5 w-1/2 rounded-full bg-muted-foreground/25" />
        </span>
        <Value id={level?.name ?? "md"}>{level?.name}</Value>
      </span>
    </Stage>
  );
}

/* Espaçamento: dois blocos se afastam e se aproximam; a cota mede o espaço entre eles. */
const GAPS = [4, 8, 12, 16, 24, 32];

function Spacing() {
  const { tick, playing, bind } = useTicker({ interval: 800, length: (GAPS.length - 1) * 2 });
  const gap = playing ? (GAPS[pingPong(tick, 1, GAPS.length)] ?? 16) : 16;
  return (
    <Stage bind={bind}>
      <span className="flex flex-col items-center gap-3">
        <span className={cn("flex items-center transition-[gap]", EASE)} style={{ gap }}>
          <span className="block size-10 rounded-field bg-muted-foreground/40" />
          <span className="relative block self-stretch" style={{ width: 0 }}>
            <span
              className={cn(
                "absolute top-1/2 h-px -translate-y-1/2 bg-primary transition-[width,left]",
                EASE,
              )}
              style={{ width: gap, left: -gap / 2 }}
            />
          </span>
          <span className="block size-10 rounded-field bg-primary" />
        </span>
        <Value id={gap}>gap {gap}px</Value>
      </span>
    </Stage>
  );
}

/* Movimento: a bolinha atravessa a trilha com a mola do kit e as linhas entram em seguida. */
function Motion() {
  const { tick, playing, bind } = useTicker({ interval: 1200, length: 1000 });
  const forward = !playing || tick % 2 === 0;
  return (
    <Stage bind={bind}>
      <span className="flex w-36 flex-col gap-3">
        <span className="relative block h-3 rounded-full bg-muted">
          <span
            className={cn(
              "absolute top-1/2 size-5 -translate-y-1/2 rounded-full bg-primary shadow-md transition-[left] duration-(--duration-fluid) ease-(--ease-fluid) motion-reduce:transition-none",
            )}
            style={{ left: forward ? "calc(100% - 1.25rem)" : 0 }}
          />
        </span>
        <span key={playing ? tick : "parado"} className="fluid-stagger flex flex-col gap-1.5">
          {[100, 72, 86].map((width) => (
            <span
              key={width}
              className="block h-2 animate-fluid-in-sm rounded-full bg-muted-foreground/40 motion-reduce:animate-none"
              style={{ width: `${width}%` }}
            />
          ))}
        </span>
      </span>
    </Stage>
  );
}

/* Iconografia: o ícone grande percorre os pesos do Phosphor; o nome do peso acompanha. */
const ICON_WEIGHTS = ["thin", "light", "regular", "bold", "fill", "duotone"] as const;
const ICONS = [HeartIcon, StarIcon, DiamondIcon];

function Icons() {
  const { tick, playing, bind } = useTicker({ interval: 700, length: ICON_WEIGHTS.length * 3 });
  const weight = playing ? (ICON_WEIGHTS[tick % ICON_WEIGHTS.length] ?? "regular") : "regular";
  const iconIndex = playing ? Math.floor(tick / ICON_WEIGHTS.length) % ICONS.length : 0;
  const Icon = ICONS[iconIndex] ?? HeartIcon;
  return (
    <Stage bind={bind}>
      <span className="flex items-center gap-4">
        <Icon
          key={iconIndex}
          weight={weight}
          className="size-14 animate-fluid-in-sm text-foreground motion-reduce:animate-none"
        />
        <Value id={weight}>{weight}</Value>
      </span>
    </Stage>
  );
}

/* Foco: o anel corre entre três controles, como a navegação por Tab, e assenta com mola. */
const FOCUS_ITEMS = ["w-16", "w-10", "w-12"];

function Focus() {
  const { tick, playing, bind } = useTicker({ interval: 900, length: FOCUS_ITEMS.length });
  const active = playing ? tick : 0;
  return (
    <Stage bind={bind}>
      <span className="flex flex-col items-center gap-3">
        <span className="flex items-center gap-2.5">
          {FOCUS_ITEMS.map((width, index) => (
            <span
              key={width}
              className={cn(
                "h-8 rounded-full bg-card ring-offset-2 ring-offset-muted transition-[box-shadow,scale]",
                EASE,
                width,
                active === index ? "scale-105 ring-3 ring-ring" : "ring-1 ring-foreground/10",
              )}
            />
          ))}
        </span>
        <Value id={active}>Tab {active + 1}/3</Value>
      </span>
    </Stage>
  );
}

/* Camadas: as três camadas trocam de lugar; a da frente sobe e ganha sombra. */
function Layers() {
  const { tick, playing, bind } = useTicker({ interval: 1000, length: 3 });
  const front = playing ? tick : 0;
  return (
    <Stage bind={bind}>
      <span className="flex items-center gap-5">
        <span className="relative block h-16 w-24">
          {[0, 1, 2].map((layer) => {
            const depth = (layer - front + 3) % 3; // 0 = frente
            return (
              <span
                key={layer}
                className={cn(
                  "absolute h-10 w-20 rounded-field ring-1 ring-foreground/10 transition-[top,left,box-shadow,opacity]",
                  EASE,
                  layer === 0 ? "bg-card" : layer === 1 ? "bg-muted" : "bg-primary/80",
                  depth === 0 && "shadow-lg",
                )}
                style={{
                  top: (2 - depth) * 10,
                  left: (2 - depth) * 8,
                  zIndex: 3 - depth,
                  opacity: 1 - depth * 0.2,
                }}
              />
            );
          })}
        </span>
        <Value id={front}>z-{30 - front * 10}</Value>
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
