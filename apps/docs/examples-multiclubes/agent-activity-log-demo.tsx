import {
  AgentActivityLog,
  AgentActivityLogActions,
  AgentActivityLogItem,
  AgentActivityLogLane,
} from "@multiclubes/ui/components/agent-activity-log";
import { Button } from "@multiclubes/ui/components/button";

export default function AgentActivityLogDemo() {
  return (
    <AgentActivityLog aria-label="Execução da conciliação de mensalidades" className="max-w-xl">
      <AgentActivityLogItem kind="start" time="00:00" agent="Orquestrador">
        Começou a conciliação das mensalidades de novembro.
      </AgentActivityLogItem>
      <AgentActivityLogItem kind="handoff" time="00:03" agent="Orquestrador">
        Passou a leitura do extrato para o agente Pesquisa.
      </AgentActivityLogItem>
      <AgentActivityLogLane label="Eventos do agente Pesquisa">
        <AgentActivityLogItem kind="tool" time="00:05" agent="Pesquisa">
          Consultou o extrato bancário de 01/11 a 30/11.
        </AgentActivityLogItem>
        <AgentActivityLogItem kind="error" time="00:12" agent="Pesquisa">
          O banco não respondeu a tempo.
        </AgentActivityLogItem>
        <AgentActivityLogItem kind="retry" time="00:18" agent="Pesquisa">
          Tentou de novo e leu 318 lançamentos.
        </AgentActivityLogItem>
      </AgentActivityLogLane>
      <AgentActivityLogItem kind="question" time="00:41" agent="Cobrança">
        Encontrei 12 sócios com mensalidade em aberto. Posso enviar o lembrete por e-mail?
        <AgentActivityLogActions>
          <Button size="sm">Enviar lembretes</Button>
          <Button size="sm" variant="outline">
            Revisar a lista
          </Button>
        </AgentActivityLogActions>
      </AgentActivityLogItem>
      <AgentActivityLogItem kind="done" time="01:02" agent="Orquestrador">
        Conciliou 306 de 318 boletos.
      </AgentActivityLogItem>
    </AgentActivityLog>
  );
}
