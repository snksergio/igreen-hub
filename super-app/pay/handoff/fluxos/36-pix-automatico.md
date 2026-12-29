# Fluxo 36 · Pix Automático

Autorizar uma conta para sair sozinha todo mês, pôr um valor máximo, cancelar e o que acontece quando falta saldo.

Grupo: Pix. 25 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 36.1 Como funciona: Toca em Pix Automático
- 36.10 Pagamento agendado: Toca num pagamento agendado
- 36.12 Histórico: Toca em Histórico
- 36.1 Como funciona, a partir de 2.1

## Telas e caminhos

### 36.1 · Como funciona

Tela. [html](../telas/36.1.html), [imagem](../telas/36.1.webp)

- Toca em "Ver minhas contas" → 36.2 Minhas contas
- Toca em "Ler QR Code da empresa" → 5.1 Ler QR Code (fluxo 5)

### 36.2 · Minhas contas

Tela. [html](../telas/36.2.html), [imagem](../telas/36.2.webp)

Decisão: O que a pessoa toca?

- O pedido da empresa: Abre o pedido (toca em "Águas da Cidade") → 36.3 Autorizar uma conta
- Um pagamento de dezembro (toca em "20/12") → 36.10 Pagamento agendado
- Toca em "Histórico" → 36.12 Histórico
- Toca em "Ler QR Code da empresa" → 5.1 Ler QR Code (fluxo 5)

### 36.3 · Autorizar uma conta

Tela. [html](../telas/36.3.html), [imagem](../telas/36.3.webp)

Decisão: A pessoa conhece a conta?

- Sim: Liga o valor máximo (toca em "Valor máximo") → 36.4 Valor máximo
- Autorizar, sem valor máximo (toca em "Autorizar") → 36.6 PIN do app
- Problema. Não, recusa (toca em "Recusar pedido") → 36.3b Recusar

### 36.3b · Recusar

Sheet. [html](../telas/36.3b.html), [imagem](../telas/36.3b.webp). Atrás da sheet: 36.3.

- Toca em "Recusar conta" → 36.3c Pedido recusado
- Volta. Toca em "Voltar" → 36.3 Autorizar uma conta

### 36.3c · Pedido recusado

Tela. [html](../telas/36.3c.html), [imagem](../telas/36.3c.webp). Estado de 36.2 (89% igual). O que é novo no texto: "Pedido recusado. A empresa foi avisada.".

- Volta (toca em o botão de ícone "Voltar") → 2.1 Área Pix (fluxo 2)
- Como em outra tela: "Ler QR Code da empresa" → 5.1
- Sem caminho desenhado: "Histórico"

### 36.4 · Valor máximo

Sheet. [html](../telas/36.4.html), [imagem](../telas/36.4.webp). Atrás da sheet: 36.3.

- Toca em "Usar R$ 150,00" → 36.5 Com valor máximo

### 36.5 · Com valor máximo

Tela. [html](../telas/36.5.html), [imagem](../telas/36.5.webp). Estado de 36.3 (96% igual). O que é novo no texto: "Valor máximo de R$ 150,00", "Conta maior que isso não é paga".

- Toca em "Autorizar" → 36.6 PIN do app
- Como em outra tela: "Recusar pedido" → 36.3b

### 36.6 · PIN do app

Tela. [html](../telas/36.6.html), [imagem](../telas/36.6.webp)

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Autorizando a conta") → 36.7 Conta ligada
- Desvio. Digita o PIN. Sim, e falta a empresa confirmar (enquanto confere, diz "Autorizando a conta") → 36.7b Esperando a empresa
- Problema. Digita o PIN. Sim, mas não ligou (enquanto confere, diz "Autorizando a conta") → 36.7c Não foi ligada
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 36.7 · Conta ligada

Tela. [html](../telas/36.7.html), [imagem](../telas/36.7.webp)

- Toca em "Ver minhas contas" → 36.8 Minhas contas, com a nova
- Toca em "Voltar ao Pix" → 2.1 Área Pix (fluxo 2)

### 36.7b · Esperando a empresa

Tela. [html](../telas/36.7b.html), [imagem](../telas/36.7b.webp)

- Sem toque: A empresa confirma → 36.7 Conta ligada
- Toca em "Voltar ao Pix" → 2.1 Área Pix (fluxo 2)

### 36.7c · Não foi ligada

Tela. [html](../telas/36.7c.html), [imagem](../telas/36.7c.webp). Mesma estrutura de 36.7b (75% igual). O que é novo no texto: "A conta não foi ligada", "A Águas da Cidade não respondeu. Nada será pago até você auto…", "Tentar de novo".

- Volta. Toca em "Tentar de novo" → 36.6 PIN do app
- Toca em "Voltar ao Pix" → 2.1 Área Pix (fluxo 2)

### 36.8 · Minhas contas, com a nova

Tela. [html](../telas/36.8.html), [imagem](../telas/36.8.webp). Estado de 36.2 (93% igual). O texto é o mesmo, muda o estado.

- Abre a conta nova (toca em "Águas da Cidade") → 36.9 Conta ligada, o detalhe

### 36.9 · Conta ligada, o detalhe

Tela. [html](../telas/36.9.html), [imagem](../telas/36.9.webp)

Decisão: O que a pessoa muda?

- Desvio. O valor máximo (toca em "Editar") → 36.9b Mudar o valor máximo
- Problema. Sem toque: A conta veio maior que o máximo → 36.9d A conta passou do máximo
- Desvio. Desligar conta → 36.9e Desligar

### 36.9b · Mudar o valor máximo

Sheet. [html](../telas/36.9b.html), [imagem](../telas/36.9b.webp). Estado de 36.4 (95% igual). O que é novo no texto: "200", "Hoje é R$ 150,00", "Salvar valor máximo". Atrás da sheet: 36.9.

- Toca em "Salvar valor máximo" → 36.9c Valor máximo salvo

### 36.9c · Valor máximo salvo

Tela. [html](../telas/36.9c.html), [imagem](../telas/36.9c.webp). Estado de 36.9 (92% igual). O que é novo no texto: "Máximo de R$ 200,00", "Valor máximo salvo. Vale para as próximas contas.".

- Fim do caminho, ou continua em outro fluxo
- Como em outra tela: "Desligar conta" → 36.9f
- Sem caminho desenhado: "Editar"

### 36.9d · A conta passou do máximo

Tela. [html](../telas/36.9d.html), [imagem](../telas/36.9d.webp). Mesma estrutura de 36.7c (88% igual). O que é novo no texto: "A conta passou do seu máximo", "A Águas da Cidade cobrou R$ 173,20 e o seu máximo é R$ 150,00…", "Pagar esta conta", "Mudar o valor máximo".

- Toca em "Pagar esta conta" → 10.1 Ler o código de barras (fluxo 10)
- Toca em "Mudar o valor máximo" → 36.9b Mudar o valor máximo

### 36.9e · Desligar

Sheet. [html](../telas/36.9e.html), [imagem](../telas/36.9e.webp). Atrás da sheet: 36.9.

- Toca em "Desligar conta" → 36.9f Conta desligada
- Volta. Toca em "Manter ligada" → 36.9 Conta ligada, o detalhe

### 36.9f · Conta desligada

Tela. [html](../telas/36.9f.html), [imagem](../telas/36.9f.webp). Estado de 36.2 (89% igual). O que é novo no texto: "Águas da Cidade desligada".

- Fim do caminho, ou continua em outro fluxo

### 36.10 · Pagamento agendado

Tela. [html](../telas/36.10.html), [imagem](../telas/36.10.webp)

Decisão: Tem saldo no dia?

- Sim: sem toque: Chega o dia 20 → 36.11 Conta paga
- Problema. Sem toque: Não → 36.10d Faltou saldo
- Desvio. Cancelar só este pagamento → 36.10b Cancelar só este
- Toca em "Ver minhas contas" → 36.2 Minhas contas

### 36.10b · Cancelar só este

Sheet. [html](../telas/36.10b.html), [imagem](../telas/36.10b.webp). Mesma estrutura de 36.9e (67% igual). O que é novo no texto: "Cancelar só este pagamento?", "Os R$ 99,90 de 20/12 não saem. A conta continua ligada nos pr…", "Cancelar pagamento", "Manter pagamento". Atrás da sheet: 36.10.

- Toca em "Cancelar pagamento" → 36.10c Pagamento cancelado
- Volta. Toca em "Manter pagamento" → 36.10 Pagamento agendado

### 36.10c · Pagamento cancelado

Tela. [html](../telas/36.10c.html), [imagem](../telas/36.10c.webp). Estado de 36.2 (87% igual). O que é novo no texto: "O pagamento de 20/12 foi cancelado".

- Volta (toca em o botão de ícone "Voltar") → 2.1 Área Pix (fluxo 2)

### 36.10d · Faltou saldo

Tela. [html](../telas/36.10d.html), [imagem](../telas/36.10d.webp). Mesma estrutura de 36.7c (88% igual). O que é novo no texto: "Faltou saldo para a internet", "São R$ 99,90 da Fibra Horizonte. Deposite até as 20h e a gent…", "Depositar agora", "Ver minhas contas".

Decisão: Tem saldo às 20h?

- Sem toque: Sim → 36.11 Conta paga
- Problema. Sem toque: Não → 36.10e Faltou de novo
- Toca em "Depositar agora" → 24.1 Depositar com Pix (fluxo 24)
- Toca em "Ver minhas contas" → 36.2 Minhas contas

### 36.10e · Faltou de novo

Tela. [html](../telas/36.10e.html), [imagem](../telas/36.10e.webp). Mesma estrutura de 36.10d (91% igual). O que é novo no texto: "O pagamento não saiu", "Faltou saldo nas duas tentativas. Pague os R$ 99,90 direto pa…", "Pagar com Pix".

- Toca em "Pagar com Pix" → 2.2 Para quem (fluxo 2)
- Toca em "Ver minhas contas" → 36.2 Minhas contas

### 36.11 · Conta paga

Tela. [html](../telas/36.11.html), [imagem](../telas/36.11.webp)

- Toca em "Ver minhas contas" → 36.2 Minhas contas

### 36.12 · Histórico

Tela. [html](../telas/36.12.html), [imagem](../telas/36.12.webp)

- Volta. Volta (toca em o botão de ícone "Voltar") → 36.2 Minhas contas

## Regras

### Confirmado

- **C36.1** A empresa pede, a pessoa autoriza uma vez e a conta sai sozinha. É grátis para quem paga. Telas 36.1, 36.3. Fonte: manual do Pix, Banco Central (Pix Automático).
- **C36.2** Dá para pôr um valor máximo quando a conta varia. Telas 36.4, 36.9b, 36.9d. Fonte: manual do Pix, Banco Central.
- **C36.3** Um pagamento agendado pode ser cancelado até as 23h59 da véspera. Telas 36.10, 36.10b. Fonte: manual do Pix, Banco Central.
- **C36.4** Sem saldo, há uma nova tentativa no mesmo dia, e a pessoa é avisada. Telas 36.10d, 36.10e. Fonte: manual do Pix, Banco Central; o horário das 20h é exemplo.

### Suposição, a validar

- **S36.1** O pedido da empresa vence se ninguém responder. Telas 36.2, 36.12.

### Em aberto, é do time técnico

- **T36.1** Quanto tempo a empresa leva para confirmar. Telas 36.7b, 36.7c.

## Cuidados

- Pix Automático (a empresa puxa) é diferente de Pix agendado (a pessoa manda, fluxo 4) e de pagamento automático no cartão (fluxo 41). Os nomes não se trocam.
- "Desligar" (36.9e) para a conta inteira; "Cancelar só este" (36.10b) tira um mês.
- Depois do PIN a conta pode ficar esperando a empresa (36.7b); ainda não está ligada.
