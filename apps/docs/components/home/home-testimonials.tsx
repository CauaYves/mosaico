"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import * as React from "react";
import { LogoMark, MosaicoMark } from "@/components/logo";
import { HomeSection } from "./home-section";
import { Reveal } from "./reveal";

/** O "</>" de código, só o traço, sem moldura. */
function DevMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7.5 7 2.5 12l5 5M16.5 7l5 5-5 5M14 4.5l-4 15" />
    </svg>
  );
}

// Depoimentos de quem usa o Mosaico. ESPAÇOS RESERVADOS: troque por falas reais, com o nome e o
// time de quem falou e a autorização da pessoa. Não publique depoimento inventado.
const TESTIMONIALS = [
  {
    id: "mosaico",
    quote: "Espaço para um depoimento real de quem usa o Mosaico no dia a dia.",
    author: "Nome da pessoa",
    team: "Time de Produto",
    Logo: MosaicoMark,
    art: "ribbon",
  },
  {
    id: "multiclubes",
    quote: "Espaço para um segundo depoimento, de outro time que adotou o kit.",
    author: "Nome da pessoa",
    team: "Time de Design",
    Logo: LogoMark,
    art: "mark",
  },
  {
    id: "dev",
    quote: "Espaço para um terceiro depoimento, de quem programa as telas.",
    author: "Nome da pessoa",
    team: "Time de Engenharia",
    Logo: DevMark,
    art: "mark",
  },
] as const;

type Testimonial = (typeof TESTIMONIALS)[number];

// Traçado da fita, como na arte: entra pela esquerda e desce; outra volta sobe de baixo, faz um
// laço e sai pela direita. Espaço de desenho de 1000 × 400, o formato do cartão aberto.
const RIBBON_PATHS = [
  "M-80 226C120 214 330 246 470 440",
  "M400 450C540 300 690 330 810 262C890 216 975 196 1000 262C1022 330 958 420 898 384C838 348 896 232 1000 152C1060 104 1110 84 1160 74",
];

// Camadas do tubo, de fora para dentro: largura do traço e tom. Os pares escuro/claro de
// larguras próximas desenham os sulcos ao longo da fita.
const RIBBON_LAYERS = [
  { w: 76, c: "url(#ribbon-edge)" },
  { w: 68, c: "url(#ribbon-body)" },
  { w: 52, c: "oklch(0.36 0.2 263)" },
  { w: 49, c: "url(#ribbon-body)" },
  { w: 35, c: "oklch(0.4 0.21 263)" },
  { w: 32, c: "oklch(0.62 0.17 260)" },
  { w: 16, c: "oklch(0.55 0.2 262)" },
  { w: 11, c: "oklch(0.78 0.1 255)" },
  { w: 3, c: "oklch(0.92 0.04 250)" },
];

/** Fita em tubo, com sulcos ao longo do corpo, no azul da marca. */
function Ribbon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1000 400"
      preserveAspectRatio="xMaxYMax slice"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pointer-events-none absolute inset-0 h-full w-full [mask-image:linear-gradient(90deg,transparent,#000_28%)]"
    >
      <defs>
        <linearGradient
          id="ribbon-body"
          x1="0"
          y1="200"
          x2="1000"
          y2="200"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="oklch(0.5 0.22 264)" />
          <stop offset="0.55" stopColor="oklch(0.46 0.22 263)" />
          <stop offset="1" stopColor="oklch(0.56 0.2 258)" />
        </linearGradient>
        <linearGradient
          id="ribbon-edge"
          x1="0"
          y1="200"
          x2="1000"
          y2="200"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="oklch(0.3 0.17 264)" />
          <stop offset="1" stopColor="oklch(0.34 0.18 262)" />
        </linearGradient>
      </defs>
      {RIBBON_PATHS.map((d) => (
        <g key={d}>
          {RIBBON_LAYERS.map((layer) => (
            <path key={layer.w} d={d} stroke={layer.c} strokeWidth={layer.w} />
          ))}
        </g>
      ))}
    </svg>
  );
}

/** Arte do cartão aberto: a fita, ou a própria marca do cartão, grande e cortada no canto. */
function Art({ item }: { item: Testimonial }) {
  if (item.art === "ribbon") return <Ribbon />;
  const { Logo } = item;
  // A camada some à esquerda e embaixo, como a fita.
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(90deg,transparent_30%,#000_70%),linear-gradient(#000_45%,transparent)] [mask-composite:intersect]"
    >
      <Logo className="absolute -right-10 -bottom-28 h-[26rem] w-auto rotate-6 text-primary md:right-6 xl:right-20" />
    </div>
  );
}

function Card({ item, open, onOpen }: { item: Testimonial; open: boolean; onOpen: () => void }) {
  const { Logo } = item;
  return (
    <div
      className={cn(
        "relative min-w-0 overflow-hidden rounded-surface ring-1 ring-foreground/5 transition-[flex-grow,background-color] duration-300 ease-out motion-reduce:transition-none",
        open ? "h-96 grow-[10] bg-muted/50" : "h-20 grow bg-muted/50 hover:bg-muted md:h-96",
      )}
    >
      {open ? <Art item={item} /> : null}
      {open ? (
        <figure className="relative z-10 flex h-full flex-col justify-between p-8">
          <blockquote className="max-w-xl text-xl leading-snug text-balance md:text-2xl">
            “{item.quote}”
          </blockquote>
          <figcaption className="flex items-center gap-4">
            <Logo className="h-5 w-auto text-foreground" />
            <span className="h-8 w-px bg-border" aria-hidden />
            <span className="flex flex-col text-sm">
              <span className="font-medium">{item.author}</span>
              <span className="text-muted-foreground">{item.team}</span>
            </span>
          </figcaption>
        </figure>
      ) : (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Ler o depoimento do ${item.team}`}
          className="flex h-full w-full flex-col items-end justify-between p-6 text-muted-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
        >
          <PlusIcon className="size-5" />
          <Logo className="h-5 w-auto self-start" />
        </button>
      )}
    </div>
  );
}

export function HomeTestimonials({ n }: { n: number }) {
  const [active, setActive] = React.useState<string>(TESTIMONIALS[0].id);
  return (
    <HomeSection
      n={n}
      id="depoimentos"
      eyebrow="Depoimentos"
      title="Quem usa, conta"
      description="Times da Multiclubes que já constroem com o Mosaico."
    >
      <Reveal>
        <div className="flex flex-col gap-3 md:flex-row">
          {TESTIMONIALS.map((item) => (
            <Card
              key={item.id}
              item={item}
              open={active === item.id}
              onOpen={() => setActive(item.id)}
            />
          ))}
        </div>
      </Reveal>
    </HomeSection>
  );
}
