import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type * as React from "react";
import { Link, LinkButton } from "./link";

/** Faz o papel do link de um framework: recebe as props do kit e as repassa a um `<a>` próprio. */
function FrameworkLink({ to, ...props }: { to: string } & React.ComponentProps<"a">) {
  return <a data-framework="true" href={to} {...props} />;
}

describe("Link", () => {
  it("é um <a> com data-slot, a seta no cursor e className extra", () => {
    render(
      <Link href="/termos" className="font-medium">
        Termos de uso
      </Link>,
    );

    const link = screen.getByRole("link", { name: "Termos de uso" });
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "/termos");
    expect(link).toHaveAttribute("data-slot", "link");
    expect(link).toHaveClass("cursor-default", "text-primary", "underline", "font-medium");
  });

  it("uma classe de cursor passada por fora vale mais que a seta", () => {
    render(
      <Link href="/ajuda" className="cursor-pointer">
        Ajuda
      </Link>,
    );

    const link = screen.getByRole("link", { name: "Ajuda" });
    expect(link).toHaveClass("cursor-pointer");
    expect(link).not.toHaveClass("cursor-default");
  });

  it("com render, usa o link do framework e mantém as classes e os atributos", () => {
    render(
      <Link render={<FrameworkLink to="/socios" />} target="_blank">
        Sócios
      </Link>,
    );

    const link = screen.getByRole("link", { name: "Sócios" });
    expect(link).toHaveAttribute("data-framework", "true");
    expect(link).toHaveAttribute("href", "/socios");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveClass("cursor-default", "text-primary");
  });

  it("no meio de um parágrafo, não tem violação de acessibilidade", async () => {
    const { container } = render(
      <p>
        Ao continuar, você aceita os <Link href="/termos">termos de uso</Link> do clube.
      </p>,
    );

    await expect(container).toHaveNoAxeViolations();
  });
});

describe("LinkButton", () => {
  it("tem a aparência do Button e continua um link, sem role de botão", () => {
    render(<LinkButton href="/entrar">Começar o cadastro</LinkButton>);

    const link = screen.getByRole("link", { name: "Começar o cadastro" });
    expect(link.tagName).toBe("A");
    expect(link).not.toHaveAttribute("role");
    expect(link).toHaveAttribute("data-slot", "link-button");
    expect(link).toHaveClass("bg-primary", "h-9", "rounded-field", "cursor-default");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("aplica variante, tamanho e className extra", () => {
    render(
      <LinkButton href="/planos" variant="outline" size="xl" className="w-full">
        Ver planos
      </LinkButton>,
    );

    const link = screen.getByRole("link", { name: "Ver planos" });
    expect(link).toHaveClass("border-border", "h-14", "text-base", "w-full");
    expect(link).not.toHaveClass("bg-primary", "h-9");
    expect(link).toHaveAttribute("data-variant", "outline");
    expect(link).toHaveAttribute("data-size", "xl");
  });

  it("com render, usa o link do framework", () => {
    render(<LinkButton render={<FrameworkLink to="/entrar" />}>Entrar</LinkButton>);

    const link = screen.getByRole("link", { name: "Entrar" });
    expect(link).toHaveAttribute("data-framework", "true");
    expect(link).toHaveAttribute("href", "/entrar");
    expect(link).toHaveClass("bg-primary", "cursor-default");
  });

  it("recebe foco por Tab e dispara onClick", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    render(
      <LinkButton href="/entrar" onClick={onClick}>
        Entrar
      </LinkButton>,
    );

    await user.tab();
    const link = screen.getByRole("link", { name: "Entrar" });
    expect(link).toHaveFocus();

    await user.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("não tem violação de acessibilidade", async () => {
    const { container } = render(
      <LinkButton href="/entrar" size="xl">
        Começar o cadastro
      </LinkButton>,
    );

    await expect(container).toHaveNoAxeViolations();
  });
});
