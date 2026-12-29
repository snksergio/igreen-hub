# Fluxo 12 · Extrato

Busca, filtros por período, o detalhe de cada movimento e a exportação.

Grupo: Colocar e tirar dinheiro. 11 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 12.1b Carregando: Toca em Extrato
- 12.4b Pix enviado, no extrato: Procura um Pix enviado que foi golpe
- 12.1b Carregando, a partir de 2.1, 6.4b, 21.1, 34.8, 34.8b
- 12.4 Pix recebido, a partir de 13.1
- 12.2 Exportar agora, a partir de 24.5
- 12.1 Extrato, a partir de 35.1e

## Telas e caminhos

### 12.1 · Extrato

Tela. [html](../telas/12.1.html), [imagem](../telas/12.1.webp)

Decisão: O que a pessoa toca?

- Exportar extrato → 12.2 Exportar agora
- Escolhe um Pix recebido (toca em "Pix de Marcos") → 12.4 Pix recebido

### 12.1b · Carregando

Carregando. [html](../telas/12.1b.html), [imagem](../telas/12.1b.webp)

Decisão: Os dados chegaram?

- Desvio. Sem toque: Sim, mas sem movimento → 12.1d Sem movimento
- Sim: sem toque: Carrega → 12.1 Extrato
- Problema. Sem toque: Não, sem conexão → 12.1c Sem conexão
- Como em outra tela: "Exportar extrato" → 12.2

### 12.1c · Sem conexão

Tela. [html](../telas/12.1c.html), [imagem](../telas/12.1c.webp)

- Volta. Toca em "Tentar de novo" → 12.1b Carregando

### 12.1d · Sem movimento

Tela. [html](../telas/12.1d.html), [imagem](../telas/12.1d.webp). Mesma estrutura de 12.1 (69% igual). O que é novo no texto: "Nada nestes 7 dias", "Escolha um período maior para ver os lançamentos anteriores.", "Ver 30 dias".

- Toca em "Ver 30 dias" → 12.1 Extrato

### 12.2 · Exportar agora

Tela. [html](../telas/12.2.html), [imagem](../telas/12.2.webp)

Decisão: O e-mail saiu?

- Sim: toca em "Enviar extrato" → 12.2b Extrato enviado
- Problema. Não (toca em "Enviar extrato") → 12.2c Extrato não enviado
- Toca em "Automático" → 12.3 Envio automático
- Sem caminho desenhado: "Adicionar outro e-mail"

### 12.2b · Extrato enviado

Tela. [html](../telas/12.2b.html), [imagem](../telas/12.2b.webp). Estado de 12.1 (95% igual). O que é novo no texto: "Extrato enviado para marina.alves@email.com".

- Fim do caminho, ou continua em outro fluxo

### 12.2c · Extrato não enviado

Tela. [html](../telas/12.2c.html), [imagem](../telas/12.2c.webp). Estado de 12.2 (96% igual). O que é novo no texto: "Não deu para enviar o extrato. Tente de novo.".

- Volta. Tentar de novo (toca em "Enviar extrato") → 12.2 Exportar agora
- Como em outra tela: "Salvar envio automático" → 12.3b

### 12.3 · Envio automático

Tela. [html](../telas/12.3.html), [imagem](../telas/12.3.webp). Estado de 12.2 (80% igual). O texto é o mesmo, muda o estado.

- Toca em "Salvar envio automático" → 12.3b Envio automático ligado
- Sem caminho desenhado: "Enviar extrato"

### 12.3b · Envio automático ligado

Tela. [html](../telas/12.3b.html), [imagem](../telas/12.3b.webp). Estado de 12.1 (95% igual). O que é novo no texto: "Envio automático ligado. O próximo sai em 01/01.".

- Fim do caminho, ou continua em outro fluxo

### 12.4 · Pix recebido

Tela. [html](../telas/12.4.html), [imagem](../telas/12.4.webp)

- Volta. Volta (toca em o botão de ícone "Voltar") → 12.1 Extrato
- Toca em "Devolver este Pix" → 35.1 Quanto devolver (fluxo 35)

### 12.4b · Pix enviado, no extrato

Tela. [html](../telas/12.4b.html), [imagem](../telas/12.4b.webp)

- Toca em "Contestar este Pix" → 34.3 O que aconteceu (fluxo 34)

## Regras

### Do desenho original, ninguém confirmou

- **D12.1** Filtros de 7, 15 e 30 dias, busca e exportação de um período ou envio automático. Telas 12.1, 12.2, 12.3.

### Suposição, a validar

- **S12.1** O extrato sai em PDF ou planilha, por e-mail. Telas 12.2, 12.2b.
- **S12.2** O envio automático sai no dia 1º. Telas 12.3, 12.3b.

### Em aberto, é do time técnico

- **T12.1** Paginação da lista e quanto tempo de histórico existe. Tela 12.1.

## Cuidados

- A lista é agrupada por dia, com hoje e ontem por extenso.
- Tocar numa linha abre o detalhe certo: Pix recebido (12.4, com devolver), Pix enviado (12.4b, com contestar), compra do cartão (fluxo 17).
