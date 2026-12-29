# Fluxo 4 · Agendar e programar um Pix

Uma vez, toda semana ou todo mês: quando começa, quando termina e como fica a programação.

Grupo: Pix. 14 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 4.1 Frequência e início: Toca em Agendar, no Pix
- 4.1 Frequência e início, a partir de 2.1, 2.4
- 4.7b Carregando, a partir de 2.1
- 4.7 Agendados, a partir de 13.1

## Telas e caminhos

### 4.1 · Frequência e início

Tela. [html](../telas/4.1.html), [imagem](../telas/4.1.webp)

- Toca em "Continuar" → 4.2 Até quando
- Sem caminho desenhado: "Trocar"

### 4.2 · Até quando

Tela. [html](../telas/4.2.html), [imagem](../telas/4.2.webp)

- Toca em "Continuar" → 4.3 Como fica
- Sem caminho desenhado: "Uma vez a menos", "Uma vez a mais"

### 4.3 · Como fica

Tela. [html](../telas/4.3.html), [imagem](../telas/4.3.webp)

- Toca em "Confirmar datas" → 4.4 Confira o Pix programado

### 4.4 · Confira o Pix programado

Tela. [html](../telas/4.4.html), [imagem](../telas/4.4.webp)

- Toca em "Programar Pix" → 4.5 PIN do app

### 4.5 · PIN do app

Tela. [html](../telas/4.5.html), [imagem](../telas/4.5.webp)

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Programando o Pix") → 4.6 Pix programado
- Problema. Digita o PIN. Sim, mas não programou (enquanto confere, diz "Programando o Pix") → 4.5b Não foi programado
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 4.5b · Não foi programado

Tela. [html](../telas/4.5b.html), [imagem](../telas/4.5b.webp)

- Volta. Toca em "Tentar de novo" → 4.5 PIN do app
- Toca em "Voltar ao Pix" → 2.1 Área Pix (fluxo 2)

### 4.6 · Pix programado

Tela. [html](../telas/4.6.html), [imagem](../telas/4.6.webp)

- Toca em "Ver meus agendados" → 4.7b Carregando
- Toca em "Voltar ao Pix" → 2.1 Área Pix (fluxo 2)

### 4.7 · Agendados

Tela. [html](../telas/4.7.html), [imagem](../telas/4.7.webp)

Decisão: Tem saldo no dia do envio?

- Sim: Escolhe Marcos Lima (toca em "Marcos Lima") → 4.8 Cancelar agendamento
- Problema. Sem toque: Não, faltou saldo → 4.7e Faltou saldo no dia
- Como em outra tela: "Agendar um Pix" → 4.1

### 4.7b · Carregando

Carregando. [html](../telas/4.7b.html), [imagem](../telas/4.7b.webp)

Decisão: Os dados chegaram?

- Desvio. Sem toque: Sim, mas não tem nenhum → 4.7d Nada agendado
- Sim: sem toque: Carrega → 4.7 Agendados
- Problema. Sem toque: Não, sem conexão → 4.7c Sem conexão

### 4.7c · Sem conexão

Tela. [html](../telas/4.7c.html), [imagem](../telas/4.7c.webp). Mesma estrutura de 4.5b (62% igual). O que é novo no texto: "Agendados", "Não deu para carregar os agendados", "Confira sua conexão com a internet e tente de novo. Os Pix pr…".

- Volta. Toca em "Tentar de novo" → 4.7b Carregando

### 4.7d · Nada agendado

Tela. [html](../telas/4.7d.html), [imagem](../telas/4.7d.webp). Mesma estrutura de 4.7c (68% igual). O que é novo no texto: "Nenhum Pix agendado", "Programe o aluguel, a mesada ou qualquer envio que se repete.", "Agendar um Pix".

- Toca em "Agendar um Pix" → 4.1 Frequência e início

### 4.7e · Faltou saldo no dia

Tela. [html](../telas/4.7e.html), [imagem](../telas/4.7e.webp). Mesma estrutura de 4.5b (88% igual). O que é novo no texto: "O Pix agendado não saiu", "Faltou saldo para os R$ 80,00 de Marcos Lima. Deposite hoje a…", "Depositar agora", "Ver meus agendados".

- Volta. Toca em "Ver meus agendados" → 4.7 Agendados
- Toca em "Depositar agora" → 24.1 Depositar com Pix (fluxo 24)

### 4.8 · Cancelar agendamento

Sheet. [html](../telas/4.8.html), [imagem](../telas/4.8.webp)

Decisão: Cancela mesmo?

- Sim: toca em "Cancelar 12 envios" → 4.8b Agendamento cancelado
- Volta. Toca em "Manter agendamento" → 4.7 Agendados

### 4.8b · Agendamento cancelado

Tela. [html](../telas/4.8b.html), [imagem](../telas/4.8b.webp). Estado de 4.7 (88% igual). O que é novo no texto: "Os 12 envios para Marcos Lima foram cancelados".

- Volta para o Pix (toca em o botão de ícone "Voltar") → 2.1 Área Pix (fluxo 2)

## Regras

### Do desenho original, ninguém confirmou

- **D4.1** O Pix pode sair uma vez, toda semana ou todo mês, com início e fim. Telas 4.1, 4.2.

### Suposição, a validar

- **S4.1** O fim pode ser por data, por número de vezes ou nunca. Tela 4.2.
- **S4.2** Avisamos na véspera de cada envio. Telas 4.3, 4.6.
- **S4.3** Se faltar saldo, o Pix não sai na hora: dá para depositar até as 22h e tentamos de novo. Telas 4.3, 4.7e.
- **S4.4** Dá para cancelar só o próximo envio ou todos. Telas 4.8, 4.8b.

### Em aberto, é do time técnico

- **T4.1** O que acontece quando o dia não existe no mês (31) ou cai em feriado. Telas 4.1, 4.3.
- **T4.2** A que horas o Pix agendado sai, e quantas vezes tentamos. Tela 4.7e.

## Cuidados

- As frases se montam com a escolha ("Toda quarta-feira, a partir de 23/12"; "12 vezes · a última em 10/03/2027"). Calcule, não escreva fixo.
- O PIN autoriza a programação inteira, não cada envio.
- A 4.3 fala da falta de saldo e a 4.7e dá até as 22h: as duas precisam contar a mesma regra quando ela for definida.
