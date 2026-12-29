# Fluxo 31 · PIN de transação

Do PIN atual ao aviso de pronto, com todos os erros. Errar três vezes bloqueia o PIN.

Grupo: Conta e ajuda. 10 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 31.1 PIN atual: Toca em Alterar o PIN
- 31.1c PIN bloqueado, a partir de 1.7c, 1.7, 2.5, 4.5, 5.3c, 10.4, 11.3c, 16.2, 16.4b, 17.3d, 19.4, 20.5 e mais 10 telas
- 31.1 PIN atual, a partir de 27.4

## Telas e caminhos

### 31.1 · PIN atual

Tela. [html](../telas/31.1.html), [imagem](../telas/31.1.webp)

Decisão: O PIN está certo?

- Sim: digita → 31.2 Novo PIN
- Problema. Digita. Não → 31.1b PIN errado
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 31.1b · PIN errado

Tela. [html](../telas/31.1b.html), [imagem](../telas/31.1b.webp). Estado de 31.1 (85% igual). O que é novo no texto: "PIN errado. Você ainda tem 2 tentativas.".

Decisão: Errou três vezes?

- Sim: digita (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado
- Volta. Lembra e acerta → 31.1 PIN atual
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 31.1c · PIN bloqueado

Sheet. [html](../telas/31.1c.html), [imagem](../telas/31.1c.webp). Atrás da sheet: 31.1b.

- Toca em "Criar um PIN novo" → 37.1 O que vamos pedir (fluxo 37)
- Toca em "Agora não" → 27.4 iGreen Pay (fluxo 27)

### 31.2 · Novo PIN

Tela. [html](../telas/31.2.html), [imagem](../telas/31.2.webp). Estado de 31.1 (86% igual). O que é novo no texto: "2 de 3", "Crie o novo PIN", "6 números. Evite sequência, número repetido e a sua data de n…".

Decisão: O PIN novo é seguro?

- Sim: digita → 31.3 Repita o novo PIN
- Problema. Digita. Não, é fácil demais → 31.2b PIN fácil
- Problema. Digita. Não, é igual ao de hoje → 31.2c Igual ao de hoje

### 31.2b · PIN fácil

Tela. [html](../telas/31.2b.html), [imagem](../telas/31.2b.webp). Estado de 31.1b (90% igual). O que é novo no texto: "2 de 3", "Crie o novo PIN", "6 números. Evite sequência, número repetido e a sua data de n…", "Esse PIN é fácil de adivinhar. Escolha outro, sem sequência n…".

- Volta. Digita outro → 31.2 Novo PIN

### 31.2c · Igual ao de hoje

Tela. [html](../telas/31.2c.html), [imagem](../telas/31.2c.webp). Estado de 31.1b (90% igual). O que é novo no texto: "2 de 3", "Crie o novo PIN", "6 números. Evite sequência, número repetido e a sua data de n…", "Esse já é o seu PIN de hoje. Escolha um diferente.".

- Volta. Digita outro → 31.2 Novo PIN

### 31.3 · Repita o novo PIN

Tela. [html](../telas/31.3.html), [imagem](../telas/31.3.webp). Estado de 31.1 (86% igual). O que é novo no texto: "3 de 3", "Repita o novo PIN", "Para ter certeza de que é esse.".

Decisão: Os dois são iguais?

- Sim: digita o PIN. Repete o PIN (enquanto confere, diz "Trocando o PIN") → 31.4 PIN alterado
- Problema. Digita. Não → 31.3b PINs diferentes
- Problema. Digita o PIN. Sim, mas não trocou (enquanto confere, diz "Trocando o PIN") → 31.3c PIN não trocado

### 31.3b · PINs diferentes

Tela. [html](../telas/31.3b.html), [imagem](../telas/31.3b.webp). Estado de 31.1b (89% igual). O que é novo no texto: "3 de 3", "Repita o novo PIN", "Para ter certeza de que é esse.", "Os PINs não são iguais. Crie o novo PIN de novo.".

- Volta. Digita de novo → 31.3 Repita o novo PIN

### 31.3c · PIN não trocado

Tela. [html](../telas/31.3c.html), [imagem](../telas/31.3c.webp)

- Volta. Toca em "Tentar de novo" → 31.3 Repita o novo PIN
- Toca em "Voltar às configurações" → 27.4 iGreen Pay (fluxo 27)

### 31.4 · PIN alterado

Tela. [html](../telas/31.4.html), [imagem](../telas/31.4.webp)

- Toca em "Central de ajuda" → 32.1b Carregando (fluxo 32)
- Como em outra tela: "Ver detalhamento Você economizou R$ 184,20 em 2026" → 27.5, "Alterar o PIN de transação Os 6 números de Pix e pagamentos" → 31.1, "Meus celulares Os que podem usar a sua conta" → 38.6, "Sair da conta Para entrar de novo, só o CPF e a senha" → 33.1b
- Sem caminho desenhado: "Meus dados Nome, CPF, e-mail e celular", "Meus cartões 2 do iGreen e 2 de outros bancos", "Fale conosco Chat, telefone e e-mail", "Buscar atualizações Versão 1.0.0 (480)", "Encerrar a conta iGreen Pay Cancela os cartões e fecha a conta"

## Regras

### Do desenho original, ninguém confirmou

- **D31.1** O PIN recusa sequência, repetição e data de nascimento. Telas 31.2, 31.2b.

### Suposição, a validar

- **S31.1** O PIN novo não pode ser igual ao de hoje. Tela 31.2c.
- **S31.2** A troca é avisada por e-mail. Tela 31.4.

### Em aberto, é do time técnico

- **T31.1** O PIN de transação e o PIN do app são o mesmo? O desenho trata como um só. Telas 31.1, 1.7.

## Cuidados

- O bloqueio (31.1c) vale para todo lugar que pede PIN, não só para esta tela.
- PINs diferentes (31.3b) voltam para criar de novo, não só para repetir.

## Animações com descrição própria

- **Terceiro erro** (31.1b → 31.1c): O aviso de bloqueio sobe por cima, com o caminho para criar outro PIN.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
