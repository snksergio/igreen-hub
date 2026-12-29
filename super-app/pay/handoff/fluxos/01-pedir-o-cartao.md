# Fluxo 1 · Pedir o cartão

Da apresentação ao cartão aprovado. No fim, a pessoa cai na tela do cartão: o verde no iGreen Pay, o escuro no Premium.

Grupo: Cartão. 30 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 1.1 Apresentação do cartão: Toca em Cartão, na home do Pay
- 1.1 Apresentação do cartão, a partir de 3.3, 15.2, 23.1
- 1.8 Selfie, a partir de 15.2

## Telas e caminhos

### 1.1 · Apresentação do cartão

Tela. [html](../telas/1.1.html), [imagem](../telas/1.1.webp)

Decisão: O cartão está liberado para ela?

- Sim: toca em "Pedir o iGreen Pay" → 1.2 Escolha do cartão
- Desvio. Ainda não → 1.1b Cartão indisponível
- Toca em "Pedir o Premium" → 1.2b Escolha do cartão, com o Premium
- Sem caminho desenhado: "Como funciona"

### 1.1b · Cartão indisponível

Tela. [html](../telas/1.1b.html), [imagem](../telas/1.1b.webp)

- Toca em "Voltar para o Pay" → 23.1 Home com o convite (fluxo 23)

### 1.2 · Escolha do cartão

Tela. [html](../telas/1.2.html), [imagem](../telas/1.2.webp)

Decisão: Qual cartão ela quer?

- IGreen Pay: toca em "Continuar com o iGreen Pay" → 1.3 Como funciona e aceite
- Desvio. Premium (toca em o botão de ícone "iGreen Pay Premium") → 1.2b Escolha do cartão, com o Premium

### 1.2b · Escolha do cartão, com o Premium

Tela. [html](../telas/1.2b.html), [imagem](../telas/1.2b.webp). Estado de 1.2 (99% igual). O texto é o mesmo, muda o estado.

Decisão: Ela tem o convite?

- Volta. Volta para o iGreen Pay (toca em o botão de ícone "iGreen Pay") → 1.2 Escolha do cartão
- Sim: toca em "Continuar com o Premium" → 1.3b Como funciona, no Premium
- Problema. Ainda não (toca em "Continuar com o Premium") → 1.2c O Premium é por convite

### 1.2c · O Premium é por convite

Tela. [html](../telas/1.2c.html), [imagem](../telas/1.2c.webp). Mesma estrutura de 1.1b (84% igual). O que é novo no texto: "O Premium é por convite", "O seu ainda não chegou. Enquanto isso, o iGreen Pay sai sem a…", "Pedir o iGreen Pay", "Avisar quando chegar".

- Toca em "Pedir o iGreen Pay" → 1.3 Como funciona e aceite
- Toca em "Avisar quando chegar" → 1.2d Aviso do convite

### 1.2d · Aviso do convite

Tela. [html](../telas/1.2d.html), [imagem](../telas/1.2d.webp). Mesma estrutura de 1.2c (76% igual). O que é novo no texto: "A gente avisa você", "Quando o convite do Premium chegar, ele aparece nas suas noti…", "Voltar para o Pay".

- Toca em "Pedir o iGreen Pay" → 1.3 Como funciona e aceite
- Toca em "Voltar para o Pay" → 23.1 Home com o convite (fluxo 23)

### 1.3 · Como funciona e aceite

Tela. [html](../telas/1.3.html), [imagem](../telas/1.3.webp)

- Aceita os termos e continua (toca em "Continuar") → 1.4 Sobre você
- Sem caminho desenhado: "termos do cartão"

### 1.3b · Como funciona, no Premium

Tela. [html](../telas/1.3b.html), [imagem](../telas/1.3b.webp). Estado de 1.3 (99% igual). O que é novo no texto: "O cartão de metal chega em casa".

- Aceita os termos e continua (toca em "Continuar") → 1.4 Sobre você

### 1.4 · Sobre você

Tela. [html](../telas/1.4.html), [imagem](../telas/1.4.webp)

- Toca em "Continuar" → 1.5 Endereço de entrega
- Sem caminho desenhado: "Conferir", "O que é pessoa politicamente exposta?"

### 1.5 · Endereço de entrega

Tela. [html](../telas/1.5.html), [imagem](../telas/1.5.webp)

Decisão: A entrega é neste endereço?

- Sim: toca em "Continuar" → 1.6 Senha do cartão
- Desvio. Não, em outro (toca em "Editar endereço") → 1.5b Outro endereço · erros nos campos

### 1.5b · Outro endereço · erros nos campos

Tela. [html](../telas/1.5b.html), [imagem](../telas/1.5b.webp)

- Toca em "Continuar" → 1.6 Senha do cartão

### 1.6 · Senha do cartão

Tela. [html](../telas/1.6.html), [imagem](../telas/1.6.webp)

Decisão: A senha é segura?

- Sim: digita a senha. Cria a senha → 1.6b Confirmar a senha
- Problema. Digita a senha. Não, é fácil demais → 1.6c Senha fácil recusada

### 1.6b · Confirmar a senha

Tela. [html](../telas/1.6b.html), [imagem](../telas/1.6b.webp). Estado de 1.6 (93% igual). O que é novo no texto: "Confirme a senha", "Digite os mesmos 4 números.".

Decisão: As duas são iguais?

- Sim: digita a senha. Repete a senha (termina na etiqueta "Senha confirmada") → 1.7 Confirmar com o PIN
- Desvio. Digita a senha. Sim, no pedido do Premium (termina na etiqueta "Senha confirmada") → 1.7c PIN do pedido, no Premium
- Problema. Digita a senha. Não, são diferentes → 1.6d Senhas diferentes

### 1.6c · Senha fácil recusada

Tela. [html](../telas/1.6c.html), [imagem](../telas/1.6c.webp). Estado de 1.6 (85% igual). O que é novo no texto: "Essa senha é fácil de adivinhar. Use outra, sem sequência nem…".

- Volta. Digita outra → 1.6 Senha do cartão

### 1.6d · Senhas diferentes

Tela. [html](../telas/1.6d.html), [imagem](../telas/1.6d.webp). Estado de 1.6 (82% igual). O que é novo no texto: "Confirme a senha", "Digite os mesmos 4 números.", "As senhas não são iguais. Vamos criar a senha de novo.".

- Volta. Digita de novo → 1.6b Confirmar a senha

### 1.7 · Confirmar com o PIN

Tela. [html](../telas/1.7.html), [imagem](../telas/1.7.webp). Mesma estrutura de 1.6b (62% igual). O que é novo no texto: "5 de 5", "Digite o PIN do app", "É ele que envia o pedido do cartão.", "Esqueci meu PIN", "iGreen Pay", "Virtual e físico · sem anuidade" e mais 5.

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Conferindo o PIN") → 1.8 Selfie
- Problema. Digita o PIN. Sim, mas não enviou (enquanto confere, diz "Conferindo o PIN") → 1.7b Pedido não enviado
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)
- Sem caminho desenhado: "Alterar"

### 1.7b · Pedido não enviado

Tela. [html](../telas/1.7b.html), [imagem](../telas/1.7b.webp). Mesma estrutura de 1.2d (76% igual). O que é novo no texto: "Não conseguimos enviar seu pedido", "A conexão caiu no meio do envio. Seus dados continuam salvos…", "Tentar de novo".

- Volta. Toca em "Tentar de novo" → 1.7 Confirmar com o PIN
- Toca em "Voltar para o Pay" → 23.1 Home com o convite (fluxo 23)

### 1.7c · PIN do pedido, no Premium

Tela. [html](../telas/1.7c.html), [imagem](../telas/1.7c.webp). Estado de 1.7 (97% igual). O que é novo no texto: "iGreen Pay Premium", "Virtual e cartão de metal".

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Conferindo o PIN") → 1.8 Selfie
- Problema. Digita o PIN. Sim, mas não enviou (enquanto confere, diz "Conferindo o PIN") → 1.7b Pedido não enviado
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 1.8 · Selfie

Tela. [html](../telas/1.8.html), [imagem](../telas/1.8.webp)

- Toca em "Fazer a selfie" → 1.8b Preparando a câmera
- Toca em "Fazer depois" → 23.1 Home com o convite (fluxo 23)

### 1.8b · Preparando a câmera

Tela. [html](../telas/1.8b.html), [imagem](../telas/1.8b.webp)

Decisão: A selfie deu certo?

- Sim: sem toque: A câmera confere → 1.9 Acompanhar o pedido
- Problema. Sem toque: Câmera não autorizada → 1.8c Câmera não autorizada
- Problema. Sem toque: Não terminou → 1.8d Selfie não concluída

### 1.8c · Câmera não autorizada

Tela. [html](../telas/1.8c.html), [imagem](../telas/1.8c.webp). Mesma estrutura de 1.1b (84% igual). O que é novo no texto: "Precisamos da sua câmera", "Para fazer a selfie, autorize o uso da câmera nas configuraçõ…", "Abrir configurações", "Agora não".

- Volta. Toca em "Abrir configurações" → 1.8b Preparando a câmera
- Toca em "Agora não" → 23.1 Home com o convite (fluxo 23)

### 1.8d · Selfie não concluída

Tela. [html](../telas/1.8d.html), [imagem](../telas/1.8d.webp). Mesma estrutura de 1.7b (88% igual). O que é novo no texto: "A selfie não foi concluída", "O tempo para fazer a selfie acabou ou a página foi fechada. S…", "Fazer depois".

- Volta. Toca em "Tentar de novo" → 1.8b Preparando a câmera
- Toca em "Fazer depois" → 23.1 Home com o convite (fluxo 23)

### 1.9 · Acompanhar o pedido

Tela. [html](../telas/1.9.html), [imagem](../telas/1.9.webp)

Decisão: O pedido foi aprovado?

- Sim: sem toque: A análise termina → 1.10 Cartão aprovado
- Desvio. Sem toque: Falta a selfie → 1.9b Falta a selfie
- Problema. Sem toque: Identidade não confirmada → 1.9c Identidade não confirmada
- Problema. Sem toque: Crédito não aprovado → 1.9d Crédito não aprovado
- Desvio. Sem toque: Cancelado pelo atendimento → 1.9e Cancelado pelo atendimento

### 1.9-premium · Acompanhar o pedido · Premium

Tela. [html](../telas/1.9-premium.html), [imagem](../telas/1.9-premium.webp). Estado de 1.9 (99% igual). O texto é o mesmo, muda o estado.

- Fim do caminho, ou continua em outro fluxo

### 1.9b · Falta a selfie

Tela. [html](../telas/1.9b.html), [imagem](../telas/1.9b.webp). Estado de 1.9 (91% igual). O que é novo no texto: "Falta a selfie", "Falta só a selfie", "Falta a selfie para seguir", "Fazer a selfie".

- Toca em "Fazer a selfie" → 1.8 Selfie

### 1.9c · Identidade não confirmada

Tela. [html](../telas/1.9c.html), [imagem](../telas/1.9c.webp). Mesma estrutura de 1.1b (84% igual). O que é novo no texto: "Não conseguimos confirmar sua identidade", "Por isso o pedido do cartão foi encerrado. Se quiser entender…", "Falar com o atendimento".

- Toca em "Falar com o atendimento" → 32.2 Fale conosco (fluxo 32)

### 1.9d · Crédito não aprovado

Tela. [html](../telas/1.9d.html), [imagem](../telas/1.9d.webp). Mesma estrutura de 1.1b (75% igual). O que é novo no texto: "Neste momento não podemos oferecer o cartão", "Analisamos seu pedido e, por enquanto, o cartão não foi aprov…", "Pedir de novo a partir de 16/03/2027", "Você recebe um aviso no dia".

- Toca em "Voltar para o Pay" → 23.1 Home com o convite (fluxo 23)

### 1.9e · Cancelado pelo atendimento

Tela. [html](../telas/1.9e.html), [imagem](../telas/1.9e.webp). Mesma estrutura de 1.9c (88% igual). O que é novo no texto: "Seu pedido foi cancelado", "O pedido do cartão foi cancelado pelo atendimento. Se você nã…".

- Toca em "Falar com o atendimento" → 32.2 Fale conosco (fluxo 32)

### 1.10 · Cartão aprovado

Tela. [html](../telas/1.10.html), [imagem](../telas/1.10.webp)

- Toca em "Ver meu cartão" → 15.1 Tela do cartão (fluxo 15)
- Toca em "Ver dados do cartão virtual" → 16.8 Dados do cartão virtual (fluxo 16)

### 1.10-premium · Cartão aprovado · Premium

Tela. [html](../telas/1.10-premium.html), [imagem](../telas/1.10-premium.webp). Mesma estrutura de 1.10 (92% igual). O que é novo no texto: "Seu Premium foi aprovado".

- Fim do caminho, ou continua em outro fluxo
- Como em outra tela: "Ver meu cartão" → 15.1

## Regras

### Do desenho original, ninguém confirmou

- **D1.1** Nada é enviado antes do PIN. Sair no meio descarta o que foi preenchido. Telas 1.3, 1.4, 1.5, 1.6, 1.7.
- **D1.2** Continuar fica desligado até a pessoa aceitar os termos. Tela 1.3.
- **D1.3** Quem já tem um pedido em andamento vai direto para o acompanhamento. Tela 1.9.
- **D1.4** A senha do cartão tem 4 números e recusa sequência e repetição (1234, 4321, 1111). Telas 1.6, 1.6b, 1.6c, 1.6d.
- **D1.5** O CEP tem 8 números e preenche o endereço, que vem do cadastro e pode ser trocado. Telas 1.5, 1.5b.
- **D1.6** O pedido passa por quatro etapas: recebido, identidade, crédito, aprovado. A tela se atualiza a cada 30 segundos por até 10 minutos, ou ao puxar. Telas 1.9, 1.9b.
- **D1.7** Conta de empresa ainda não pode pedir. Tela 1.1b.
- **D1.8** Sem anuidade. O desenho original já pedia para confirmar. Telas 1.1, 1.2, 1.3.

### Suposição, a validar

- **S1.1** O Premium é por convite. Sem convite, a pessoa pede o iGreen Pay ou pede para ser avisada quando o convite chegar. Telas 1.2b, 1.2c, 1.2d.
- **S1.2** O que o Premium oferece: cashback em dobro, cartão de metal, atendimento prioritário. Telas 1.1, 1.2b, 1.3b.
- **S1.3** O físico chega em até 7 dias úteis. Tela 1.10.
- **S1.4** Pedimos só profissão, renda, nacionalidade e cargo público. O resto vem da conta. Tela 1.4.
- **S1.5** Quem teve o crédito negado pede de novo depois de 90 dias (a data na tela é exemplo). Tela 1.9d.
- **S1.6** Quem mais recebe os dados da pessoa fica escrito nos termos do cartão, que abrem no link, e não na tela. O jurídico confirma o texto. Telas 1.3, 1.3b.

### Em aberto, é do time técnico

- **T1.1** A selfie é feita dentro do app ou numa página do parceiro de identidade? Muda a tela da câmera e a volta para o app. Telas 1.8, 1.8b, 1.8c, 1.8d.
- **T1.2** O que o servidor devolve em cada etapa e em cada recusa, e como o app descobre que a pessoa tem convite. Telas 1.9, 1.9c, 1.9d, 1.9e, 1.2b.

## Cuidados

- O pedido já foi enviado no PIN (1.7). A selfie vem depois: "Fazer depois" leva ao acompanhamento com a pendência (1.9b), não cancela nada.
- O tema muda uma vez só: quando a pessoa abre a tela do cartão depois de o Premium ser aprovado. Durante o pedido, segue o tema que ela já tinha.
- Na 1.1 o cartão da foto é o preto em qualquer tema.
- No carrossel da 1.2, arrastar e tocar no cartão de trás fazem a mesma coisa, e o botão muda de nome junto.

## Animações com descrição própria

- **Linha do tempo do pedido** (1.8b → 1.9): Cada passo abre, marca o visto e a linha desce até o próximo. O passo de agora fica pulsando.
- **Pedido aprovado** (1.9 → 1.10): O passo que faltava fecha e o cartão entra com a luz passando por ele.
- **Aprovado no Premium** (1.9-premium → 1.10-premium): O mesmo motion, e a tela passa do verde para o escuro.
- **Senha aceita** (1.6 → 1.6b): As quatro caixas saltam enquanto confere, ficam verdes e a mesma tela pede para repetir.
- **Senha fácil demais** (1.6 → 1.6c): As caixas ficam vermelhas, balançam, e o motivo aparece embaixo delas.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
