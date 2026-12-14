"use client";

import { TooltipProvider } from "@multiclubes/ui/components/tooltip";
import { cn } from "cn";
import type * as React from "react";
import { BRAND_COLORS, LogoMark, LogoWordmark } from "@/components/logo";
import { HexSwatch } from "./hex-swatch";
import { HomeSection } from "./home-section";
import { Reveal } from "./reveal";
import { TypeSpecimen } from "./type-specimen";

const STEPS = [
  { label: "Ícone", hint: "O ícone do app, nas cores da marca." },
  { label: "Tipografia", hint: "Uma família, com alturas e linhas de base definidas." },
  { label: "Logo", hint: "Símbolo e nome juntos, sempre na mesma proporção." },
  { label: "Cores", hint: "As cores da marca viram tokens de tema." },
  { label: "Componente", hint: "Um componente real do kit: o login, em miniatura." },
] as const;

const TOKENS = [
  { name: "primary", className: "bg-primary", from: BRAND_COLORS.blue },
  { name: "highlight", className: "bg-highlight", from: BRAND_COLORS.yellow },
  { name: "secondary", className: "bg-secondary", from: BRAND_COLORS.blue },
  { name: "muted", className: "bg-muted", from: BRAND_COLORS.yellow },
  { name: "accent", className: "bg-accent", from: BRAND_COLORS.blue },
];

/** Entrada escalonada de um elemento interno: reinicia a cada vez que o painel fica ativo. */
function enter(
  active: boolean,
  i: number,
  kind: "animate-fluid-in" | "animate-fluid-in-sm" = "animate-fluid-in-sm",
) {
  return {
    className: active ? `${kind} motion-reduce:animate-none` : undefined,
    style: { "--fluid-index": i } as React.CSSProperties,
  };
}

/** Login do kit em miniatura (versão compacta do bloco login-01). */
function MiniLogin({ active }: { active: boolean }) {
  const e = (i: number) => enter(active, i);
  return (
    <div
      className={cn(
        "flex w-full max-w-72 flex-col gap-4 rounded-xl bg-card p-5 text-card-foreground shadow-lg ring-1 ring-foreground/5",
        active && "animate-fluid-in motion-reduce:animate-none",
      )}
    >
      <div style={e(3).style} className={e(3).className}>
        <LogoWordmark className="h-5 w-auto self-start text-foreground" />
      </div>
      <div className="flex flex-col gap-0.5">
        <h3
          style={e(5).style}
          className={cn("text-base font-semibold tracking-tight", e(5).className)}
        >
          Bem-vindo de volta
        </h3>
        <p style={e(6).style} className={cn("text-xs text-muted-foreground", e(6).className)}>
          Entre com sua conta para continuar.
        </p>
      </div>
    </div>
  );
}

/** Uma das cinco peças da identidade, num cartão com o nome embaixo. */
function Tile({
  label,
  hint,
  className,
  children,
}: {
  label: string;
  hint: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <figure
      className={cn(
        "flex min-w-0 flex-col overflow-hidden rounded-surface bg-muted/40 ring-1 ring-foreground/5",
        className,
      )}
    >
      <div className="relative flex h-56 items-center justify-center overflow-hidden p-6 [&>*]:max-h-full">
        {children}
      </div>
      <figcaption className="flex flex-col gap-0.5 px-5 pb-4">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-xs text-muted-foreground">{hint}</span>
      </figcaption>
    </figure>
  );
}

export function HomeShowcase() {
  return (
    <HomeSection
      n={4}
      id="Multiclubes"
      eyebrow="Branding & Produto"
      variant="aside"
      title="Uma identidade em todas as interfaces."
      description="Um sistema único para construir experiências consistentes, preservar a identidade da marca e facilitar a evolução dos produtos."
    >
      <TooltipProvider>
        <Reveal delay={120} className="grid gap-3 sm:grid-cols-2">
          <Tile label={STEPS[0].label} hint={STEPS[0].hint}>
            {/* Ícone do app (o favicon): fundo amarelo e "m" azul no claro; no escuro, as
                  cores invertidas, como no Mosaic Loader. */}
            <div
              role="img"
              aria-label="Ícone da Multiclubes"
              className={cn(
                "flex size-28 items-center justify-center rounded-[22%] bg-(--icon-bg) text-(--icon-fg) shadow-lg dark:bg-(--icon-fg) dark:text-(--icon-bg)",
                "animate-fluid-in motion-reduce:animate-none",
              )}
              style={
                {
                  "--icon-bg": BRAND_COLORS.yellow,
                  "--icon-fg": BRAND_COLORS.blue,
                } as React.CSSProperties
              }
            >
              <LogoMark className="h-auto w-[64%]" />
            </div>
          </Tile>
          <Tile label={STEPS[1].label} hint={STEPS[1].hint}>
            <TypeSpecimen active />
          </Tile>
          <Tile label={STEPS[2].label} hint={STEPS[2].hint} className="sm:col-span-2">
            {/* Mesma moldura e mesmas cores do ícone: amarelo com azul no claro,
                    invertido no escuro. O raio em px é o do ícone (22% de 144/176px). */}
            <div
              role="img"
              aria-label="Logo da Multiclubes"
              className={cn(
                "flex w-full max-w-md items-center justify-center rounded-[2rem] bg-(--icon-bg) px-10 py-8 text-(--icon-fg) shadow-lg dark:bg-(--icon-fg) dark:text-(--icon-bg)",
                "animate-fluid-in motion-reduce:animate-none",
              )}
              style={
                {
                  "--icon-bg": BRAND_COLORS.yellow,
                  "--icon-fg": BRAND_COLORS.blue,
                } as React.CSSProperties
              }
            >
              <LogoWordmark className="h-auto w-full" />
            </div>
          </Tile>
          <Tile label={STEPS[3].label} hint={STEPS[3].hint}>
            <div className="flex w-full flex-col gap-4">
              <div className="flex justify-center gap-4">
                <HexSwatch
                  name="Azul"
                  className={cn(
                    "size-10 rounded-full",
                    "animate-fluid-in motion-reduce:animate-none",
                  )}
                  style={{ backgroundColor: BRAND_COLORS.blue, ["--fluid-index" as string]: 0 }}
                />
                <HexSwatch
                  name="Amarelo"
                  className={cn(
                    "size-10 rounded-full",
                    "animate-fluid-in motion-reduce:animate-none",
                  )}
                  style={{
                    backgroundColor: BRAND_COLORS.yellow,
                    ["--fluid-index" as string]: 2,
                  }}
                />
              </div>
              <ul className="grid grid-cols-5 gap-2">
                {TOKENS.map((t, i) => (
                  <li key={t.name} className="flex flex-col gap-2">
                    <HexSwatch
                      name={`--${t.name}`}
                      style={{
                        transitionDelay: `${300 + i * 90}ms`,
                      }}
                      className={cn(
                        "block aspect-square rounded-xl transition-[background-color,transform] duration-700 motion-reduce:transition-none",
                        t.className,
                      )}
                    />
                    <span className="truncate text-center font-mono text-xs text-muted-foreground">
                      {t.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Tile>
          <Tile label={STEPS[4].label} hint={STEPS[4].hint}>
            <MiniLogin active />
          </Tile>
        </Reveal>
      </TooltipProvider>
    </HomeSection>
  );
}
