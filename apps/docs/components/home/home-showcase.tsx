"use client";

import { TooltipProvider } from "@multiclubes/ui/components/tooltip";
import { cn } from "cn";
import * as React from "react";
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

function Panel({
  active,
  children,
  className,
}: {
  active: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden={!active}
      className={cn(
        "absolute inset-0 flex items-center justify-center p-8",
        active
          ? "animate-showcase-in"
          : "pointer-events-none opacity-0 blur-sm transition-[opacity,filter] duration-150 ease-out motion-reduce:transition-none",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Logo da Multiclubes que nasce do símbolo: o "m" entra sozinho no quadrado amarelo, como o
 * ícone, e a moldura se abre até mostrar o nome inteiro. O SVG é um só; a moldura recorta.
 */
function LogoReveal({ active, reduced }: { active: boolean; reduced: boolean }) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!active) {
      setOpen(false);
      return;
    }
    if (reduced) {
      setOpen(true);
      return;
    }
    const id = window.setTimeout(() => setOpen(true), 450);
    return () => window.clearTimeout(id);
  }, [active, reduced]);

  return (
    <div
      role="img"
      aria-label="Logo da Multiclubes"
      className={cn(
        "flex items-center justify-center rounded-[1.6rem] bg-(--icon-bg) p-6 text-(--icon-fg) shadow-lg [--logo-h:2rem] sm:rounded-[2.4rem] sm:p-10 sm:[--logo-h:3.25rem] dark:bg-(--icon-fg) dark:text-(--icon-bg)",
        active && "animate-fluid-in motion-reduce:animate-none",
      )}
      style={
        {
          "--icon-bg": BRAND_COLORS.yellow,
          "--icon-fg": BRAND_COLORS.blue,
        } as React.CSSProperties
      }
    >
      {/* 860.28 × 142.81 é o viewBox do logo; o símbolo ocupa os primeiros ~175. */}
      <div
        className="h-(--logo-h) overflow-hidden transition-[width] duration-(--duration-fluid) ease-(--ease-fluid) motion-reduce:transition-none"
        style={{
          width: open ? "calc(var(--logo-h) * 6.024)" : "calc(var(--logo-h) * 1.24)",
        }}
      >
        <LogoWordmark
          aria-hidden
          className="h-(--logo-h) w-[calc(var(--logo-h)*6.024)] max-w-none"
        />
      </div>
    </div>
  );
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

export function HomeShowcase() {
  const [step, setStep] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [reduced, setReduced] = React.useState(true);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const auto = !reduced;

  // Avança uma peça a cada 2,4 s; para com mouse ou foco no palco e para quem prefere menos
  // movimento (aí as peças ficam na primeira).
  React.useEffect(() => {
    if (paused || !auto) return;
    // O logo fica um pouco mais, para o símbolo ter tempo de abrir no nome.
    const id = window.setTimeout(
      () => setStep((c) => (c + 1) % STEPS.length),
      step === 2 ? 3200 : 2400,
    );
    return () => window.clearTimeout(id);
  }, [paused, auto, step]);

  const current = STEPS[step] ?? STEPS[0];

  return (
    <HomeSection
      n={3}
      id="Multiclubes"
      eyebrow="Branding & Produto"
      variant="aside"
      title="Uma identidade em todas as interfaces."
      description="Um sistema único para construir experiências consistentes, preservar a identidade da marca e facilitar a evolução dos produtos."
    >
      <TooltipProvider>
        {/* biome-ignore lint/a11y/noStaticElementInteractions: só pausa a troca automática */}
        <div
          className="grid min-w-0 gap-4"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <Reveal delay={120}>
            <div
              aria-live={auto && !paused ? "off" : "polite"}
              className="relative mx-auto aspect-square w-full max-w-lg overflow-hidden"
            >
              <Panel active={step === 0}>
                {/* Ícone do app (o favicon): fundo amarelo e "m" azul no claro; no escuro, as
                  cores invertidas, como no Mosaic Loader. */}
                <div
                  role="img"
                  aria-label="Ícone da Multiclubes"
                  className={cn(
                    "flex size-36 items-center justify-center rounded-[22%] bg-(--icon-bg) text-(--icon-fg) shadow-lg sm:size-44 dark:bg-(--icon-fg) dark:text-(--icon-bg)",
                    step === 0 && "animate-fluid-in motion-reduce:animate-none",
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
              </Panel>

              <Panel active={step === 1}>
                <TypeSpecimen active={step === 1} />
              </Panel>

              <Panel active={step === 2}>
                <LogoReveal active={step === 2} reduced={reduced} />
              </Panel>

              <Panel active={step === 3}>
                <div className="flex w-full flex-col gap-6">
                  <div className="flex justify-center gap-4">
                    <HexSwatch
                      name="Azul"
                      className={cn(
                        "size-16 rounded-full",
                        step === 3 && "animate-fluid-in motion-reduce:animate-none",
                      )}
                      style={{ backgroundColor: BRAND_COLORS.blue, ["--fluid-index" as string]: 0 }}
                    />
                    <HexSwatch
                      name="Amarelo"
                      className={cn(
                        "size-16 rounded-full",
                        step === 3 && "animate-fluid-in motion-reduce:animate-none",
                      )}
                      style={{
                        backgroundColor: BRAND_COLORS.yellow,
                        ["--fluid-index" as string]: 2,
                      }}
                    />
                  </div>
                  <ul className="grid grid-cols-5 gap-3">
                    {TOKENS.map((t, i) => (
                      <li key={t.name} className="flex flex-col gap-2">
                        <HexSwatch
                          name={`--${t.name}`}
                          style={{
                            backgroundColor: step === 3 ? undefined : t.from,
                            transitionDelay: step === 3 ? `${300 + i * 90}ms` : "0ms",
                          }}
                          className={cn(
                            "block aspect-square rounded-xl transition-[background-color,transform] duration-700 motion-reduce:transition-none",
                            step === 3 && t.className,
                            step === 3 ? "scale-100" : "scale-75",
                          )}
                        />
                        <span className="truncate text-center font-mono text-xs text-muted-foreground">
                          {t.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Panel>

              <Panel active={step === 4}>
                <MiniLogin active={step === 4} />
              </Panel>
            </div>
          </Reveal>
          <div className="flex flex-col items-center gap-2 text-center">
            <p
              key={current.label}
              className="animate-fluid-in-sm text-sm motion-reduce:animate-none"
            >
              <span className="font-medium">{current.label}</span>
              <span className="text-muted-foreground"> · {current.hint}</span>
            </p>
            <span aria-hidden className="flex gap-1.5">
              {STEPS.map((s, i) => (
                <span
                  key={s.label}
                  className={cn(
                    "h-1.5 rounded-full transition-[width,background-color] duration-(--duration-fluid-fast) ease-(--ease-out-fluid) motion-reduce:transition-none",
                    i === step ? "w-5 bg-foreground" : "w-1.5 bg-foreground/20",
                  )}
                />
              ))}
            </span>
          </div>
        </div>
      </TooltipProvider>
    </HomeSection>
  );
}
