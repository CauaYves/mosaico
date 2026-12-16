import { Button } from "@multiclubes/ui/components/button";
import { ArrowRightIcon, CaretRightIcon, PaletteIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { FoundationTiles } from "@/components/design-system/foundation-tiles";
import { getFoundations, getPrimitives } from "@/lib/design-system";

const INIT_COMMAND = "npx shadcn@latest init CauaYves/mosaico/base";

/** /docs/design-system: grade dos fundamentos, chamada para o Create e lista de primitivos. */
export function DesignSystemOverview({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const primitives = getPrimitives();

  return (
    <div data-slot="docs" className="flex min-w-0 flex-1 flex-col pb-16">
      <div className="h-(--top-spacing) shrink-0" />
      <div className="mx-auto flex w-full max-w-180 min-w-0 flex-col gap-12 px-4 py-6 md:px-0 lg:py-8">
        <header className="flex flex-col gap-2">
          <h1 className="scroll-m-24 text-3xl font-semibold tracking-tight">{title}</h1>
          <p className="text-base text-balance text-muted-foreground">{description}</p>
        </header>

        <section aria-labelledby="fundamentos" className="flex flex-col gap-4">
          <h2 id="fundamentos" className="sr-only">
            Fundamentos
          </h2>
          <FoundationTiles items={getFoundations()} />
        </section>

        {/* Faça do seu jeito: o tema do cliente sai do Create, e o init traz a base do kit. */}
        <section
          aria-labelledby="faca-do-seu-jeito"
          className="flex flex-col gap-4 rounded-surface bg-muted/60 p-5 ring-1 ring-foreground/5 sm:flex-row sm:items-center sm:justify-between dark:bg-muted/40"
        >
          <div className="flex min-w-0 flex-col gap-1">
            <h2 id="faca-do-seu-jeito" className="text-base font-semibold">
              Faça do seu jeito
            </h2>
            <p className="text-sm text-pretty text-muted-foreground">
              Escolha cor, raio e fontes no Create e baixe o tema do cliente: um arquivo, e o kit
              inteiro acompanha.
            </p>
            <div className="relative mt-2 flex max-w-full items-center rounded-field bg-background py-1.5 pr-10 pl-3 ring-1 ring-foreground/5">
              <code className="truncate font-mono text-xs">{INIT_COMMAND}</code>
              <CopyButton
                value={INIT_COMMAND}
                variant="ghost"
                className="top-1/2 right-1 size-7 -translate-y-1/2 bg-transparent"
              />
            </div>
          </div>
          <Button
            className="shrink-0 self-start sm:self-center"
            nativeButton={false}
            render={<Link href="/create" />}
          >
            <PaletteIcon aria-hidden="true" />
            Abrir o Create
          </Button>
        </section>

        <section aria-labelledby="primitivos" className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="primitivos" className="text-xl font-semibold tracking-tight">
              Primitivos
            </h2>
            <Link
              href="/docs/components"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:text-foreground focus-visible:underline"
            >
              Todos os componentes
              <ArrowRightIcon aria-hidden="true" className="size-3.5" />
            </Link>
          </div>
          <ul className="grid gap-x-6 sm:grid-cols-2">
            {primitives.map((item) => (
              <li key={item.url} className="border-t border-border">
                <Link
                  href={item.url}
                  className="group flex items-center justify-between gap-2 rounded-item py-2.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {item.title}
                  <CaretRightIcon
                    aria-hidden="true"
                    className="size-3.5 text-muted-foreground transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
