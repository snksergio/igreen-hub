# Fluxo 23 · Carteira e iGreen Pay+

A home do Pay com o convite, a contratação grátis do iGreen Pay+ e a home depois dela.

Grupo: Acompanhar. 10 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 23.1c Carregando: Abre o Pay no app
- 23.1 Home com o convite, a partir de 1.1b, 1.2d, 1.7b, 1.8, 1.8c, 1.8d, 1.9d, 2.7, 9.3, 10.4b, 10.4c, 10.5 e mais 10 telas
- 23.1c Carregando, a partir de 13.4, 33.1b
- 23.2 Carteira Financeira, a partir de 24.1

## Telas e caminhos

### 23.1 · Home com o convite

Tela. [html](../telas/23.1.html), [imagem](../telas/23.1.webp)

Decisão: O que a pessoa toca?

- O convite: Ganhe mais com o iGreen Pay+ (toca em "Ganhe mais") → 23.2 Carteira Financeira
- Fechar o convite → 23.1b Convite fechado
- Toca em "Pix" → 2.1c Carregando (fluxo 2)
- Toca em "Depositar" → 24.1 Depositar com Pix (fluxo 24)
- Toca em "Transferir" → 11.1 Para quem (fluxo 11)
- Mais opções, Pagar boleto (toca em o botão de ícone "Mais opções") → 10.1 Ler o código de barras (fluxo 10)
- Toca em "Pedir" → 1.1 Apresentação do cartão (fluxo 1)
- Toca em "Histórico" → 24.5b Carregando (fluxo 24)
- Toca em "Gestão financeira" → 21.5 Carregando (fluxo 21)
- Como em outra tela: "Central de ajuda Tire todas as suas dúvidas" → 32.1b
- Sem caminho desenhado: "Ver tudo", "Dinheiro adicional Temos uma novidade para você", "Quero ganhar até 5%", "Cartão Solicite e gerencie seus cartões", "Configurações Dados e personalizações pessoais", "Conexão Green Conta de luz com desconto todo mês Saiba como g…", "Linha iGreen Leve seu número e ganhe cashback Saiba como ganhar", "Seguro auto Seguro do carro com parcela mensal Saiba como ganhar", "Eletroposto Carregue seu elétrico na rede iGreen Saiba como g…"

### 23.1b · Convite fechado

Tela. [html](../telas/23.1b.html), [imagem](../telas/23.1b.webp). Estado de 23.1 (97% igual). O que é novo no texto: "Tudo bem. O iGreen Pay+ fica em Benefícios exclusivos, mais a…".

- Fim do caminho, ou continua em outro fluxo
- Como em outra tela: "Depositar" → 24.1, "Mais opções" → 10.1, "Pedir" → 1.1, "Gestão financeira Detalhamento dos gastos e receitas" → 21.5
- Sem caminho desenhado: "Histórico", "Pix", "Transferir"

### 23.1c · Carregando

Carregando. [html](../telas/23.1c.html), [imagem](../telas/23.1c.webp)

Decisão: Os dados chegaram?

- Sim: sem toque: Carrega → 23.1 Home com o convite
- Problema. Sem toque: Não, sem conexão → 23.1d Sem conexão

### 23.1d · Sem conexão

Tela. [html](../telas/23.1d.html), [imagem](../telas/23.1d.webp)

- Volta. Toca em "Tentar de novo" → 23.1c Carregando

### 23.2 · Carteira Financeira

Tela. [html](../telas/23.2.html), [imagem](../telas/23.2.webp)

- Toca em "Contratar grátis" → 23.3 Confira e aceite
- Volta. Fecha (toca em o botão de ícone "Fechar") → 23.1 Home com o convite

### 23.3 · Confira e aceite

Tela. [html](../telas/23.3.html), [imagem](../telas/23.3.webp)

- Aceita e contrata (toca em "Contratar grátis") → 23.4 PIN do app
- Toca em "Agora não" → 23.1 Home com o convite
- Sem caminho desenhado: "Termos do iGreen Pay+", "Política de privacidade"

### 23.4 · PIN do app

Tela. [html](../telas/23.4.html), [imagem](../telas/23.4.webp)

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Ativando o iGreen Pay+") → 23.5 iGreen Pay+ contratado
- Problema. Digita o PIN. Sim, mas não contratou (enquanto confere, diz "Ativando o iGreen Pay+") → 23.4b Não foi contratado
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 23.4b · Não foi contratado

Tela. [html](../telas/23.4b.html), [imagem](../telas/23.4b.webp)

- Volta. Toca em "Tentar de novo" → 23.4 PIN do app
- Toca em "Voltar para a carteira" → 23.1 Home com o convite

### 23.5 · iGreen Pay+ contratado

Tela. [html](../telas/23.5.html), [imagem](../telas/23.5.webp)

- Toca em "Ir para a carteira" → 23.6 Home com o iGreen Pay+
- Sem caminho desenhado: "Ver meus benefícios"

### 23.6 · Home com o iGreen Pay+

Tela. [html](../telas/23.6.html), [imagem](../telas/23.6.webp). Estado de 23.1 (96% igual). O que é novo no texto: "Você já ganhou R$ 25,00".

- Toca em "Gestão financeira" → 21.5 Carregando (fluxo 21)

## Regras

### Do desenho original, ninguém confirmou

- **D23.1** O convite na home pode ser fechado. Telas 23.1, 23.1b.
- **D23.2** O iGreen Pay+ é grátis. Falta confirmar se é para sempre. Telas 23.2, 23.3.

### Suposição, a validar

- **S23.1** Contratar passa por conferência, aceite e PIN. Telas 23.3, 23.4, 23.5.
- **S23.2** O nome aparece como iGreen Pay+ aqui e iGreen+ nas configurações. Falta confirmar se é o mesmo produto. Telas 23.2, 27.5.

### Em aberto, é do time técnico

- **T23.1** O que o iGreen Pay+ libera no saldo, e onde o cashback vale. Tela 23.6.

## Cuidados

- Depois de fechar o convite, um aviso diz onde a oferta continua (23.1b).
- Antes de contratar, o saldo leva "Uso exclusivo para pagar serviços iGreen" (23.1). Depois (23.6), essa linha some e entram a etiqueta iGreen Pay+ e o quanto a pessoa já ganhou.
