# Fluxo 27 · Configurações e iGreen Pay

O menu geral do app e o do iGreen Pay. Cada linha abre um dos próximos fluxos.

Grupo: Conta e ajuda. 8 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 27.1 Configurações: Toca em Configurações
- 27.4 iGreen Pay, a partir de 28.4b, 28.4, 30.3, 30.1, 30.10, 31.1c, 31.3c, 32.6, 33.2, 33.5, 33.6b, 38.8
- 27.1 Configurações, a partir de 33.1

## Telas e caminhos

### 27.1 · Configurações

Tela. [html](../telas/27.1.html), [imagem](../telas/27.1.webp)

Decisão: O que a pessoa toca?

- IGreen Pay: toca em "iGreen Pay" → 27.4 iGreen Pay
- Toca em "Região dos produtos" → 27.2 Região dos produtos
- Toca em "Notificações" → 27.3 Notificações
- Como em outra tela: "Sair da conta Para entrar de novo, só o CPF e a senha" → 33.1b
- Sem caminho desenhado: "MA Marina Alves marina.alves@email.com", "Quero ser licenciado iGreen Veja como funciona", "Senha de entrada Pedir uma senha nova por código", "Falar com a Sol No chat, 24 horas", "Canais de atendimento Telefone, e-mail e ouvidoria"

### 27.2 · Região dos produtos

Sheet. [html](../telas/27.2.html), [imagem](../telas/27.2.webp). Atrás da sheet: 27.1.

- Volta. Toca em "Salvar" → 27.1 Configurações

### 27.3 · Notificações

Tela. [html](../telas/27.3.html), [imagem](../telas/27.3.webp)

- Volta. Volta (toca em o botão de ícone "Voltar") → 27.1 Configurações

### 27.4 · iGreen Pay

Tela. [html](../telas/27.4.html), [imagem](../telas/27.4.webp). Mesma estrutura de 27.1 (72% igual). O que é novo no texto: "iGreen+ ligado", "Grátis: mais cashback e promoções", "Ver detalhamento", "Você economizou", "R$ 184,20", "em 2026" e mais 26.

Decisão: O que a pessoa toca?

- A chave do iGreen+: Desliga o iGreen+ (toca em o botão de ícone "iGreen+") → 27.6 Desligar o iGreen+
- Toca em "Ver detalhamento" → 27.5 iGreen+
- Toca em "Meus dados" → 28.1c Carregando (fluxo 28)
- Toca em "Dados da conta" → 29.1b Carregando (fluxo 29)
- Toca em "Endereço" → 28.5 Endereço (fluxo 28)
- Toca em "Meus cartões" → 3.1b Carregando (fluxo 3)
- Toca em "Alterar o PIN" → 31.1 PIN atual (fluxo 31)
- Toca em "Meus celulares" → 38.6 Meus celulares (fluxo 38)
- Toca em "Central de ajuda" → 32.1b Carregando (fluxo 32)
- Toca em "Fale conosco" → 32.2 Fale conosco (fluxo 32)
- Buscar atualização (toca em "Buscar") → 32.4 Procurando atualização (fluxo 32)
- Sem caminho desenhado: "Encerrar a conta iGreen Pay Cancela os cartões e fecha a conta"

### 27.4b · Não salvou

Tela. [html](../telas/27.4b.html), [imagem](../telas/27.4b.webp). Estado de 27.4 (97% igual). O que é novo no texto: "Não deu para salvar. O iGreen+ continua ligado.".

- Volta. Tenta de novo (toca em o botão de ícone "iGreen+") → 27.6 Desligar o iGreen+
- Como em outra tela: "Ver detalhamento Você economizou R$ 184,20 em 2026" → 27.5, "Alterar o PIN de transação Os 6 números de Pix e pagamentos" → 31.1, "Meus celulares Os que podem usar a sua conta" → 38.6, "Central de ajuda Perguntas frequentes" → 32.1b
- Sem caminho desenhado: "Meus dados Nome, CPF, e-mail e celular", "Meus cartões 2 do iGreen e 2 de outros bancos", "Fale conosco Chat, telefone e e-mail", "Buscar atualizações Versão 1.0.0 (480)"

### 27.5 · iGreen+

Tela. [html](../telas/27.5.html), [imagem](../telas/27.5.webp)

- Volta. Volta (toca em o botão de ícone "Voltar") → 27.4 iGreen Pay

### 27.6 · Desligar o iGreen+

Sheet. [html](../telas/27.6.html), [imagem](../telas/27.6.webp). Atrás da sheet: 27.4.

Decisão: Desliga mesmo?

- Sim: toca em "Desligar o iGreen+" → 27.6b iGreen+ desligado
- Volta. Toca em "Manter ligado" → 27.4 iGreen Pay
- Problema. Sim, mas não salvou (toca em "Desligar") → 27.4b Não salvou

### 27.6b · iGreen+ desligado

Tela. [html](../telas/27.6b.html), [imagem](../telas/27.6b.webp). Estado de 27.4 (95% igual). O que é novo no texto: "iGreen+ desligado", "Ligue de graça quando quiser", "O que você ganha com ele", "iGreen+ desligado. Ligue de novo quando quiser.".

- Fim do caminho, ou continua em outro fluxo
- Como em outra tela: "Ver detalhamento O que você ganha com ele" → 27.5

## Regras

### Do desenho original, ninguém confirmou

- **D27.1** O menu geral do app e o do Pay são dois níveis. Telas 27.1, 27.4.
- **D27.2** O "até 5% de volta" e "Pix sem tarifa e sem limite" vêm do desenho original, sem confirmação. Tela 27.5.

### Suposição, a validar

- **S27.1** O iGreen+ desliga pela chave, com uma sheet que mostra o que se perde. Telas 27.5, 27.6, 27.6b.

### Em aberto, é do time técnico

- **T27.1** O que muda para quem escolhe "Fora do Brasil". Tela 27.2.

## Cuidados

- Notificações liga e desliga na hora. Se não salvar, a chave volta e o aviso explica (27.4b).
- Notificação desligada no sistema do celular precisa de um caminho para os ajustes, que não está desenhado.

## Animações com descrição própria

- **Chave desligando** (27.6 → 27.6b): A folha desce primeiro. Só então a chave vira, para a pessoa ver o que mudou.
- **Desligar o iGreen+** (27.4 → 27.6): Antes de desligar, a folha pergunta e mostra o que se perde.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
