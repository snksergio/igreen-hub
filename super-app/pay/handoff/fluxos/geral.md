# Regras que valem para todos os fluxos

### Confirmado

- **C0.1** Nas telas, a conta e o cartão são sempre iGreen Pay. O nome de quem emite o cartão ou processa a conta não aparece em nenhum texto, nem em mensagem de erro que venha do serviço. Telas 1.3, 1.3b. Fonte: decisão do dono do desenho, 29/12/2026.

### Do desenho original, ninguém confirmou

- **D0.1** O PIN do app tem 6 números e confirma tudo que move dinheiro, muda segurança ou revela dado do cartão. Telas 2.5, 1.7, 16.2, 29.5.

### Suposição, a validar

- **S0.1** Três erros seguidos bloqueiam o PIN. Dali a pessoa cria outro no fluxo 37. Telas 31.1b, 31.1c.
- **S0.2** Telefones, e-mail e horários de atendimento são de exemplo. Telas 32.2, 16.2b, 32.1c.
- **S0.3** Campo de valor: abre em zero quando é um pagamento e no valor atual quando é um ajuste. O primeiro número digitado substitui o que está lá. A vírgula começa os centavos, que passam para a cor do valor. Telas 2.3, 8.2.
- **S0.4** O botão fica desligado com valor zero ou igual ao atual, sem mensagem. Abaixo do mínimo e acima do máximo usam o erro da tela que tem esse desenho. Telas 2.3, 8.2, 8.3, 20.2b.
- **S0.5** Ação que salva sem pedir PIN não tem tela de espera desenhada: o botão mostra o indicador, o resto trava e o toast responde. Telas 8.2, 8.4b, 8.2b.
- **S0.6** Voltar e o gesto do aparelho vão para a tela anterior. Fechar sai do fluxo e volta para onde ele começou. O botão Ajuda abre a central. Telas 2.1, 13.2.

### Em aberto, é do time técnico

- **T0.1** A contagem de tentativas de PIN é do servidor, não do aparelho. Qual resposta diz quantas restam e qual diz que bloqueou? Telas 31.1b, 31.1c.
- **T0.2** O que acontece quando a resposta de um pagamento não chega (tempo esgotado)? A tela não pode dizer "não enviado" sem ter certeza: falta definir a consulta que confirma. Telas 2.5b, 10.4b, 11.4b.
- **T0.3** Chave de idempotência por operação: tocar em "Tentar de novo" não pode pagar duas vezes. Telas 2.5b, 19.4b, 10.4b.
- **T0.4** De onde vem cada dado, e quais podem ficar guardados no aparelho.
- **T0.5** Quais notificações existem e qual tela cada uma abre. Telas 13.1, 15.6.
- **T0.6** O que a pessoa vê quando um ajuste não responde a tempo? "Seu limite continua o mesmo" só vale se o app tiver certeza. Tela 8.2b.

## Cuidados

- O PIN confere no mesmo lugar: a tela ou a sheet não troca. Os pontos viram a espera e a espera vira a resposta.
- São três segredos diferentes: PIN do app (6 números), senha do cartão (4 números, só para compras com o físico) e senha de entrada (8 ou mais caracteres). Os textos nunca se misturam.
- Toda tela que busca dados tem três versões: carregando (esqueleto), sem conexão e com conteúdo. As que têm lista têm também a versão vazia.
- Erro de campo aparece junto do campo e o botão fica desligado. Erro ao mover dinheiro abre sheet ou tela própria e oferece tentar de novo. Erro ao salvar um ajuste é um toast com ícone de atenção, e a tela volta ao valor de antes.
- Item de uma lista sem caminho escrito abre a mesma tela dos outros itens, com os dados dele. Valor, data, mês e filtro mudam a própria tela. Compartilhar, Baixar PDF e Exportar usam a folha de compartilhar do aparelho.
- O que não cabe na regra de cima aparece como "Sem caminho desenhado" na primeira tela do fluxo em que o botão surge: pergunte ao dev antes de criar o destino.
- Vermelho é só para o que apaga, cancela, bloqueia ou deu errado.
- Antes de o dinheiro sair há sempre uma conferência com para quem, quanto, de onde sai e quando.
- Nomes, valores, datas e números das telas são fictícios. A história se passa em 16/12/2026.
