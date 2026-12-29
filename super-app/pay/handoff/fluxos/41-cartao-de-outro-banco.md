# Fluxo 41 · Cartão de outro banco

O cartão de outro banco dentro da carteira: pagar contas sozinho todo mês, trocar o apelido e a cor, ou tirar da carteira.

Grupo: Cartão. 14 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 41.1 Gerenciar o cartão: Toca em Gerenciar, no cartão de outro banco
- 41.5 Escolher as contas: Toca em Usar no pagamento automático, com o cartão já salvo
- 41.1 Gerenciar o cartão, a partir de 3.2
- 41.5 Escolher as contas, a partir de 3.6

## Telas e caminhos

### 41.1 · Gerenciar o cartão

Sheet. [html](../telas/41.1.html), [imagem](../telas/41.1.webp). Atrás da sheet: 3.2.

Decisão: O que a pessoa toca?

- Toca em "Pagamento automático" → 41.2 Pagamento automático
- Desvio. Apelido e cor → 41.3 Apelido e cor
- Desvio. Tirar da carteira → 41.4 Tirar da carteira
- Toca em "Fechar" → 3.2 Cartão de outro banco na frente (fluxo 3)

### 41.2 · Pagamento automático

Tela. [html](../telas/41.2.html), [imagem](../telas/41.2.webp)

- Desliga a conta de luz (toca em "Conta de luz") → 41.2b Desligar a conta de luz

### 41.2b · Desligar a conta de luz

Sheet. [html](../telas/41.2b.html), [imagem](../telas/41.2b.webp). Atrás da sheet: 41.2.

- Toca em "Desligar" → 41.2c Conta desligada
- Volta. Toca em "Manter ligada" → 41.2 Pagamento automático

### 41.2c · Conta desligada

Tela. [html](../telas/41.2c.html), [imagem](../telas/41.2c.webp). Estado de 41.2 (87% igual). O que é novo no texto: "A conta de luz não sai mais do Nubank".

- Fim do caminho, ou continua em outro fluxo

### 41.3 · Apelido e cor

Tela. [html](../telas/41.3.html), [imagem](../telas/41.3.webp)

- Toca em "Salvar" → 41.3b Cartão atualizado

### 41.3b · Cartão atualizado

Tela. [html](../telas/41.3b.html), [imagem](../telas/41.3b.webp)

- Fim do caminho, ou continua em outro fluxo
- Como em outra tela: "Adicionar cartão" → 3.3, "Gerenciar" → 41.1
- Sem caminho desenhado: "Abrir"

### 41.4 · Tirar da carteira

Sheet. [html](../telas/41.4.html), [imagem](../telas/41.4.webp). Mesma estrutura de 41.2b (61% igual). O que é novo no texto: "Tirar o Nubank da carteira?", "A conta de luz sai do pagamento automático. No seu banco, o c…", "Tirar da carteira", "Manter na carteira". Atrás da sheet: 3.2.

- Toca em "Tirar da carteira" → 41.4b Fora da carteira
- Volta. Toca em "Manter na carteira" → 41.1 Gerenciar o cartão

### 41.4b · Fora da carteira

Tela. [html](../telas/41.4b.html), [imagem](../telas/41.4b.webp). Estado de 41.3b (94% igual). O que é novo no texto: "3 cartões · 2 do iGreen e 1 de outro banco", "Nubank", "O Nubank saiu da carteira".

- Fim do caminho, ou continua em outro fluxo

### 41.5 · Escolher as contas

Tela. [html](../telas/41.5.html), [imagem](../telas/41.5.webp). Estado de 41.2 (82% igual). O que é novo no texto: "Quais contas o Nubank vai pagar?", "Avisamos na véspera. Dá para desligar depois.", "Continuar".

- Escolhe a conta de luz e continua (toca em "Continuar") → 41.6 PIN do app

### 41.6 · PIN do app

Tela. [html](../telas/41.6.html), [imagem](../telas/41.6.webp)

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Ligando o pagamento automático") → 41.7 Pagamento automático ligado
- Problema. Digita o PIN. Sim, mas não ligou (enquanto confere, diz "Ligando o pagamento automático") → 41.6b Não foi ligado
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 41.6b · Não foi ligado

Tela. [html](../telas/41.6b.html), [imagem](../telas/41.6b.webp)

- Volta. Toca em "Tentar de novo" → 41.6 PIN do app
- Toca em "Ver meus cartões" → 3.1 Meus cartões (fluxo 3)

### 41.7 · Pagamento automático ligado

Tela. [html](../telas/41.7.html), [imagem](../telas/41.7.webp)

Decisão: No dia, o banco aprova?

- Sim: sem toque: Chega o vencimento → 41.8 Conta paga
- Problema. Sem toque: Não, ele recusou → 41.7b O cartão recusou
- Toca em "Ver meus cartões" → 3.1 Meus cartões (fluxo 3)

### 41.7b · O cartão recusou

Tela. [html](../telas/41.7b.html), [imagem](../telas/41.7b.webp). Mesma estrutura de 41.6b (91% igual). O que é novo no texto: "O Nubank recusou a conta de luz", "São R$ 274,10, com vencimento hoje. Pague de outro jeito para…", "Pagar com o saldo do Pay".

- Toca em "Pagar com o saldo do Pay" → 10.1 Ler o código de barras (fluxo 10)
- Toca em "Ver meus cartões" → 3.1 Meus cartões (fluxo 3)

### 41.8 · Conta paga

Tela. [html](../telas/41.8.html), [imagem](../telas/41.8.webp)

- Toca em "Ver meus cartões" → 3.1 Meus cartões (fluxo 3)

## Regras

### Suposição, a validar

- **S41.1** O cartão de outro banco paga contas iGreen sozinho todo mês: conta de luz e plano do celular. Telas 41.2, 41.5, 41.7.
- **S41.2** Avisamos na véspera e dá para desligar quando quiser. Telas 41.2, 41.5, 41.7.
- **S41.3** Tirar da carteira desliga os pagamentos automáticos desse cartão. Telas 41.4, 41.4b.

### Em aberto, é do time técnico

- **T41.1** Quais contas aceitam cartão de outro banco e quantas vezes a cobrança é tentada. Telas 41.5, 41.7b.

## Cuidados

- Tirar da carteira não cancela o cartão no banco; o texto diz isso.
- Se o cartão recusar (41.7b), a conta não fica paga e a tela oferece outro jeito no mesmo dia.
