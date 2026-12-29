# O que falta validar

93 suposições, 56 regras do desenho original sem confirmação e 57 perguntas técnicas. O código de cada uma (S2.1, T0.3) é o mesmo que aparece nos arquivos de `fluxos/` e o que vai no comentário do código.

## Suposições de regra

As telas foram desenhadas assim para o fluxo ficar completo, mas ninguém confirmou. Quem decide é o time de produto.

### Todos os fluxos

- **S0.1** Três erros seguidos bloqueiam o PIN. Dali a pessoa cria outro no fluxo 37. Telas 31.1b, 31.1c.
- **S0.2** Telefones, e-mail e horários de atendimento são de exemplo. Telas 32.2, 16.2b, 32.1c.
- **S0.3** Campo de valor: abre em zero quando é um pagamento e no valor atual quando é um ajuste. O primeiro número digitado substitui o que está lá. A vírgula começa os centavos, que passam para a cor do valor. Telas 2.3, 8.2.
- **S0.4** O botão fica desligado com valor zero ou igual ao atual, sem mensagem. Abaixo do mínimo e acima do máximo usam o erro da tela que tem esse desenho. Telas 2.3, 8.2, 8.3, 20.2b.
- **S0.5** Ação que salva sem pedir PIN não tem tela de espera desenhada: o botão mostra o indicador, o resto trava e o toast responde. Telas 8.2, 8.4b, 8.2b.
- **S0.6** Voltar e o gesto do aparelho vão para a tela anterior. Fechar sai do fluxo e volta para onde ele começou. O botão Ajuda abre a central. Telas 2.1, 13.2.

### Fluxo 1 · Pedir o cartão

- **S1.1** O Premium é por convite. Sem convite, a pessoa pede o iGreen Pay ou pede para ser avisada quando o convite chegar. Telas 1.2b, 1.2c, 1.2d.
- **S1.2** O que o Premium oferece: cashback em dobro, cartão de metal, atendimento prioritário. Telas 1.1, 1.2b, 1.3b.
- **S1.3** O físico chega em até 7 dias úteis. Tela 1.10.
- **S1.4** Pedimos só profissão, renda, nacionalidade e cargo público. O resto vem da conta. Tela 1.4.
- **S1.5** Quem teve o crédito negado pede de novo depois de 90 dias (a data na tela é exemplo). Tela 1.9d.
- **S1.6** Quem mais recebe os dados da pessoa fica escrito nos termos do cartão, que abrem no link, e não na tela. O jurídico confirma o texto. Telas 1.3, 1.3b.

### Fluxo 39 · Cartão físico

- **S39.1** O físico precisa ser ativado com os 4 últimos números e o PIN. Telas 39.2, 39.3, 39.4.
- **S39.2** A primeira compra é com chip e senha. Tela 39.4.
- **S39.3** A segunda via é grátis e chega em até 7 dias úteis. Telas 39.5, 39.6, 39.8.
- **S39.4** O cartão novo tem outro número e a mesma senha. Tela 39.6.

### Fluxo 15 · Tela do cartão

- **S15.1** Com o físico a caminho, a primeira ação vira acompanhar a entrega. Tela 15.1c.
- **S15.2** Bloqueado por atraso, Ajuda entra no lugar de Bloquear. Tela 15.1e.

### Fluxo 16 · Bloquear, senha e dados do virtual

- **S16.1** Bloquear vale para um cartão de cada vez. O virtual segue funcionando. Telas 16.1, 16.3.

### Fluxo 17 · Compras e atraso

- **S17.1** Depois de pagar, o cartão volta em até 2 dias úteis. O desenho original dizia "N dias". Telas 17.2, 17.4, 17.5.
- **S17.2** Contestar uma compra bloqueia o cartão na hora. Telas 17.1i, 17.1j.

### Fluxo 3 · Meus cartões

- **S3.1** A carteira junta cartões do iGreen e de outros bancos. Os de fora servem só para pagar dentro do app. Telas 3.1, 3.2, 3.5.
- **S3.2** Dá para adicionar o cartão pela câmera ou digitando. Telas 3.3, 3.4, 3.5.
- **S3.3** O banco confere o cartão sem cobrar nada. Telas 3.5, 3.5b.

### Fluxo 41 · Cartão de outro banco

- **S41.1** O cartão de outro banco paga contas iGreen sozinho todo mês: conta de luz e plano do celular. Telas 41.2, 41.5, 41.7.
- **S41.2** Avisamos na véspera e dá para desligar quando quiser. Telas 41.2, 41.5, 41.7.
- **S41.3** Tirar da carteira desliga os pagamentos automáticos desse cartão. Telas 41.4, 41.4b.

### Fluxo 19 · Pagar a fatura

- **S19.1** O código vale até o vencimento, às 23h59. Telas 19.2, 19.2c.

### Fluxo 20 · Limite

- **S20.1** Baixar vale na hora; subir até o máximo pede o PIN. Telas 20.2, 20.3.
- **S20.2** A resposta do aumento sai em até 2 dias úteis. Telas 20.4, 20.6.

### Fluxo 2 · Área Pix e enviar um Pix

- **S2.1** Dá para pagar um Pix com o cartão de crédito. O valor entra na fatura e usa o limite. Tarifa e parcelas não estão definidas. Telas 2.3, 2.3c.
- **S2.2** Dá para escolher entre a conta pessoal, a da empresa e cartões de outros bancos. Telas 2.3b, 2.3c.
- **S2.3** O alerta de golpe aparece antes do PIN, e a pessoa ainda pode continuar. Tela 2.4b.
- **S2.4** Um Pix em análise segura o valor. Se não for aprovado, o valor volta para o saldo. Telas 2.5c, 2.5d.

### Fluxo 4 · Agendar e programar um Pix

- **S4.1** O fim pode ser por data, por número de vezes ou nunca. Tela 4.2.
- **S4.2** Avisamos na véspera de cada envio. Telas 4.3, 4.6.
- **S4.3** Se faltar saldo, o Pix não sai na hora: dá para depositar até as 22h e tentamos de novo. Telas 4.3, 4.7e.
- **S4.4** Dá para cancelar só o próximo envio ou todos. Telas 4.8, 4.8b.

### Fluxo 5 · Copia e Cola e QR Code

- **S5.1** Quando o código traz o valor, ele fica travado. Sem valor, a pessoa digita. Telas 5.3, 5.4.
- **S5.2** Código vencido não deixa pagar. Tela 5.5.

### Fluxo 6 · Receber e cobrar

- **S6.1** O boleto aceita pagamento até 30 dias depois do vencimento, com multa e juros. Tela 6.6.
- **S6.2** Cancelar para o código na hora. Se alguém já pagou, o valor fica com quem cobrou. Tela 6.4d.

### Fluxo 34 · Contestar um Pix

- **S34.1** A pessoa pode cancelar a contestação. Telas 34.7b, 34.7c.

### Fluxo 36 · Pix Automático

- **S36.1** O pedido da empresa vence se ninguém responder. Telas 36.2, 36.12.

### Fluxo 7 · Minhas chaves e portabilidade

- **S7.1** E-mail e celular são confirmados com um código de 6 números. CPF e aleatória não pedem código. Telas 7.2, 7.3, 7.3b.
- **S7.2** O código pode ser reenviado depois de 42 segundos (o número na tela é exemplo). Tela 7.3.

### Fluxo 25 · Chaves na Área Pix

- **S25.1** Excluir pede confirmação e PIN. Telas 25.3, 25.4.

### Fluxo 8 · Meus limites

- **S8.1** A redução vale na hora. Telas 8.2, 8.4b.
- **S8.2** O limite soma Pix e TED. Tela 8.1.
- **S8.3** Um aumento pode ser negado, e dá para pedir de novo quando quiser. Tela 8.4c.
- **S8.4** Editar do limite diurno abre a mesma sheet, com "diurno" no lugar de "noturno". Não há tela desenhada. Telas 8.1, 8.2.

### Fluxo 26 · Favoritos no Pix

- **S26.1** Tirar dos favoritos com várias chaves pede confirmação; depois dá para desfazer. Telas 26.8, 26.8b.
- **S26.2** A ordem é feita à mão, tocando e segurando. Tela 26.5.

### Fluxo 9 · Depositar

- **S9.1** O boleto entra em até 3 dias úteis. Telas 9.1, 9.4.
- **S9.2** O mínimo para depositar é R$ 5,00. Tela 9.2b.

### Fluxo 24 · Depósito e histórico

- **S24.1** O código do depósito vale 30 minutos. Telas 24.2, 24.4.
- **S24.2** O depósito mínimo é R$ 5,00. Tela 24.1b.
- **S24.3** Com o iGreen Pay+, o depósito daria cashback. O valor da tela é exemplo. Tela 24.2.

### Fluxo 10 · Pagar boleto

- **S10.1** Pago até as 22h, quem cobra recebe hoje. Depois, no próximo dia útil. Telas 10.3, 10.4c.
- **S10.2** Boleto vencido pode ser pago, com multa e juros já somados. Tela 10.3b.

### Fluxo 11 · Transferir com TED

- **S11.1** Feita até as 17h, cai hoje. Depois, sai no dia seguinte às 8h e o valor já fica separado. Telas 11.2, 11.3b.
- **S11.2** TED devolvida volta para o saldo. Tela 11.4c.

### Fluxo 12 · Extrato

- **S12.1** O extrato sai em PDF ou planilha, por e-mail. Telas 12.2, 12.2b.
- **S12.2** O envio automático sai no dia 1º. Telas 12.3, 12.3b.

### Fluxo 21 · Gestão financeira

- **S21.1** O filtro separa tudo, só a conta e só o cartão. Telas 21.1c, 21.1d.
- **S21.2** O pagamento da fatura fica fora da soma, porque as compras já contaram no dia em que foram feitas. Telas 21.1, 21.2.
- **S21.3** O cartão conta pelo mês do calendário, não pelo mês da fatura. Telas 21.1, 21.3b.
- **S21.4** A Proporção mostra só o que saiu. Tela 21.1b.

### Fluxo 22 · Categorias

- **S22.1** As categorias do app não podem ser apagadas nem editadas. Tela 22.2.
- **S22.2** O nome tem até 20 letras e não pode repetir. Telas 22.3, 22.3c, 22.3d.
- **S22.3** Ao excluir uma categoria, os lançamentos voltam para a que o app tinha dado. Telas 22.6, 22.6b.
- **S22.4** Dá para usar a categoria nos próximos lançamentos da mesma pessoa ou loja. Tela 22.1.

### Fluxo 23 · Carteira e iGreen Pay+

- **S23.1** Contratar passa por conferência, aceite e PIN. Telas 23.3, 23.4, 23.5.
- **S23.2** O nome aparece como iGreen Pay+ aqui e iGreen+ nas configurações. Falta confirmar se é o mesmo produto. Telas 23.2, 27.5.

### Fluxo 27 · Configurações e iGreen Pay

- **S27.1** O iGreen+ desliga pela chave, com uma sheet que mostra o que se perde. Telas 27.5, 27.6, 27.6b.

### Fluxo 28 · Seus dados

- **S28.1** O nome pode ser editado no app. Tela 28.1b.
- **S28.2** E-mail e celular novos são confirmados com um código, que vale 10 minutos. Telas 28.2, 28.3, 28.2c, 28.3c, 28.3d.
- **S28.3** Os avisos seguem para o contato antigo até o novo ser confirmado. Telas 28.2, 28.2c.

### Fluxo 29 · Conta e cartões

- **S29.1** O cartão virtual a mais divide o limite e a fatura com o físico. Telas 29.4, 29.6.

### Fluxo 30 · Digital e senha de entrada

- **S30.1** Ligar a digital pede a senha antes. Telas 30.3, 30.4, 30.4b.
- **S30.2** O código da troca de senha vale 10 minutos. Telas 30.7, 30.8, 30.8b.

### Fluxo 31 · PIN de transação

- **S31.1** O PIN novo não pode ser igual ao de hoje. Tela 31.2c.
- **S31.2** A troca é avisada por e-mail. Tela 31.4.

### Fluxo 37 · Esqueci meu PIN

- **S37.1** Quem esqueceu o PIN prova que é ela com um código no e-mail e uma selfie. Telas 37.1, 37.2, 37.3.
- **S37.2** O PIN novo já vale na hora para Pix, pagamentos e cartão. Tela 37.7.

### Fluxo 38 · Celular novo

- **S38.1** Liberar pede o PIN e uma selfie. Telas 38.2, 38.3, 38.5.
- **S38.2** Dá para tirar um celular da conta. Telas 38.6, 38.7, 38.8.

### Fluxo 32 · Suporte

- **S32.1** A Sol, assistente do chat, vê o estado da conta e já sugere a ação. Tela 32.3.
- **S32.2** Chat 24 horas; telefone em dias úteis, das 8h às 20h. Tela 32.2.

### Fluxo 33 · Sair e encerrar

- **S33.1** A conta só encerra sem saldo e sem fatura em aberto. Telas 33.3, 33.3b.
- **S33.2** Encerrar cancela cartões, Pix programados e cobranças na hora e não tem volta. Telas 33.2, 33.5.
- **S33.3** As chaves Pix ficam livres em até 1 dia útil. Tela 33.7.

### Fluxo 13 · Notificações e ajuda

- **S13.1** "Não fui eu" em um acesso novo desliga o aparelho e para Pix e cartões até a pessoa trocar a senha. Telas 13.1e, 13.1f.

## Do desenho original, sem confirmação

Já estavam no desenho que recebemos, mas ninguém confirmou a regra em si. No código, valem como uma suposição. Quem decide é o time de produto.

### Todos os fluxos

- **D0.1** O PIN do app tem 6 números e confirma tudo que move dinheiro, muda segurança ou revela dado do cartão. Telas 2.5, 1.7, 16.2, 29.5.

### Fluxo 1 · Pedir o cartão

- **D1.1** Nada é enviado antes do PIN. Sair no meio descarta o que foi preenchido. Telas 1.3, 1.4, 1.5, 1.6, 1.7.
- **D1.2** Continuar fica desligado até a pessoa aceitar os termos. Tela 1.3.
- **D1.3** Quem já tem um pedido em andamento vai direto para o acompanhamento. Tela 1.9.
- **D1.4** A senha do cartão tem 4 números e recusa sequência e repetição (1234, 4321, 1111). Telas 1.6, 1.6b, 1.6c, 1.6d.
- **D1.5** O CEP tem 8 números e preenche o endereço, que vem do cadastro e pode ser trocado. Telas 1.5, 1.5b.
- **D1.6** O pedido passa por quatro etapas: recebido, identidade, crédito, aprovado. A tela se atualiza a cada 30 segundos por até 10 minutos, ou ao puxar. Telas 1.9, 1.9b.
- **D1.7** Conta de empresa ainda não pode pedir. Tela 1.1b.
- **D1.8** Sem anuidade. O desenho original já pedia para confirmar. Telas 1.1, 1.2, 1.3.

### Fluxo 15 · Tela do cartão

- **D15.1** Abas Físico e Virtual. Trocar senha existe só no físico ativo e Dados do cartão, só no virtual. Telas 15.1, 15.1b, 15.3.
- **D15.2** Aparecem as 5 últimas compras. Tela 15.1.
- **D15.3** Se algo mudou em outro lugar, a tela se atualiza e avisa. Tela 15.5b.

### Fluxo 16 · Bloquear, senha e dados do virtual

- **D16.1** Bloquear e desbloquear pedem o PIN. Telas 16.1, 16.2, 16.4, 16.4b.
- **D16.2** Os dados do virtual somem em 60 segundos, com contagem. Cada campo tem copiar. Telas 16.8, 16.8b, 16.8c.
- **D16.3** Não dá para tirar print da tela dos dados. Tela 16.8.
- **D16.4** A senha nova segue as mesmas regras da primeira: 4 números, sem sequência nem repetição. Telas 16.5, 16.5b, 16.6, 16.6b.

### Fluxo 17 · Compras e atraso

- **D17.1** Compra pode estar aprovada, na fatura, estornada ou parcelada. Telas 17.1, 17.1b, 17.1c, 17.1d.
- **D17.2** Com mais de 5 dias de atraso, o cartão é bloqueado. Telas 17.2, 17.3.
- **D17.3** Multa de 2% e juros de 1% ao mês entram na próxima fatura. Telas 17.3, 17.5.

### Fluxo 18 · Faturas

- **D18.1** Abas Aberta e Anteriores. A fatura fechada, paga ou vencida tem etiqueta própria. Telas 18.1, 18.2, 18.2b, 18.2c.
- **D18.2** Fatura aberta só permite enviar por e-mail; a fechada permite pagar e copiar o código Pix. Telas 18.3, 18.3b.
- **D18.3** Dá para enviar até 5 vezes por hora. Telas 18.4, 18.5b.

### Fluxo 19 · Pagar a fatura

- **D19.1** Paga com o saldo do Pay ou por Pix de outro banco. Sempre o valor total. Telas 19.1, 19.1b, 19.2.
- **D19.2** O pagamento pode ficar em processamento, e aí o comprovante ainda não sai. Tela 19.5b.

### Fluxo 20 · Limite

- **D20.1** Existem três números: em uso, definido pela pessoa e máximo aprovado. Tela 20.1.
- **D20.2** O ajuste vai do que já está usado até o máximo aprovado. Telas 20.2, 20.2b.
- **D20.3** Aumento é um pedido por vez. Dá para cancelar e ver o histórico. Telas 20.4c, 20.7, 20.8, 20.9.

### Fluxo 2 · Área Pix e enviar um Pix

- **D2.1** A chave pode ser CPF, CNPJ, e-mail, celular ou aleatória. Também dá para enviar por agência e conta. Tela 2.2.
- **D2.2** A mensagem é opcional. Tela 2.4.
- **D2.3** À noite, das 20h às 6h, vale o limite noturno. Tela 2.3e.

### Fluxo 4 · Agendar e programar um Pix

- **D4.1** O Pix pode sair uma vez, toda semana ou todo mês, com início e fim. Telas 4.1, 4.2.

### Fluxo 5 · Copia e Cola e QR Code

- **D5.1** Dá para ler o QR Code pela câmera, escolher uma imagem ou colar o código. Telas 5.1, 5.2.

### Fluxo 6 · Receber e cobrar

- **D6.1** A cobrança Pix vale 30 minutos, 1 hora, 24 horas ou 7 dias. Telas 6.3, 6.4.
- **D6.2** O boleto pede CPF, nome, descrição, valor e vencimento. Tela 6.5.

### Fluxo 7 · Minhas chaves e portabilidade

- **D7.1** Pessoa física tem até 5 chaves por conta. Conferir no manual do DICT, que também dá o número para empresa. Telas 7.1, 7.1d.
- **D7.2** Dá para cancelar a portabilidade antes de terminar. Telas 7.6e, 7.6f.

### Fluxo 25 · Chaves na Área Pix

- **D25.1** Cada chave tem compartilhar, copiar e excluir. Telas 25.1, 25.2.

### Fluxo 8 · Meus limites

- **D8.1** De dia vale das 6h às 20h; à noite, das 20h às 6h. Tela 8.1.
- **D8.2** O limite vai de R$ 100 a R$ 20.000 e o uso zera à meia-noite. Telas 8.1, 8.2, 8.3.

### Fluxo 26 · Favoritos no Pix

- **D26.1** Abas Favoritos, Recentes e Salvos. Telas 26.1, 26.1b.
- **D26.2** Uma pessoa pode ter mais de uma chave. Telas 26.6, 26.7.

### Fluxo 14 · Favoritos

- **D14.1** Favorito tem apelido e uma ou mais chaves. Telas 14.1, 14.2.

### Fluxo 9 · Depositar

- **D9.1** Pix cai na hora e sem custo. Telas 9.1, 9.2.
- **D9.2** Pelos dados da conta (TED), cai em até 1 dia útil. Telas 9.1, 9.5.

### Fluxo 10 · Pagar boleto

- **D10.1** O código digitado tem até 48 números. Telas 10.2, 10.2b.

### Fluxo 11 · Transferir com TED

- **D11.1** A TED pede banco, agência, conta, CPF e nome. Tela 11.1.

### Fluxo 12 · Extrato

- **D12.1** Filtros de 7, 15 e 30 dias, busca e exportação de um período ou envio automático. Telas 12.1, 12.2, 12.3.

### Fluxo 21 · Gestão financeira

- **D21.1** Evolução no mês e Proporção por categoria, com troca de mês. Telas 21.1, 21.1b, 21.3.

### Fluxo 22 · Categorias

- **D22.1** Há categorias do app e as criadas pela pessoa, com nome e cor. Telas 22.2, 22.3, 22.7.

### Fluxo 23 · Carteira e iGreen Pay+

- **D23.1** O convite na home pode ser fechado. Telas 23.1, 23.1b.
- **D23.2** O iGreen Pay+ é grátis. Falta confirmar se é para sempre. Telas 23.2, 23.3.

### Fluxo 27 · Configurações e iGreen Pay

- **D27.1** O menu geral do app e o do Pay são dois níveis. Telas 27.1, 27.4.
- **D27.2** O "até 5% de volta" e "Pix sem tarifa e sem limite" vêm do desenho original, sem confirmação. Tela 27.5.

### Fluxo 30 · Digital e senha de entrada

- **D30.1** A senha de entrada tem 8 ou mais caracteres, com letras e números, e não pode ser a data de nascimento. Tela 30.9.

### Fluxo 31 · PIN de transação

- **D31.1** O PIN recusa sequência, repetição e data de nascimento. Telas 31.2, 31.2b.

### Fluxo 13 · Notificações e ajuda

- **D13.1** Notificação abre a tela do assunto. Telas 13.1, 13.1g.

## Perguntas técnicas

A tela não responde. Quem decide é o time técnico, junto com o parceiro que processa a conta e o cartão.

### Todos os fluxos

- **T0.1** A contagem de tentativas de PIN é do servidor, não do aparelho. Qual resposta diz quantas restam e qual diz que bloqueou? Telas 31.1b, 31.1c.
- **T0.2** O que acontece quando a resposta de um pagamento não chega (tempo esgotado)? A tela não pode dizer "não enviado" sem ter certeza: falta definir a consulta que confirma. Telas 2.5b, 10.4b, 11.4b.
- **T0.3** Chave de idempotência por operação: tocar em "Tentar de novo" não pode pagar duas vezes. Telas 2.5b, 19.4b, 10.4b.
- **T0.4** De onde vem cada dado, e quais podem ficar guardados no aparelho.
- **T0.5** Quais notificações existem e qual tela cada uma abre. Telas 13.1, 15.6.
- **T0.6** O que a pessoa vê quando um ajuste não responde a tempo? "Seu limite continua o mesmo" só vale se o app tiver certeza. Tela 8.2b.

### Fluxo 1 · Pedir o cartão

- **T1.1** A selfie é feita dentro do app ou numa página do parceiro de identidade? Muda a tela da câmera e a volta para o app. Telas 1.8, 1.8b, 1.8c, 1.8d.
- **T1.2** O que o servidor devolve em cada etapa e em cada recusa, e como o app descobre que a pessoa tem convite. Telas 1.9, 1.9c, 1.9d, 1.9e, 1.2b.

### Fluxo 39 · Cartão físico

- **T39.1** O que a transportadora informa, e com que frequência. Telas 39.1, 39.1b.

### Fluxo 15 · Tela do cartão

- **T15.1** Qual é a ordem de prioridade quando há dois avisos ao mesmo tempo (atraso e entrega, por exemplo). Telas 15.1c, 15.1e, 15.1f.

### Fluxo 16 · Bloquear, senha e dados do virtual

- **T16.1** Os números do cartão vêm direto do parceiro e não passam pelos registros do app. Telas 16.8, 16.8d.

### Fluxo 17 · Compras e atraso

- **T17.1** Prazos e etapas da contestação de compra, que seguem a bandeira do cartão. Telas 17.1j, 17.1k, 17.1l.
- **T17.2** Os juros contam por dia? A conta da tela usa 6 dias. Tela 17.3.

### Fluxo 3 · Meus cartões

- **T3.1** O número do cartão de fora vai direto para o serviço que guarda cartões e volta como código. O app não guarda nem registra o número. Qual serviço? Tela 3.5.
- **T3.2** Como os dados do cartão de outro banco são conferidos, e o que o banco responde quando recusa. Tela 3.5b.

### Fluxo 41 · Cartão de outro banco

- **T41.1** Quais contas aceitam cartão de outro banco e quantas vezes a cobrança é tentada. Telas 41.5, 41.7b.

### Fluxo 18 · Faturas

- **T18.1** A lista de anteriores vai até quando, e se o PDF vem do servidor. Telas 18.2, 18.4.

### Fluxo 19 · Pagar a fatura

- **T19.1** Pagamento parcial, parcelamento da fatura e pagamento antecipado existem? Não estão desenhados. Telas 19.1, 19.3.

### Fluxo 20 · Limite

- **T20.1** Quando a pessoa pode pedir de novo depois de um não. Tela 20.7b.

### Fluxo 2 · Área Pix e enviar um Pix

- **T2.1** O que dispara o alerta de golpe e a análise, e quanto tempo a análise pode levar. Telas 2.4b, 2.5c.
- **T2.2** Como o app lê a chave copiada. No iPhone, ler a área de transferência mostra um aviso do sistema. Tela 2.1b.

### Fluxo 4 · Agendar e programar um Pix

- **T4.1** O que acontece quando o dia não existe no mês (31) ou cai em feriado. Telas 4.1, 4.3.
- **T4.2** A que horas o Pix agendado sai, e quantas vezes tentamos. Tela 4.7e.

### Fluxo 5 · Copia e Cola e QR Code

- **T5.1** O que a consulta do código devolve: quem recebe, valor, vencimento, juros, se já foi pago. Telas 5.3, 5.5.

### Fluxo 6 · Receber e cobrar

- **T6.1** Como o app fica sabendo que a cobrança foi paga com a tela aberta. Telas 6.4, 6.4b.
- **T6.2** O QR Code é gerado no app ou vem pronto do servidor. Telas 6.1, 6.4, 6.3b.

### Fluxo 34 · Contestar um Pix

- **T34.1** Quais motivos o servidor aceita, e se dá para mandar arquivo. Telas 34.3, 34.3b, 34.6.

### Fluxo 35 · Devolver um Pix

- **T35.1** O Pix original guarda a lista de devoluções. Tela 35.6.

### Fluxo 36 · Pix Automático

- **T36.1** Quanto tempo a empresa leva para confirmar. Telas 36.7b, 36.7c.

### Fluxo 7 · Minhas chaves e portabilidade

- **T7.1** Como o app recebe a resposta do outro banco. Telas 7.5c, 7.5d, 7.6.

### Fluxo 40 · Reivindicar uma chave

- **T40.1** As datas vêm do servidor, já calculadas. Telas 40.3, 40.7.
- **T40.2** O que mostrar quando o e-mail cadastrado já é chave de outra pessoa, já que ele não pode ser reivindicado. Não está desenhado. Tela 7.3.

### Fluxo 8 · Meus limites

- **T8.1** O desenho zera os dois usos à meia-noite, mas a noite vai das 20h às 6h. O uso noturno zera às 0h ou às 6h? Tela 8.1.
- **T8.2** Mudar o limite do Pix pede PIN? O desenho salva direto, e o fluxo 20 pede o PIN para subir o limite do cartão. Tela 8.2.
- **T8.3** O que Editar faz enquanto um aumento espera resposta. Tela 8.4.

### Fluxo 14 · Favoritos

- **T14.1** O favorito fica no servidor ou no aparelho. Tela 14.1.

### Fluxo 9 · Depositar

- **T9.1** Nome oficial, número e código da instituição que aparecem nos dados da conta. Tela 9.5.

### Fluxo 24 · Depósito e histórico

- **T24.1** O que acontece com um Pix pago depois de o código vencer. Tela 24.4.

### Fluxo 10 · Pagar boleto

- **T10.1** O que a consulta do boleto devolve: valor atualizado, multa, juros, vencimento, já pago. Telas 10.3, 10.3b, 10.3c.

### Fluxo 11 · Transferir com TED

- **T11.1** Horário real de corte e o que vale em fim de semana e feriado. Tela 11.3b.

### Fluxo 12 · Extrato

- **T12.1** Paginação da lista e quanto tempo de histórico existe. Tela 12.1.

### Fluxo 21 · Gestão financeira

- **T21.1** Compra parcelada conta inteira no mês da compra ou parcela por parcela? Tela 21.3b.

### Fluxo 22 · Categorias

- **T22.1** Quantas categorias a pessoa pode criar. Tela 22.3.

### Fluxo 23 · Carteira e iGreen Pay+

- **T23.1** O que o iGreen Pay+ libera no saldo, e onde o cashback vale. Tela 23.6.

### Fluxo 27 · Configurações e iGreen Pay

- **T27.1** O que muda para quem escolhe "Fora do Brasil". Tela 27.2.

### Fluxo 28 · Seus dados

- **T28.1** Trocar o endereço muda também o de cobrança da fatura? Telas 28.6, 28.7.

### Fluxo 29 · Conta e cartões

- **T29.1** Quantos virtuais a pessoa pode ter. Telas 29.3, 29.4.
- **T29.2** Texto e formato oficial do comprovante de titularidade. Tela 29.2.

### Fluxo 30 · Digital e senha de entrada

- **T30.1** Trocar a senha desconecta os outros aparelhos? Tela 30.10.

### Fluxo 31 · PIN de transação

- **T31.1** O PIN de transação e o PIN do app são o mesmo? O desenho trata como um só. Telas 31.1, 1.7.

### Fluxo 37 · Esqueci meu PIN

- **T37.1** Existe espera ou limite menor depois de criar um PIN novo? É comum por segurança. Tela 37.7.

### Fluxo 38 · Celular novo

- **T38.1** Como o aparelho é reconhecido, e o que acontece quando a pessoa reinstala o app. Telas 38.1, 38.6.

### Fluxo 32 · Suporte

- **T32.1** Quando uma versão passa a ser obrigatória, e como o app fica sabendo. Telas 32.6, 32.6b.

### Fluxo 33 · Sair e encerrar

- **T33.1** O que mais impede o encerramento: parcelas a vencer, portabilidade, contestação aberta. Tela 33.3.
- **T33.2** Encerrar o Pay encerra também o cadastro do app? Tela 33.7.

### Fluxo 13 · Notificações e ajuda

- **T13.1** O que "Não fui eu" bloqueia de verdade no servidor, e em que ordem. Telas 13.1e, 13.1f.
- **T13.2** Quem escreve os artigos da ajuda e de onde eles vêm. Telas 13.2, 13.3.
