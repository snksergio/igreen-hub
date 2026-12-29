# Fluxo 8 · Meus limites

Os limites do dia e da noite, com o que já foi usado, e a troca do valor.

Grupo: Pix. 9 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 8.1b Carregando: Toca em Limites, no Pix
- 8.1b Carregando, a partir de 2.1, 2.3e
- 8.4b O novo limite já vale, a partir de 13.1g

## Telas e caminhos

### 8.1 · Meus limites

Tela. [html](../telas/8.1.html), [imagem](../telas/8.1.webp)

- Editar o noturno → 8.2 Editar limite noturno

### 8.1b · Carregando

Carregando. [html](../telas/8.1b.html), [imagem](../telas/8.1b.webp)

Decisão: Os dados chegaram?

- Sim: sem toque: Carrega → 8.1 Meus limites
- Problema. Sem toque: Não, sem conexão → 8.1c Sem conexão

### 8.1c · Sem conexão

Tela. [html](../telas/8.1c.html), [imagem](../telas/8.1c.webp)

- Volta. Toca em "Tentar de novo" → 8.1b Carregando

### 8.2 · Editar limite noturno

Sheet. [html](../telas/8.2.html), [imagem](../telas/8.2.webp). Atrás da sheet: 8.1.

Decisão: O valor cabe no máximo?

- Sim: toca em "Salvar novo limite" → 8.4 Aumento esperando
- Problema. Não, passou → 8.3 Valor acima do máximo
- Problema. Sim, mas não salvou (toca em "Salvar novo limite") → 8.2b Não salvou
- Desvio. O valor é menor que o atual (toca em "Salvar novo limite") → 8.4b O novo limite já vale

### 8.2b · Não salvou

Tela. [html](../telas/8.2b.html), [imagem](../telas/8.2b.webp). Estado de 8.1 (94% igual). O que é novo no texto: "Não deu para salvar. Seu limite continua o mesmo.".

- Volta. Tenta de novo → 8.2 Editar limite noturno

### 8.3 · Valor acima do máximo

Sheet. [html](../telas/8.3.html), [imagem](../telas/8.3.webp). Estado de 8.2 (87% igual). O que é novo no texto: "25.000", "O máximo é R$ 20.000,00 por noite". Atrás da sheet: 8.1.

- Volta. Baixa o valor → 8.2 Editar limite noturno

### 8.4 · Aumento esperando

Tela. [html](../telas/8.4.html), [imagem](../telas/8.4.webp). Estado de 8.1 (90% igual). O que é novo no texto: "Novo limite noturno: R$ 2.000,00", "Vale a partir de amanhã, 14:25. Até lá, segue o de R$ 1.000,00.", "Cancelar o pedido".

Decisão: O aumento foi aprovado?

- Sim: sem toque: Vale no dia seguinte → 8.4b O novo limite já vale
- Problema. Sem toque: Não → 8.4c Aumento não aprovado
- Volta. Toca em "Cancelar o pedido" → 8.1 Meus limites
- Sem caminho desenhado: "Editar"

### 8.4b · O novo limite já vale

Tela. [html](../telas/8.4b.html), [imagem](../telas/8.4b.webp). Estado de 8.1 (92% igual). O que é novo no texto: "R$ 2.000,00", "Seu novo limite da noite já vale".

- Fim do caminho, ou continua em outro fluxo

### 8.4c · Aumento não aprovado

Tela. [html](../telas/8.4c.html), [imagem](../telas/8.4c.webp). Mesma estrutura de 8.1c (67% igual). O que é novo no texto: "Desta vez não deu para aumentar", "Seu limite da noite continua em R$ 1.000,00. Você pode pedir…", "Voltar aos limites".

- Volta. Toca em "Voltar aos limites" → 8.1 Meus limites

## Regras

### Confirmado

- **C8.1** O aumento do limite Pix vale entre 24 e 48 horas depois do pedido. TEXTO A CORRIGIR: 2.3e e 8.2 ainda dizem "em até 24 horas"; escreva "entre 24 e 48 horas". Em 8.4, o dia e a hora vêm do servidor. Telas 2.3e, 8.2, 8.4. Fonte: Instrução Normativa BCB 512/2024.
- **C8.2** À noite o limite padrão entre pessoas é R$ 1.000,00, das 20h às 6h, até a pessoa pedir outro. Telas 8.1, 2.3e. Fonte: Resolução BCB 142/2021 e Instrução Normativa BCB 512/2024.

### Do desenho original, ninguém confirmou

- **D8.1** De dia vale das 6h às 20h; à noite, das 20h às 6h. Tela 8.1.
- **D8.2** O limite vai de R$ 100 a R$ 20.000 e o uso zera à meia-noite. Telas 8.1, 8.2, 8.3.

### Suposição, a validar

- **S8.1** A redução vale na hora. Telas 8.2, 8.4b.
- **S8.2** O limite soma Pix e TED. Tela 8.1.
- **S8.3** Um aumento pode ser negado, e dá para pedir de novo quando quiser. Tela 8.4c.
- **S8.4** Editar do limite diurno abre a mesma sheet, com "diurno" no lugar de "noturno". Não há tela desenhada. Telas 8.1, 8.2.

### Em aberto, é do time técnico

- **T8.1** O desenho zera os dois usos à meia-noite, mas a noite vai das 20h às 6h. O uso noturno zera às 0h ou às 6h? Tela 8.1.
- **T8.2** Mudar o limite do Pix pede PIN? O desenho salva direto, e o fluxo 20 pede o PIN para subir o limite do cartão. Tela 8.2.
- **T8.3** O que Editar faz enquanto um aumento espera resposta. Tela 8.4.

## Cuidados

- Baixar o limite salva na hora (8.4b); subir deixa um pedido esperando (8.4). É o mesmo botão com dois resultados.
- "Cancelar o pedido" (8.4) vale na hora, sem sheet de confirmação.
- Enquanto o aumento espera, o limite antigo continua valendo e aparece junto.
- A contagem "Faltam 9h 28min" é calculada até a meia-noite.
