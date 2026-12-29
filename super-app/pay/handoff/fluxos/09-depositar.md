# Fluxo 9 · Depositar

Três caminhos: Pix na hora, boleto para pagar em dinheiro e os dados da conta para TED.

Grupo: Colocar e tirar dinheiro. 7 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 9.1 Como depositar: Toca em Depositar
- 9.1 Como depositar, a partir de 21.4

## Telas e caminhos

### 9.1 · Como depositar

Tela. [html](../telas/9.1.html), [imagem](../telas/9.1.webp)

Decisão: Como quer pôr dinheiro?

- Com Pix: toca em "Pix" → 9.2 Depositar com Pix
- Toca em "Boleto" → 9.4 Depositar com boleto
- Toca em "Dados da conta" → 9.5 Dados da conta

### 9.2 · Depositar com Pix

Tela. [html](../telas/9.2.html), [imagem](../telas/9.2.webp)

Decisão: O valor vale?

- Sim: toca em "Gerar código Pix" → 9.3 Esperando o Pix
- Problema. Menos de R$ 5,00 → 9.2b Abaixo do mínimo
- Problema. Sim, mas não gerou (toca em "Gerar código Pix") → 9.2c Código não gerado

### 9.2b · Abaixo do mínimo

Tela. [html](../telas/9.2b.html), [imagem](../telas/9.2b.webp). Estado de 9.2 (95% igual). O que é novo no texto: "O mínimo para depositar é R$ 5,00".

- Volta. Aumenta o valor → 9.2 Depositar com Pix

### 9.2c · Código não gerado

Tela. [html](../telas/9.2c.html), [imagem](../telas/9.2c.webp). Estado de 9.2 (92% igual). O que é novo no texto: "Não deu para gerar o código. Tente de novo.".

- Volta. Tentar de novo (toca em "Gerar código Pix") → 9.2 Depositar com Pix

### 9.3 · Esperando o Pix

Tela. [html](../telas/9.3.html), [imagem](../telas/9.3.webp)

Decisão: O Pix caiu?

- Sim: sem toque: Espera o Pix → 24.3 Depósito recebido (fluxo 24)
- Problema. Sem toque: Não, e o prazo passou → 24.4 Código vencido (fluxo 24)
- Toca em "Voltar ao início" → 23.1 Home com o convite (fluxo 23)

### 9.4 · Depositar com boleto

Tela. [html](../telas/9.4.html), [imagem](../telas/9.4.webp)

- Volta. Volta (toca em o botão de ícone "Voltar") → 9.1 Como depositar

### 9.5 · Dados da conta

Tela. [html](../telas/9.5.html), [imagem](../telas/9.5.webp)

- Volta. Volta (toca em o botão de ícone "Voltar") → 9.1 Como depositar

## Regras

### Do desenho original, ninguém confirmou

- **D9.1** Pix cai na hora e sem custo. Telas 9.1, 9.2.
- **D9.2** Pelos dados da conta (TED), cai em até 1 dia útil. Telas 9.1, 9.5.

### Suposição, a validar

- **S9.1** O boleto entra em até 3 dias úteis. Telas 9.1, 9.4.
- **S9.2** O mínimo para depositar é R$ 5,00. Tela 9.2b.

### Em aberto, é do time técnico

- **T9.1** Nome oficial, número e código da instituição que aparecem nos dados da conta. Tela 9.5.

## Cuidados

- A 9.3 fica esperando e muda sozinha quando o Pix chega. O resultado está no fluxo 24.
