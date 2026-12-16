import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { FoundationTiles } from "@/components/design-system/foundation-tiles";
import { getFoundations } from "@/lib/design-system";
import { DESIGN_SYSTEM_URL } from "@/lib/docs";
import { HomeSection } from "./home-section";
import { Reveal } from "./reveal";

/** Seção 5 da home: os fundamentos em cards abstratos; o detalhe fica em /docs/design-system. */
export function HomeFoundations() {
  return (
    <HomeSection
      n={4}
      id="fundamentos"
      eyebrow="Fundamentos"
      title="Fundamentos centralizados para escalabilidade"
      description="Cor, tipografia, raio, espaçamento e movimento vivem em tokens. Os componentes só herdam essas decisões."
    >
      <Reveal className="-mt-6 flex flex-col gap-8">
        <FoundationTiles
          items={getFoundations()}
          className="lg:gap-4"
          tileClassName="sm:aspect-[16/9]"
        />
        <Link
          href={DESIGN_SYSTEM_URL}
          className="group inline-flex items-center gap-1.5 self-start text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:underline"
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
