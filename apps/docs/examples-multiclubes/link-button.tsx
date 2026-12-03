import { LinkButton } from "@multiclubes/ui/components/link";

export default function LinkButtonExample() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <LinkButton href="#">Começar o cadastro</LinkButton>
      <LinkButton href="#" variant="outline">
        Ver planos
      </LinkButton>
      <LinkButton href="#" variant="ghost">
        Saiba mais
      </LinkButton>
    </div>
  );
}
