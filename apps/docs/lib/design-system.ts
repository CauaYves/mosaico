import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { DESIGN_SYSTEM_URL, FOUNDATION_PAGES, type FoundationSlug, getPage } from "@/lib/docs";

// Fundamentos do design system: cada um vira /docs/design-system/<slug>. O número de cada card
// sai do tema e do código do kit (packages/ui), nunca é digitado à mão.

export type Foundation = {
  slug: FoundationSlug;
  title: string;
  url: string;
  count: number;
  countLabel: string;
};

/** O que o número de cada card conta, para leitores de tela e para o title do card. */
const COUNT_LABELS: Record<FoundationSlug, string> = {
  cores: "tokens de cor no tema",
  tipografia: "tamanhos de texto usados no kit",
  raio: "tokens de raio no tema",
  sombras: "níveis de elevação usados no kit",
  espacamento: "degraus de gap usados no kit",
  movimento: "tokens de duração e curva",
  iconografia: "ícones Phosphor usados no kit",
  foco: "componentes com anel de foco",
  camadas: "valores de z-index usados no kit",
};

const UI_DIR = join(process.cwd(), "..", "..", "packages", "ui", "src");

function read(file: string) {
  try {
    return readFileSync(/* turbopackIgnore: true */ file, "utf8");
  } catch {
    return "";
  }
}

/** Fonte de cada componente do kit. */
function componentSources(): string[] {
  const dir = join(UI_DIR, "components");
  try {
    return readdirSync(/* turbopackIgnore: true */ dir)
      .filter((file) => file.endsWith(".tsx"))
      .map((file) => read(join(dir, file)));
  } catch {
    return [];
  }
}

/** Valores distintos de um padrão em todos os componentes. */
function distinct(sources: string[], pattern: RegExp, group = 0) {
  const found = new Set<string>();
  for (const source of sources) {
    for (const match of source.matchAll(pattern)) found.add(match[group] ?? "");
  }
  found.delete("");
  return found.size;
}

let cache: Foundation[] | null = null;

export function getFoundations(): Foundation[] {
  if (cache) return cache;
  const css = read(join(UI_DIR, "styles", "globals.css"));
  // Bloco @theme inline (tokens do Tailwind); os de movimento ficam num :root mais abaixo.
  const theme = css.match(/@theme inline \{([\s\S]*?)\n\}/)?.[1] ?? "";
  const sources = componentSources();

  const counts: Record<FoundationSlug, number> = {
    cores: distinct([theme], /--color-[a-z0-9-]+(?=:)/g),
    tipografia: distinct(sources, /\btext-(xs|sm|base|lg|[2-9]?xl)\b/g, 1),
    raio: distinct([theme], /--radius-[a-z0-9]+(?=:)/g),
    sombras: distinct(sources, /\b(shadow-(?:xs|sm|md|lg|xl|2xl)|ring-foreground\/\d+)\b/g, 1),
    espacamento: distinct(sources, /\bgap-(\d+(?:\.5)?)\b/g, 1),
    movimento: distinct([css], /--(?:ease|duration)[a-z-]*(?=:)|--fluid-stagger(?=:)/g),
    iconografia: distinct(
      sources.flatMap((source) =>
        [...source.matchAll(/import\s*\{([^}]*)\}\s*from\s*"@phosphor-icons\/react[^"]*"/g)].map(
          (match) => match[1] ?? "",
        ),
      ),
      /\b(\w+Icon)\b/g,
      1,
    ),
    foco: sources.filter((source) => source.includes("focus-visible:ring")).length,
    camadas: distinct(sources, /(?<![\w-])z-(\d+|\[[^\]]+\])/g, 1),
  };

  cache = FOUNDATION_PAGES.map(({ slug, title }) => ({
    slug,
    title,
    url: `${DESIGN_SYSTEM_URL}/${slug}`,
    count: counts[slug],
    countLabel: COUNT_LABELS[slug],
  }));
  return cache;
}

/** Primitivos listados na visão geral: componentes de formulário e controle do kit. */
const PRIMITIVES = [
  "button",
  "input",
  "textarea",
  "select",
  "native-select",
  "combobox",
  "checkbox",
  "radio-group",
  "switch",
  "toggle",
  "toggle-group",
  "slider",
  "input-otp",
  "field",
];

export function getPrimitives() {
  return PRIMITIVES.map((name) => getPage(["components", name]))
    .filter((page) => page !== null)
    .map((page) => ({ title: page.title, url: page.url }));
}
