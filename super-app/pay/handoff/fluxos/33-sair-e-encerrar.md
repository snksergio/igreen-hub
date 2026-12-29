# Fluxo 33 · Sair e encerrar

Sair da conta e encerrar o iGreen Pay. O vermelho aparece só onde não dá para voltar atrás.

Grupo: Conta e ajuda. 10 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 33.2 Encerrar a conta?: Toca em Encerrar a conta
- 33.1 Sair da conta: Toca em Sair da conta

## Telas e caminhos

### 33.1 · Sair da conta

Sheet. [html](../telas/33.1.html), [imagem](../telas/33.1.webp). Atrás da sheet: 27.4.

Decisão: Sai mesmo?

- Sim: toca em "Sair da conta" → 33.1b Você saiu
- Toca em "Cancelar" → 27.1 Configurações (fluxo 27)

### 33.1b · Você saiu

Tela. [html](../telas/33.1b.html), [imagem](../telas/33.1b.webp)

- Toca em "Entrar de novo" → 23.1c Carregando (fluxo 23)

### 33.2 · Encerrar a conta?

Sheet. [html](../telas/33.2.html), [imagem](../telas/33.2.webp). Atrás da sheet: 27.4.

Decisão: Quer encerrar?

- Sim: toca em "Quero encerrar" → 33.3 Antes de encerrar
- Toca em "Manter minha conta" → 27.4 iGreen Pay (fluxo 27)

### 33.3 · Antes de encerrar

Tela. [html](../telas/33.3.html), [imagem](../telas/33.3.webp)

- Sem toque: Resolve as pendências → 33.3b Tudo resolvido
- Toca em "Transferir" → 11.1 Para quem (fluxo 11)
- Toca em "Pagar" → 19.1b Como pagar · saldo cobre (fluxo 19)

### 33.3b · Tudo resolvido

Tela. [html](../telas/33.3b.html), [imagem](../telas/33.3b.webp). Mesma estrutura de 33.3 (74% igual). O que é novo no texto: "Tudo certo para encerrar", "Sem saldo e sem fatura em aberto. Agora dá para seguir.", "Saldo zerado", "Transferido em 16/12", "Fatura paga", "Paga em 16/12" e mais 1.

- Toca em "Continuar" → 33.4 Por que você está saindo

### 33.4 · Por que você está saindo

Tela. [html](../telas/33.4.html), [imagem](../telas/33.4.webp)

- Toca em "Continuar" → 33.5 Confirme o encerramento
- Sem caminho desenhado: "Pular"

### 33.5 · Confirme o encerramento

Tela. [html](../telas/33.5.html), [imagem](../telas/33.5.webp)

Decisão: Encerra mesmo?

- Sim: toca em "Encerrar minha conta" → 33.6 PIN do app
- Toca em "Manter minha conta" → 27.4 iGreen Pay (fluxo 27)

### 33.6 · PIN do app

Tela. [html](../telas/33.6.html), [imagem](../telas/33.6.webp)

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Encerrando a conta") → 33.7 Conta encerrada
- Problema. Digita o PIN. Sim, mas entrou dinheiro (enquanto confere, diz "Encerrando a conta") → 33.6b Entrou dinheiro no meio
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 33.6b · Entrou dinheiro no meio

Tela. [html](../telas/33.6b.html), [imagem](../telas/33.6b.webp). Mesma estrutura de 33.1b (75% igual). O que é novo no texto: "A conta ainda não foi encerrada", "Entrou um Pix de R$ 35,00 enquanto você confirmava. Transfira…", "Resolver agora", "Manter minha conta".

- Toca em "Resolver agora" → 33.3 Antes de encerrar
- Toca em "Manter minha conta" → 27.4 iGreen Pay (fluxo 27)

### 33.7 · Conta encerrada

Tela. [html](../telas/33.7.html), [imagem](../telas/33.7.webp)

- Fim do caminho, ou continua em outro fluxo

## Regras

### Suposição, a validar

- **S33.1** A conta só encerra sem saldo e sem fatura em aberto. Telas 33.3, 33.3b.
- **S33.2** Encerrar cancela cartões, Pix programados e cobranças na hora e não tem volta. Telas 33.2, 33.5.
- **S33.3** As chaves Pix ficam livres em até 1 dia útil. Tela 33.7.

### Em aberto, é do time técnico

- **T33.1** O que mais impede o encerramento: parcelas a vencer, portabilidade, contestação aberta. Tela 33.3.
- **T33.2** Encerrar o Pay encerra também o cadastro do app? Tela 33.7.

## Cuidados

- Sair da conta (33.1) e encerrar (33.2) são coisas diferentes. Só encerrar é vermelho.
- O motivo (33.4) é opcional: dá para seguir sem escolher.
- Se entrar dinheiro no meio, o encerramento para (33.6b). O servidor confere de novo depois do PIN.

## Animações com descrição própria

- **Pendências resolvidas** (33.3 → 33.3b): Os vistos entram um depois do outro e o botão acende.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
