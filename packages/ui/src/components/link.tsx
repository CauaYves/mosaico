import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { buttonVariants } from "@/registry/mosaico/components/mosaico/button";

/*
 * Links do kit: `Link` para o meio do texto e `LinkButton` para a navegação que é a ação da tela.
 *
 * Os dois são um `<a>` de verdade. Um `Button` com `render` de link sai como `<a role="button">`, e o leitor de tela
 * anuncia um botão onde há uma navegação; por isso a navegação com cara de botão é o `LinkButton`, e não o `Button`.
 *
 * O cursor é a seta, como em todo o kit: o navegador dá a mão a qualquer `<a>`, e uma tela ficava com a mão no botão
 * que navega e a seta nos outros. Aqui o link já vem com `cursor-default`.
 *
 * O link do framework (o `Link` do Next, do React Router) entra por `render`.
 */

/** Link no meio do texto: a cor da ação e o sublinhado, que o distingue sem depender só da cor. */
function Link({ className, render, ...props }: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          "cursor-default rounded-sm text-primary underline decoration-primary/40 underline-offset-4 outline-none hover:decoration-primary focus-visible:ring-3 focus-visible:ring-ring/30",
          className,
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "link",
    },
  });
}

/** Link com a aparência do `Button`, com as mesmas variantes e tamanhos. */
function LinkButton({
  className,
  variant = "default",
  size = "default",
  render,
  ...props
}: useRender.ComponentProps<"a"> & VariantProps<typeof buttonVariants>) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(buttonVariants({ variant, size }), "cursor-default", className),
      },
      props,
    ),
    render,
    state: {
      slot: "link-button",
      variant,
      size,
    },
  });
}

export { Link, LinkButton };
