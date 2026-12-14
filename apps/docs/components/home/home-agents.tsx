"use client";

import {
  AsteriskIcon,
  CheckIcon,
  CodeIcon,
  CubeIcon,
  DropboxLogoIcon,
  FigmaLogoIcon,
  FileTsxIcon,
  FolderSimpleIcon,
  GithubLogoIcon,
  GoogleDriveLogoIcon,
  KanbanIcon,
  NotionLogoIcon,
  OpenAiLogoIcon,
  RobotIcon,
  SlackLogoIcon,
  SparkleIcon,
  TerminalWindowIcon,
  TimerIcon,
} from "@phosphor-icons/react";
import { cn } from "cn";
import { useTheme } from "next-themes";
import * as React from "react";
import { LogoMark, MosaicoMark } from "@/components/logo";
import { HomeSection } from "./home-section";
import { Reveal } from "./reveal";
import { useOnScreen, useReducedMotion } from "./showcase-kit";

/**
 * Linha do tempo em laço: devolve o passo atual de uma sequência de instantes (ms), recomeçando
 * a cada `total` ms. Pausa fora da tela; com movimento reduzido fica no último passo.
 */
function useTimeline(steps: number[], total: number) {
  const reduced = useReducedMotion();
  const [element, setElement] = React.useState<HTMLElement | null>(null);
  const onScreen = useOnScreen(element);
  const [step, setStep] = React.useState(0);
  const last = steps.length - 1;

  React.useEffect(() => {
    if (reduced || !onScreen) return;
    let timers: number[] = [];
    const run = () => {
      setStep(0);
      timers = steps.map((at, i) => window.setTimeout(() => setStep(i), at));
      timers.push(window.setTimeout(run, total));
    };
    run();
    return () => {
      for (const id of timers) window.clearTimeout(id);
    };
  }, [reduced, onScreen, steps, total]);

  return { ref: setElement, step: reduced ? last : step };
}

/** Cartão do bento: palco em cima, título e texto embaixo. */
function BentoCard({
  title,
  description,
  wide,
  children,
  delay,
}: {
  title: string;
  description: string;
  wide?: boolean;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className={cn("flex min-w-0", wide && "md:col-span-2")}>
      <article className="relative flex min-h-[25rem] w-full flex-col overflow-hidden rounded-surface bg-surface ring-1 ring-border/60 ring-inset">
        <div aria-hidden className="relative min-h-64 flex-1 overflow-hidden">
          {children}
        </div>
        <h3 className="px-7 pt-5 text-[0.9375rem] leading-snug font-medium tracking-tight">
          {title}
        </h3>
        <p className="px-7 pt-1 pb-6 text-sm text-pretty text-muted-foreground">{description}</p>
      </article>
    </Reveal>
  );
}

/** Janela do palco: painel com borda suave e sombra em camadas. */
const WINDOW =
  "absolute overflow-hidden rounded-2xl border border-border/40 bg-background text-left text-[0.8125rem] leading-5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_8px_24px_-6px_rgb(0_0_0/0.08),0_24px_56px_-12px_rgb(0_0_0/0.08)]";

/** Sombra de cartão pequeno dentro das janelas. */
const TILE = "bg-card shadow-[0_0_0_0.5px_var(--border),0_1px_2px_rgb(0_0_0/0.04)]";

/** Máscara que some à direita e embaixo. */
const FADE_RB =
  "[mask-image:linear-gradient(90deg,#000_74%,transparent),linear-gradient(#000_76%,transparent)] [mask-composite:intersect]";

/** Esqueleto de texto. */
function Sk({ className }: { className?: string }) {
  return <span className={cn("block h-2 rounded-full bg-muted", className)} />;
}

/* 1. O agente acha a peça certa ------------------------------------------------------------- */

const STEPS = [
  "Criar o espaço do clube",
  "Convidar a equipe",
  "Conectar o financeiro",
  "Publicar o primeiro relatório",
];

const TIME_PARTS = [
  { label: "Trabalhando", time: "11h 28min", pct: "34%", tone: "bg-primary" },
  { label: "Ferramentas", time: "9h 12min", pct: "27%", tone: "bg-primary/55" },
  { label: "Esperando você", time: "8h 41min", pct: "26%", tone: "bg-highlight" },
  { label: "Parado", time: "4h 39min", pct: "14%", tone: "bg-foreground/15" },
];

// 40 tiques da semana, distribuídos pelas quatro partes (proporção das porcentagens).
const TICKS = Array.from({ length: 40 }, (_, i) => (i < 14 ? 0 : i < 25 ? 1 : i < 35 ? 2 : 3));

/** Passos: 0 instalando, 1 a peça pousa, 2 e 3 marcam etapas, 4 o agente responde. */
const AGENT_STEPS = [0, 1500, 2400, 3100, 3900];

function AgentStage() {
  const { ref, step } = useTimeline(AGENT_STEPS, 9000);
  const landed = step >= 1;
  const done = step >= 4;
  const checked = step >= 3 ? 2 : step >= 2 ? 1 : 0;

  return (
    <div ref={ref} className={cn("bento-motion absolute inset-0", FADE_RB)}>
      <div className={cn(WINDOW, "top-7 left-8 grid h-[28.75rem] grid-cols-[16.75rem_51.25rem]")}>
        {/* Conversa */}
        <div className="flex min-w-0 flex-col bg-card shadow-[inset_-0.5px_0_0_var(--border)]">
          <div className="flex h-10 items-center gap-2 px-4 shadow-[inset_0_-0.5px_0_var(--border)]">
            <MosaicoMark className={cn("size-4 text-primary", !done && "animate-pulse")} />
            <b className="font-medium">Mosaico</b>
          </div>
          <div className="flex flex-col gap-3 p-4">
            <p className="ml-auto max-w-[12.5rem] rounded-field bg-muted px-3 py-2">
              Adicione um checklist de boas-vindas ao painel
            </p>
            {done ? (
              <div
                key="done"
                className="flex animate-[bento-row-in_0.5s_var(--ease-out-fluid)_both] flex-col gap-1"
              >
                <p className="text-xs text-muted-foreground">Usou 3 ferramentas</p>
                <p className="text-pretty">
                  Adicionei o <strong className="font-semibold">Progress</strong> acima dos
                  gráficos. Ele segue o seu tema.
                </p>
              </div>
            ) : (
              <p key="busy" className="bento-shine-text text-xs font-medium">
                Instalando o progress…
              </p>
            )}
          </div>
        </div>
        {/* Painel */}
        <div className="flex min-w-0 flex-col">
          <div className="flex h-10 items-center gap-1.5 px-4 text-muted-foreground shadow-[inset_0_-0.5px_0_var(--border)]">
            <LogoMark className="h-3 w-auto text-foreground" />
            Multiclubes <span>/</span> <span className="font-medium text-foreground">Painel</span>
          </div>
          <div className="grid grid-cols-[15.75rem_22.5rem] items-start gap-3.5 p-[1.125rem]">
            <div className="grid [&>*]:[grid-area:1/1]">
              <div
                className={cn(
                  "grid min-h-[13.25rem] content-start gap-3 rounded-xl px-3.5 py-4 transition-opacity duration-300",
                  TILE,
                  landed && "opacity-0",
                )}
              >
                <Sk className="h-3.5 w-1/2" />
                <Sk className="h-1 w-full" />
                {STEPS.map((label) => (
                  <span key={label} className="flex items-center gap-2.5">
                    <i className="size-4 shrink-0 rounded-full bg-muted" />
                    <Sk className="w-2/3" />
                  </span>
                ))}
              </div>
              {landed ? (
                <div
                  className={cn(
                    "relative animate-[bento-land_0.46s_var(--ease-out-fluid)_both] rounded-xl outline-[1.5px] outline-offset-[3px] outline-transparent transition-[outline-color] duration-300 outline-solid",
                    !done && "outline-primary/70",
                  )}
                >
                  <span
                    className={cn(
                      "absolute bottom-[calc(100%+4.5px)] -left-[4.5px] z-10 rounded-sm rounded-bl-none bg-primary/80 px-1.5 text-xs leading-4 font-medium text-primary-foreground transition-opacity duration-300",
                      done && "opacity-0",
                    )}
                  >
                    Progress
                  </span>
                  <div className={cn("rounded-xl px-1.5 pt-3.5 pb-1.5", TILE)}>
                    <div className="flex items-baseline justify-between px-2.5">
                      <span className="font-medium">Primeiros passos</span>
                      <span className="text-xs text-muted-foreground tabular-nums">
                        <span
                          key={checked}
                          className="inline-block animate-[bento-roll_0.56s_var(--ease-out-fluid)] text-foreground"
                        >
                          {checked}
                        </span>
                        /4
                      </span>
                    </div>
                    <div className="relative mx-2.5 mt-2.5 mb-2 h-1 overflow-hidden rounded-full bg-muted">
                      <div
                        style={{ scale: `${checked / 4} 1` }}
                        className="absolute inset-0 origin-left rounded-full bg-primary/80 transition-[scale] duration-1000 ease-(--ease-out-fluid)"
                      />
                    </div>
                    <ul>
                      {STEPS.map((label, i) => {
                        const on = i < checked;
                        return (
                          <li
                            key={label}
                            style={{ animationDelay: `${i * 60}ms` }}
                            className="flex animate-[bento-row-in_0.64s_var(--ease-out-fluid)_both] items-center gap-2.5 rounded-md px-2.5 py-1.5"
                          >
                            <span
                              className={cn(
                                "flex size-4 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
                                on
                                  ? "animate-[bento-pop_0.56s_var(--ease-out-fluid)] bg-primary/80 text-primary-foreground"
                                  : "ring-1 ring-foreground/20 ring-inset",
                              )}
                            >
                              {on ? <CheckIcon weight="bold" className="size-2.5" /> : null}
                            </span>
                            <span
                              className={cn(
                                "truncate bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_60%] bg-no-repeat transition-[background-size,color] duration-500",
                                on && "bg-[length:100%_1px] text-muted-foreground",
                              )}
                            >
                              {label}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              ) : null}
            </div>
            {/* Tempo dos agentes */}
            <div className="grid gap-0.5 rounded-xl bg-foreground/[0.02] p-0.5 shadow-[inset_0_0_0_0.5px_var(--border)]">
              <div className="flex h-12 items-center gap-2.5 px-3">
                <span className="grid size-7 place-items-center rounded-lg bg-card text-primary shadow-sm">
                  <TimerIcon weight="fill" className="size-4" />
                </span>
                <span className="font-medium">Tempo dos agentes na semana</span>
              </div>
              <div
                className={cn(
                  "grid h-[9.375rem] content-center gap-3 rounded-[0.625rem] px-[1.125rem]",
                  TILE,
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg font-medium tabular-nums">34h 00min</span>
                  <span className="ml-auto flex gap-3 text-xs text-muted-foreground">
                    {TIME_PARTS.slice(0, 2).map((part) => (
                      <span key={part.label} className="inline-flex items-center gap-1.5">
                        <i className={cn("size-2 rounded-[2px]", part.tone)} />
                        {part.label}
                      </span>
                    ))}
                  </span>
                </div>
                <div className="grid h-5 grid-cols-[repeat(40,minmax(0,1fr))] gap-0.5">
                  {TICKS.map((part, i) => (
                    <span
                      // biome-ignore lint/suspicious/noArrayIndexKey: desenho fixo
                      key={i}
                      style={{ animationDelay: `${i * 18}ms` }}
                      className={cn(
                        "origin-bottom animate-[bento-grow_0.42s_var(--ease-out-fluid)_both] rounded-[1.5px]",
                        TIME_PARTS[part]?.tone,
                      )}
                    />
                  ))}
                </div>
                <ul className="grid grid-flow-col gap-3">
                  {TIME_PARTS.map((part) => (
                    <li key={part.label} className="relative grid pl-2.5 text-xs">
                      <i
                        className={cn(
                          "absolute inset-y-0.5 left-0 w-[1.5px] rounded-full",
                          part.tone,
                        )}
                      />
                      <span className="font-medium tabular-nums">{part.time}</span>
                      <span className="text-muted-foreground tabular-nums">{part.pct}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-span-full grid grid-cols-[15.75rem_14.25rem_14.25rem] gap-3.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className={cn("grid gap-3 rounded-xl p-3.5", TILE)}>
                  <Sk className="h-1 w-1/3" />
                  <Sk className="h-3.5 w-1/2" />
                  <Sk className="w-3/4" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. Uma linha, em qualquer agente ---------------------------------------------------------- */

// Ícones do próprio kit (Phosphor) representando os agentes: OpenAI, asterisco, GitHub,
// código, cubo e brilho.
const ORBIT = [
  { Icon: OpenAiLogoIcon, t: 15, d: 0, r: 92, back: false },
  { Icon: AsteriskIcon, t: 15, d: -5, r: 92, back: false },
  { Icon: GithubLogoIcon, t: 15, d: -10, r: 92, back: false },
  { Icon: CodeIcon, t: 22, d: 0, r: 150, back: true },
  { Icon: CubeIcon, t: 22, d: -22 / 3, r: 150, back: true },
  { Icon: SparkleIcon, t: 22, d: (-22 * 2) / 3, r: 150, back: true },
];

const CENTER = "absolute top-[82%] left-1/2";

function OrbitStage() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 [mask-image:linear-gradient(#000_72%,transparent)]">
        {[206, 150, 92].map((r) => (
          <div
            key={r}
            style={{ width: r * 2, height: r * 2, margin: `${-r}px 0 0 ${-r}px` }}
            className={cn(
              CENTER,
              "rounded-full bg-linear-to-b from-foreground/[0.06] to-surface to-30% shadow-[inset_0_1px_0_var(--card),0_0_0_0.5px_rgb(0_0_0/0.04),0_-2px_6px_rgb(0_0_0/0.03)]",
            )}
          />
        ))}
      </div>
      {ORBIT.map(({ Icon, t, d, r, back }) => (
        <div
          key={`${r}-${d}`}
          data-back={back ? "" : undefined}
          style={{ "--t": `${t}s`, "--d": `${d}s` } as React.CSSProperties}
          className={cn(CENTER, "bento-orbit-path size-0")}
        >
          <span
            style={{ margin: `-19px 0 0 ${r - 19}px` }}
            className="bento-orbit-logo grid size-[38px] place-items-center rounded-full bg-card text-foreground shadow-[0_0_0_0.5px_var(--border),0_1px_2px_rgb(0_0_0/0.06),0_6px_14px_-4px_rgb(0_0_0/0.12)]"
          >
            <Icon weight="fill" className="size-[18px]" />
          </span>
        </div>
      ))}
      <span
        className={cn(
          CENTER,
          "-mt-7 -ml-7 grid size-14 place-items-center rounded-full bg-linear-to-b from-[oklch(0.56_0.2_263)] to-[oklch(0.44_0.213_263)] text-white shadow-[inset_0_1px_rgb(255_255_255/0.3),0_2px_4px_rgb(5_64_197/0.25),0_10px_28px_-6px_rgb(5_64_197/0.45)]",
        )}
      >
        <MosaicoMark className="size-6" />
      </span>
    </div>
  );
}

/* 3. Um comando, um arquivo ----------------------------------------------------------------- */

/** Passos: 0 terminal vazio, 1 digita, 2 arquivo criado, 3 arquivo aberto. */
const IDE_STEPS = [0, 700, 2100, 2800];

function FileStage() {
  const { ref, step } = useTimeline(IDE_STEPS, 6500);
  const typed = step >= 1;
  const created = step >= 2;
  const open = step >= 3;
  const row = "flex h-7 items-center gap-2 rounded-md pr-2 whitespace-nowrap text-muted-foreground";

  return (
    <div ref={ref} className={cn("bento-motion absolute inset-0", FADE_RB)}>
      <div className={cn(WINDOW, "top-7 left-7 grid h-[26.25rem] grid-cols-[10.75rem_27.5rem]")}>
        <div className="min-w-0 bg-card shadow-[inset_-0.5px_0_0_var(--border)]">
          <div className="flex h-10 items-center px-3 shadow-[inset_0_-0.5px_0_var(--border)]">
            <Sk className="w-14" />
          </div>
          <div className="grid px-2 py-2.5">
            <span className={row}>
              <FolderSimpleIcon className="size-4 shrink-0" /> <Sk className="w-16" />
            </span>
            <span className={row}>
              <FolderSimpleIcon className="size-4 shrink-0" /> <Sk className="w-20" />
            </span>
            <span className={cn(row, "pl-4")}>
              <FileTsxIcon className="size-4 shrink-0" /> <Sk className="w-14" />
            </span>
            <span className={cn(row, "pl-4")}>
              <FileTsxIcon className="size-4 shrink-0" /> <Sk className="w-12" />
            </span>
            {created ? (
              <span
                className={cn(
                  row,
                  "animate-[bento-in_0.42s_var(--ease-out-fluid)_both] pl-4 text-foreground transition-colors duration-200",
                  open && "bg-muted",
                )}
              >
                <FileTsxIcon className="size-4 shrink-0 text-muted-foreground" /> file-card.tsx
                <em className="ms-auto rounded-sm bg-primary/10 px-1.5 text-xs leading-4 font-medium text-primary not-italic">
                  Novo
                </em>
              </span>
            ) : null}
            <span className={row}>
              <FolderSimpleIcon className="size-4 shrink-0" /> <Sk className="w-12" />
            </span>
          </div>
        </div>
        <div className="flex min-w-0 flex-col">
          <div className="h-10 shadow-[inset_0_-0.5px_0_var(--border)]" />
          <div className="grid p-3.5 [&>*]:[grid-area:1/1]">
            {/* Terminal */}
            <div
              className={cn(
                "self-start overflow-hidden rounded-xl transition-[opacity,translate] duration-200",
                TILE,
                open ? "translate-y-1 opacity-0" : "opacity-100",
              )}
            >
              <div className="flex h-9 items-center gap-2 px-3.5 text-xs text-muted-foreground shadow-[inset_0_-0.5px_0_var(--border)]">
                <TerminalWindowIcon className="size-4" /> Terminal
              </div>
              <div className="grid gap-1 px-3.5 py-3 font-mono text-xs">
                <span className="flex gap-1.5 whitespace-nowrap">
                  <b className="font-medium text-muted-foreground">$</b>
                  <span
                    className={cn(
                      "overflow-hidden border-r-[1.5px] border-foreground transition-[max-width] duration-[1300ms] ease-[steps(28)]",
                      typed ? "max-w-[28ch]" : "max-w-0",
                    )}
                  >
                    npx shadcn add mosaico/file-card
                  </span>
                </span>
                <span
                  className={cn(
                    "text-success transition-opacity duration-300",
                    created ? "opacity-100" : "opacity-0",
                  )}
                >
                  ✔ 1 arquivo criado
                </span>
              </div>
            </div>
            {/* Arquivo */}
            <div
              className={cn(
                "self-start overflow-hidden rounded-xl",
                TILE,
                open
                  ? "translate-y-0 opacity-100 transition-[opacity,translate] delay-200 duration-[360ms] ease-(--ease-out-fluid)"
                  : "translate-y-1 opacity-0 transition-[opacity,translate] duration-200",
              )}
            >
              <div className="flex h-9 items-center px-3.5 text-xs text-muted-foreground shadow-[inset_0_-0.5px_0_var(--border)]">
                file-card.tsx
              </div>
              <div className="grid pt-2.5 pb-3">
                {[36, 0, 58, 72, 46, 0, 64, 40, 52].map((w, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: desenho fixo
                  <span key={i} className="flex h-5 items-center pr-3.5">
                    <span className="w-9 shrink-0 pr-3 text-right font-mono text-xs text-muted-foreground/70">
                      {i + 1}
                    </span>
                    {w ? (
                      <span
                        style={{
                          width: `${w}%`,
                          marginLeft: i > 2 && i < 8 ? 16 : 0,
                          transitionDelay: `${i * 30}ms`,
                        }}
                        className={cn(
                          "h-2 rounded-full bg-muted transition-[clip-path] duration-[420ms] ease-(--ease-out-fluid)",
                          open
                            ? "[clip-path:inset(0_round_4px)]"
                            : "[clip-path:inset(0_100%_0_0_round_4px)]",
                        )}
                      />
                    ) : null}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4. Seu para ajustar ----------------------------------------------------------------------- */

const SWATCHES = [
  { hex: "#0540C5", value: "oklch(0.44 0.213 263)" },
  { hex: "#6D3FD9", value: "oklch(0.5 0.22 295)" },
  { hex: "#D6246E", value: "oklch(0.58 0.22 0)" },
  { hex: "#E07A1F", value: "oklch(0.68 0.18 50)" },
  { hex: "#13B3A0", value: "oklch(0.68 0.13 180)" },
];

// Estados do laço: o que está selecionado, a cor e o raio. Os botões do kit são sempre
// pílula, então o raio muda o cartão; no botão, muda a cor.
const TWEAKS = [
  { select: "card", color: 0, radius: 14, control: "radius" },
  { select: "card", color: 0, radius: 24, control: "radius" },
  { select: "save", color: 4, radius: 24, control: "color" },
  { select: "save", color: 2, radius: 24, control: "color" },
  { select: "card", color: 2, radius: 8, control: "radius" },
  { select: "save", color: 0, radius: 8, control: "color" },
] as const;

const TWEAK_MS = 1700;
const TWEAK_STEPS = TWEAKS.map((_, i) => i * TWEAK_MS);

const HANDLES = [
  "-top-[5px] -left-[5px]",
  "-top-[5px] -right-[5px]",
  "-right-[5px] -bottom-[5px]",
  "-bottom-[5px] -left-[5px]",
];

/** Moldura de seleção de editor, com etiquetas e alças. */
function Selection({ tags }: { tags: string[] }) {
  return (
    <span className="pointer-events-none absolute -inset-[3px] animate-[bento-select_0.32s_var(--ease-out-fluid)_both] shadow-[inset_0_0_0_1px_var(--primary)]">
      <span className="absolute bottom-[calc(100%+6px)] -left-[3.5px] flex gap-[3px]">
        {tags.map((tag) => (
          <span
            key={tag}
            className="h-4 animate-[bento-value_0.3s_var(--ease-out-fluid)_both] rounded-[3px] bg-primary px-1.5 text-xs leading-4 font-medium whitespace-nowrap text-primary-foreground"
          >
            {tag}
          </span>
        ))}
      </span>
      {HANDLES.map((pos) => (
        <span key={pos} className={cn("absolute size-[5px] border border-primary bg-white", pos)} />
      ))}
    </span>
  );
}

function TweakStage() {
  const { ref, step } = useTimeline(TWEAK_STEPS, TWEAKS.length * TWEAK_MS);
  const state = TWEAKS[step] ?? TWEAKS[0];
  const swatch = SWATCHES[state.color] ?? SWATCHES[0];
  const pct = `${((state.radius - 4) / 24) * 100}%`;

  return (
    <div
      ref={ref}
      style={{ "--primary": swatch?.value } as React.CSSProperties}
      className="bento-motion absolute inset-0 overflow-hidden [mask-image:linear-gradient(90deg,#000_72%,transparent),linear-gradient(transparent,#000_38%)] [mask-composite:intersect]"
    >
      <div className="absolute bottom-5 left-7 w-[28.75rem] overflow-hidden rounded-[0.875rem] border border-border/40 bg-card text-left text-[0.8125rem] leading-5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_8px_24px_-6px_rgb(0_0_0/0.08)]">
        <div
          style={{ borderRadius: state.radius }}
          className="relative m-1.5 grid gap-1 bg-surface px-4 pt-4 pb-3.5 transition-[border-radius] duration-[420ms] ease-(--ease-out-fluid)"
        >
          {state.select === "card" ? (
            <Selection key={`c-${state.radius}`} tags={["Card", `Raio ${state.radius}`]} />
          ) : null}
          <Sk className="mb-2 h-3.5 w-2/5" />
          {[true, false, true].map((on, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: desenho fixo
            <span key={i} className="flex h-7 items-center gap-2.5">
              <span
                className={cn(
                  "flex h-4 w-7 items-center rounded-full p-0.5 transition-colors duration-[400ms]",
                  on ? "justify-end bg-primary" : "bg-input",
                )}
              >
                <span className="size-3 rounded-full bg-white shadow-sm" />
              </span>
              <Sk className="w-28" />
            </span>
          ))}
          <span className="mt-2.5 mb-7 block h-1.5 overflow-hidden rounded-full bg-muted">
            <i className="block h-full w-[64%] rounded-full bg-primary transition-colors duration-[400ms]" />
          </span>
          <span className="flex gap-2">
            <span className="relative inline-flex">
              <span className="inline-flex h-8 items-center rounded-full bg-primary px-4 text-xs font-medium text-white transition-colors duration-[400ms]">
                Salvar
              </span>
              {state.select === "save" ? (
                <Selection key={`s-${state.color}`} tags={["Button", swatch?.hex ?? ""]} />
              ) : null}
            </span>
            <span className="inline-flex h-8 items-center rounded-full px-4 text-xs font-medium ring-1 ring-border">
              Cancelar
            </span>
          </span>
        </div>
        <div
          className={cn(
            "mx-1.5 flex h-9 items-center gap-3 rounded-lg px-2.5 text-xs transition-colors duration-200",
            state.control === "color" && "bg-muted",
          )}
        >
          <span className="w-14 shrink-0 font-medium">Primária</span>
          <span className="flex gap-[7px]">
            {SWATCHES.map((s, i) => (
              <i
                key={s.hex}
                style={{ backgroundColor: s.value, color: s.value }}
                className={cn(
                  "size-3 rounded-full shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.12)] transition-shadow duration-200",
                  i === state.color &&
                    "shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.12),0_0_0_3px_color-mix(in_srgb,currentColor_24%,transparent)]",
                )}
              />
            ))}
          </span>
          <b
            key={swatch?.hex}
            className="ml-auto animate-[bento-value_0.36s_var(--ease-out-fluid)_both] font-mono font-normal text-muted-foreground"
          >
            {swatch?.hex}
          </b>
        </div>
        <div
          className={cn(
            "mx-1.5 mb-1.5 flex h-9 items-center gap-3 rounded-lg px-2.5 text-xs transition-colors duration-200",
            state.control === "radius" && "bg-muted",
          )}
        >
          <span className="w-14 shrink-0 font-medium">Raio</span>
          <span className="relative h-[3px] w-28 rounded-full bg-muted">
            <span
              style={{ width: pct }}
              className="absolute inset-y-0 left-0 rounded-full bg-foreground transition-[width] duration-[600ms] ease-(--ease-out-fluid)"
            />
            <i
              style={{ left: pct }}
              className="absolute top-1/2 -mt-1.5 -ml-1.5 size-3 rounded-full bg-white shadow-[0_0_0_0.5px_rgb(0_0_0/0.14),0_1px_3px_rgb(0_0_0/0.2)] transition-[left] duration-[600ms] ease-(--ease-out-fluid)"
            />
          </span>
          <b
            key={state.radius}
            className="ml-auto animate-[bento-value_0.36s_var(--ease-out-fluid)_both] font-mono font-normal text-muted-foreground"
          >
            {state.radius}px
          </b>
        </div>
      </div>
    </div>
  );
}

/* 5. Claro e escuro, de fábrica ------------------------------------------------------------- */

// Tecnologias que os times da Multiclubes usam. Ícones do Devicon (licença MIT), em
// public/brand/devicon. `mono`: ícone preto, que inverte no escuro.
const TECH_ROWS = [
  [
    { name: "Next.js", file: "nextjs", mono: true },
    { name: "React", file: "react" },
    { name: "TypeScript", file: "typescript" },
    { name: "Tailwind CSS", file: "tailwindcss" },
    { name: "Figma", file: "figma" },
  ],
  [
    { name: ".NET", file: "dot-net" },
    { name: "C#", file: "csharp" },
    { name: "SQL Server", file: "microsoftsqlserver" },
    null,
    { name: "Azure", file: "azure" },
    { name: "Azure DevOps", file: "azuredevops" },
    { name: "Git", file: "git" },
  ],
  [
    { name: "GitHub", file: "github", mono: true },
    { name: "Node.js", file: "nodejs" },
    { name: "Docker", file: "docker" },
    { name: "PostgreSQL", file: "postgresql" },
    { name: "VS Code", file: "vscode" },
  ],
] as const;

function ThemeCard({ delay }: { delay?: number }) {
  const { resolvedTheme } = useTheme();
  // Por padrão o cartão mostra o tema contrário ao da página; o botão troca a partir daí.
  const [override, setOverride] = React.useState<boolean | null>(null);
  // O servidor não sabe o tema da página: até montar, desenha o escuro (o tema padrão é o claro).
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  const dark = override ?? (mounted ? resolvedTheme !== "dark" : true);

  return (
    <Reveal delay={delay} className="flex min-w-0">
      <article
        className={cn(
          "relative flex min-h-[25rem] w-full flex-col overflow-hidden rounded-surface bg-surface text-foreground ring-1 ring-border/60 transition-[background-color,color,box-shadow] duration-700 ring-inset motion-reduce:transition-none",
          dark ? "dark" : "theme-light",
        )}
      >
        <div className="relative min-h-64 flex-1 overflow-hidden [mask-image:linear-gradient(#000_72%,transparent)]">
          <button
            type="button"
            role="switch"
            aria-checked={dark}
            aria-label="Tema escuro neste cartão"
            onClick={() => setOverride(!dark)}
            className={cn(
              "absolute top-2.5 right-2.5 z-10 h-[18px] w-8 rounded-full outline-none transition-colors duration-700 before:absolute before:-inset-2 focus-visible:ring-3 focus-visible:ring-ring/50",
              dark ? "bg-white/20" : "bg-black/10",
            )}
          >
            <i
              className={cn(
                "absolute top-[2px] left-[2px] size-3.5 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.2)] transition-[translate] duration-300 ease-(--ease-out-fluid)",
                dark && "translate-x-3.5",
              )}
            />
          </button>
          <div aria-hidden className="absolute inset-0 grid place-items-center px-2.5">
            <div className="flex flex-col items-center gap-2">
              {TECH_ROWS.map((row, r) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: desenho fixo
                <div key={r} className="flex items-center gap-2">
                  {row.map((tech) =>
                    tech ? (
                      <span
                        key={tech.file}
                        title={tech.name}
                        className="grid size-10 place-items-center rounded-field bg-card shadow-[0_0_0_0.5px_rgb(0_0_0/0.15),0_1px_2px_rgb(0_0_0/0.06)] transition-colors duration-700"
                      >
                        {/* biome-ignore lint/performance/noImgElement: SVG estático e decorativo */}
                        <img
                          src={`/brand/devicon/${tech.file}.svg`}
                          alt=""
                          width={20}
                          height={20}
                          className={cn("size-5", "mono" in tech && tech.mono && "dark:invert")}
                        />
                      </span>
                    ) : (
                      <span
                        key="mosaico"
                        className="grid size-12 place-items-center rounded-field bg-card text-foreground shadow-[0_0_0_0.5px_rgb(0_0_0/0.14),0_6px_16px_-4px_rgb(0_0_0/0.18)] transition-colors duration-700"
                      >
                        <MosaicoMark className="size-6" />
                      </span>
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        <h3 className="px-7 pt-5 text-[0.9375rem] leading-snug font-medium tracking-tight">
          Claro e escuro, de fábrica
        </h3>
        <p className="px-7 pt-1 pb-6 text-sm text-pretty text-muted-foreground transition-colors duration-700">
          Cada peça segue o seu tema e respeita quem prefere menos movimento.
        </p>
      </article>
    </Reveal>
  );
}

export function HomeAgents() {
  return (
    <HomeSection
      n={1}
      id="agentes"
      eyebrow="Feito para agentes"
      variant="split"
      title={"Feito para agentes,\ncódigo que é seu"}
      description="Conecte uma vez e o seu agente acha e adiciona a peça certa. Cada uma chega como um arquivo React, sua para ajustar, com claro e escuro de fábrica."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <BentoCard
          wide
          title="Seu agente acha e adiciona a peça certa"
          description="Peça em palavras simples: ele procura, lê a documentação e instala para você."
        >
          <AgentStage />
        </BentoCard>
        <BentoCard
          delay={60}
          title="Uma linha para começar, em qualquer agente"
          description="Claude Code com as skills do kit; Cursor, VS Code e Codex pelo /llms.txt da documentação."
        >
          <OrbitStage />
        </BentoCard>
        <BentoCard
          delay={120}
          title="Um comando, um arquivo"
          description="Instale com o CLI do shadcn ou copie. Um arquivo TSX, com os estilos dentro."
        >
          <FileStage />
        </BentoCard>
        <BentoCard
          delay={180}
          title="Seu para ajustar"
          description="React e variáveis CSS. Troque um raio ou uma cor e mantenha o resto."
        >
          <TweakStage />
        </BentoCard>
        <ThemeCard delay={240} />
      </div>
    </HomeSection>
  );
}
