# iGreen Pay: telas para replicar em React Native

Esta pasta é o desenho do iGreen Pay: 558 telas em 41 fluxos. O trabalho é **replicar**: a mesma tela, com o mesmo texto, escrita do jeito que o app já escreve código. Nomes, valores e documentos das telas são fictícios.

O número é o endereço de tudo. A tela 2.4b está em `telas/2.4b.html` (a medida exata) e `telas/2.4b.webp` (como tem que ficar), e pertence ao fluxo 2.

## Onde está cada resposta

| Quando | Abra |
|---|---|
| For construir um fluxo | `fluxos/NN-*.md`: caminho entre as telas, regras e cuidados. E `fluxos/geral.md`, que vale para todos |
| For montar a base do app | `sistema/tokens.ts` e `sistema/componentes.md` |
| O html usar algo que o React Native não tem (degradê, máscara, `:has`, grid) | `sistema/css-para-rn.md` |
| For animar qualquer coisa | `sistema/animacoes.md`: tempo, curva, o que move e o toque no meio |
| For conferir em celular pequeno ou com letra grande | `sistema/telas-menores.md` |
| For conferir o tema Premium | `telas/premium/`: as telas com cartão e a primeira de cada fluxo. As outras mudam só o fundo |
| O dev quiser ver tudo que falta decidir | `pendencias.md`: a mesma lista dos fluxos, junta. Para construir, o arquivo do fluxo basta |

`comece-aqui.html` é a página para a pessoa. Tudo que está nela está nos arquivos acima.

## A base, uma vez só

1. **Conheça o app.** Versão do React Native e se a New Architecture está ligada, navegação, tema, componentes, ícones, animação e como a fonte Manrope é carregada. Pronto quando houver uma lista do que será reaproveitado e do que falta criar, mostrada ao dev antes do primeiro código.
2. **Tokens.** Leve os valores de `tokens.ts` para o tema que o app já usa, com os mesmos nomes. Pronto quando os três temas trocarem por um valor só e nenhum componente do Pay tiver cor, tamanho de texto ou raio escrito à mão.
3. **Componentes.** Um por item de `componentes.md`, reaproveitando os do app. Pronto quando todo item da lista existir, com todos os estados, numa tela de teste vista nos temas `default` e `premium`.
4. **Ícones e imagens.** O `data-icon` do html é o nome do Lucide. Se o app tem `lucide-react-native`, importe pelo mesmo nome; se não tem, use o svg de `assets/icons/`. Só estes não são do Lucide e vêm sempre de `assets/icons/`: `bakery`, `card-chip`, `check-large`, `credit-card`, `ellipsis-bold`, `ellipsis-vertical-bold`, `ev-charger`, `file-lines`, `flag-brazil`, `flag-brazil-square`, `igreen-symbol`, `pix`, `qr-code-sample-1`, `qr-code-sample-2`, `qr-code-sample-3`, `qr-code-sample-4`, `qr-code-thumb`, `receipt-outline`, `receipt-outline-short`.

## Cada fluxo

1. **Leia** `fluxos/geral.md` e o arquivo do fluxo inteiro.
2. **Junte os estados.** 558 números não são 558 rotas. "Estado de 8.1" é a mesma rota, com o que muda nela; "Mesma estrutura de 36.7b" é outra tela feita com as mesmas peças; "Atrás da sheet" diz sobre qual tela ela sobe. A letra do número não decide isso: 8.2b é um estado de 8.1, e 8.4c é uma rota. Pronto quando cada número do fluxo estiver numa tabela como rota, sheet ou estado de uma rota.
3. **Construa** olhando o html e a imagem de cada número. Num arquivo do tipo sheet, só o que está em `role="dialog"` é novo; o resto é a tela que fica atrás.
4. **Ligue os caminhos** da seção "Telas e caminhos", inclusive os de problema. Pronto quando toda linha da seção levar ao destino escrito nela e a lista de "Sem caminho desenhado" estiver com o dev.
5. **Confira** cada número lado a lado com o `.webp`, em 390 x 844, e as telas com teclado ou rodapé também em 360 x 640 e com a letra do sistema em 130%. Pronto quando não sobrar diferença sem explicação.
6. **Entregue ao dev** três listas: telas prontas, pendências encostadas (códigos S, D e T) e o que ficou diferente do desenho, com o motivo.

## O que ainda não está decidido

As regras têm quatro situações: confirmada (C), do desenho original (D), suposição (S) e em aberto para o time técnico (T). São 92 suposições, 56 regras do desenho original que ninguém confirmou e 58 perguntas técnicas.

- **S e D**: siga o desenho e deixe o valor num lugar só, com o código no comentário: `const DIAS_PARA_NOVO_PEDIDO = 90; // Pay S1.5, a validar`. Quando alguém decidir, muda uma linha.
- **T**: deixe a costura pronta (tipo, função e dado de exemplo) e pergunte ao dev antes de escolher.
- Quando uma regra **C** disser que o texto da tela precisa mudar, vale a regra.

## O que o html não conta

- Os 48 px vazios no topo são a área segura do aparelho; os 30 a 34 px de baixo, a barra de gestos. No app vêm do sistema, não são espaço fixo.
- Texto, pontuação e quebra são os do html. Dinheiro usa espaço que não quebra (`R$ 50,00` fica sempre junto) e números de largura igual.
- Todo `aria-label` vai para o app com o mesmo texto. O `role` do html vai na prop `role` (`button`, `link`, `switch`, `tab`, `radio`, `alert`, `progressbar`). Dois não existem lá: `dialog` vira `accessibilityViewIsModal` na sheet, e `status` vira `accessibilityLiveRegion="polite"`. Botão só com ícone e sem `aria-label` recebe um nome que diga o que ele faz.
- O que tem menos de 44 px de altura (links, filtros, coração, "Trocar") mantém o desenho e ganha `hitSlop` até 44.
- `data-screen` é a tela, `data-background` é a luz do fundo, `data-chart` é um gráfico com dado de exemplo.

## Fluxos

**Cartão**
- 1 · [Pedir o cartão](fluxos/01-pedir-o-cartao.md) (30 telas)
- 39 · [Cartão físico](fluxos/39-cartao-fisico.md) (12 telas)
- 15 · [Tela do cartão](fluxos/15-tela-do-cartao.md) (13 telas)
- 16 · [Bloquear, senha e dados do virtual](fluxos/16-bloquear-senha-e-dados-do-virtual.md) (18 telas)
- 17 · [Compras e atraso](fluxos/17-compras-e-atraso.md) (21 telas)
- 3 · [Meus cartões](fluxos/03-meus-cartoes.md) (11 telas)
- 41 · [Cartão de outro banco](fluxos/41-cartao-de-outro-banco.md) (14 telas)
- 18 · [Faturas](fluxos/18-faturas.md) (15 telas)
- 19 · [Pagar a fatura](fluxos/19-pagar-a-fatura.md) (11 telas)
- 20 · [Limite](fluxos/20-limite.md) (17 telas)

**Pix**
- 2 · [Área Pix e enviar um Pix](fluxos/02-area-pix-e-enviar-um-pix.md) (19 telas)
- 4 · [Agendar e programar um Pix](fluxos/04-agendar-e-programar-um-pix.md) (14 telas)
- 5 · [Copia e Cola e QR Code](fluxos/05-copia-e-cola-e-qr-code.md) (12 telas)
- 6 · [Receber e cobrar](fluxos/06-receber-e-cobrar.md) (16 telas)
- 34 · [Contestar um Pix](fluxos/34-contestar-um-pix.md) (18 telas)
- 35 · [Devolver um Pix](fluxos/35-devolver-um-pix.md) (14 telas)
- 36 · [Pix Automático](fluxos/36-pix-automatico.md) (25 telas)
- 7 · [Minhas chaves e portabilidade](fluxos/07-minhas-chaves-e-portabilidade.md) (19 telas)
- 40 · [Reivindicar uma chave](fluxos/40-reivindicar-uma-chave.md) (18 telas)
- 25 · [Chaves na Área Pix](fluxos/25-chaves-na-area-pix.md) (6 telas)
- 8 · [Meus limites](fluxos/08-meus-limites.md) (9 telas)
- 26 · [Favoritos no Pix](fluxos/26-favoritos-no-pix.md) (16 telas)
- 14 · [Favoritos](fluxos/14-favoritos.md) (7 telas)

**Colocar e tirar dinheiro**
- 9 · [Depositar](fluxos/09-depositar.md) (7 telas)
- 24 · [Depósito e histórico](fluxos/24-deposito-e-historico.md) (11 telas)
- 10 · [Pagar boleto](fluxos/10-pagar-boleto.md) (12 telas)
- 11 · [Transferir com TED](fluxos/11-transferir-com-ted.md) (10 telas)
- 12 · [Extrato](fluxos/12-extrato.md) (11 telas)

**Acompanhar**
- 21 · [Gestão financeira](fluxos/21-gestao-financeira.md) (10 telas)
- 22 · [Categorias](fluxos/22-categorias.md) (15 telas)
- 23 · [Carteira e iGreen Pay+](fluxos/23-carteira-e-igreen-pay.md) (10 telas)

**Conta e ajuda**
- 27 · [Configurações e iGreen Pay](fluxos/27-configuracoes-e-igreen-pay.md) (8 telas)
- 28 · [Seus dados](fluxos/28-seus-dados.md) (19 telas)
- 29 · [Conta e cartões](fluxos/29-conta-e-cartoes.md) (10 telas)
- 30 · [Digital e senha de entrada](fluxos/30-digital-e-senha-de-entrada.md) (14 telas)
- 31 · [PIN de transação](fluxos/31-pin-de-transacao.md) (10 telas)
- 37 · [Esqueci meu PIN](fluxos/37-esqueci-meu-pin.md) (13 telas)
- 38 · [Celular novo](fluxos/38-celular-novo.md) (11 telas)
- 32 · [Suporte](fluxos/32-suporte.md) (11 telas)
- 33 · [Sair e encerrar](fluxos/33-sair-e-encerrar.md) (10 telas)
- 13 · [Notificações e ajuda](fluxos/13-notificacoes-e-ajuda.md) (11 telas)
