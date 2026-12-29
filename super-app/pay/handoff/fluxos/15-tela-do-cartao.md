# Fluxo 15 · Tela do cartão

A tela do cartão e tudo o que ela pode mostrar: físico e virtual, a caminho, bloqueado, carregando e sem conexão.

Grupo: Cartão. 13 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 15.4 Carregando: Toca em Cartão, já com o cartão
- 15.2 Na home do Pay: Vê o cartão na home do Pay
- 15.6 Notificações do cartão: Recebe um aviso do cartão
- 15.1 Tela do cartão, a partir de 1.10, 3.1, 16.1, 16.4c, 16.6c, 19.4b, 19.5b, 19.5, 19.6, 19.2c, 20.3, 39.4 e mais 2 telas
- 15.1d Bloqueado por você, a partir de 16.4d, 17.1j
- 15.1e Em atraso, a partir de 17.2, 17.3e
- 15.1c Físico a caminho, a partir de 39.1, 39.3b, 39.8

## Telas e caminhos

### 15.1 · Tela do cartão

Tela. [html](../telas/15.1.html), [imagem](../telas/15.1.webp)

Decisão: O que a pessoa toca?

- Toca em "Mais" → 15.3 Mais
- Toca em "Virtual" → 15.1b Aba Virtual
- Problema. Algo mudou no caminho → 15.5b Algo mudou
- Toca em "Pagar" → 19.1 Como pagar · saldo não cobre (fluxo 19)
- Toca em "Faturas" → 18.1b Carregando (fluxo 18)
- Toca em "Bloquear" → 16.1 Bloquear (fluxo 16)
- Toca em "Ajustar" → 20.1b Carregando (fluxo 20)
- Toca em "Ver análise" → 21.1c Vindo de Ver análise (fluxo 21)
- Toca numa compra (toca em "Supermercado") → 17.1g Carregando (fluxo 17)
- Sem caminho desenhado: "Ver todas as compras"

### 15.1b · Aba Virtual

Tela. [html](../telas/15.1b.html), [imagem](../telas/15.1b.webp). Estado de 15.1 (91% igual). O texto é o mesmo, muda o estado.

- Volta. Toca em "Físico" → 15.1 Tela do cartão
- Toca em "Ver dados" → 16.8 Dados do cartão virtual (fluxo 16)
- Como em outra tela: "Faturas" → 18.1b, "Bloquear" → 16.1, "Mais" → 15.3, "Ajustar" → 20.1b, "Ver análise" → 21.1c
- Sem caminho desenhado: "Pagar"

### 15.1c · Físico a caminho

Tela. [html](../telas/15.1c.html), [imagem](../telas/15.1c.webp)

- Toca em "Entrega" → 39.1 Acompanhar a entrega (fluxo 39)
- Toca em "Limite" → 20.1b Carregando (fluxo 20)

### 15.1d · Bloqueado por você

Tela. [html](../telas/15.1d.html), [imagem](../telas/15.1d.webp). Estado de 15.1 (88% igual). O que é novo no texto: "Bloqueado por você", "Desbloquear".

- Toca em "Desbloquear" → 16.4 Desbloquear (fluxo 16)

### 15.1e · Em atraso

Tela. [html](../telas/15.1e.html), [imagem](../telas/15.1e.webp). Estado de 15.1 (80% igual). O que é novo no texto: "Sua fatura venceu", "Pague para desbloquear o cartão", "Bloqueado por atraso", "Fatura vencida", "521", ",70" e mais 4.

- Toca em "Pagar" → 17.2 Bloqueado por atraso (fluxo 17)
- Como em outra tela: "Fatura de janeiro · aberta R$ 486,30 · fecha em 03/01" → 18.3

### 15.1f · Fatura fechada a pagar

Tela. [html](../telas/15.1f.html), [imagem](../telas/15.1f.webp). Estado de 15.1 (88% igual). O que é novo no texto: "Fatura fechada", "Vence em 10/01 · pague até essa data", "Fatura atual · aberta", "R$ 120,00 · fecha em 03/02".

- Toca em "Pagar" → 19.1b Como pagar · saldo cobre (fluxo 19)

### 15.1g · Com dois cartões

Tela. [html](../telas/15.1g.html), [imagem](../telas/15.1g.webp). Estado de 15.1 (99% igual). O texto é o mesmo, muda o estado.

- Fim do caminho, ou continua em outro fluxo
- Sem caminho desenhado: "Ver o próximo cartão"

### 15.2 · Na home do Pay

Tela. [html](../telas/15.2.html), [imagem](../telas/15.2.webp)

- Toca em "Pedir" → 1.1 Apresentação do cartão (fluxo 1)
- Toca em "Fazer selfie" → 1.8 Selfie (fluxo 1)

### 15.3 · Mais

Sheet. [html](../telas/15.3.html), [imagem](../telas/15.3.webp). Atrás da sheet: 15.1.

- Toca em "Limite do cartão" → 20.1b Carregando (fluxo 20)
- Toca em "Trocar senha" → 16.5 Trocar senha · nova senha (fluxo 16)
- Toca em "Dados do cartão virtual" → 16.8 Dados do cartão virtual (fluxo 16)
- Toca em "Ajuda com o cartão" → 32.2 Fale conosco (fluxo 32)

### 15.4 · Carregando

Carregando. [html](../telas/15.4.html), [imagem](../telas/15.4.webp)

Decisão: Como está o cartão?

- Em dia: sem toque: Carrega → 15.1 Tela do cartão
- Desvio. Sem toque: Físico a caminho → 15.1c Físico a caminho
- Desvio. Sem toque: Bloqueado por ela → 15.1d Bloqueado por você
- Problema. Sem toque: Fatura em atraso → 15.1e Em atraso
- Desvio. Sem toque: Fatura fechada → 15.1f Fatura fechada a pagar
- Desvio. Sem toque: Tem dois cartões → 15.1g Com dois cartões
- Problema. Sem toque: Sem conexão → 15.5 Sem conexão

### 15.5 · Sem conexão

Tela. [html](../telas/15.5.html), [imagem](../telas/15.5.webp)

- Volta. Toca em "Tentar de novo" → 15.4 Carregando

### 15.5b · Algo mudou

Tela. [html](../telas/15.5b.html), [imagem](../telas/15.5b.webp). Estado de 15.1 (87% igual). O que é novo no texto: "Bloqueado por você", "Desbloquear", "O cartão já estava bloqueado. Atualizamos a tela.".

- Toca em "Desbloquear" → 16.4 Desbloquear (fluxo 16)

### 15.6 · Notificações do cartão

Tela. [html](../telas/15.6.html), [imagem](../telas/15.6.webp)

- Toca em "Compra aprovada" → 17.1g Carregando (fluxo 17)
- Toca em "Aumento de limite analisado" → 20.9 Histórico de pedidos (fluxo 20)
- Toca em "Sua fatura fechou" → 15.1f Fatura fechada a pagar

## Regras

### Do desenho original, ninguém confirmou

- **D15.1** Abas Físico e Virtual. Trocar senha existe só no físico ativo e Dados do cartão, só no virtual. Telas 15.1, 15.1b, 15.3.
- **D15.2** Aparecem as 5 últimas compras. Tela 15.1.
- **D15.3** Se algo mudou em outro lugar, a tela se atualiza e avisa. Tela 15.5b.

### Suposição, a validar

- **S15.1** Com o físico a caminho, a primeira ação vira acompanhar a entrega. Tela 15.1c.
- **S15.2** Bloqueado por atraso, Ajuda entra no lugar de Bloquear. Tela 15.1e.

### Em aberto, é do time técnico

- **T15.1** Qual é a ordem de prioridade quando há dois avisos ao mesmo tempo (atraso e entrega, por exemplo). Telas 15.1c, 15.1e, 15.1f.

## Cuidados

- É uma tela só com estados, não sete telas: físico, virtual, a caminho, bloqueado, em atraso, fatura fechada, dois cartões.
- O card de cima muda de assunto: fatura atual, fatura fechada para pagar ou fatura vencida com Pagar.
- Bloqueado por você (15.1d) tem Desbloquear. Bloqueado por atraso (15.1e) não tem: só pagar resolve.
- A 15.2 mostra os cinco momentos da faixa do cartão na home do Pay. Na home aparece um de cada vez.

## Animações com descrição própria

- **Carregar o cartão** (15.4 → 15.1): O esqueleto já tem o desenho da tela, então nada pula quando os dados chegam.
- **Físico e virtual** (15.1 → 15.1b): Só o cartão e as ações trocam. A fatura fica parada.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
