import {
  AgentBoard,
  AgentBoardCard,
  AgentBoardColumn,
} from "@multiclubes/ui/components/agent-board";
import { Button } from "@multiclubes/ui/components/button";

export default function AgentBoardDemo() {
  return (
    <AgentBoard>
      <AgentBoardColumn status="queued">
        <AgentBoardCard
          agent="Pesquisa"
          project="Pesquisa de satisfação"
          output="Aguardando as respostas da semana"
        />
      </AgentBoardColumn>
      <AgentBoardColumn status="running">
        <AgentBoardCard
          agent="Financeiro"
          project="Conciliação de mensalidades"
          output="Cruzando 318 boletos com o extrato de novembro"
          elapsed="4 min"
          cost="US$ 0,42"
        />
        <AgentBoardCard
          agent="Relatórios"
          project="Relatório de inadimplência"
          output="Agrupando os atrasos por categoria de sócio"
          elapsed="2 min"
          cost="US$ 0,18"
        />
      </AgentBoardColumn>
      <AgentBoardColumn status="waiting">
        <AgentBoardCard
          agent="Cobrança"
          project="Lembretes de vencimento"
          output="12 e-mails prontos para enviar aos sócios em atraso"
          elapsed="6 min"
          cost="US$ 0,31"
        >
          <Button size="sm" className="w-fit">
            Revisar e aprovar
          </Button>
        </AgentBoardCard>
      </AgentBoardColumn>
      <AgentBoardColumn status="done">
        <AgentBoardCard
          agent="Orquestrador"
          project="Fechamento de outubro"
          output="Fechamento conferido e enviado à diretoria"
          elapsed="11 min"
          cost="US$ 1,07"
        />
      </AgentBoardColumn>
    </AgentBoard>
  );
}
