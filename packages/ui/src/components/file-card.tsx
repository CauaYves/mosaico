import { cn } from "cn";
import type * as React from "react";

// Miniatura de arquivo: uma folha com o esboço do conteúdo (texto, planilha, slide, código…) e a
// etiqueta do formato na borda. É ilustração: sem rótulo, fica fora da árvore de acessibilidade.
// As cores das etiquetas seguem as que as pessoas já associam a cada formato, fora da paleta da marca.

export const FILE_CARD_FORMATS = [
  "doc",
  "pdf",
  "md",
  "mdx",
  "csv",
  "xls",
  "xlsx",
  "txt",
  "ppt",
  "pptx",
  "zip",
  "rar",
  "tar",
  "gz",
  "code",
  "html",
  "js",
  "jsx",
  "tsx",
  "css",
  "json",
  "img",
  "png",
  "jpg",
  "jpeg",
  "video",
] as const;

export type FileCardFormat = (typeof FILE_CARD_FORMATS)[number];

const BANNER: Record<FileCardFormat, string> = {
  doc: "bg-blue-500",
  pdf: "bg-red-500",
  md: "bg-neutral-600",
  mdx: "bg-neutral-600",
  txt: "bg-gray-500",
  csv: "bg-teal-700",
  xls: "bg-emerald-600",
  xlsx: "bg-emerald-600",
  ppt: "bg-orange-500",
  pptx: "bg-orange-500",
  zip: "bg-purple-500",
  rar: "bg-purple-600",
  tar: "bg-yellow-600",
  gz: "bg-yellow-700",
  html: "bg-orange-600",
  js: "bg-yellow-600",
  jsx: "bg-blue-600",
  tsx: "bg-blue-600",
  css: "bg-blue-600",
  json: "bg-yellow-500",
  code: "bg-orange-600",
  img: "bg-pink-500",
  png: "bg-neutral-600",
  jpg: "bg-green-700",
  jpeg: "bg-green-700",
  video: "bg-green-700",
};

/** Traço de 2px que faz as vezes de uma linha de texto. */
function Line({ className }: { className?: string }) {
  return <div className={cn("h-0.5 rounded-full bg-foreground/10", className)} />;
}

/** Traço de 3px, para slides, mídia e código. */
function Bar({ className }: { className?: string }) {
  return <div className={cn("h-0.75 rounded-full bg-foreground/15", className)} />;
}

function Glyph({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("font-mono text-foreground/30", className)}>{children}</div>;
}

function TextPreview() {
  return (
    <div className="space-y-1.5">
      <Line className="w-1/2 bg-foreground/20" />
      {[
        ["w-1/3", "w-1/3"],
        ["w-1/2", "w-1/3"],
        ["w-1/3", "w-1/3"],
        ["w-1/3", "w-1/2"],
        ["w-1/3"],
      ].map((row, i) => (
        <div key={i} className="flex gap-1">
          {row.map((width, j) => (
            <Line key={j} className={width} />
          ))}
        </div>
      ))}
    </div>
  );
}

function MarkdownPreview() {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1">
        <div className="text-[10px] font-bold text-foreground/30">#</div>
        <Line className="w-6 bg-foreground/20" />
      </div>
      <div className="space-y-1">
        <Line className="w-1/3" />
        <Line className="w-7" />
      </div>
      <div className="space-y-1">
        <Line className="w-8" />
        <Line className="w-4" />
        <Line className="w-1/3" />
      </div>
    </div>
  );
}

/** Grade com cabeçalho e linhas que vão rareando. */
function Grid({ rows, cell, head }: { rows: number[]; cell: string; head: string }) {
  return (
    <>
      <div className="grid grid-cols-3 gap-0.5">
        <div className={head} />
        <div className={head} />
        <div className={head} />
      </div>
      {rows.map((count, i) => (
        <div key={i} className="grid grid-cols-3 gap-0.5">
          {Array.from({ length: count }, (_, j) => (
            <div key={j} className={cell} />
          ))}
        </div>
      ))}
    </>
  );
}

function SpreadsheetPreview() {
  return (
    <div className="space-y-0.5">
      <Grid rows={[6, 2, 1]} head="h-2 bg-foreground/20" cell="h-2 bg-foreground/5" />
    </div>
  );
}

function CsvPreview() {
  return (
    <div className="space-y-1.5 [&>:first-child]:mb-2">
      <Grid
        rows={[3, 3, 2, 1]}
        head="h-1.5 rounded-full bg-foreground/20"
        cell="h-1 rounded-full bg-foreground/5"
      />
    </div>
  );
}

function ArchivePreview() {
  return (
    <div className="flex h-full flex-col items-center justify-center">
      {Array.from({ length: 9 }, (_, i) => (
        <div key={i} className="flex overflow-hidden rounded-full">
          <div className={cn("size-1.5", i % 2 ? "bg-foreground/5" : "bg-foreground/20")} />
          <div className={cn("size-1.5", i % 2 ? "bg-foreground/20" : "bg-foreground/5")} />
        </div>
      ))}
    </div>
  );
}

/** Moldura de slide ou de mídia, com o símbolo no topo e duas legendas. */
function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-1.5 space-y-1 rounded-sm border bg-foreground/5 p-1">
      <div className="flex justify-center gap-1">{children}</div>
      <Bar className="mx-auto mt-1 w-4" />
      <Bar className="mx-auto w-8" />
    </div>
  );
}

function SlidesPreview() {
  return (
    <>
      <div className="mb-1.5 space-y-1 rounded-sm border bg-foreground/5 p-1">
        <div className="flex justify-center gap-1">
          <div className="size-3 rounded-sm bg-orange-400/40" />
        </div>
        <Bar className="mx-auto w-8" />
      </div>
      <div className="mb-1 flex justify-center gap-1">
        <Bar className="w-8" />
        <Bar className="w-4" />
      </div>
      <div className="space-y-1">
        <Bar className="w-4" />
        <Bar className="w-5" />
      </div>
    </>
  );
}

function MarkupPreview() {
  const tag = (open: string, close: string, bar: string, indent?: boolean) => (
    <div className={cn("flex items-center gap-0.5", indent && "pl-1")}>
      <Glyph className="text-[5px]">{open}</Glyph>
      <div className={cn("h-0.75 rounded-full", bar)} />
      <Glyph className="text-[5px]">{close}</Glyph>
    </div>
  );
  return (
    <div className="space-y-1">
      {tag("<", ">", "w-3 bg-emerald-400/60")}
      {tag("<", ">", "w-2.5 bg-sky-400/60", true)}
      {tag("</", ">", "w-2.5 bg-sky-400/60", true)}
      {tag("<", "/>", "w-1 bg-emerald-400/60")}
    </div>
  );
}

/** Bloco entre chaves, para CSS e JSON. */
function BracesPreview({ rows, tone }: { rows: string[][]; tone: (row: number) => string }) {
  return (
    <div className="space-y-1">
      <Glyph className="text-[6px] text-foreground/40">{"{"}</Glyph>
      {rows.map((row, i) => (
        <div key={i} className="flex items-center gap-1 pl-1.5">
          {row.map((width, j) => (
            <div key={j} className={cn("h-0.75 rounded-full", width, tone(i))} />
          ))}
        </div>
      ))}
      <Glyph className="text-[6px] text-foreground/40">{"}"}</Glyph>
    </div>
  );
}

function Preview({ format }: { format: FileCardFormat }) {
  switch (format) {
    case "md":
    case "mdx":
      return <MarkdownPreview />;
    case "xls":
    case "xlsx":
      return <SpreadsheetPreview />;
    case "csv":
      return <CsvPreview />;
    case "zip":
    case "rar":
    case "tar":
    case "gz":
      return <ArchivePreview />;
    case "ppt":
    case "pptx":
      return <SlidesPreview />;
    case "img":
    case "png":
    case "jpg":
    case "jpeg":
      return (
        <Frame>
          <div className="size-3 rounded-sm bg-yellow-400/40" />
        </Frame>
      );
    case "video":
      return (
        <Frame>
          <div className="size-0 border-y-[5px] border-l-8 border-y-transparent border-l-green-400/60" />
        </Frame>
      );
    case "html":
    case "js":
    case "jsx":
    case "tsx":
    case "code":
      return <MarkupPreview />;
    case "css":
      return (
        <BracesPreview
          rows={[
            ["w-3", "w-4"],
            ["w-4", "w-2"],
            ["w-3", "w-4"],
          ]}
          tone={() => "bg-sky-400/60"}
        />
      );
    case "json":
      return (
        <BracesPreview
          rows={[["w-3", "w-4"], ["w-4", "w-2"], ["w-3", "w-4"], ["w-3"]]}
          tone={(row) => (row === 0 ? "bg-foreground/20" : "bg-foreground/10")}
        />
      );
    default:
      return <TextPreview />;
  }
}

function FileCard({
  format,
  label,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  /** Formato do arquivo: define o esboço e a etiqueta. */
  format: FileCardFormat;
  /** Texto para leitores de tela. Sem ele, a miniatura é decorativa e fica oculta. */
  label?: string;
}) {
  return (
    <div
      data-slot="file-card"
      data-format={format}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      className={cn("relative size-fit shrink-0", className)}
      {...props}
    >
      <div
        data-slot="file-card-label"
        className={cn(
          "absolute -right-2 bottom-1.5 z-2 rounded-full px-1.5 py-0.5 text-[8px] font-medium text-white uppercase",
          BANNER[format],
        )}
      >
        {format}
      </div>
      <div
        data-slot="file-card-sheet"
        className="relative z-1 h-18 w-14 space-y-3 rounded-md bg-card p-2 ring-1 ring-border"
      >
        <Preview format={format} />
      </div>
    </div>
  );
}

export { FileCard };
