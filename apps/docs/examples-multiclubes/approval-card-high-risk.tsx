import { ApprovalCard } from "@multiclubes/ui/components/approval-card";
import { CodeBlockLine } from "@multiclubes/ui/components/code-block";

export default function ApprovalCardHighRisk() {
  return (
    <ApprovalCard
      className="max-w-md"
      agent="Financeiro"
      title="Estornar R$ 180,00 do sócio 4471"
      description="Cobrança em duplicidade da taxa de reserva do salão de festas."
      risk="high"
      approveLabel="Estornar"
      preview={
        <>
          <CodeBlockLine>sócio: 4471 (Marina Couto)</CodeBlockLine>
          <CodeBlockLine variant="removed">saldo: R$ 360,00</CodeBlockLine>
          <CodeBlockLine variant="added">saldo: R$ 180,00</CodeBlockLine>
          <CodeBlockLine>forma: PIX para a conta de origem</CodeBlockLine>
        </>
      }
    />
  );
}
