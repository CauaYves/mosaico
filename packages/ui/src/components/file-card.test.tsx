import { render, screen } from "@testing-library/react";
import { FILE_CARD_FORMATS, FileCard } from "./file-card";

describe("FileCard", () => {
  it("sem label é decorativo e mostra a etiqueta do formato", () => {
    const { container } = render(<FileCard format="pdf" className="m-2" />);

    const card = container.querySelector('[data-slot="file-card"]');
    expect(card).toHaveAttribute("aria-hidden", "true");
    expect(card).toHaveAttribute("data-format", "pdf");
    expect(card).toHaveClass("m-2");
    expect(container.querySelector('[data-slot="file-card-label"]')).toHaveTextContent("pdf");
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("com label vira imagem com nome para o leitor de tela", () => {
    render(<FileCard format="xlsx" label="Planilha" />);

    const card = screen.getByRole("img", { name: "Planilha" });
    expect(card).not.toHaveAttribute("aria-hidden");
  });

  it("desenha todos os formatos, cada um com a sua cor de etiqueta", () => {
    for (const format of FILE_CARD_FORMATS) {
      const { container, unmount } = render(<FileCard format={format} />);
      const label = container.querySelector('[data-slot="file-card-label"]');
      expect(label?.className).toMatch(/bg-\w+-\d{3}/);
      expect(container.querySelector('[data-slot="file-card-sheet"]')?.childElementCount).toBe(
        format === "ppt" || format === "pptx" ? 3 : 1,
      );
      unmount();
    }
  });
});
