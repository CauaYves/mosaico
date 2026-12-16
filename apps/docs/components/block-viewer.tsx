"use client";

import { Button } from "@multiclubes/ui/components/button";
import { Tabs, TabsList, TabsTrigger } from "@multiclubes/ui/components/tabs";
import { ToggleGroup, ToggleGroupItem } from "@multiclubes/ui/components/toggle-group";
import {
  ArrowClockwiseIcon,
  ArrowsOutIcon,
  CaretDownIcon,
  DesktopIcon,
  DeviceMobileIcon,
  DeviceTabletIcon,
  FileIcon,
  FolderOpenIcon,
} from "@phosphor-icons/react";
import { useTheme } from "next-themes";
import * as React from "react";
import type { Block } from "@/blocks";
import { VIEW_THEME_STORAGE_KEY } from "@/components/theme-provider";

const VIEWPORTS = [
  { value: "desktop", label: "Desktop", icon: DesktopIcon, width: "100%" },
  { value: "tablet", label: "Tablet", icon: DeviceTabletIcon, width: "48rem" },
  { value: "mobile", label: "Celular", icon: DeviceMobileIcon, width: "24rem" },
];

/** Um bloco em /blocks, no formato do shadcn: barra de ferramentas, prévia e código. */
export function BlockViewer({
  block,
  file,
  code,
}: {
  block: Block;
  /** Caminho do arquivo mostrado na árvore da aba de código. */
  file: string;
  code: React.ReactNode;
}) {
  const [view, setView] = React.useState("preview");
  const [viewport, setViewport] = React.useState("desktop");
  // Trocar a key recria o iframe, que recarrega a prévia.
  const [reloads, setReloads] = React.useState(0);
  // Em repouso, a prévia é só uma janela que some em degradê; o clique abre a prévia de verdade.
  const [expanded, setExpanded] = React.useState(false);
  const width = VIEWPORTS.find((entry) => entry.value === viewport)?.width ?? "100%";
  const { theme } = useTheme();

  // A prévia tem o tema dela (ver VIEW_THEME_STORAGE_KEY): o tema do site é copiado para lá,
  // então a prévia abre no tema do site e o acompanha quando ele muda. Trocar o tema dentro
  // do bloco não volta para o site.
  React.useEffect(() => {
    if (!theme) return;
    try {
      localStorage.setItem(VIEW_THEME_STORAGE_KEY, theme);
    } catch {
      // Sem storage (aba privada, site bloqueado): a prévia segue o padrão do sistema.
    }
  }, [theme]);

  return (
    // A prévia (e o código) cabe inteira na tela junto com a barra de ferramentas: a altura
    // desconta os 15rem que ficam acima da moldura quando o bloco é aberto pelo link (header
    // do site, navegação das categorias, barra de ferramentas e folgas) e para em 48rem em
    // telas altas.
    <section
      id={block.name}
      className="flex scroll-mt-24 flex-col gap-4 [--preview-height:min(48rem,calc(100svh-15rem))]"
    >
      <div className="flex items-center gap-2">
        <Tabs value={view} onValueChange={(next) => setView(String(next))}>
          <TabsList>
            <TabsTrigger value="preview">Prévia</TabsTrigger>
            <TabsTrigger value="code">Código</TabsTrigger>
          </TabsList>
        </Tabs>
        <a
          href={`#${block.name}`}
          className="min-w-0 flex-1 truncate text-sm font-medium underline-offset-4 hover:underline"
        >
          {block.description}
        </a>
        <div className="ml-auto hidden items-center gap-1.5 lg:flex">
          <ToggleGroup
            size="sm"
            aria-label="Largura da prévia"
            value={[viewport]}
            onValueChange={(next) => {
              if (!next[0]) return;
              setViewport(next[0]);
              setView("preview");
              setExpanded(true);
            }}
            className="rounded-field bg-muted p-0.5"
          >
            {VIEWPORTS.map(({ value, label, icon: Icon }) => (
              <ToggleGroupItem
                key={value}
                value={value}
                aria-label={label}
                title={label}
                className="size-7 min-w-7 px-0"
              >
                <Icon />
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Button
            variant="ghost"
            size="icon-sm"
            nativeButton={false}
            aria-label="Abrir em nova aba"
            title="Abrir em nova aba"
            render={<a href={`/view/${block.name}`} target="_blank" rel="noreferrer" />}
          >
            <ArrowsOutIcon />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Recarregar a prévia"
            title="Recarregar a prévia"
            onClick={() => {
              setReloads((count) => count + 1);
              setView("preview");
              setExpanded(true);
            }}
          >
            <ArrowClockwiseIcon />
          </Button>
        </div>
      </div>
      {view === "preview" && !expanded ? (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="group/peek relative block h-(--preview-height) w-full overflow-hidden rounded-surface bg-muted/40 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="sr-only">Abrir a prévia interativa: {block.description}</span>
          <span
            aria-hidden
            className="absolute inset-0 [mask-image:linear-gradient(90deg,#000_55%,transparent_92%),linear-gradient(#000_50%,transparent_92%)] [mask-composite:intersect]"
          >
            <iframe
              key={reloads}
              src={`/view/${block.name}`}
              title={block.description}
              tabIndex={-1}
              loading="lazy"
              className="pointer-events-none absolute top-8 left-8 h-full w-[max(100%,80rem)] rounded-xl bg-background shadow-[0_0_0_1px_var(--border),0_16px_40px_-16px_rgb(0_0_0/0.2)]"
            />
          </span>
          <span
            aria-hidden
            className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-background px-3 py-1.5 text-xs font-medium shadow-sm ring-1 ring-border transition-opacity duration-200 group-hover/peek:opacity-100 group-focus-visible/peek:opacity-100 md:opacity-0 motion-reduce:transition-none"
          >
            Clique para interagir
          </span>
        </button>
      ) : view === "preview" ? (
        <div
          data-viewport={viewport}
          className="mx-auto h-(--preview-height) max-w-full min-w-80 overflow-hidden transition-[width] duration-300"
          style={{ width }}
        >
          <iframe
            key={reloads}
            src={`/view/${block.name}`}
            title={block.description}
            className="size-full"
          />
        </div>
      ) : (
        <div className="flex h-(--preview-height) overflow-hidden rounded-surface bg-muted/40">
          {/* Aside com a árvore de arquivos do bloco. */}
          <aside className="hidden w-64 shrink-0 flex-col gap-2 bg-sidebar p-2 text-sidebar-foreground md:flex">
            <p className="px-2 pt-1 text-xs font-medium text-muted-foreground">Arquivos</p>
            <FileTree path={file} />
          </aside>
          <div className="min-w-0 flex-1 overflow-auto [&_figure]:m-0 [&_pre]:max-h-none">
            <div className="sticky top-0 z-10 flex h-10 items-center gap-2 bg-background px-4 text-sm">
              <FileIcon className="size-4 text-muted-foreground" />
              {file}
            </div>
            {code}
          </div>
        </div>
      )}
    </section>
  );
}

/** Árvore de um caminho ("blocks/sidebar-01.tsx"): pastas abertas e o arquivo ativo. */
function FileTree({ path }: { path: string }) {
  const parts = path.split("/");
  const fileName = parts.pop() ?? path;

  return (
    <ul className="flex flex-col gap-0.5 text-sm">
      {parts.map((folder, depth) => (
        <li
          key={folder}
          className="flex h-8 items-center gap-1.5 rounded-item px-2"
          style={{ paddingLeft: `${0.5 + depth}rem` }}
        >
          <CaretDownIcon className="size-3.5 text-muted-foreground" />
          <FolderOpenIcon className="size-4" />
          {folder}
        </li>
      ))}
      <li
        aria-current="true"
        className="flex h-8 items-center gap-1.5 rounded-item bg-sidebar-accent px-2 font-medium text-sidebar-accent-foreground"
        style={{ paddingLeft: `${1.5 + parts.length}rem` }}
      >
        <FileIcon className="size-4" />
        {fileName}
      </li>
    </ul>
  );
}
