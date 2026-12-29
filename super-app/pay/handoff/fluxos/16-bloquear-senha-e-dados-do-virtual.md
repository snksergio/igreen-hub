# Fluxo 16 · Bloquear, senha e dados do virtual

Bloquear e desbloquear com o PIN, trocar a senha do físico e ver os dados do virtual por 60 segundos.

Grupo: Cartão. 18 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 16.1 Bloquear: Toca em Bloquear, no cartão
- 16.5 Trocar senha · nova senha: Toca em Trocar senha
- 16.8 Dados do cartão virtual: Toca em Dados do cartão virtual
- 16.8 Dados do cartão virtual, a partir de 1.10, 15.1b, 15.3, 29.6
- 16.4 Desbloquear, a partir de 15.1d, 15.5b, 32.3
- 16.1 Bloquear, a partir de 15.1
- 16.5 Trocar senha · nova senha, a partir de 15.3, 39.4

## Telas e caminhos

### 16.1 · Bloquear

Sheet. [html](../telas/16.1.html), [imagem](../telas/16.1.webp). Atrás da sheet: 15.1.

- Toca em "Bloquear cartão" → 16.2 PIN do app
- Toca em "Cancelar" → 15.1 Tela do cartão (fluxo 15)
- Toca em "Peça outro cartão" → 39.5 Pedir outro (fluxo 39)

### 16.2 · PIN do app

Tela. [html](../telas/16.2.html), [imagem](../telas/16.2.webp)

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Bloqueando o cartão") → 16.3 Cartão bloqueado
- Problema. Digita o PIN. Sim, mas não bloqueou (enquanto confere, diz "Bloqueando o cartão") → 16.2b Não bloqueou
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 16.2b · Não bloqueou

Tela. [html](../telas/16.2b.html), [imagem](../telas/16.2b.webp)

- Volta. Toca em "Tentar de novo" → 16.2 PIN do app
- Toca em "Ligar agora" → 32.2 Fale conosco (fluxo 32)

### 16.3 · Cartão bloqueado

Tela. [html](../telas/16.3.html), [imagem](../telas/16.3.webp)

- Toca em "Desbloquear" → 16.4 Desbloquear
- Como em outra tela: "Faturas" → 18.1b, "Mais" → 15.3, "Ajustar" → 20.1b, "Ver análise" → 21.1c
- Sem caminho desenhado: "Pagar", "Ver todas as compras"

### 16.4 · Desbloquear

Sheet. [html](../telas/16.4.html), [imagem](../telas/16.4.webp). Mesma estrutura de 16.1 (67% igual). O que é novo no texto: "Desbloquear o cartão físico?", "Ele volta a aceitar compras assim que você confirmar com o PI…", "Desbloquear cartão". Atrás da sheet: 15.1d.

Decisão: Desbloqueia mesmo?

- Sim: toca em "Desbloquear cartão" → 16.4b PIN do app
- Volta. Toca em "Cancelar" → 16.3 Cartão bloqueado

### 16.4b · PIN do app

Tela. [html](../telas/16.4b.html), [imagem](../telas/16.4b.webp). Mesma estrutura de 16.2 (86% igual). O que é novo no texto: "Desbloquear cartão", "Desbloquear o cartão físico", "Final 4821 · volta a comprar na hora".

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Desbloqueando o cartão") → 16.4c Cartão desbloqueado
- Problema. Digita o PIN. Sim, mas não desbloqueou (enquanto confere, diz "Desbloqueando o cartão") → 16.4d Não desbloqueou
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 16.4c · Cartão desbloqueado

Tela. [html](../telas/16.4c.html), [imagem](../telas/16.4c.webp). Estado de 16.3 (88% igual). O que é novo no texto: "Cartão físico desbloqueado".

- Sem toque: O aviso some → 15.1 Tela do cartão (fluxo 15)
- Como em outra tela: "Bloquear" → 16.1

### 16.4d · Não desbloqueou

Tela. [html](../telas/16.4d.html), [imagem](../telas/16.4d.webp). Mesma estrutura de 16.2b (91% igual). O que é novo no texto: "O cartão ainda está bloqueado", "A conexão caiu antes de terminar. O virtual continua funciona…", "Voltar ao cartão".

- Volta. Toca em "Tentar de novo" → 16.4b PIN do app
- Toca em "Voltar ao cartão" → 15.1d Bloqueado por você (fluxo 15)

### 16.5 · Trocar senha · nova senha

Tela. [html](../telas/16.5.html), [imagem](../telas/16.5.webp). Mesma estrutura de 16.4b (65% igual). O que é novo no texto: "Trocar senha", "1 de 2", "Crie a nova senha do cartão", "4 números para as compras com o cartão físico.", "Não é o PIN do app. É a senha das compras com o cartão físico…".

Decisão: A senha é segura?

- Sim: digita a senha. Cria a senha → 16.6 Repita a senha
- Problema. Digita a senha. Não, é fácil demais → 16.5b Senha fácil

### 16.5b · Senha fácil

Tela. [html](../telas/16.5b.html), [imagem](../telas/16.5b.webp). Estado de 16.5 (84% igual). O que é novo no texto: "Essa senha é fácil de adivinhar. Escolha outra, sem sequência…".

- Volta. Digita outra → 16.5 Trocar senha · nova senha

### 16.6 · Repita a senha

Tela. [html](../telas/16.6.html), [imagem](../telas/16.6.webp). Estado de 16.5 (84% igual). O que é novo no texto: "2 de 2", "Repita a nova senha", "Para ter certeza de que é essa.".

Decisão: As duas são iguais?

- Sim: digita a senha. Repete a senha (termina na etiqueta "Senha trocada") → 16.7 Senha trocada
- Problema. Digita a senha. Não, são diferentes → 16.6b Senhas diferentes
- Problema. Digita a senha. Sim, mas não trocou (a resposta aparece só na próxima tela) → 16.6c Senha não trocada

### 16.6b · Senhas diferentes

Tela. [html](../telas/16.6b.html), [imagem](../telas/16.6b.webp). Estado de 16.5b (86% igual). O que é novo no texto: "2 de 2", "Repita a nova senha", "Para ter certeza de que é essa.", "As senhas não são iguais. Digite a nova senha de novo.".

- Volta. Digita de novo → 16.6 Repita a senha

### 16.6c · Senha não trocada

Tela. [html](../telas/16.6c.html), [imagem](../telas/16.6c.webp). Mesma estrutura de 16.4d (94% igual). O que é novo no texto: "A senha não foi trocada", "A conexão caiu antes de terminar. A senha antiga continua val…".

- Volta. Toca em "Tentar de novo" → 16.6 Repita a senha
- Toca em "Voltar ao cartão" → 15.1 Tela do cartão (fluxo 15)

### 16.7 · Senha trocada

Tela. [html](../telas/16.7.html), [imagem](../telas/16.7.webp). Estado de 16.3 (88% igual). O que é novo no texto: "Senha do cartão alterada".

- Fim do caminho, ou continua em outro fluxo

### 16.8 · Dados do cartão virtual

Tela. [html](../telas/16.8.html), [imagem](../telas/16.8.webp)

- Sem toque: O tempo vai acabando → 16.8b Tempo acabando

### 16.8b · Tempo acabando

Tela. [html](../telas/16.8b.html), [imagem](../telas/16.8b.webp). Estado de 16.8 (93% igual). O que é novo no texto: "Os dados somem em 0:08", "Número do cartão copiado".

- Sem toque: Acabou o tempo → 16.8c Dados escondidos

### 16.8c · Dados escondidos

Tela. [html](../telas/16.8c.html), [imagem](../telas/16.8c.webp). Estado de 16.8 (83% igual). O que é novo no texto: "Os dados foram escondidos", "•••• •••• •••• 7350", "Mostrar dados".

Decisão: Os dados voltaram?

- Volta. Toca em "Mostrar dados" → 16.8 Dados do cartão virtual
- Problema. Não (toca em "Mostrar dados") → 16.8d Não deu para mostrar

### 16.8d · Não deu para mostrar

Tela. [html](../telas/16.8d.html), [imagem](../telas/16.8d.webp). Estado de 16.8 (81% igual). O que é novo no texto: "Os dados foram escondidos", "•••• •••• •••• 7350", "Mostrar dados", "Não deu para mostrar os dados. Tente de novo.".

- Volta. Tentar de novo (toca em "Mostrar dados") → 16.8c Dados escondidos

## Regras

### Do desenho original, ninguém confirmou

- **D16.1** Bloquear e desbloquear pedem o PIN. Telas 16.1, 16.2, 16.4, 16.4b.
- **D16.2** Os dados do virtual somem em 60 segundos, com contagem. Cada campo tem copiar. Telas 16.8, 16.8b, 16.8c.
- **D16.3** Não dá para tirar print da tela dos dados. Tela 16.8.
- **D16.4** A senha nova segue as mesmas regras da primeira: 4 números, sem sequência nem repetição. Telas 16.5, 16.5b, 16.6, 16.6b.

### Suposição, a validar

- **S16.1** Bloquear vale para um cartão de cada vez. O virtual segue funcionando. Telas 16.1, 16.3.

### Em aberto, é do time técnico

- **T16.1** Os números do cartão vêm direto do parceiro e não passam pelos registros do app. Telas 16.8, 16.8d.

## Cuidados

- Na 16.8, bloqueie print e gravação e esconda os dados quando o app vai para segundo plano. Copiar limpa a área de transferência depois de um tempo.
- A contagem usa a hora de início, não um contador que para quando o app dorme.
- Se o bloqueio falhar (16.2b), a tela diz que o cartão ainda funciona e já mostra o telefone.

## Animações com descrição própria

- **Bloquear** (16.2 → 16.3): O PIN confirma e o cartão já aparece apagado, com o cadeado.
- **Fim do tempo do virtual** (16.8b → 16.8c): A barra termina e os números viram pontos.
- **Senha trocada** (16.6 → 16.7): As caixas ficam verdes, se juntam no meio e viram a confirmação. A tela segue sozinha.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
