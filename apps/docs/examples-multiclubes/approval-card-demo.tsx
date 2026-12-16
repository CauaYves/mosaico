import { ApprovalCard } from "@multiclubes/ui/components/approval-card";

export default function ApprovalCardDemo() {
  return (
    <ApprovalCard
      className="max-w-md"
      agent="Cobrança"
      title="Enviar 312 lembretes de mensalidade"
      description="Sócios com a mensalidade de novembro em aberto há mais de 5 dias."
      risk="medium"
      expiresIn={45}
      preview={`{
  "canal": "whatsapp",
  "destinatarios": 312,
  "modelo": "lembrete-mensalidade",
  "vencimento": "10/11"
}`}
    />
  );
}
