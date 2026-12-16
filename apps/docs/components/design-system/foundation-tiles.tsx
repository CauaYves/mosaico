import { cn } from "cn";
import Link from "next/link";
import { FoundationArt } from "@/components/design-system/foundation-tile-art";
import type { Foundation } from "@/lib/design-system";

/** Grade dos fundamentos: um card por fundamento, com ilustração abstrata, nome e contagem. */
export function FoundationTiles({
  items,
  className,
  tileClassName,
}: {
  items: Foundation[];
  className?: string;
  /** Classes extras de cada card, como outra proporção. */
  tileClassName?: string;
}) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3", className)}>
      {items.map((item) => {
        return (
          <li key={item.slug}>
            <Link
              href={item.url}
              className={cn(
                "group flex aspect-[4/3.4] flex-col rounded-surface bg-muted/80 p-3 ring-1 ring-foreground/5 transition-[background-color,box-shadow] duration-200 ease-out outline-none hover:bg-muted hover:ring-foreground/10 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none dark:bg-muted/40 dark:hover:bg-muted/70",
                tileClassName,
              )}
            >
              <span aria-hidden className="flex flex-1 items-center justify-center">
                <FoundationArt slug={item.slug} />
              </span>
              <span className="flex items-baseline justify-between gap-2 px-1">
                <span className="text-sm font-medium">{item.title}</span>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {item.count}
                  <span className="sr-only"> {item.countLabel}</span>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
