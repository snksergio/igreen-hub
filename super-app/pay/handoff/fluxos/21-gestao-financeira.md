# Fluxo 21 · Gestão financeira

O que saiu e o que entrou no mês, por dia e por categoria.

Grupo: Acompanhar. 10 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 21.5 Carregando: Toca em Gestão financeira
- 21.1c Vindo de Ver análise, a partir de 15.1
- 21.5 Carregando, a partir de 23.1, 23.6

## Telas e caminhos

### 21.1 · Gestão financeira

Tela. [html](../telas/21.1.html), [imagem](../telas/21.1.webp)

Decisão: O que a pessoa toca?

- O mês: Escolher o mês → 21.3 Trocar o mês
- Toca em "Proporção" → 21.1b Proporção
- Toca em "Conta" → 21.1d Só a conta
- Como funciona → 21.2 Como funciona
- Troca uma categoria → 22.1 Trocar a categoria (fluxo 22)
- Toca em "Ver todos os lançamentos" → 12.1b Carregando (fluxo 12)
- Toca em "Gerenciar categorias" → 22.2b Carregando (fluxo 22)

### 21.1b · Proporção

Tela. [html](../telas/21.1b.html), [imagem](../telas/21.1b.webp). Estado de 21.1 (80% igual). O texto é o mesmo, muda o estado.

- Volta. Toca em "Evolução" → 21.1 Gestão financeira
- Como em outra tela: "Escolher o mês. Agora: Dezembro 2026" → 21.3, "Ver todos os lançamentos" → 12.1b, "Gerenciar categorias 12 categorias · 2 criadas por você" → 22.2b
- Sem caminho desenhado: "Como funciona"

### 21.1c · Vindo de Ver análise

Tela. [html](../telas/21.1c.html), [imagem](../telas/21.1c.webp). Estado de 21.1 (80% igual). O texto é o mesmo, muda o estado.

- Fim do caminho, ou continua em outro fluxo

### 21.1d · Só a conta

Tela. [html](../telas/21.1d.html), [imagem](../telas/21.1d.webp). Estado de 21.1 (80% igual). O texto é o mesmo, muda o estado.

- Fim do caminho, ou continua em outro fluxo

### 21.2 · Como funciona

Sheet. [html](../telas/21.2.html), [imagem](../telas/21.2.webp)

- Volta. Toca em "Entendi" → 21.1 Gestão financeira

### 21.3 · Trocar o mês

Sheet. [html](../telas/21.3.html), [imagem](../telas/21.3.webp)

- Novembro 2026 (toca em "Novembro") → 21.3b Novembro

### 21.3b · Novembro

Tela. [html](../telas/21.3b.html), [imagem](../telas/21.3b.webp). Mesma estrutura de 21.1d (62% igual). O que é novo no texto: "Novembro 2026", "Mês fechado", "Até 01/11", "Até 02/11", "Até 03/11", "Até 04/11" e mais 94.

- Toca em "Gerenciar categorias" → 22.2b Carregando (fluxo 22)
- Como em outra tela: "Escolher o mês. Agora: Novembro 2026" → 21.3

### 21.4 · Primeiro mês

Tela. [html](../telas/21.4.html), [imagem](../telas/21.4.webp)

- Toca em "Colocar dinheiro na conta" → 9.1 Como depositar (fluxo 9)
- Como em outra tela: "Gerenciar categorias As 10 do app · crie as suas" → 22.2b

### 21.5 · Carregando

Carregando. [html](../telas/21.5.html), [imagem](../telas/21.5.webp)

Decisão: Os dados chegaram?

- Sim: sem toque: Carrega → 21.1 Gestão financeira
- Problema. Sem toque: Sem conexão → 21.5b Sem conexão
- Desvio. Sem toque: Sim, é o primeiro mês → 21.4 Primeiro mês
- Desvio. Sem toque: Sim, veio de Ver análise → 21.1c Vindo de Ver análise

### 21.5b · Sem conexão

Tela. [html](../telas/21.5b.html), [imagem](../telas/21.5b.webp)

- Volta. Toca em "Tentar de novo" → 21.5 Carregando

## Regras

### Do desenho original, ninguém confirmou

- **D21.1** Evolução no mês e Proporção por categoria, com troca de mês. Telas 21.1, 21.1b, 21.3.

### Suposição, a validar

- **S21.1** O filtro separa tudo, só a conta e só o cartão. Telas 21.1c, 21.1d.
- **S21.2** O pagamento da fatura fica fora da soma, porque as compras já contaram no dia em que foram feitas. Telas 21.1, 21.2.
- **S21.3** O cartão conta pelo mês do calendário, não pelo mês da fatura. Telas 21.1, 21.3b.
- **S21.4** A Proporção mostra só o que saiu. Tela 21.1b.

### Em aberto, é do time técnico

- **T21.1** Compra parcelada conta inteira no mês da compra ou parcela por parcela? Tela 21.3b.

## Cuidados

- A linha da Evolução soma dia a dia e para em hoje. Tocar num dia mostra o total até ele.
- Primeiro mês (21.4) não é erro nem vazio comum: explica o que vai aparecer.

## Animações com descrição própria

- **Carregar a gestão** (21.5 → 21.1): O esqueleto vira os números e a linha do gráfico se desenha.
- **Evolução e proporção** (21.1 → 21.1b): A chave desliza e só o miolo do card troca.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
