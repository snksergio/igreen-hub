# Animações

O movimento explica o que mudou. Tudo desacelera ao chegar. Só quatro peças passam um pouco do ponto e voltam: o botão do interruptor, o toast, o círculo da tela de resultado e a pílula verde do código.

## Regras que valem para todas

| Situação | Regra |
|---|---|
| Curva de quem chega | `easing.out` = `0.22, 1, 0.36, 1` |
| Curva de quem sai | `easing.in` = `0.5, 0, 0.9, 0.4` |
| Curva de quem se desenha ou troca de lugar | `easing.inOut` = `0.65, 0, 0.35, 1` |
| A animação para onde | No desenho do `.webp`, sempre |
| Voltar | A tela volta sem repetir as entradas de dentro dela |
| O que está nas duas telas | Fica parado: cabeçalho, fundo, teclado e botão que se repetem não piscam |
| Toque no meio | O toque novo vale na hora. O que estava andando vai para o fim e a ação segue |
| Toque enquanto confere PIN, senha ou código | Teclado, botões, véu e voltar do Android ficam travados até a resposta |
| Reduzir movimento ligado no aparelho | Mostra o estado final direto. Esqueleto fica parado. Espera usa o indicador do sistema |
| Desempenho | Mova `transform` e `opacity`. Barra que enche é `scaleX` com origem à esquerda |

Se o app usa Reanimated, `withTiming` já respeita a opção de reduzir movimento do aparelho (`ReduceMotion.System` é o padrão) e uma animação nova parte de onde a outra estava. A curva é `Easing.bezier(...easing.out)`.

## Trocar de tela

Use a transição de navegação que o app já tem. Dentro da tela nova:

| O que | Move | Tempo | Curva | Atraso |
|---|---|---|---|---|
| Bloco de conteúdo | sobe 8, opacidade 0 → 1 | 400 | out | 130, mais 28 por bloco, até 8 |
| Linha de lista ou de card | sobe 10, opacidade | 380 | out | mais 38 por linha, até 9 |
| Contatos e cartões na horizontal | vêm 26 da direita, opacidade | 400 | out | mais 40 cada, até 7 |
| Atalhos | escala 0,9 → 1, opacidade | 400 | out | mais 40 cada |
| Esqueleto → conteúdo | o esqueleto apaga em 340 com atraso de 120, o conteúdo entra | 400 | out | 20 |
| Botão que muda de texto | o texto novo aparece, o botão fica | 320 | ease-out | 80 |

## Sheet

| O que | Move | Tempo | Curva |
|---|---|---|---|
| Sobe | da altura dela até 0; véu 0 → 1 em 320 | 520 | out |
| Textos de dentro | sobem 12, opacidade; mais 45 por linha | 400 | out |
| Fecha sem mudar nada | desce; véu junto | 300 | in |
| Fecha depois de uma ação | desce; **só então** a tela de trás muda | 380 | inOut |
| Uma sheet no lugar da outra | a velha desce em 260 (in); a nova sobe 210 depois | 460 | out |
| A mesma sheet muda de estado (erro de valor) | a sheet fica; o que mudou troca de cor e a altura acompanha | 320 | out |
| Arrastada para baixo | segue o dedo; solta e fecha se passou de um quarto da altura ou veio rápido (sugestão, não está no desenho) | 300 | in |

## PIN, senha e código

1. **Digitar.** A tecla responde em 200 e o ponto enche junto com o dedo.
2. **Conferir.** Os pontos saltam 7 para cima, um depois do outro: ciclo de 820, atraso de 62 por ponto. Sobe até 20% do ciclo (`0.3, 0, 0.4, 1`), desce até 46% (`0.5, 0, 0.6, 1`), espera o resto. O teclado apaga até 36% em 260. A frase de espera, escrita em cada caminho dos fluxos ("Enviando Pix"), entra em 300 com atraso de 140. A duração é a da resposta de verdade.
3. **Certo, no fim de um pagamento.** A sheet desce em 560 com atraso de 700 (`0.5, 0, 0.2, 1`). Os pontos ficam verdes, saem do lugar e giram em volta da foto ou do cadeado, formando um anel de 3 de traço. Quando a resposta chega, o anel fecha em 460 (inOut), o círculo verde cresce e o visto se desenha em 340. O título sobe e os dados entram 480 depois, 45 entre blocos. Ver 2.5 → 2.6.
4. **Certo, no meio de um cadastro.** Cada número ganha contorno verde, 45 entre eles, 280 cada. Se o caminho diz "termina na etiqueta", eles se juntam no meio em 400 e viram uma pílula verde de 54: ela cresce em 420, o visto se desenha em 340 e o texto entra em 280. Fica 1 s e a tela segue sozinha. Ver 37.2 → 37.3.
5. **Errado.** Os pontos ficam vermelhos em 200 e a fila balança: 0, −9, 8, −6, 4, −2, 0 em 440, com uma vibração curta. A mensagem abre embaixo em 260. Depois de 1,2 s os pontos limpam e a pessoa digita de novo na mesma tela. Ver 31.1b.

## Peças

| Peça | Move | Tempo | Curva |
|---|---|---|---|
| Aba | a pílula desliza até a outra; a cor do texto troca em 200 | 420 | out |
| Interruptor | o botão anda 20; o trilho troca de cor em 200 | 380 | spring |
| Escolha numa lista | contorno em 200; a marca cresce de 0,6 e o visto se desenha em 260 | 300 | out |
| Linha do tempo | círculo de 0,55 a 1 em 320, visto em 280, fio desce em 240; 180 entre passos | — | out, inOut |
| Passo de agora | contorno verde cresce 12 e some, sem parar | 1600 | ease-out |
| Barra de limite | enche até o valor; 60 entre barras | 860 | out |
| Barra de passos | o traço novo enche da esquerda | 480 | out |
| Valor em destaque | corre até o número, com a mesma quantidade de dígitos | 820 | out |
| Gráfico | a linha corre com os dias; depois surge o ponto de hoje, em 320 | 980 | `0.4, 0, 0.2, 1` |
| Erro de campo | o motivo desce 6 em 320; o campo balança −6, 5, −3, 2 | 420 | ease-out |
| Toast | sobe 16, opacidade; o visto se desenha em 450, com atraso de 250 | 450 | `0.3, 1.3, 0.5, 1` |
| Ícone de sheet de alerta | escala 0,84 → 1 e o traço se desenha em 480 | 420 | out |
| QR Code | escala 0,92 → 1 | 560 | out |
| Esqueleto | brilho da direita para a esquerda, sem parar | 1400 | ease-in-out |
| Botão apertado | escala 0,97 e volta | 260 | ease-out |
| Tecla apertada | o fundo clareia para `track` e volta (sugestão, não está no desenho) | 200 | ease-out |

## Pilha de cartões

Tocar num cartão de trás (3.1 → 3.2) leva 840 no total. Nos primeiros 33% o tocado sobe até 34 acima do topo da pilha, inclina 7 graus e cresce 3%, enquanto os da frente descem, encolhem para 0,94 e escurecem. Aí ele passa para a frente e desce ao lugar (`0.36, 0.06, 0.12, 1`), e os outros fecham atrás, 25 de diferença entre eles. Um brilho cruza o cartão quando pousa. Arrastar faz o mesmo caminho com o dedo.

## Conversa com a Sol

As mensagens entram com 420 entre elas. Antes da última resposta, o balão com três pontos aparece por 860 e cresce até virar a mensagem em 460. Ver 32.2 → 32.3.

As animações que só existem num fluxo estão descritas no fim do arquivo dele.
