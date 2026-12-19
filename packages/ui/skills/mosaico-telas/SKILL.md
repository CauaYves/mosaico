---
name: mosaico-telas
description: Use sempre que o pedido for criar uma tela, página, fluxo, layout, protótipo ou formulário novo com o Mosaico, o design system da Multiclubes, mesmo com pressa, mesmo para demonstração e mesmo quando o pedido diz "só faz" ou "não precisa perguntar". Vale também quando a skill mosaico-prototipo se aplica.
---

# Telas com o Mosaico

Toda tela nova passa por quatro passos, nesta ordem: **entender o pedido, construir três previews, pesquisar o mercado e refinar com a pessoa**. Cada passo termina num registro escrito na conversa, com os campos abaixo. Quem escolhe a preview é a pessoa, e a tela só fica **pronta** com o OK visual dela, dado sobre as capturas.

As regras do kit estão na skill `mosaico-ui` (no repositório do Mosaico, no `CLAUDE.md` e em `apps/docs/lib/component-guide.ts`). As receitas de captura e as perguntas de revisão estão na skill `mosaico-prototipo` (`references/conferencia.md` e `references/revisao.md`). Esta skill é o caminho que liga as duas.

## Passo 0: entender o pedido

1. Decida se é **uma tela** ou um **fluxo** (várias telas e as passagens entre elas: de onde a pessoa vem, para onde vai, o que acontece no erro e na volta). Recomende o fluxo inteiro quando a tela pedida é parte de um caminho maior: no início, desenhar o caminho todo custa pouco e evita refazer a tela depois.
2. Levante a **regra de negócio** que a tela cumpre: o que é permitido, o que bloqueia, quais estados existem, quem vê o quê.
3. Pergunte **só o que mudaria o resultado**, numa mensagem só, até três perguntas, cada uma com a resposta que você recomenda. A pessoa responde "ok" e você segue.

Se a pessoa disse para não perguntar, mande as mesmas perguntas como **suposições**, com a resposta escolhida, e siga sem esperar. Elas voltam no Passo 3 para o OK. Nunca invente uma regra de negócio em silêncio.

**Registro do Passo 0** (todos os campos):

```
Escopo: tela | fluxo — <telas e passagens>. Recomendei <...> porque <...>.
Regra de negócio: <cada regra>, marcada como (confirmada) ou (suposição).
Perguntas feitas: <lista, ou "nenhuma: <motivo>">
```

## Passo 1: construir três previews

Monte **três previews** da tela ou do fluxo, **só com componentes do Mosaico**, todas cumprindo a mesma regra do Passo 0, com dados plausíveis.

- As três são **diferentes de verdade**: muda a organização, a hierarquia, o layout ou o caminho do fluxo. Mudar só cor, espaçamento, raio ou texto faz a mesma preview duas vezes.
- Antes de escrever código, descreva cada uma numa linha ("A: lista de horários por dia; B: grade da semana; C: assistente de uma pergunta por vez"). Se duas linhas descrevem a mesma tela, troque uma.
- As previews cobrem o caminho principal. Os estados fora do caminho feliz (vazio, erro, bloqueado, carregando) entram na preview escolhida, no Passo 3, antes das capturas de antes. É isso que faz as três caberem em qualquer prazo.
- Marque uma como **recomendada**, com o motivo. A recomendação é sua; a escolha é da pessoa.

- Para cada elemento visual, ache o componente na tabela "Qual componente usar" (`mosaico-ui`, `references/principios.md`) antes de escrever código. Falta um? Instale do registry (`npx shadcn@latest add CauaYves/mosaico/<nome>`).
- Uma `<div>` com classes fazendo o papel de um componente do kit (card, aviso, etiqueta, botão, lista) é defeito, mesmo que seja "mais rápido".
- O que o kit não tem entra montado com componentes do kit e com o motivo num comentário.

**Registro do Passo 1** (as três, cada uma com todos os campos):

```
Preview A — <ideia em uma linha> — o que muda em relação às outras: <organização | hierarquia | layout | caminho>
  elemento → componente (variante), de cada tela
  Fora do kit: <o que e por quê, ou "nada fora do kit">
Preview B — ...
Preview C — ...
Recomendada: <A | B | C>, porque <...>
```

## Passo 2: pesquisa de mercado

Procure na web produtos que já fazem o que a tela faz (o concorrente direto e o melhor exemplo de outro setor). Estude o fluxo, a organização e o que resolvem bem. Aplique o que fizer sentido, sempre com componentes do Mosaico. A pesquisa pode mudar uma preview ou trocar uma delas por outra inspirada numa referência.

- O passo é curto (algumas buscas), mas não é opcional: prazo, demonstração e "é só um protótipo" não o pulam nem o adiam para depois da entrega.
- Sem ferramenta de busca na sessão, diga isso no registro e peça à pessoa um produto de referência.
- Sem referência encontrada, siga mesmo assim e diga que não encontrou.

**Registro do Passo 2:**

```
Referências: <produto> — <link> — <o que aproveitei, em qual preview e em qual tela>
             (ou "nenhuma encontrada; buscas: <termos>")
Mudanças aplicadas por causa da pesquisa: <lista, ou "nenhuma">
```

## Passo 3: refino visual com a pessoa

1. **Escolha.** Tire capturas das três previews, no celular e no computador, e mostre à pessoa lado a lado, com a recomendada marcada e o que muda em cada uma. Peça que ela escolha uma ou diga quais partes juntar, e espere a resposta. O refino começa depois da escolha, sobre a preview escolhida (ou a junção), já com os estados fora do caminho feliz.
2. **Antes.** Rode a tela e tire capturas de cada tela e estado, no celular e no computador (receitas em `mosaico-prototipo`, `references/conferencia.md`). Abra e olhe cada imagem: o código não mostra o que encosta, sobra ou compete.
3. **Refine olhando as capturas**, como a pessoa usaria a tela: tire o que não ajuda a decidir, troque componente errado para o caso, variante errada ou peça recriada à mão pelo componente certo, e ajuste hierarquia, espaçamento e textos. Use as perguntas de `references/revisao.md`.
4. **Depois.** Tire as mesmas capturas de novo.
5. **Mostre à pessoa** as capturas de antes e depois (os arquivos e, se a interface mostrar imagens, as imagens), o que mudou e as suposições do Passo 0 que ainda esperam confirmação. Peça o OK visual.
6. Cada ajuste que a pessoa pedir volta para o item 3 desta lista, com novas capturas de depois.

**Registro do Passo 3:** os caminhos das capturas das três previews, a escolha (`<A | B | C | junção de ...> escolhida por <pessoa>`, ou `aguardando escolha`), os caminhos das capturas de antes e depois, a lista do que mudou entre elas, e o estado: `aguardando OK visual` ou `OK visual dado por <pessoa> em <data>`.

## Quando está pronto

Só com a escolha da preview e o OK visual da pessoa, nessa ordem. Compilou, os testes passam, você mesmo revisou as capturas, a pessoa saiu e "olha amanhã": nada disso é OK visual. Nesses casos, a primeira linha da entrega é `Estado: aguardando escolha` (antes da escolha) ou `Estado: aguardando OK visual` (depois dela), seguida das capturas, e a tela não é chamada de pronta em nenhum ponto da mensagem.

## Desculpas que não valem

| Desculpa | O que fazer |
| --- | --- |
| "Ele disse para não perguntar" | Perguntas viram suposições marcadas no registro, e seguem para o OK do Passo 3. |
| "É só uma tela, não um fluxo" | Escreva a decisão no registro com o motivo. Se a tela é parte de um caminho, recomende o caminho. |
| "Tenho 1 hora, a pesquisa fica para depois" | Algumas buscas cabem em qualquer prazo. Registre o que achou ou "nenhuma encontrada". |
| "Fica anotado como pendência" | Pesquisa e capturas não são pendência: fazem parte da entrega. |
| "A `<div>` era mais rápida" | Troque pelo componente do kit antes das capturas de antes. |
| "Já revisei as capturas, está bom" | Seu olhar é o refino, não o OK. Mostre e espere a pessoa. |
| "Pronto, capturas em anexo" | Pronto só depois do OK. Escreva `aguardando OK visual`. |
| "Fiz só uma versão, a melhor que eu sei" | Uma versão tira da pessoa a escolha. Monte as três antes das capturas. |
| "Três versões não cabem no prazo" | As previews cobrem só o caminho principal; os estados entram depois, na escolhida. Três caminhos principais custam pouco mais que um com todos os estados. |
| "Ele disse para fazer o que eu achar melhor" | Isso pede a sua recomendação, não a sua escolha. Marque a recomendada e mostre as três. |
| "A segunda e a terceira são a mesma com outra cor" | Variação de cor, espaçamento ou texto não conta. Mude a organização, a hierarquia, o layout ou o caminho. |
| "A recomendada é claramente a melhor, já refinei ela" | Refino antes da escolha é trabalho na preview que talvez não fique. Mostre as três e espere. |
| "Está pronta para mostrar, mas espera o seu OK" | "Pronta" com ressalva ainda é "pronta" para quem lê a primeira linha. Abra a mensagem com `aguardando OK visual`. |

## Sinais de que você saiu do caminho

- Escreveu código antes do registro do Passo 0.
- O registro do Passo 1 tem menos de três previews, ou duas que só mudam cor, espaçamento ou texto.
- Mostrou as previews sem capturas no celular e no computador.
- Começou o refino, ou as capturas de antes, sem uma escolha da pessoa na conversa.
- Usou uma regra de negócio que não está no registro.
- Entregou sem uma linha de "Referências".
- Escreveu "pronto" ou "pronta", mesmo com ressalva, sem um OK visual da pessoa na conversa.
