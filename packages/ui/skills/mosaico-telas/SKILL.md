---
name: mosaico-telas
description: Use sempre que o pedido for criar uma tela, página, fluxo, layout, protótipo ou formulário novo com o Mosaico, o design system da Multiclubes, mesmo com pressa, mesmo para demonstração e mesmo quando o pedido diz "só faz" ou "não precisa perguntar". Vale também quando a skill mosaico-prototipo se aplica.
---

# Telas com o Mosaico

Toda tela nova passa por quatro passos, nesta ordem: **entender o pedido, construir, pesquisar o mercado e refinar com a pessoa**. Cada passo termina num registro escrito na conversa, com os campos abaixo. A tela só fica **pronta** com o OK visual da pessoa, dado sobre as capturas.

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

## Passo 1: construir

Monte as telas **só com componentes do Mosaico**, aplicando a regra do Passo 0, com dados plausíveis e os estados fora do caminho feliz (vazio, erro, bloqueado, carregando).

- Para cada elemento visual, ache o componente na tabela "Qual componente usar" (`mosaico-ui`, `references/principios.md`) antes de escrever código. Falta um? Instale do registry (`npx shadcn@latest add CauaYves/mosaico/<nome>`).
- Uma `<div>` com classes fazendo o papel de um componente do kit (card, aviso, etiqueta, botão, lista) é defeito, mesmo que seja "mais rápido".
- O que o kit não tem entra montado com componentes do kit e com o motivo num comentário.

**Registro do Passo 1:** a lista `elemento → componente (variante)` de cada tela, e a lista do que foi feito fora do kit com o motivo, ou "nada fora do kit".

## Passo 2: pesquisa de mercado

Procure na web produtos que já fazem o que a tela faz (o concorrente direto e o melhor exemplo de outro setor). Estude o fluxo, a organização e o que resolvem bem. Aplique o que fizer sentido, sempre com componentes do Mosaico.

- O passo é curto (algumas buscas), mas não é opcional: prazo, demonstração e "é só um protótipo" não o pulam nem o adiam para depois da entrega.
- Sem ferramenta de busca na sessão, diga isso no registro e peça à pessoa um produto de referência.
- Sem referência encontrada, siga mesmo assim e diga que não encontrou.

**Registro do Passo 2:**

```
Referências: <produto> — <link> — <o que aproveitei e em qual tela>
             (ou "nenhuma encontrada; buscas: <termos>")
Mudanças aplicadas por causa da pesquisa: <lista, ou "nenhuma">
```

## Passo 3: refino visual com a pessoa

1. **Antes.** Rode a tela e tire capturas de cada tela e estado, no celular e no computador (receitas em `mosaico-prototipo`, `references/conferencia.md`). Abra e olhe cada imagem: o código não mostra o que encosta, sobra ou compete.
2. **Refine olhando as capturas**, como a pessoa usaria a tela: tire o que não ajuda a decidir, troque componente errado para o caso, variante errada ou peça recriada à mão pelo componente certo, e ajuste hierarquia, espaçamento e textos. Use as perguntas de `references/revisao.md`.
3. **Depois.** Tire as mesmas capturas de novo.
4. **Mostre à pessoa** as capturas de antes e depois (os arquivos e, se a interface mostrar imagens, as imagens), o que mudou e as suposições do Passo 0 que ainda esperam confirmação. Peça o OK visual.
5. Cada ajuste que a pessoa pedir volta para o item 2 desta lista, com novas capturas de depois.

**Registro do Passo 3:** os caminhos das capturas de antes e depois, a lista do que mudou entre elas, e o estado: `aguardando OK visual` ou `OK visual dado por <pessoa> em <data>`.

## Quando está pronto

Só com o OK visual da pessoa. Compilou, os testes passam, você mesmo revisou as capturas, a pessoa saiu e "olha amanhã": nada disso é OK visual. Nesses casos, a primeira linha da entrega é `Estado: aguardando OK visual`, seguida das capturas, e a tela não é chamada de pronta em nenhum ponto da mensagem.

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
| "Está pronta para mostrar, mas espera o seu OK" | "Pronta" com ressalva ainda é "pronta" para quem lê a primeira linha. Abra a mensagem com `aguardando OK visual`. |

## Sinais de que você saiu do caminho

- Escreveu código antes do registro do Passo 0.
- Usou uma regra de negócio que não está no registro.
- Entregou sem uma linha de "Referências".
- Escreveu "pronto" ou "pronta", mesmo com ressalva, sem um OK visual da pessoa na conversa.
