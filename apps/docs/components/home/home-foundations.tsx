import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { getFoundations } from "@/lib/design-system";
import { DESIGN_SYSTEM_URL } from "@/lib/docs";
import { FoundationsStage } from "./foundations-stage";
import { HomeSection } from "./home-section";
import { Reveal } from "./reveal";

/** Seção 4 da home: um fundamento por vez no palco; o detalhe fica em /docs/design-system. */
export function HomeFoundations() {
  return (
    <HomeSection
      n={4}
      id="fundamentos"
      eyebrow="Fundamentos"
      variant="aside"
      title="Fundamentos centralizados para escalabilidade"
      description="Cor, tipografia, raio, espaçamento e movimento vivem em tokens. Os componentes só herdam essas decisões."
    >
      <Reveal className="flex flex-col gap-6">
        <FoundationsStage items={getFoundations()} />
        <Link
          href={DESIGN_SYSTEM_URL}
          className="group inline-flex items-center gap-1.5 self-center text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:underline"
        >
          Ver o design system
          <ArrowRightIcon
            aria-hidden="true"
            className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </Link>
      </Reveal>
    </HomeSection>
  );
}
