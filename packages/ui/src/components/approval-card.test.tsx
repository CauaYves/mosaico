import { act, fireEvent, render, screen } from "@testing-library/react";
import { ApprovalCard } from "./approval-card";

const base = {
  agent: "Financeiro",
  title: "Estornar R$ 180,00 do sócio 4471",
};

describe("ApprovalCard", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("vira uma região com o título, o agente e a prévia em mono", () => {
    const { container } = render(
      <ApprovalCard {...base} preview='{ "valor": 180 }' className="max-w-md" />,
    );

    const card = screen.getByRole("region", { name: base.title });
    expect(card).toHaveAttribute("data-slot", "approval-card");
    expect(card).toHaveClass("max-w-md");
    expect(screen.getByText("Financeiro pede permissão")).toBeInTheDocument();
    expect(container.querySelector('[data-slot="code-block-content"]')).toHaveTextContent(
      '{ "valor": 180 }',
    );
  });

  it("mostra o risco com ícone e palavra, e o alto risco aprova em tom destrutivo", () => {
    const { rerender, container } = render(<ApprovalCard {...base} risk="low" />);
    const risco = () => container.querySelector('[data-slot="approval-card-risk"]');
    expect(risco()).toHaveTextContent("Baixo risco");
    expect(risco()?.querySelector("svg")).not.toBeNull();

    rerender(<ApprovalCard {...base} risk="medium" />);
    expect(risco()).toHaveTextContent("Médio risco");

    rerender(<ApprovalCard {...base} risk="high" />);
    expect(risco()).toHaveTextContent("Alto risco");
    expect(screen.getByRole("button", { name: "Aprovar" }).className).toContain("text-destructive");
  });

  it("aprova, avisa e trava as ações", () => {
    const onApprove = vi.fn();
    render(<ApprovalCard {...base} onApprove={onApprove} />);

    const aprovar = screen.getByRole("button", { name: "Aprovar" });
    expect(aprovar).toHaveAccessibleDescription(base.title);
    fireEvent.click(aprovar);

    expect(onApprove).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Aprovado")).toBeInTheDocument();
    expect(aprovar).toBeDisabled();
    expect(screen.getByRole("button", { name: "Recusar" })).toBeDisabled();
  });

  it("recusa e avisa", () => {
    const onReject = vi.fn();
    render(<ApprovalCard {...base} onReject={onReject} />);

    fireEvent.click(screen.getByRole("button", { name: "Recusar" }));

    expect(onReject).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Recusado")).toBeInTheDocument();
  });

  it("conta o prazo e, no zero, expira e trava as ações", () => {
    vi.useFakeTimers();
    const onExpire = vi.fn();
    render(<ApprovalCard {...base} expiresIn={65} onExpire={onExpire} />);

    expect(screen.getByRole("timer")).toHaveTextContent("Expira em 1:05");

    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByRole("timer")).toHaveTextContent("Expira em 1:04");

    for (let i = 0; i < 64; i++) {
      act(() => vi.advanceTimersByTime(1000));
    }
    expect(screen.getByRole("timer")).toHaveTextContent("Expirou");
    expect(screen.getByText("Pedido expirado")).toBeInTheDocument();
    expect(onExpire).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Aprovar" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Recusar" })).toBeDisabled();
  });

  it("marca os últimos 10 segundos como urgentes", () => {
    vi.useFakeTimers();
    render(<ApprovalCard {...base} expiresIn={12} />);

    expect(screen.getByRole("timer")).not.toHaveAttribute("data-urgent");
    act(() => vi.advanceTimersByTime(1000));
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByRole("timer")).toHaveAttribute("data-urgent", "true");
  });

  it("para de contar depois da decisão", () => {
    vi.useFakeTimers();
    const onExpire = vi.fn();
    render(<ApprovalCard {...base} expiresIn={3} onExpire={onExpire} />);

    fireEvent.click(screen.getByRole("button", { name: "Aprovar" }));
    for (let i = 0; i < 5; i++) {
      act(() => vi.advanceTimersByTime(1000));
    }

    expect(onExpire).not.toHaveBeenCalled();
    expect(screen.queryByRole("timer")).toBeNull();
    expect(screen.getByText("Aprovado")).toBeInTheDocument();
  });
});
