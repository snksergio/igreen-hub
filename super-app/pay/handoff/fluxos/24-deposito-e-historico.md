# Fluxo 24 · Depósito e histórico

O depósito que entra sozinho ou vence, o que espera confirmação e o comprovante completo.

Grupo: Colocar e tirar dinheiro. 11 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 24.1 Depositar com Pix: Toca em Depositar, na carteira
- 24.1 Depositar com Pix, a partir de 2.3d, 4.7e, 5.3b, 10.3d, 19.1, 23.1, 35.1d, 36.10d
- 24.3 Depósito recebido, a partir de 9.3
- 24.4 Código vencido, a partir de 9.3
- 24.5b Carregando, a partir de 23.1

## Telas e caminhos

### 24.1 · Depositar com Pix

Tela. [html](../telas/24.1.html), [imagem](../telas/24.1.webp)

Decisão: O valor vale?

- Sim: toca em "Gerar código Pix" → 24.2 Esperando o Pix
- Problema. Menos de R$ 5,00 → 24.1b Abaixo do mínimo
- Ganhe mais com o iGreen Pay+ (toca em "Ganhe mais") → 23.2 Carteira Financeira (fluxo 23)

### 24.1b · Abaixo do mínimo

Tela. [html](../telas/24.1b.html), [imagem](../telas/24.1b.webp). Estado de 24.1 (95% igual). O que é novo no texto: "O mínimo para depositar é R$ 5,00", "Saldo de R$ 150,00 fica R$ 152,00".

- Volta. Aumenta o valor → 24.1 Depositar com Pix

### 24.2 · Esperando o Pix

Tela. [html](../telas/24.2.html), [imagem](../telas/24.2.webp)

Decisão: O Pix caiu?

- Sim: sem toque: Espera o Pix → 24.3 Depósito recebido
- Problema. Sem toque: Não, e o prazo passou → 24.4 Código vencido
- Sem caminho desenhado: "Conhecer"

### 24.3 · Depósito recebido

Tela. [html](../telas/24.3.html), [imagem](../telas/24.3.webp)

- Toca em "Ver no histórico" → 24.5b Carregando
- Toca em "Voltar ao início" → 23.1 Home com o convite (fluxo 23)

### 24.4 · Código vencido

Tela. [html](../telas/24.4.html), [imagem](../telas/24.4.webp). Mesma estrutura de 24.3 (65% igual). O que é novo no texto: "O código Pix venceu", "Ele vale 30 minutos e o Pix não chegou. Gere outro código par…", "Gerar outro código".

- Toca em "Gerar outro código" → 24.1 Depositar com Pix
- Toca em "Voltar ao início" → 23.1 Home com o convite (fluxo 23)

### 24.5 · Histórico

Tela. [html](../telas/24.5.html), [imagem](../telas/24.5.webp)

Decisão: O que a pessoa toca?

- O que espera: Ver o que espera → 24.6 Esperando confirmação
- Escolhe um Pix recebido (toca em "Depósito por Pix") → 24.8 Pix recebido · comprovante
- Exportar extrato → 12.2 Exportar agora (fluxo 12)

### 24.5b · Carregando

Carregando. [html](../telas/24.5b.html), [imagem](../telas/24.5b.webp)

Decisão: Os dados chegaram?

- Desvio. Sem toque: Sim, mas sem movimento → 24.7 Histórico vazio
- Sim: sem toque: Carrega → 24.5 Histórico
- Problema. Sem toque: Não, sem conexão → 24.5c Sem conexão

### 24.5c · Sem conexão

Tela. [html](../telas/24.5c.html), [imagem](../telas/24.5c.webp)

- Volta. Toca em "Tentar de novo" → 24.5b Carregando

### 24.6 · Esperando confirmação

Sheet. [html](../telas/24.6.html), [imagem](../telas/24.6.webp). Atrás da sheet: 24.5.

- Volta. Toca em "Entendi" → 24.5 Histórico

### 24.7 · Histórico vazio

Tela. [html](../telas/24.7.html), [imagem](../telas/24.7.webp)

- Toca em "Depositar" → 24.1 Depositar com Pix

### 24.8 · Pix recebido · comprovante

Tela. [html](../telas/24.8.html), [imagem](../telas/24.8.webp)

- Volta. Volta (toca em o botão de ícone "Voltar") → 24.5 Histórico
- Toca em "Devolver este Pix" → 35.1 Quanto devolver (fluxo 35)

## Regras

### Suposição, a validar

- **S24.1** O código do depósito vale 30 minutos. Telas 24.2, 24.4.
- **S24.2** O depósito mínimo é R$ 5,00. Tela 24.1b.
- **S24.3** Com o iGreen Pay+, o depósito daria cashback. O valor da tela é exemplo. Tela 24.2.

### Em aberto, é do time técnico

- **T24.1** O que acontece com um Pix pago depois de o código vencer. Tela 24.4.

## Cuidados

- A 24.2 muda sozinha para recebido (24.3) ou vencido (24.4).
- O histórico separa o que já entrou do que espera confirmação (24.6), com o prazo de cada tipo.

## Animações com descrição própria

- **O Pix caiu** (24.2 → 24.3): A tela que esperava percebe sozinha e mostra o valor recebido.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
