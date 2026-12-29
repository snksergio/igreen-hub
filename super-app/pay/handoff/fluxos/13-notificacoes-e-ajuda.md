# Fluxo 13 · Notificações e ajuda

As notificações, a central de ajuda, um artigo aberto e o aviso de serviço fora do ar.

Grupo: Conta e ajuda. 11 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 13.1b Carregando: Toca no sino
- 13.1g As respostas que chegaram: Abre o sino quando as respostas chegam
- 13.2 Ajuda: Toca em Ajuda
- 13.4 Serviço fora do ar: O serviço está fora do ar

## Telas e caminhos

### 13.1 · Notificações

Tela. [html](../telas/13.1.html), [imagem](../telas/13.1.webp)

- Toca em "Cobrança paga" → 6.4b Cobrança paga (fluxo 6)
- Amanhã sai um Pix agendado (toca em "Amanhã sai") → 4.7 Agendados (fluxo 4)
- Toca em "Pix recebido" → 12.4 Pix recebido (fluxo 12)
- Novo acesso na sua conta (toca em "Novo acesso") → 13.1e Novo acesso
- Sem caminho desenhado: "Marcar todas como lidas"

### 13.1b · Carregando

Carregando. [html](../telas/13.1b.html), [imagem](../telas/13.1b.webp)

Decisão: Os dados chegaram?

- Desvio. Sem toque: Sim, mas sem avisos → 13.1d Nenhuma notificação
- Sim: sem toque: Carrega → 13.1 Notificações
- Problema. Sem toque: Não, sem conexão → 13.1c Sem conexão

### 13.1c · Sem conexão

Tela. [html](../telas/13.1c.html), [imagem](../telas/13.1c.webp)

- Volta. Toca em "Tentar de novo" → 13.1b Carregando

### 13.1d · Nenhuma notificação

Tela. [html](../telas/13.1d.html), [imagem](../telas/13.1d.webp). Mesma estrutura de 13.1c (63% igual). O que é novo no texto: "Tudo em dia", "Avisos de Pix, cartão, cobranças e segurança aparecem aqui.".

- Fim do caminho, ou continua em outro fluxo

### 13.1e · Novo acesso

Tela. [html](../telas/13.1e.html), [imagem](../telas/13.1e.webp)

Decisão: Foi a própria pessoa?

- Volta. Toca em "Fui eu" → 13.1 Notificações
- Problema. Toca em "Não fui eu" → 13.1f Conta protegida

### 13.1f · Conta protegida

Tela. [html](../telas/13.1f.html), [imagem](../telas/13.1f.webp)

- Toca em "Trocar a senha" → 30.7 Senha · para onde mandar (fluxo 30)
- Toca em "Falar com a gente" → 32.2 Fale conosco (fluxo 32)

### 13.1g · As respostas que chegaram

Tela. [html](../telas/13.1g.html), [imagem](../telas/13.1g.webp)

- Toca em "Seu dinheiro voltou" → 34.8 O dinheiro voltou (fluxo 34)
- Toca em "Sua chave chegou" → 7.5c A chave chegou (fluxo 7)
- Toca em "Cartão liberado" → 17.5b Cartão liberado (fluxo 17)
- Toca em "Novo limite da noite" → 8.4b O novo limite já vale (fluxo 8)
- Toca em "Compra contestada" → 17.1k Contestação aceita (fluxo 17)

### 13.2 · Ajuda

Tela. [html](../telas/13.2.html), [imagem](../telas/13.2.webp)

Decisão: A busca achou a dúvida?

- Sim: toca em "Como fazer um Pix" → 13.3 Artigo
- Desvio. Não → 13.2b Busca sem resultado
- Sem caminho desenhado: "Como bloquear meu cartão", "Como trocar a senha ou o PIN", "Quais são os limites de transferência", "Até que horas a TED cai no dia", "Como ligar a biometria", "Chat Respondemos em minutos, todo dia"

### 13.2b · Busca sem resultado

Tela. [html](../telas/13.2b.html), [imagem](../telas/13.2b.webp)

- Volta. Tenta outras palavras → 13.2 Ajuda
- Toca em "Chat" → 32.3 Chat com a Sol (fluxo 32)

### 13.3 · Artigo

Sheet. [html](../telas/13.3.html), [imagem](../telas/13.3.webp). Atrás da sheet: 13.2.

- Toca em "Fazer um Pix agora" → 2.2 Para quem (fluxo 2)

### 13.4 · Serviço fora do ar

Tela. [html](../telas/13.4.html), [imagem](../telas/13.4.webp). Mesma estrutura de 13.1c (73% igual). O que é novo no texto: "Cartões fora do ar agora", "Estamos arrumando uma falha. Seu saldo e seus Pix seguem func…", "Voltar ao início".

- Toca em "Tentar de novo" → 23.1c Carregando (fluxo 23)
- Toca em "Voltar ao início" → 23.1 Home com o convite (fluxo 23)

## Regras

### Do desenho original, ninguém confirmou

- **D13.1** Notificação abre a tela do assunto. Telas 13.1, 13.1g.

### Suposição, a validar

- **S13.1** "Não fui eu" em um acesso novo desliga o aparelho e para Pix e cartões até a pessoa trocar a senha. Telas 13.1e, 13.1f.

### Em aberto, é do time técnico

- **T13.1** O que "Não fui eu" bloqueia de verdade no servidor, e em que ordem. Telas 13.1e, 13.1f.
- **T13.2** Quem escreve os artigos da ajuda e de onde eles vêm. Telas 13.2, 13.3.

## Cuidados

- O aviso de serviço fora do ar (13.4) diz o que continua funcionando. Ele cobre só a área com problema, não o app.
- Lida e não lida mudam só o ponto e o peso do texto.
