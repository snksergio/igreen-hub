/* Os textos e os valores do plano.
   kb: as respostas da conversa. et, pt e ps: as etapas do passo a passo. ca: os produtos.
   pv: a primeira venda. nv: os níveis. sin, prior, comuns e para: o vocabulário de quem pergunta. */
const DJ = {
  "kb": [
    [
      "Como tudo se liga",
      ["Cada venda pode gerar três ganhos. Cada um tem um ritmo e uma função."],
      "vg-liga",
      "",
      0
    ],
    [
      "Dinheiro",
      ["Cai todo mês, enquanto o cliente paga.", "É a sua renda. O PRO protege: sem ele, a comissão cai pela metade."],
      "vg-liga",
      "",
      0
    ],
    [
      "Green Points",
      ["Entram uma vez, na venda. Zeram todo dia 1º.", "Decidem a faixa do mês seguinte, Base ou Elite, e contam para ranking, viagens e campanhas."],
      "vg-liga",
      "",
      0
    ],
    [
      "Pontos de nível",
      ["Somam a sua base em dia. Recalculados toda noite.", "Junto com clientes e indicados ativos, decidem o seu nível."],
      "vg-liga",
      "",
      0
    ],
    [
      "Um não vira o outro",
      ["Green Points não viram dinheiro.", "Dinheiro não compra pontos de nível.", "Faixa e nível são coisas diferentes: dá para ser Sênior na faixa Base."],
      "vg-liga",
      "",
      0
    ],
    [
      "PRO, a meta do mês",
      ["Uma meta de vendas novas. Vale no mês em que você bate e no mês seguinte.", "O PRO Energia cobre o Green, o PRO Telecom cobre o Telecom, e o 360 cobre os dois."],
      "vg-pro",
      "",
      0
    ],
    [
      "Como bater o PRO",
      ["Uma meta de vendas novas. Vale no mês em que você bate e no mês seguinte.", "O PRO Energia cobre o Green, o PRO Telecom cobre o Telecom, e o 360 cobre os dois.", "PRO Energia: 5 Green; ou 1 Placa, 1 Livre ou 1 Solar; ou Club+ somando R$ 450 em vidas; ou 10 motoristas novos de eletroposto; ou Green com Telecom ou com Seguros somando 5, com pelo menos 1 de cada.", "PRO Telecom: 2 portabilidades.", "PRO Seguros: 2 seguros pagos no mês.", "PRO 360: 1 Green, 1 Telecom e 1 Seguro (uma licença Connect vendida pode substituir um deles); ou licenças somando peso 4 (Connect vale 2, Plus vale 1); ou comprar, vender ou migrar um eletroposto."],
      "vg-pro",
      "",
      0
    ],
    [
      "PRO Energia",
      ["5 Green; ou 1 Placa, 1 Livre ou 1 Solar; ou Club+ somando R$ 450 em vidas; ou 10 motoristas novos de eletroposto; ou Green com Telecom ou com Seguros somando 5, com pelo menos 1 de cada.", "Uma meta de vendas novas. Vale no mês em que você bate e no mês seguinte."],
      "vg-pro",
      "",
      0
    ],
    [
      "PRO Telecom",
      ["2 portabilidades no mês, confirmadas e pagas, de CPFs diferentes.", "A venda é validada até o dia 5 do mês seguinte. Com voucher, só conta a partir do 2º pagamento.", "Uma meta de vendas novas. Vale no mês em que você bate e no mês seguinte."],
      "vg-pro",
      "",
      0
    ],
    [
      "PRO Seguros",
      ["2 seguros pagos no mês.", "Uma meta de vendas novas. Vale no mês em que você bate e no mês seguinte."],
      "vg-pro",
      "",
      0
    ],
    [
      "PRO 360",
      ["1 Green, 1 Telecom e 1 Seguro (uma licença Connect vendida pode substituir um deles); ou licenças somando peso 4 (Connect vale 2, Plus vale 1); ou comprar, vender ou migrar um eletroposto.", "Uma meta de vendas novas. Vale no mês em que você bate e no mês seguinte."],
      "vg-pro",
      "",
      0
    ],
    [
      "Sem PRO",
      ["A comissão da sua própria venda cai pela metade.", "Você não recebe royalties nem pelas vendas dos seus indicados diretos.", "Você só pode sacar uma vez no mês. Com PRO, os saques são livres.", "Se você está na primeira licença, recebe a parte dos seus indicados diretos como se fosse PRO."],
      "vg-pro",
      "",
      0
    ],
    [
      "Para sacar",
      ["Você precisa de 5 clientes ativos, ou 1 Livre, ou 1 Placa.", "Com PRO, os saques são livres. Sem PRO, é um por mês."],
      "vg-pro",
      "",
      0
    ],
    [
      "Níveis",
      ["Tudo ao mesmo tempo: clientes, indicados ativos e pontos. É recalculado toda noite, então o nível pode cair."],
      "vg-niveis",
      "",
      0
    ],
    [
      "Base ou Elite",
      ["Cada nível tem duas faixas. Os Green Points de um mês decidem a faixa do mês seguinte.", "A Elite paga mais royalties, o ganho sobre os clientes Green da sua rede.", "Os % valem para clientes Green das faixas A e B. Nas faixas C e D, caem à metade."],
      "vg-niveis",
      "",
      0
    ],
    [
      "O que conta como cliente",
      ["Contam como cliente: Green, Telecom, Seguros, Livre", "Não contam: Solar, Placas, Club+, Eletroposto, Motoristas Mob"],
      "vg-niveis",
      "",
      0
    ],
    [
      "Seu time",
      ["Quem compra uma licença com você vira o seu indicado direto."],
      "vg-time",
      "",
      0
    ],
    [
      "Indicado ativo",
      ["Tem 5 clientes (Green, Telecom ou Seguros);", "ou vendeu 1 Livre;", "ou vendeu 1 Placa, ou 1 Gerador, no último ano."],
      "vg-time",
      "",
      0
    ],
    [
      "Linhas e teto",
      ["Cada indicado direto, com o time dele, é uma linha. Os pontos dela sobem para você até um teto.", "Teto por linha: 3 mil sem nível, 15 mil no Sênior, 45 mil no Gestor, 150 mil no Executivo, 300 mil no Diretor e 600 mil do Acionista para cima.", "A sua própria geração é uma linha à parte, com teto de 150 mil."],
      "vg-time",
      "",
      0
    ],
    [
      "Vender uma licença Connect",
      ["R$ 300, uma vez, e 250 Green Points.", "1.000 pontos nos primeiros 30 dias. Depois, só se o novo indicado tiver 5 clientes.", "O seu patrocinador ganha R$ 100, se for PRO."],
      "vg-time",
      "",
      0
    ],
    [
      "Green",
      ["Dinheiro: 4% da conta na faixa A do cliente, todo mês, enquanto ele paga. Na B, 2%; na C, 1%; na D, 0,4%. Sem PRO, metade.", "Green Points: 15 Green Points, uma vez.", "Pontos de nível: O consumo em kWh, enquanto ele paga em dia. Com mais de 30 dias de atraso, sai da conta.", "Cliente: Conta como cliente.", "PRO: 5 no mês batem o PRO Energia.", "Exemplo: conta de R$ 350 e 400 kWh."],
      "vg-conexoes",
      "",
      1
    ],
    [
      "Telecom",
      ["Dinheiro: R$ 7 por mês de plano pago. Sem PRO, R$ 3,50. Mais R$ 10 por chip físico ativado, a partir do 6º cadastro.", "Green Points: 10 Green Points, uma vez.", "Pontos de nível: Na portabilidade, 200 no boleto e 400 no cartão, enquanto a linha estiver paga.", "Cliente: A portabilidade conta como cliente. A linha nova, não.", "PRO: 2 portabilidades no mês batem o PRO Telecom."],
      "vg-conexoes",
      "",
      1
    ],
    [
      "Seguros",
      ["Dinheiro: 5% da parcela, todo mês.", "Green Points: 30 Green Points, uma vez.", "Pontos de nível: Cada R$ 1 da 1ª parcela vale 1 ponto. No cartão, vale o dobro.", "Cliente: Conta como cliente.", "PRO: 2 no mês batem o PRO Seguros.", "Exemplo: parcela de R$ 300."],
      "vg-conexoes",
      "",
      1
    ],
    [
      "Livre",
      ["Dinheiro: Comissão no fechamento e depois até 2% ao mês.", "Green Points: 250 Green Points, uma vez.", "Pontos de nível: Até 100% do consumo contratado, por até 4 anos.", "Cliente: Conta como cliente.", "PRO: 1 já bate o PRO Energia.", "Exemplo: empresa com 10.000 kWh por mês."],
      "vg-conexoes",
      "",
      1
    ],
    [
      "Solar",
      ["Dinheiro: Adiantamento na 1ª fatura e depois 2% ao mês, por 48 meses.", "Green Points: Não dá Green Points.", "Pontos de nível: 100% da geração da proposta.", "Cliente: Não conta como cliente.", "PRO: 1 já bate o PRO Energia.", "Exemplo: usina que gera 500 kWh por mês."],
      "vg-conexoes",
      "",
      1
    ],
    [
      "Placas",
      ["Dinheiro: Até 10% do projeto, uma vez.", "Green Points: 50 Green Points, uma vez.", "Pontos de nível: 4 vezes a geração da proposta, por 12 meses.", "Cliente: Não conta como cliente.", "PRO: 1 já bate o PRO Energia.", "Exemplo: projeto que gera 500 kWh por mês."],
      "vg-conexoes",
      "",
      1
    ],
    [
      "Eletroposto",
      ["Dinheiro: 10% do contrato, liberado 7 dias depois do pagamento da entrada. Fast e Ultra pagam por parcela. O valor vem da proposta.", "Green Points: 500 por unidade: 2.500 num Fast (5 unidades), 5.000 num Ultra.", "Pontos de nível: 2.000 por unidade: 10.000 num Fast, para você e para toda a rede acima.", "Cliente: Não conta como cliente.", "PRO: Bate o PRO 360.", "Dinheiro: Depois, 2% de cada recarga feita no posto."],
      "vg-conexoes",
      "",
      1
    ],
    [
      "Motoristas Mob",
      ["Dinheiro: 2% de cada recarga dos motoristas que são seus.", "Green Points: Não dá Green Points.", "Pontos de nível: 1 ponto por motorista, uma vez.", "Cliente: Não conta como cliente.", "PRO: 10 motoristas novos no mês batem o PRO Energia."],
      "vg-conexoes",
      "",
      1
    ],
    [
      "Licença Connect",
      ["Dinheiro: R$ 300, uma vez. O seu patrocinador ganha R$ 100, se for PRO.", "Green Points: 250 Green Points, uma vez.", "Pontos de nível: 1.000 para você e a rede acima nos primeiros 30 dias. Depois, só se o novo licenciado tiver 5 clientes.", "Cliente: Vira o seu indicado.", "PRO: 2 licenças no mês batem o PRO 360.", "A Connect Plus dá R$ 150, 125 Green Points e 500 pontos."],
      "vg-conexoes",
      "",
      1
    ],
    [
      "Upgrade Acqua",
      ["Dinheiro: R$ 0 para quem vende. O patrocinador de quem fez o upgrade ganha R$ 50, se for PRO.", "Green Points: 75 Green Points, uma vez.", "Pontos de nível: Quem fez o upgrade ganha 1.000 por 30 dias. A rede acima só ganha se também tiver Acqua.", "Cliente: Não conta como cliente."],
      "vg-conexoes",
      "",
      1
    ],
    [
      "Club+",
      ["Dinheiro: 60% a 80% da adesão, conforme o volume, e depois 20% ao mês.", "Green Points: Não dá Green Points.", "Pontos de nível: Conta pontos, mas o valor ainda está a confirmar.", "Cliente: Não conta como cliente.", "PRO: Somando R$ 450 em vidas no mês, bate o PRO Energia."],
      "vg-conexoes",
      "",
      1
    ],
    [
      "iGreen Pay",
      ["Dinheiro: 10% da mensalidade do seu indicado, sem exigir PRO: R$ 16,99 no Infinite e R$ 6,99 no Premium.", "Atenção: Para receber, você precisa ter o plano Infinite.", "Green Points: A confirmar.", "Pontos de nível: A confirmar."],
      "vg-conexoes",
      "",
      1
    ],
    [
      "Gerador",
      ["Dinheiro: Uma porcentagem da geração vezes a tarifa. Os valores ainda estão a confirmar.", "Pontos de nível: 10% da geração média da usina.", "Atenção: Fora do passo a passo: as regras ainda estão incompletas."],
      "vg-conexoes",
      "",
      1
    ],
    [
      "Os quatro relógios",
      ["O que precisa ficar em dia para não perder o que você conquistou.", "Toda noite: os pontos e o nível são recalculados. Cliente Green com mais de 30 dias de atraso sai dos pontos, e o nível pode cair de um dia para o outro.", "Todo mês: o PRO decide se a comissão vem cheia e se a rede paga.", "Dia 1º: os Green Points zeram. Os do mês que acabou decidem a faixa.", "Todo ano: a licença precisa ser renovada."],
      "vg-relogios",
      "",
      0
    ],
    [
      "A licença",
      ["O que acontece do vencimento até a perda.", "Licença valendo: 365 dias.", "Venceu: Mais 30 dias para renovar. Dá para pagar com o saldo de bônus.", "Comprimida: Clientes e indicados vão para o seu patrocinador, e o saldo fica retido. Por até 60 dias, dá para recuperar pagando uma licença nova.", "Perdida: Depois dos 60 dias, não dá mais para recuperar."],
      "vg-licenca",
      "",
      0
    ],
    [
      "A licença",
      ["Dá para renovar com o saldo de bônus.", "Na compressão, os clientes (Green, Telecom, Seguros, Placas e Livre) e os indicados diretos passam para o próximo patrocinador ativo acima. O saldo fica retido.", "Para recuperar, são até 60 dias depois da compressão, pagando o valor de uma licença nova."],
      "vg-licenca",
      "",
      0
    ],
    [
      "Ainda a confirmar",
      ["Regras que ainda estão a confirmar.", "Quantos pontos de nível o Club+ dá.", "Quantos Green Points e pontos o iGreen Pay dá.", "O Gerador ficou fora do passo a passo porque as regras dele ainda estão incompletas.", "O valor da renovação da licença.", "Se o Club+ bate mesmo o PRO Energia.", "Os valores do Eletroposto."],
      "vg-confirmar",
      "",
      0
    ],
    [
      "Sua primeira venda",
      ["Uma venda pode render dinheiro, Green Points e pontos de nível.", "Cada conexão rende de um jeito: Green, Telecom e Seguros pagam todo mês; Placas, uma vez. A Connect vende todas; a Connect Plus, só Telecom e Seguros.", "Dinheiro é a sua renda, Green Points decidem a sua faixa e pontos fazem você subir de nível."],
      "",
      "primeira",
      0
    ],
    [
      "Cada ganho no seu ritmo",
      ["Dinheiro: todo mês, enquanto o cliente paga.", "Green Points: entram na venda e voltam a zero todo dia 1º.", "Pontos de nível: foto da sua base, toda noite. Mais de 30 dias de atraso tira o cliente da conta até ele pagar."],
      "",
      "ritmos",
      0
    ],
    [
      "Bata o PRO",
      ["PRO é a meta de vendas novas do mês.", "Energia: 5 Green. Telecom: 2 portabilidades. Seguros: 2 seguros. 360: 1 de cada.", "Sem PRO, a sua comissão cai pela metade e você não ganha com a rede."],
      "",
      "pro",
      0
    ],
    [
      "O PRO vale dois meses",
      ["O PRO vale no mês em que você bate e no seguinte.", "1 Placa, 1 Livre ou 1 Solar batem o PRO Energia sozinhos.", "2 licenças Connect, ou 1 eletroposto, batem o PRO 360."],
      "",
      "pro2",
      0
    ],
    [
      "Traga alguém para o time",
      ["Licença Connect: R$ 300, 250 Green Points e 1.000 pontos por 30 dias.", "Indicado ativo: 5 clientes, ou 1 Livre, ou 1 Placa no último ano.", "Cada linha do time tem um teto de pontos: 3.000 sem nível, 15.000 no Sênior e 45.000 no Gestor."],
      "",
      "time",
      0
    ],
    [
      "Chegue a Sênior",
      ["Nível = clientes + indicados ativos + pontos, tudo ao mesmo tempo.", "Sênior: 5 clientes, 2 indicados ativos e 10.000 pontos. Gestor: 10, 5 e 50.000.", "Contam como cliente: Green, Telecom, Seguros e Livre.", "O nível é recalculado toda noite e pode cair."],
      "",
      "senior",
      0
    ],
    [
      "Faixa Base ou Elite",
      ["Os Green Points de um mês decidem a faixa do mês seguinte.", "Elite a partir de 1.000 (Sênior), 2.000 (Gestor) e 5.000 (Executivo).", "No Sênior, a Elite paga o dobro de royalties do Green: 0,4% em vez de 0,2%."],
      "",
      "faixa",
      0
    ],
    [
      "Telecom e Seguros",
      ["Telecom: R$ 7 por mês, 10 Green Points e 200 pontos (400 no cartão).", "Seguros: 5% da parcela por mês, 30 Green Points e 1 ponto por real da 1ª parcela.", "Os dois contam como cliente. 2 de cada batem o PRO da área."],
      "",
      "telseg",
      0
    ],
    [
      "Livre, Solar e Placas",
      ["Livre: comissão no fechamento, até 2% ao mês, 250 Green Points e muitos pontos. Conta como cliente.", "Solar: 2% ao mês por 48 meses e pontos da geração. Não conta como cliente.", "Placas: até 10% do projeto, 50 Green Points e 4 vezes a geração por 12 meses. Não conta como cliente."],
      "",
      "energia",
      0
    ],
    [
      "Eletroposto e motoristas",
      ["Eletroposto: 10% do contrato, 2.500 Green Points e 10.000 pontos num Fast. Bate o PRO 360.", "Cada recarga no posto vendido paga 2%.", "Motoristas: 2% das recargas e 1 ponto cada. 10 novos no mês batem o PRO Energia."],
      "",
      "mob",
      0
    ],
    [
      "Acqua, Club+ e Pay",
      ["Acqua: 75 Green Points para quem vende. O patrocinador de quem fez o upgrade ganha R$ 50, se for PRO.", "Club+: 60% a 80% da adesão e 20% ao mês. R$ 450 em vidas batem o PRO Energia.", "iGreen Pay: 10% da mensalidade do indicado, sem exigir PRO. Você precisa ter o Infinite."],
      "",
      "mais",
      0
    ],
    [
      "Os quatro relógios",
      ["Toda noite: clientes em dia contam para o nível.", "Todo mês: o PRO protege a comissão.", "Dia 1º: os Green Points zeram e decidem a faixa.", "Todo ano: a licença precisa ser renovada."],
      "",
      "relogios",
      0
    ],
    [
      "A sua licença",
      ["A licença vale 365 dias, mais 30 para renovar.", "Dá para renovar com o saldo de bônus.", "Sem renovar, clientes e indicados passam para o patrocinador. Dá para recuperar em até 60 dias, pagando uma licença nova."],
      "",
      "licenca",
      0
    ],
    [
      "Preço da licença",
      ["Connect: R$ 1.997 à vista, ou 12 vezes de R$ 197,41.", "Connect com Acqua: R$ 2.997.", "Connect Plus: R$ 997 à vista, ou 12 vezes de R$ 97.", "Upgrade Acqua, para quem já tem a Connect: R$ 1.499.", "Renovação: o valor ainda está a confirmar. Veja no escritório virtual antes de pagar."],
      "vg-licenca",
      "",
      0,
      "preco custa custo valor vale investimento barato caro parcelar mensalidade"
    ],
    [
      "Connect ou Connect Plus",
      ["Connect: vende tudo, de energia a Telecom e Seguros.", "Connect Plus: vende só Telecom e Seguros.", "As duas deixam você trazer pessoas para o time.", "Quem vende uma Connect ganha R$ 300, 250 Green Points e 1.000 pontos. Uma Plus dá R$ 150, 125 Green Points e 500 pontos."],
      "vg-licenca",
      "",
      0,
      "tipos diferenca licenca escolher melhor"
    ],
    [
      "Como entrar na iGreen",
      ["Você compra uma licença com alguém que já é licenciado. Essa pessoa vira o seu patrocinador.", "A licença vale 365 dias e define o que você pode vender.", "Com ela, cada venda já pode render dinheiro, Green Points e pontos de nível."],
      "vg-licenca",
      "",
      0,
      "licenciado cadastro cadastrar entrar participar comecar inscrever"
    ],
    [
      "O que você ganha com o time",
      ["Dos clientes dos seus indicados diretos: 1% da conta no Green, R$ 1 por linha no Telecom e 1% da parcela nos Seguros, por mês.", "Essa parte vale até o Executivo. De Diretor para cima, entram só os royalties.", "Royalties: o ganho sobre os clientes da rede toda. O % sobe com o nível e com a faixa.", "Tudo isso exige PRO no mês. Quem está na primeira licença recebe a parte dos indicados diretos mesmo sem PRO."],
      "vg-time",
      "",
      0,
      "ganho dinheiro rede equipe indicado comissao downline"
    ],
    [
      "Royalties do Green",
      ["É o ganho sobre os clientes da sua rede toda. Cada líder recebe o % dele, menos o que já foi pago a quem está abaixo.", "Sênior: 0,2% na Base e 0,4% na Elite.", "Gestor: 0,6% na Base e 0,8% na Elite.", "Executivo: 1,0% na Base e 1,2% na Elite.", "Diretor: 1,6% na Base e 1,8% na Elite.", "Acionista: 2,0% na Base e 2,2% na Elite.", "Royal: 2,3% na Base e 2,4% na Elite.", "Embaixador: 2,5% na Base e 2,6% na Elite."],
      "vg-niveis",
      "",
      0,
      "royalties royalty porcentagem percentual"
    ],
    [
      "Green Points para a Elite",
      ["Sênior: 1.000 no mês.", "Gestor: 2.000 no mês.", "Executivo: 5.000 no mês.", "Diretor: 8.000 no mês.", "Acionista: 11.500 no mês.", "Royal: 23.000 no mês.", "Embaixador: 34.000 no mês."],
      "vg-niveis",
      "",
      0,
      "faixa corte greenpoints"
    ],
    [
      "Faixa do cliente Green",
      ["A comissão depende da faixa do cliente: 4% na A, 2% na B, 1% na C e 0,4% na D.", "Quanto maior o desconto que o cliente recebe, menor é a faixa.", "Sem PRO, cada uma cai pela metade.", "Nos exemplos daqui, o cliente está sempre na faixa A."],
      "vg-conexoes",
      "",
      0,
      "desconto comissao porcentagem abcd"
    ],
    [
      "Cliente atrasado ou cancelado",
      ["Green: com mais de 30 dias de atraso, ele sai dos pontos e da contagem do nível. Quando paga, volta.", "Telecom: conta enquanto a linha estiver paga.", "Seguros: conta enquanto a apólice estiver ativa.", "Se ele cancelar, sai da conta na mesma noite.", "O dinheiro só entra nos meses em que o cliente paga."],
      "vg-relogios",
      "",
      0,
      "atraso inadimplente cancelou cancelar parou deixou pagar boleto vencido devendo"
    ],
    [
      "Pagamento no cartão",
      ["Telecom: a portabilidade vale 400 pontos no cartão e 200 no boleto.", "Seguros: no cartão, os pontos valem o dobro.", "Green, só até 31/12/2026: cliente novo com cartão recorrente dobra os pontos e os Green Points.", "Quem já era cliente Green e cadastra o cartão dobra só os pontos.", "Nessa campanha, o cliente ainda ganha 5% de desconto extra, uma vez."],
      "vg-conexoes",
      "",
      0,
      "cartao credito recorrente campanha dobro dobrado dezembro promocao boleto"
    ],
    [
      "Linha nova ou portabilidade",
      ["Portabilidade: conta como cliente e para o PRO Telecom.", "Linha nova: não conta como cliente nem para o PRO.", "Linha nova no cartão: 100 pontos, e 200 a partir da 2ª fatura paga.", "Linha nova no boleto: nenhum ponto no começo, e 100 a partir da 2ª fatura paga."],
      "vg-conexoes",
      "",
      0,
      "numero operadora chip telecom diferenca"
    ],
    [
      "Viagens e prêmios",
      ["iGreen Experience: para quem chega a Gestor.", "Cruzeiro: Executivo para cima.", "Colômbia: Diretor para cima.", "Europa: Acionista para cima.", "Quem acabou de subir precisa de 90 dias no nível. Quem já estava nele junta Green Points na campanha.", "Carro: a partir do Royal. As condições ainda estão a confirmar."],
      "vg-niveis",
      "",
      0,
      "viagem viajar premio premiacao carro cruzeiro evento"
    ],
    [
      "Campanhas",
      ["As campanhas mudam todo mês, e cada uma tem a sua data.", "Cartão no Green, até 31/12/2026: cliente novo com cartão recorrente dobra os pontos e os Green Points.", "As outras campanhas de dezembro ficam na Academy. Confira lá antes de contar com elas."],
      "vg-confirmar",
      "",
      0,
      "campanha promocao dezembro natal turbo garantido"
    ],
    [
      "Fundador",
      ["Fica acima do Embaixador: pede 25 linhas com Diretor, ou uma escolha honorária da iGreen.", "Ele não aparece no passo a passo, que vai do Sênior ao Embaixador."],
      "vg-niveis",
      "",
      0,
      "fundador"
    ],
    [
      "Patrocinador",
      ["É a pessoa que vendeu a licença para você.", "Se a sua licença não for renovada, os seus clientes e indicados passam para ele."],
      "vg-time",
      "",
      0,
      "upline padrinho acima"
    ],
    [
      "Indicado do seu indicado",
      ["Ele não conta como seu indicado direto. Faz parte da linha de quem o trouxe.", "Os pontos dele sobem para você, até o teto da linha.", "Quando você tem nível e PRO, os clientes dele também rendem royalties."],
      "vg-time",
      "",
      0,
      "indireto segunda geracao neto"
    ],
    [
      "kWh",
      ["É a medida do consumo de energia, e vem escrita na conta de luz.", "No Green, cada kWh do cliente vale 1 ponto de nível. Uma conta de 400 kWh dá 400 pontos."],
      "vg-liga",
      "",
      0,
      "quilowatt kwh consumo"
    ],
    [
      "Green Points ou pontos de nível",
      ["Green Points: entram uma vez, na venda, e zeram todo dia 1º. Decidem a faixa, Base ou Elite.", "Pontos de nível: somam a sua base em dia e são refeitos toda noite. Decidem o seu nível.", "Um não vira o outro, e nenhum dos dois vira dinheiro."],
      "vg-liga",
      "",
      0,
      "diferenca"
    ],
    [
      "Conexão",
      ["É cada produto que você vende: Green, Telecom, Seguros, Livre, Solar, Placas, Eletroposto e outros.", "Cada uma rende do seu jeito em dinheiro, Green Points e pontos de nível."],
      "vg-conexoes",
      "",
      0,
      "conexao conexoes produto"
    ],
    [
      "Quando o dinheiro entra",
      ["Green, Telecom e Seguros: todo mês, enquanto o cliente paga.", "Livre: no fechamento e depois todo mês.", "Solar: na 1ª fatura e depois por 48 meses.", "Placas: uma vez só.", "Eletroposto: 7 dias depois do pagamento da entrada. Fast e Ultra pagam por parcela.", "O dia exato do depósito não está nas regras que eu tenho. Veja no escritório virtual."],
      "vg-liga",
      "",
      0,
      "quando cai dinheiro pagamento deposito dia data recebo comissao"
    ]
  ],
  "et": {
    "primeira": {
      "t": "Sua primeira venda",
      "r": ["Uma venda pode render dinheiro, Green Points e pontos de nível.", "Cada conexão rende de um jeito: Green, Telecom e Seguros pagam todo mês; Placas, uma vez. A Connect vende todas; a Connect Plus, só Telecom e Seguros.", "Dinheiro é a sua renda, Green Points decidem a sua faixa e pontos fazem você subir de nível."]
    },
    "ritmos": {
      "t": "Cada ganho no seu ritmo",
      "r": ["Dinheiro: todo mês, enquanto o cliente paga.", "Green Points: entram na venda e voltam a zero todo dia 1º.", "Pontos de nível: foto da sua base, toda noite. Mais de 30 dias de atraso tira o cliente da conta até ele pagar."]
    },
    "pro": {
      "t": "Bata o PRO",
      "r": ["PRO é a meta de vendas novas do mês.", "Energia: 5 Green. Telecom: 2 portabilidades. Seguros: 2 seguros. 360: 1 de cada.", "Sem PRO, a sua comissão cai pela metade e você não ganha com a rede."]
    },
    "pro2": {
      "t": "O PRO vale dois meses",
      "r": ["O PRO vale no mês em que você bate e no seguinte.", "1 Placa, 1 Livre ou 1 Solar batem o PRO Energia sozinhos.", "2 licenças Connect, ou 1 eletroposto, batem o PRO 360."]
    },
    "time": {
      "t": "Traga alguém para o time",
      "r": ["Licença Connect: R$ 300, 250 Green Points e 1.000 pontos por 30 dias.", "Indicado ativo: 5 clientes, ou 1 Livre, ou 1 Placa no último ano.", "Cada linha do time tem um teto de pontos: 3.000 sem nível, 15.000 no Sênior e 45.000 no Gestor."]
    },
    "senior": {
      "t": "Chegue a Sênior",
      "r": ["Nível = clientes + indicados ativos + pontos, tudo ao mesmo tempo.", "Sênior: 5 clientes, 2 indicados ativos e 10.000 pontos. Gestor: 10, 5 e 50.000.", "Contam como cliente: Green, Telecom, Seguros e Livre.", "O nível é recalculado toda noite e pode cair."]
    },
    "faixa": {
      "t": "Faixa Base ou Elite",
      "r": ["Os Green Points de um mês decidem a faixa do mês seguinte.", "Elite a partir de 1.000 (Sênior), 2.000 (Gestor) e 5.000 (Executivo).", "No Sênior, a Elite paga o dobro de royalties do Green: 0,4% em vez de 0,2%."]
    },
    "telseg": {
      "t": "Telecom e Seguros",
      "r": ["Telecom: R$ 7 por mês, 10 Green Points e 200 pontos (400 no cartão).", "Seguros: 5% da parcela por mês, 30 Green Points e 1 ponto por real da 1ª parcela.", "Os dois contam como cliente. 2 de cada batem o PRO da área."]
    },
    "energia": {
      "t": "Livre, Solar e Placas",
      "r": ["Livre: comissão no fechamento, até 2% ao mês, 250 Green Points e muitos pontos. Conta como cliente.", "Solar: 2% ao mês por 48 meses e pontos da geração. Não conta como cliente.", "Placas: até 10% do projeto, 50 Green Points e 4 vezes a geração por 12 meses. Não conta como cliente."]
    },
    "mob": {
      "t": "Eletroposto e motoristas",
      "r": ["Eletroposto: 10% do contrato, 2.500 Green Points e 10.000 pontos num Fast. Bate o PRO 360.", "Cada recarga no posto vendido paga 2%.", "Motoristas: 2% das recargas e 1 ponto cada. 10 novos no mês batem o PRO Energia."]
    },
    "mais": {
      "t": "Acqua, Club+ e Pay",
      "r": ["Acqua: 75 Green Points para quem vende. O patrocinador de quem fez o upgrade ganha R$ 50, se for PRO.", "Club+: 60% a 80% da adesão e 20% ao mês. R$ 450 em vidas batem o PRO Energia.", "iGreen Pay: 10% da mensalidade do indicado, sem exigir PRO. Você precisa ter o Infinite."]
    },
    "relogios": {
      "t": "Os quatro relógios",
      "r": ["Toda noite: clientes em dia contam para o nível.", "Todo mês: o PRO protege a comissão.", "Dia 1º: os Green Points zeram e decidem a faixa.", "Todo ano: a licença precisa ser renovada."]
    },
    "licenca": {
      "t": "A sua licença",
      "r": ["A licença vale 365 dias, mais 30 para renovar.", "Dá para renovar com o saldo de bônus.", "Sem renovar, clientes e indicados passam para o patrocinador. Dá para recuperar em até 60 dias, pagando uma licença nova."]
    }
  },
  "pt": [
    [
      "Como você ganha",
      ["primeira", "ritmos"]
    ],
    [
      "PRO, a meta do mês",
      ["pro", "pro2"]
    ],
    [
      "Seu time",
      ["time"]
    ],
    [
      "Subir de nível",
      ["senior", "faixa"]
    ],
    [
      "Cada Conexão",
      ["telseg", "energia", "mob", "mais"]
    ],
    [
      "Não perder o que conquistou",
      ["relogios", "licenca"]
    ]
  ],
  "previa": [0, 500, 2000, 5000, 25000, 50000, 100000, 500000],
  "sin": {
    "vencimento": "vence",
    "venceu": "vence",
    "vencer": "vence",
    "vencida": "vence",
    "vencido": "vence",
    "vencendo": "vence",
    "renovar": "renova",
    "renovacao": "renova",
    "saque": "sacar",
    "saques": "sacar",
    "saco": "sacar",
    "retirar": "sacar",
    "bater": "bate",
    "bato": "bate",
    "batem": "bate",
    "bateu": "bate",
    "batido": "bate",
    "batida": "bate",
    "equipe": "time",
    "rede": "time",
    "indicacao": "indicado",
    "indicar": "indicado",
    "indiquei": "indicado",
    "indicados": "indicado",
    "ganhar": "ganho",
    "ganha": "ganho",
    "ganhos": "ganho",
    "recebo": "ganho",
    "receber": "ganho",
    "renda": "ganho",
    "salario": "ganho",
    "niveis": "nivel",
    "subir": "sobe",
    "subo": "sobe",
    "cair": "cai",
    "caiu": "cai",
    "perder": "perde",
    "perco": "perde",
    "perdi": "perde",
    "perdida": "perde",
    "perdido": "perde",
    "linhas": "linha",
    "pontos": "ponto",
    "pontuacao": "ponto",
    "celular": "telecom",
    "chip": "telecom",
    "portabilidades": "portabilidade",
    "seguros": "seguro",
    "placas": "placa",
    "solares": "solar",
    "motoristas": "motorista",
    "gp": "greenpoints",
    "clientes": "cliente",
    "ativos": "ativo",
    "ativa": "ativo",
    "ativas": "ativo",
    "licencas": "licenca",
    "atrasado": "atraso",
    "atrasar": "atraso",
    "atrasa": "atraso",
    "comprimida": "compressao",
    "comprimir": "compressao",
    "recuperar": "recupera",
    "zera": "zerar",
    "zeram": "zerar",
    "grana": "ganho",
    "lucro": "ganho",
    "lucrar": "ganho",
    "faturar": "ganho",
    "rende": "ganho",
    "render": "ganho",
    "rendimento": "ganho",
    "graduacao": "nivel",
    "graduacoes": "nivel",
    "graduar": "nivel",
    "patente": "nivel",
    "cargo": "nivel",
    "titulo": "nivel",
    "posicao": "nivel",
    "qualificacao": "nivel",
    "degrau": "nivel",
    "downline": "time",
    "equipes": "time",
    "upline": "patrocinador",
    "padrinho": "patrocinador",
    "descer": "cai",
    "desco": "cai",
    "rebaixado": "cai",
    "rebaixar": "cai",
    "expira": "vence",
    "expirar": "vence",
    "expirou": "vence",
    "validade": "vence",
    "prazo": "vence",
    "renovo": "renova",
    "renovei": "renova",
    "preco": "custa",
    "precos": "custa",
    "custo": "custa",
    "valor": "custa",
    "valores": "custa",
    "cadastrar": "cadastro",
    "inadimplente": "atraso",
    "inadimplencia": "atraso",
    "atrasou": "atraso",
    "atrasam": "atraso",
    "devendo": "atraso",
    "cancelou": "atraso",
    "cancelar": "atraso",
    "cancela": "atraso",
    "cancelado": "atraso",
    "operadora": "telecom",
    "seguradora": "seguro",
    "premios": "premio",
    "premiacao": "premio",
    "viagens": "viagem",
    "viajar": "viagem",
    "campanhas": "campanha",
    "promocao": "campanha",
    "promocoes": "campanha",
    "comissoes": "comissao",
    "percentual": "porcentagem",
    "royalty": "royalties",
    "royalt": "royalties",
    "diretos": "direto",
    "direta": "direto",
    "conexoes": "conexao",
    "recarga": "eletroposto",
    "recargas": "eletroposto",
    "carregador": "eletroposto",
    "carregadores": "eletroposto",
    "eletropostos": "eletroposto",
    "sacou": "sacar",
    "resgatar": "sacar",
    "resgate": "sacar",
    "retirada": "sacar",
    "zerou": "zerar",
    "trocar": "vira",
    "troco": "vira",
    "converter": "vira",
    "virar": "vira",
    "manter": "mantem",
    "mantenho": "mantem",
    "bonus": "ganho"
  },
  "prior": ["senior", "gestor", "executivo", "diretor", "acionista", "royal", "royalt", "royalty", "embaixador", "fundador", "green", "telecom", "seguro", "seguros", "livre", "placa", "placas", "solar", "eletroposto", "motorista", "motoristas", "club", "licenca", "connect", "plus", "recorrencia", "royalties", "indicado", "indicados", "cliente", "clientes", "pontos", "ponto", "nivel", "niveis", "meta", "chegar", "chego", "preciso", "precisa", "precisam", "necessario", "necessarios", "produto", "produtos", "quanto", "quantos", "quantas", "ganha", "ganho", "ganhar", "falta", "faltam", "ativo", "ativos", "elite", "base", "teto", "linha", "linhas", "sacar", "saque", "vence", "vencimento", "renovar", "portabilidade", "greenpoints", "comissao", "bonus", "time", "equipe", "rede", "subir", "manter", "perder", "compressao", "comprimida", "requisito", "requisitos", "diferenca"],
  "comuns": ["pede", "pedem", "quero", "quer", "saber", "tenho", "temos", "posso", "pode", "podem", "quiser", "funciona", "acontece", "entender", "explica", "consigo", "fazer", "vender", "vendo", "vendi", "comprar", "pagar", "pago", "receber", "recebo", "mais", "menos", "muito", "pouco", "ainda", "agora", "hoje", "depois", "antes", "sempre", "nunca", "cada", "todo", "tudo", "nada", "algum", "alguma", "outro", "outra", "mesmo", "mesma", "onde", "como", "quando", "porque", "qual", "quais", "isso", "isto", "aquele", "sobre", "entre", "para", "pela", "pelo", "pelos", "pelas", "dois", "tres", "quatro", "cinco", "primeiro", "segundo", "voces", "gente", "nosso", "nossa", "dele", "dela", "deles", "coisa", "coisas", "jeito", "forma", "tipo", "exemplo", "ajuda", "ajudar", "duvida", "pergunta", "resposta", "certo", "errado", "legal", "obrigado", "obrigada", "valeu", "talvez", "sera", "seria", "esta", "estao", "estou", "ficar", "fica", "fico", "volta", "voltar", "mesmo", "dinheiro", "mes", "meses", "anos", "dias", "valor", "capital", "franca", "brasil", "tempo", "jogo", "piada", "futebol", "clima", "musica", "comida", "amanha", "noticia", "presidente", "receita", "filme", "cidade", "bitcoin", "politica", "trabalho", "emprego", "empresa", "familia", "cachorro", "casa", "carro", "telefone", "suporte", "atendente", "pessoa", "humano", "virtual", "aplicativo", "sistema", "senha", "login", "email", "imposto", "nota", "fiscal", "contrato", "banco", "pagamento", "semana", "final", "inicio", "comeco", "minimo", "maximo", "melhor", "pior", "facil", "dificil", "rapido", "devagar", "grande", "pequeno", "novo", "nova", "velho", "garantia", "garantido", "piramide", "golpe", "sentido", "verdade", "mentira", "problema", "culpa", "motivo", "possivel", "impossivel", "capaz", "menos", "metade", "dobro", "triplo", "clientela", "vizinho", "amigo", "parente", "esposa", "marido", "filho", "desconto", "fatura", "boleto", "cartao", "credito", "debito", "comeca", "comecar", "comeco", "parar", "parou", "deixou", "mudar", "mudou", "trocar", "escolher", "escolha", "lista", "listar", "todos", "todas", "tabela", "resumo", "resumir", "sozinho", "juntos", "alguem", "ninguem", "pagou", "pagam", "pagando", "somar", "calcular", "calcula", "conta", "contas", "luz", "energia", "vendendo", "vendida", "vendidas", "vendeu", "vendemos", "vendas", "venda", "ganhando", "subindo", "batendo", "trazendo", "trazer", "trouxe", "ficando", "entrando", "cadastrando", "comprando", "comprou", "comprar", "comprei", "renovando", "idade", "minima", "minimo", "maxima", "transferir", "esposo", "namorado", "horario", "documento", "documentos", "endereco", "cidade", "estado", "exterior", "negocio", "loja", "produto", "pessoal", "reuniao", "meta", "metas", "hoje", "amanha", "ontem", "semanal", "mensal", "anual", "diario"],
  "para": "a o as os um uma uns umas de do da dos das no na nos nas num numa em e ou que qual quais como quando onde por para pra com sem se eu me mim meu minha meus minhas voce voces vc seu sua seus suas isso esse essa este esta isto ele ela eles elas tem ter tenho ao aos sao ser sou estou ja mais muito pouco pode posso preciso precisa precisam quanto quantos quantas quanta faz fazer sobre tipo ai la aqui ne entao porque pq oque qto vou vai ha foi era sim nao ate cada todo toda todos todas acontece acontecer funciona significa quer dizer saber explica explicar entender consigo coisa jeito duvida duvidas pergunta gostaria queria quero preciso fala falar me diz contar mostra mostrar ver sim ok favor porfavor dizendo tao bem deu da dao tambem bom boa rapido agora hoje hj mesmo ainda so somente assim depois antes sempre nunca algum alguma ir ver vir caso lado parte fico ficar fica fiquei consigo consegue conseguir faco fazendo ajudar ajuda entendo tiver quiser vez vezes",
  "ca": {
    "green": {
      "n": "Green",
      "o": "Conta de luz com desconto",
      "d": "R$ 14 por mês",
      "g": "15",
      "gn": 15,
      "p": "400"
    },
    "telecom": {
      "n": "Telecom",
      "o": "Portabilidade de linha de celular",
      "d": "R$ 7 por mês",
      "g": "10",
      "gn": 10,
      "p": "200"
    },
    "seguros": {
      "n": "Seguros",
      "o": "Seguro auto e outros",
      "d": "R$ 15 por mês",
      "g": "30",
      "gn": 30,
      "p": "300"
    },
    "livre": {
      "n": "Livre",
      "o": "Empresa no mercado livre de energia",
      "d": "até 2% ao mês",
      "g": "250",
      "gn": 250,
      "p": "10.000"
    },
    "solar": {
      "n": "Solar",
      "o": "Usina no imóvel, paga por mês",
      "d": "2% ao mês",
      "g": "0",
      "gn": 0,
      "p": "500"
    },
    "placas": {
      "n": "Placas",
      "o": "Projeto de placas solares",
      "d": "até 10%, uma vez",
      "g": "50",
      "gn": 50,
      "p": "2.000"
    },
    "eletro": {
      "n": "Eletroposto",
      "o": "Venda de um eletroposto",
      "d": "10% do contrato",
      "g": "2.500",
      "gn": 2500,
      "p": "10.000"
    },
    "mob": {
      "n": "Motoristas Mob",
      "o": "Motoristas que recarregam",
      "d": "2% da recarga",
      "g": "0",
      "gn": 0,
      "p": "1 por motorista"
    },
    "licenca": {
      "n": "Licença Connect",
      "o": "Alguém entra no seu time",
      "d": "R$ 300, uma vez",
      "g": "250",
      "gn": 250,
      "p": "1.000"
    },
    "acqua": {
      "n": "Upgrade Acqua",
      "o": "Um licenciado adiciona o Acqua",
      "d": "R$ 0",
      "g": "75",
      "gn": 75,
      "p": "1.000 por 30 dias"
    },
    "club": {
      "n": "Club+",
      "o": "Clube de benefícios",
      "d": "20% ao mês",
      "g": "0",
      "gn": 0,
      "p": "a confirmar"
    },
    "pay": {
      "n": "iGreen Pay",
      "o": "Seu indicado assina o Pay",
      "d": "R$ 16,99 por mês",
      "g": "a confirmar",
      "gn": 0,
      "p": "a confirmar"
    },
    "gerador": {
      "n": "Gerador",
      "o": "Usina que gera energia para a rede",
      "d": "% da geração",
      "g": "a confirmar",
      "gn": 0,
      "p": "10% da geração"
    }
  },
  "pv": {
    "green": {
      "ganhos": [
        ["din", "R$ 14 por mês", "4% de uma conta de R$ 350, enquanto o cliente paga"],
        ["gp", "15 Green Points", "uma vez, na hora da venda"],
        ["pts", "400 pontos de nível", "o consumo dele, em kWh"]
      ],
      "regras": [
        ["cli", "Conta como cliente"],
        ["pro", "5 no mês batem o PRO Energia"],
        ["lic", "Vende com a Connect"]
      ]
    },
    "telecom": {
      "ganhos": [
        ["din", "R$ 7 por mês", "enquanto a linha estiver paga"],
        ["gp", "10 Green Points", "uma vez, na hora da venda"],
        ["pts", "200 pontos de nível", "400 se pagar no cartão"]
      ],
      "regras": [
        ["cli", "Conta como cliente"],
        ["pro", "2 no mês batem o PRO Telecom"],
        ["lic", "Vende com a Connect e a Connect Plus"]
      ]
    },
    "seguros": {
      "ganhos": [
        ["din", "R$ 15 por mês", "5% de uma parcela de R$ 300"],
        ["gp", "30 Green Points", "uma vez, na hora da venda"],
        ["pts", "300 pontos de nível", "R$ 1 da 1ª parcela vale 1 ponto"]
      ],
      "regras": [
        ["cli", "Conta como cliente"],
        ["pro", "2 no mês batem o PRO Seguros"],
        ["lic", "Vende com a Connect e a Connect Plus"]
      ]
    },
    "livre": {
      "ganhos": [
        ["din", "Até 2% ao mês", "mais uma comissão no fechamento"],
        ["gp", "250 Green Points", "uma vez, na hora da venda"],
        ["pts", "10.000 pontos de nível", "o consumo da empresa, por até 4 anos"]
      ],
      "regras": [
        ["cli", "Conta como cliente"],
        ["pro", "1 já bate o PRO Energia"],
        ["lic", "Vende com a Connect"]
      ]
    },
    "placas": {
      "ganhos": [
        ["din", "Até 10% do projeto", "uma vez só"],
        ["gp", "50 Green Points", "uma vez, na hora da venda"],
        ["pts", "2.000 pontos de nível", "4 vezes a geração, por 12 meses"]
      ],
      "regras": [
        ["nao", "Não conta como cliente"],
        ["pro", "1 já bate o PRO Energia"],
        ["lic", "Vende com a Connect"]
      ]
    },
    "solar": {
      "ganhos": [
        ["din", "2% ao mês", "por 48 meses, depois de um adiantamento"],
        ["gp", "Sem Green Points", "a Solar não dá"],
        ["pts", "500 pontos de nível", "a geração da usina"]
      ],
      "regras": [
        ["nao", "Não conta como cliente"],
        ["pro", "1 já bate o PRO Energia"],
        ["lic", "Vende com a Connect"]
      ]
    }
  },
  "ps": {
    "primeira": [
      {
        "t": "escolha",
        "txt": "Você fechou o seu primeiro cliente. Antes, qual é a sua licença? É ela que decide o que você pode vender.",
        "ops": ["green", "telecom", "seguros", "livre", "placas", "solar"],
        "depois": "Uma venda, três ganhos diferentes. Toque em “Ver outra conexão” para comparar, ou siga."
      },
      {
        "t": "fala",
        "por": {
          "green": {
            "txt": "O <b>dinheiro</b> cai todo mês, enquanto o cliente pagar. Numa conta de R$ 350, na faixa de 4%, você recebe R$ 14 por mês."
          },
          "telecom": {
            "txt": "O <b>dinheiro</b> cai todo mês, enquanto a linha estiver paga: R$ 7 por mês em cada linha."
          },
          "seguros": {
            "txt": "O <b>dinheiro</b> cai todo mês, enquanto o seguro estiver pago. Numa parcela de R$ 300, você recebe 5%: R$ 15 por mês."
          },
          "livre": {
            "txt": "O <b>dinheiro</b> vem no fechamento e depois até 2% ao mês, enquanto a empresa continuar no contrato."
          },
          "placas": {
            "txt": "O <b>dinheiro</b> das Placas vem uma vez só: até 10% do projeto. Ele não se repete todo mês."
          },
          "solar": {
            "txt": "O <b>dinheiro</b> vem como adiantamento na 1ª fatura e depois 2% ao mês, por 48 meses."
          }
        },
        "vis": "moeda:din"
      },
      {
        "t": "exemplo",
        "por": {
          "green": {
            "txt": "Por isso, um cliente que continua com você rende de novo a cada mês.",
            "se": "Seu cliente Green pagou a conta em janeiro, fevereiro e março.",
            "vis": "recorrente",
            "entao": "Você recebeu R$ 14 em cada mês: R$ 42 no total.",
            "tom": "bom"
          },
          "telecom": {
            "txt": "Por isso, um cliente que continua com você rende de novo a cada mês.",
            "se": "Seu cliente pagou o plano em janeiro, fevereiro e março.",
            "vis": {
              "meses": [
                ["Janeiro", "pagou o plano", "+R$ 7", "ok"],
                ["Fevereiro", "pagou o plano", "+R$ 7", "ok"],
                ["Março", "pagou o plano", "+R$ 7", "ok"]
              ],
              "total": ["Total em 3 meses", "R$ 21"]
            },
            "entao": "Você recebeu R$ 7 em cada mês: R$ 21 no total.",
            "tom": "bom"
          },
          "seguros": {
            "txt": "Por isso, um cliente que continua com você rende de novo a cada mês.",
            "se": "Seu cliente pagou a parcela de R$ 300 em janeiro, fevereiro e março.",
            "vis": {
              "meses": [
                ["Janeiro", "pagou a parcela", "+R$ 15", "ok"],
                ["Fevereiro", "pagou a parcela", "+R$ 15", "ok"],
                ["Março", "pagou a parcela", "+R$ 15", "ok"]
              ],
              "total": ["Total em 3 meses", "R$ 45"]
            },
            "entao": "Você recebeu R$ 15 em cada mês: R$ 45 no total.",
            "tom": "bom"
          },
          "livre": {
            "txt": "Por isso, uma empresa que continua com você rende de novo a cada mês.",
            "se": "A empresa seguiu no contrato em janeiro, fevereiro e março.",
            "vis": {
              "meses": [
                ["Janeiro", "fechamento", "comissão", "ok"],
                ["Fevereiro", "seguiu", "+ até 2%", "ok"],
                ["Março", "seguiu", "+ até 2%", "ok"]
              ]
            },
            "entao": "Você recebeu a comissão do fechamento e depois até 2% em cada mês.",
            "tom": "bom"
          },
          "placas": {
            "txt": "As Placas são diferentes: pagam uma vez só.",
            "se": "Você vendeu um projeto de Placas em janeiro.",
            "vis": {
              "meses": [
                ["Janeiro", "projeto vendido", "+ até 10%", "ok"],
                ["Fevereiro", "nada novo", "R$ 0", ""],
                ["Março", "nada novo", "R$ 0", ""]
              ]
            },
            "entao": "Você recebeu uma vez, em janeiro. Para ter renda todo mês, junte com conexões que pagam todo mês, como Green ou Telecom.",
            "tom": "neutro"
          },
          "solar": {
            "txt": "Por isso, uma usina que continua com você rende de novo a cada mês.",
            "se": "O cliente pagou a usina em janeiro, fevereiro e março.",
            "vis": {
              "meses": [
                ["Janeiro", "1ª fatura", "adiantamento", "ok"],
                ["Fevereiro", "pagou", "+2%", "ok"],
                ["Março", "pagou", "+2%", "ok"]
              ],
              "total": ["Por quanto tempo", "48 meses"]
            },
            "entao": "Você recebeu o adiantamento e depois 2% em cada mês, por 48 meses.",
            "tom": "bom"
          }
        }
      },
      {
        "t": "fala",
        "por": {
          "green": {
            "txt": "Os <b>Green Points</b> entram uma vez, na hora da venda. Eles decidem a sua faixa e contam para ranking, viagens e campanhas. Não viram dinheiro."
          },
          "solar": {
            "txt": "A Solar não dá <b>Green Points</b>. Nas outras conexões, eles entram uma vez, na hora da venda, e decidem a sua faixa. Não viram dinheiro."
          }
        },
        "vis": "moeda:gp"
      },
      {
        "t": "fala",
        "por": {
          "green": {
            "txt": "Os <b>pontos de nível</b> são a soma da sua base. Enquanto o cliente paga em dia, os 400 pontos dele continuam valendo. São eles que fazem você subir de nível."
          },
          "telecom": {
            "txt": "Os <b>pontos de nível</b> são a soma da sua base. Enquanto a linha estiver paga, os 200 pontos dela continuam valendo (400 se pagar no cartão). São eles que fazem você subir de nível."
          },
          "seguros": {
            "txt": "Os <b>pontos de nível</b> são a soma da sua base. No seguro, cada R$ 1 da 1ª parcela vale 1 ponto: R$ 300 viram 300 pontos, o dobro no cartão. São eles que fazem você subir de nível."
          },
          "livre": {
            "txt": "Os <b>pontos de nível</b> são a soma da sua base. Na Livre, conta o consumo da empresa: 10.000 kWh viram 10.000 pontos, por até 4 anos. São eles que fazem você subir de nível."
          },
          "placas": {
            "txt": "Os <b>pontos de nível</b> são a soma da sua base. Nas Placas, valem 4 vezes a geração do projeto, por 12 meses: 500 kWh viram 2.000 pontos. Mas Placas não contam como cliente."
          },
          "solar": {
            "txt": "Os <b>pontos de nível</b> são a soma da sua base. Na Solar, conta a geração da usina: 500 kWh viram 500 pontos. Mas a Solar não conta como cliente."
          }
        },
        "vis": "moeda:pts"
      },
      {
        "t": "fala",
        "txt": "Resumindo: cada um dos três ganhos tem uma função.",
        "vis": "tres"
      }
    ],
    "ritmos": [
      {
        "t": "fala",
        "txt": "Os três ganhos andam em ritmos diferentes. Saber o ritmo evita susto no fim do mês.",
        "vis": "ritmos"
      },
      {
        "t": "fala",
        "txt": "Todo dia 1º, os Green Points voltam a zero. O que você juntou num mês decide a sua faixa no mês seguinte.",
        "vis": "calendario"
      },
      {
        "t": "exemplo",
        "txt": "Veja como fica na virada do mês.",
        "se": "Você fechou março com 1.200 Green Points.",
        "entao": "Abril começa com 0. Os 1.200 de março já decidiram a sua faixa de abril.",
        "tom": "neutro",
        "vis": {
          "passa": [
            ["Março", "1.200", "Green Points"],
            ["1º de abril", "0", "Green Points"],
            ["Faixa de abril", "já decidida", "pelos 1.200"]
          ]
        }
      },
      {
        "t": "fala",
        "txt": "Os pontos de nível são como uma foto da sua base, tirada toda noite. Cliente com mais de 30 dias de atraso sai da foto. Quando paga, volta.",
        "vis": "foto"
      },
      {
        "t": "exemplo",
        "txt": "O atraso conta dia a dia.",
        "se": "Um cliente Green está com a conta atrasada há 35 dias.",
        "vis": "atraso",
        "entao": "Os 400 pontos dele saem da sua conta. Quando ele pagar, os pontos voltam.",
        "tom": "ruim"
      },
      {
        "t": "fala",
        "txt": "Um ganho não vira o outro: Green Points não viram dinheiro, e dinheiro não compra pontos.",
        "vis": "naovira"
      }
    ],
    "pro": [
      {
        "t": "fala",
        "txt": "Todo mês tem uma meta de vendas novas: o <b>PRO</b>. Ele protege a sua comissão.",
        "vis": {
          "linhas": [
            ["escudo", "Meta do mês", "Só contam as vendas novas, feitas neste mês", "todo mês"],
            ["dinheiro", "O que ela protege", "A comissão das suas vendas e a da sua rede", ""]
          ]
        }
      },
      {
        "t": "contador",
        "txt": "O jeito mais simples: <b>5 Green</b> no mesmo mês. Toque no cartão 5 vezes.",
        "carta": "green",
        "n": 5,
        "selo": "PRO Energia",
        "depois": "PRO Energia batido. A comissão do seu Green vem cheia."
      },
      {
        "t": "fala",
        "txt": "Sem PRO, a comissão da sua própria venda <b>cai pela metade</b>. E você deixa de ganhar com as vendas da sua rede.",
        "vis": {
          "linhas": [
            ["dinheiro", "A sua venda", "A comissão vem pela metade", "50%"],
            ["rede", "A venda da sua rede", "Você deixa de ganhar com ela", "0%"]
          ]
        }
      },
      {
        "t": "exemplo",
        "txt": "Olhe o mesmo cliente nos dois casos.",
        "se": "Um cliente Green que rende R$ 14 por mês, num mês com PRO e num mês sem.",
        "vis": "comparar",
        "entao": "Sem PRO, ele rende R$ 7. Você também só pode sacar uma vez naquele mês.",
        "tom": "ruim"
      },
      {
        "t": "fala",
        "txt": "Cada área tem o seu PRO. Telecom pede 2 portabilidades. Seguros pede 2 seguros. E o <b>PRO 360</b> pede 1 de cada: Green, Telecom e Seguros.",
        "vis": "selos"
      },
      {
        "t": "exemplo",
        "txt": "Vender um pouco de cada também resolve.",
        "se": "Neste mês você vendeu 1 Green, 1 Telecom e 1 Seguro.",
        "entao": "Você bateu o PRO 360, que cobre o Green e o Telecom de uma vez.",
        "tom": "bom",
        "vis": {
          "tres": [
            ["lampada", "1", "Green"],
            ["celular", "1", "Telecom"],
            ["escudo", "1", "Seguro"]
          ]
        }
      }
    ],
    "pro2": [
      {
        "t": "fala",
        "txt": "Uma boa notícia: o PRO vale no mês em que você bate <b>e no mês seguinte</b>.",
        "vis": {
          "meses": [
            ["1º mês", "você bate", "Vale", "ok"],
            ["2º mês", "mesmo sem bater", "Ainda vale", "ok"],
            ["3º mês", "sem bater", "Acabou", "nao"]
          ]
        }
      },
      {
        "t": "exemplo",
        "txt": "Veja três meses seguidos.",
        "se": "Você bateu o PRO em março e não bateu em abril nem em maio.",
        "vis": {
          "meses": [
            ["Março", "PRO batido", "Cheia", "ok"],
            ["Abril", "sem PRO", "Cheia, coberta por março", "ok"],
            ["Maio", "sem PRO", "Pela metade", "nao"]
          ]
        },
        "entao": "Abril ainda vem cheio, por causa de março. Maio vem pela metade.",
        "tom": "neutro"
      },
      {
        "t": "fala",
        "txt": "Não precisa ser só Green. Uma venda de <b>Placas, Livre ou Solar</b> já bate o PRO Energia sozinha. 10 motoristas novos de eletroposto também.",
        "vis": {
          "cartas": ["placas", "livre", "solar"]
        }
      },
      {
        "t": "fala",
        "txt": "Trazer gente para o time também conta: <b>2 licenças Connect</b> no mês batem o PRO 360. Vender um <b>eletroposto</b> também.",
        "vis": {
          "cartas": ["licenca", "eletro"]
        }
      }
    ],
    "time": [
      {
        "t": "fala",
        "txt": "Você também cresce trazendo pessoas. Quem compra uma licença com você vira o seu <b>indicado</b>.",
        "vis": {
          "arvore": 1
        }
      },
      {
        "t": "toque",
        "txt": "Toque no cartão para vender uma licença Connect.",
        "carta": "licenca",
        "ganhos": [
          ["din", "R$ 300", "uma vez"],
          ["gp", "250 Green Points", "uma vez"],
          ["pts", "1.000 pontos de nível", "nos primeiros 30 dias"],
          ["cli", "Um indicado novo", "agora ele faz parte do seu time"]
        ],
        "depois": "Você ganhou um indicado. Agora ele precisa ficar ativo."
      },
      {
        "t": "fala",
        "txt": "Um indicado fica <b>ativo</b> quando tem 5 clientes. Os 1.000 pontos da licença só continuam depois de 30 dias se ele chegar lá.",
        "vis": {
          "dots": [5, 5],
          "rot": "5 clientes: indicado ativo"
        }
      },
      {
        "t": "exemplo",
        "txt": "Falta pouco, mas ainda falta.",
        "se": "Seu indicado tem 4 clientes.",
        "vis": {
          "dots": [4, 5],
          "rot": "4 de 5 clientes"
        },
        "entao": "Ele ainda não é ativo. Falta 1 cliente.",
        "tom": "ruim"
      },
      {
        "t": "fala",
        "txt": "Tem um atalho: se o seu indicado vendeu <b>1 Livre</b>, ou <b>1 Placa</b> no último ano, ele já conta como ativo.",
        "vis": {
          "cartas": ["livre", "placas"]
        }
      },
      {
        "t": "exemplo",
        "txt": "O atalho vale mesmo com poucos clientes.",
        "se": "Seu indicado fechou 1 projeto de Placas este ano e tem só 2 clientes.",
        "entao": "Ele já é ativo, por causa da Placa.",
        "tom": "bom",
        "vis": {
          "linhas": [
            ["painel", "1 projeto de Placas", "Fechado no último ano", "vale"],
            ["casa", "2 clientes", "Ainda não chegou aos 5", "falta"]
          ]
        }
      },
      {
        "t": "fala",
        "txt": "Os pontos do seu time sobem para você. Cada indicado direto, com o time dele, forma uma <b>linha</b>. E cada linha tem um teto, que cresce com o seu nível.",
        "vis": "arvore"
      },
      {
        "t": "exemplo",
        "txt": "O teto corta o que passa dele.",
        "se": "Você ainda não tem nível, e uma das suas linhas gera 8.000 pontos.",
        "vis": {
          "teto": [8000, 3000]
        },
        "entao": "Contam 3.000, o teto de quem ainda não tem nível. No Sênior, o teto sobe para 15.000.",
        "tom": "neutro"
      }
    ],
    "senior": [
      {
        "t": "fala",
        "txt": "Para subir de nível, você precisa de três coisas <b>ao mesmo tempo</b>: clientes, indicados ativos e pontos.",
        "vis": {
          "tres": [
            ["casa", "5", "clientes"],
            ["rede", "2", "indicados ativos"],
            ["raio", "10.000", "pontos de nível"]
          ]
        }
      },
      {
        "t": "nivel",
        "txt": "Faça as vendas abaixo e veja de onde vem cada coisa.",
        "depois": "Pronto: Sênior. Cada venda encheu uma barra diferente, e o nível só chegou com as três cheias."
      },
      {
        "t": "fala",
        "txt": "Resumindo: de onde vem cada coisa.",
        "vis": "origem"
      },
      {
        "t": "fala",
        "txt": "Nem toda Conexão conta como cliente. Contam <b>Green, Telecom, Seguros e Livre</b>.",
        "vis": "contam"
      },
      {
        "t": "exemplo",
        "txt": "Ter muito de uma coisa não compensa a outra.",
        "se": "Você tem 8 clientes, 1 indicado ativo e 12.000 pontos.",
        "vis": {
          "reqs": [
            ["Clientes", 8, 5],
            ["Indicados ativos", 1, 2],
            ["Pontos", 12000, 10000]
          ]
        },
        "entao": "Ainda não é Sênior: falta 1 indicado ativo.",
        "tom": "ruim"
      },
      {
        "t": "fala",
        "txt": "Depois de Sênior, a escada continua. Cada degrau pede mais das três coisas. De Executivo para cima, também pede linhas com graduados no seu time.",
        "vis": "escada"
      },
      {
        "t": "exemplo",
        "txt": "O nível é recalculado toda noite.",
        "se": "Alguns clientes atrasaram e você ficou com 4 clientes.",
        "entao": "O seu nível cai naquela noite. Quando a base voltar, ele volta.",
        "tom": "ruim",
        "vis": {
          "reqs": [
            ["Clientes", 4, 5]
          ]
        }
      }
    ],
    "faixa": [
      {
        "t": "fala",
        "txt": "Cada nível tem duas faixas: <b>Base</b> e <b>Elite</b>. A Elite paga mais royalties, o ganho sobre os clientes Green da sua rede.",
        "vis": "faixa"
      },
      {
        "t": "fala",
        "txt": "Quem decide a faixa são os <b>Green Points</b>. Sendo Sênior, fechar o mês com 1.000 ou mais põe você na Elite no mês seguinte.",
        "vis": {
          "passa": [
            ["Este mês", "1.000 ou mais", "Green Points"],
            ["Mês que vem", "Faixa Elite", ""]
          ]
        }
      },
      {
        "t": "soma",
        "txt": "Junte 1.000 Green Points vendendo. Repare quanto cada uma dá.",
        "cartas": ["green", "seguros", "livre"],
        "meta": 1000,
        "depois": "Elite garantida para o mês que vem. A Livre dá muito mais Green Points."
      },
      {
        "t": "exemplo",
        "txt": "Quando não chega no corte:",
        "se": "Você é Sênior e fechou abril com 800 Green Points.",
        "entao": "Maio é Base. Faltaram 200 para a Elite.",
        "tom": "ruim",
        "vis": {
          "reqs": [
            ["Green Points", 800, 1000]
          ]
        }
      },
      {
        "t": "fala",
        "txt": "O corte da Elite sobe com o nível.",
        "vis": "cortes"
      }
    ],
    "telseg": [
      {
        "t": "fala",
        "txt": "Agora, uma Conexão de cada vez. Todo cartão mostra os três ganhos: dinheiro, Green Points e pontos de nível.",
        "vis": {
          "cartas": ["telecom", "seguros"]
        }
      },
      {
        "t": "toque",
        "txt": "Toque para vender uma portabilidade de celular.",
        "carta": "telecom",
        "ganhos": [
          ["din", "R$ 7 por mês", "por mês de plano pago"],
          ["gp", "10 Green Points", "uma vez"],
          ["pts", "200 pontos de nível", "no boleto. No cartão, 400"]
        ],
        "depois": "E ainda conta como cliente."
      },
      {
        "t": "toque",
        "txt": "Agora toque para vender um seguro.",
        "carta": "seguros",
        "ganhos": [
          ["din", "R$ 15 por mês", "5% de uma parcela de R$ 300"],
          ["gp", "30 Green Points", "uma vez"],
          ["pts", "300 pontos de nível", "R$ 1 da 1ª parcela vale 1 ponto. No cartão, dobra"]
        ],
        "depois": "Também conta como cliente."
      },
      {
        "t": "fala",
        "txt": "Compare os Green Points: o Seguro dá o dobro do Green.",
        "vis": {
          "barras": [
            "gp",
            [
              ["Green", 15],
              ["Telecom", 10],
              ["Seguros", 30]
            ]
          ]
        }
      },
      {
        "t": "fala",
        "txt": "Para o PRO: 2 portabilidades no mês batem o PRO Telecom, e 2 seguros batem o PRO Seguros.",
        "vis": {
          "selos": ["telecom", "seguros"]
        }
      }
    ],
    "energia": [
      {
        "t": "fala",
        "txt": "Estas são vendas grandes de energia. Uma só já bate o PRO Energia.",
        "vis": {
          "cartas": ["livre", "solar", "placas"]
        }
      },
      {
        "t": "toque",
        "txt": "Toque para fechar uma empresa no mercado livre: a <b>Livre</b>.",
        "carta": "livre",
        "ganhos": [
          ["din", "Comissão no fechamento", "e depois até 2% ao mês"],
          ["gp", "250 Green Points", "uma vez"],
          ["pts", "10.000 pontos de nível", "o consumo contratado, por até 4 anos"]
        ],
        "depois": "A Livre conta como cliente."
      },
      {
        "t": "toque",
        "txt": "Agora uma usina <b>Solar</b>, que o cliente paga por mês.",
        "carta": "solar",
        "ganhos": [
          ["din", "2% ao mês", "por 48 meses, com adiantamento na 1ª fatura"],
          ["gp", "0 Green Points", "a Solar não dá"],
          ["pts", "500 pontos de nível", "a geração da proposta"]
        ],
        "depois": "A Solar não conta como cliente."
      },
      {
        "t": "toque",
        "txt": "E um projeto de <b>Placas</b> solares.",
        "carta": "placas",
        "ganhos": [
          ["din", "Até 10% do projeto", "uma vez"],
          ["gp", "50 Green Points", "uma vez"],
          ["pts", "2.000 pontos de nível", "4 vezes a geração, por 12 meses"]
        ],
        "depois": "Placas também não conta como cliente."
      },
      {
        "t": "fala",
        "txt": "Das três, só a Livre conta como cliente. Solar e Placas dão dinheiro e pontos, mas não contam.",
        "vis": {
          "contam": ["Livre"],
          "nao": ["Solar", "Placas"]
        }
      },
      {
        "t": "fala",
        "txt": "Nos exemplos, a Livre dá muito mais pontos de nível.",
        "vis": {
          "barras": [
            "pts",
            [
              ["Livre", 10000],
              ["Placas", 2000],
              ["Solar", 500]
            ]
          ]
        }
      }
    ],
    "mob": [
      {
        "t": "fala",
        "txt": "A Mobilidade tem duas Conexões: vender um <b>eletroposto</b> e trazer <b>motoristas</b> que recarregam.",
        "vis": {
          "cartas": ["eletro", "mob"]
        }
      },
      {
        "t": "toque",
        "txt": "Toque para vender um eletroposto Fast.",
        "carta": "eletro",
        "ganhos": [
          ["din", "10% do contrato", "7 dias depois do pagamento da entrada"],
          ["gp", "2.500 Green Points", "um Fast tem 5 unidades"],
          ["pts", "10.000 pontos de nível", "para você e para toda a rede acima"]
        ],
        "depois": "Uma venda que mexe nos três ganhos de uma vez."
      },
      {
        "t": "fala",
        "txt": "O valor do contrato vem da proposta. Depois, o posto continua rendendo <b>2% de cada recarga</b> feita nele. E essa venda bate o <b>PRO 360</b>.",
        "vis": {
          "linhas": [
            ["dinheiro", "10% do contrato", "O valor vem da proposta", "uma vez"],
            ["plugue", "2% de cada recarga", "Enquanto o posto estiver em uso", "sempre"],
            ["escudo", "PRO 360", "Batido com esta venda", "no mês"]
          ]
        }
      },
      {
        "t": "toque",
        "txt": "Agora toque para trazer 5 motoristas novos.",
        "carta": "mob",
        "ganhos": [
          ["din", "2% de cada recarga", "dos motoristas que são seus"],
          ["gp", "0 Green Points", "motorista não dá"],
          ["pts", "5 pontos de nível", "1 por motorista, uma vez"]
        ],
        "depois": "Motoristas rendem enquanto recarregam."
      },
      {
        "t": "fala",
        "txt": "Com <b>10 motoristas novos</b> no mês, você bate o PRO Energia.",
        "vis": {
          "dots": [10, 10],
          "rot": "10 motoristas novos no mês: PRO Energia",
          "ob": "carro"
        }
      }
    ],
    "mais": [
      {
        "t": "fala",
        "txt": "Para fechar as Conexões: o upgrade Acqua e os benefícios Club+ e iGreen Pay.",
        "vis": {
          "cartas": ["acqua", "club", "pay"]
        }
      },
      {
        "t": "toque",
        "txt": "Toque para vender um upgrade Acqua a um licenciado.",
        "carta": "acqua",
        "ganhos": [
          ["din", "R$ 0 para você", "o patrocinador de quem fez o upgrade ganha R$ 50, se for PRO"],
          ["gp", "75 Green Points", "uma vez"],
          ["pts", "1.000 pontos por 30 dias", "para quem fez o upgrade"]
        ],
        "depois": "O Acqua dá Green Points, não dinheiro, a quem vende."
      },
      {
        "t": "toque",
        "txt": "Agora toque para vender o <b>Club+</b>.",
        "carta": "club",
        "ganhos": [
          ["din", "60% a 80% da adesão", "e depois 20% ao mês"],
          ["gp", "0 Green Points", "o Club+ não dá"],
          ["pts", "Pontos a confirmar", "o valor ainda não está definido"]
        ],
        "depois": "Somando R$ 450 em vidas no mês, o Club+ bate o PRO Energia."
      },
      {
        "t": "toque",
        "txt": "E quando um indicado seu assina o <b>iGreen Pay</b>.",
        "carta": "pay",
        "ganhos": [
          ["din", "R$ 16,99 por mês", "10% do plano Infinite do seu indicado"],
          ["info", "Ter o Infinite", "sem ele, você não recebe"]
        ],
        "depois": "Este ganho é um dos poucos que não exigem PRO."
      }
    ],
    "relogios": [
      {
        "t": "fala",
        "txt": "Para não perder o que conquistou, quatro coisas precisam ficar em dia. Cada uma tem o seu relógio.",
        "vis": "relogios"
      },
      {
        "t": "exemplo",
        "txt": "Cada relógio cuida de uma coisa.",
        "se": "Você bateu o PRO, mas 3 clientes passaram de 30 dias de atraso.",
        "entao": "O seu nível pode cair hoje à noite. O PRO cuida da comissão; o nível depende da base em dia.",
        "tom": "ruim",
        "vis": {
          "linhas": [
            ["escudo", "PRO", "Você bateu a meta do mês", "em dia"],
            ["estrela", "Nível", "3 clientes saíram da conta", "em risco"]
          ]
        }
      },
      {
        "t": "exemplo",
        "txt": "Faixa e nível são coisas diferentes.",
        "se": "Você é Sênior, mas fechou o mês com poucos Green Points.",
        "entao": "No mês seguinte você fica na faixa Base, mas continua Sênior.",
        "tom": "neutro",
        "vis": {
          "linhas": [
            ["folha", "Faixa", "Decidida pelos Green Points", "Base"],
            ["estrela", "Nível", "Clientes, indicados ativos e pontos", "Sênior"]
          ]
        }
      }
    ],
    "licenca": [
      {
        "t": "fala",
        "txt": "A sua licença vale <b>365 dias</b>. Depois de vencer, você ainda tem <b>30 dias</b> para renovar. Dá para pagar com o seu saldo de bônus.",
        "vis": {
          "licenca": [2, -1]
        }
      },
      {
        "t": "fala",
        "txt": "Passados os 30 dias, a licença é <b>comprimida</b>: seus clientes e indicados passam para o seu patrocinador, e o seu saldo fica retido.",
        "vis": {
          "licenca": [3, -1]
        }
      },
      {
        "t": "exemplo",
        "txt": "Mesmo comprimida, ainda tem volta por um tempo.",
        "se": "A sua licença foi comprimida há 40 dias.",
        "vis": {
          "licenca": [4, 2]
        },
        "entao": "Ainda dá para recuperar, pagando o valor de uma licença nova. O prazo é de até 60 dias depois da compressão.",
        "tom": "neutro"
      }
    ]
  },
  "nv": [
    ["Sênior", "#BDDD8C", "5 clientes · 2 indicados ativos · 10 mil pontos", "15 mil", "1.000", "0,2", "0,4"],
    ["Gestor", "#FED687", "10 clientes · 5 indicados ativos · 50 mil pontos", "45 mil", "2.000", "0,6", "0,8"],
    ["Executivo", "#8BB2D5", "20 clientes · 7 indicados ativos · 150 mil pontos · 2 linhas com Gestor", "150 mil", "5.000", "1,0", "1,2"],
    ["Diretor", "#A8B2B1", "40 clientes · 10 indicados ativos · 500 mil pontos · 2 linhas com Gestor e 2 com Executivo", "300 mil", "8.000", "1,6", "1,8"],
    ["Acionista", "#FEE987", "80 clientes · 15 indicados ativos · 1 milhão de pontos · 4 linhas com Gestor e 4 com Executivo", "600 mil", "11.500", "2,0", "2,2"],
    ["Royal", "#56B577", "Ser Acionista · 5 linhas com Diretor", "600 mil", "23.000", "2,3", "2,4"],
    ["Embaixador", "#66AA76", "Ser Acionista · 12 linhas com Diretor", "600 mil", "34.000", "2,5", "2,6"]
  ]
};
