import { cn } from "cn";
import type * as React from "react";
import { Reveal } from "./reveal";

/** Seção da home: filete no topo, eyebrow mono, título grande e conteúdo, sempre no mesmo ritmo. */
export function HomeSection({
  n,
  id,
  eyebrow,
  title,
  description,
  variant = "default",
  className,
  children,
}: {
  n: number;
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  /**
   * "split": cabeçalho compacto, título à esquerda e descrição à direita.
   * "aside": cabeçalho de sempre numa coluna e o conteúdo ao lado dele.
   */
  variant?: "default" | "split" | "aside";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    // A primeira seção encosta no hero: sem filete separando os dois.
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={cn("border-t border-border py-24 first-of-type:border-t-0 md:py-32", className)}
    >
      <div className="container-wrapper">
        <div
          className={cn(
            "mx-auto flex max-w-6xl flex-col px-4",
            variant === "split" ? "gap-10 md:gap-12" : "gap-14 md:gap-20",
            variant === "aside" && "md:grid md:grid-cols-[5fr_7fr] md:items-center md:gap-16",
          )}
        >
          {variant === "split" ? (
            <Reveal className="grid gap-4 md:grid-cols-2 md:items-end md:gap-10">
              <span className="sr-only">{eyebrow}</span>
              <h2
                id={`${id}-titulo`}
                className="text-3xl leading-[1.1] font-semibold tracking-tight whitespace-pre-line text-balance md:text-4xl"
              >
                {title}
              </h2>
              {description ? (
                <p className="max-w-md text-base text-pretty text-muted-foreground md:justify-self-end">
                  {description}
                </p>
              ) : null}
            </Reveal>
          ) : (
            <Reveal className="flex flex-col gap-6">
              <p
                aria-hidden
                className="font-mono text-xs tracking-wider text-muted-foreground uppercase"
              >
                {String(n).padStart(2, "0")} — {eyebrow}
              </p>
              <span className="sr-only">{eyebrow}</span>
              <h2
                id={`${id}-titulo`}
                className={cn(
                  "max-w-4xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl",
                  variant === "aside" ? "md:text-6xl" : "md:text-7xl",
                )}
              >
                {title}
              </h2>
              {description ? (
                <p className="max-w-xl text-base text-pretty text-muted-foreground md:text-lg">
                  {description}
                </p>
              ) : null}
            </Reveal>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
