/* ===== O passo a passo dentro da conversa: cada etapa é uma sequência de telas que a pessoa toca ===== */
/* DJ.ps = telas de cada etapa; DJ.ca = as conexões; DJ.pv = a primeira venda. */
const N=v=>Number(v).toLocaleString('pt-BR');
const liso=t=>String(t).replace(/<[^>]+>/g,'');
const OBC={green:'lampada',telecom:'celular',seguros:'escudo',livre:'raio',solar:'sol',placas:'painel',eletro:'plugue',mob:'carro',licenca:'cracha',acqua:'gota',club:'presente',pay:'cartao'};
const POSE_C={green:'green',telecom:'telecom',seguros:'seguros',livre:'livre',solar:'placas',placas:'placas',eletro:'eletro',mob:'eletro',licenca:'cracha',acqua:'feliz',club:'feliz',pay:'telecom'};
const GAN={din:['dinheiro','Dinheiro'],gp:['folha','Green Points'],pts:['estrela','Pontos de nível'],cli:['rede','Time'],info:['cartao','Para receber']};
const SELOS=[['Ganhos','raio'],['PRO','escudo'],['Time','rede'],['Níveis','estrela'],['Conexões','lampada'],['Em dia','calendario']];
const FAZ={primeira:'Faça uma venda e veja os três ganhos',ritmos:'Quando cada ganho entra e quando zera',pro:'Venda 5 Green e bata a meta do mês',pro2:'Quanto tempo ele vale e o que mais bate a meta',time:'Venda uma licença e veja quando o indicado fica ativo',senior:'Faça as vendas e suba do zero ao Sênior',faixa:'Junte 1.000 Green Points e passe para a Elite',
  telseg:'Venda uma portabilidade e um seguro',energia:'Feche uma Livre, uma Solar e um projeto de Placas',mob:'Venda um eletroposto e traga motoristas',mais:'Venda o Acqua, o Club+ e o Pay',relogios:'O que precisa ficar em dia, e quando',licenca:'Os prazos para renovar e para recuperar'};
const LICS=[['connect','cracha','Connect','Energia, Telecom e Seguros'],['acqua','gota','Connect + Acqua','Tudo da Connect, mais o Acqua'],['plus','celular','Connect Plus','Só Telecom e Seguros'],['nao','chat','Ainda não sei','Mostrar todas as conexões']];

/* ----- O cartão padrão da conversa: objeto, rótulo e título no alto; o assunto embaixo ----- */
const cz=(ob,k,t,corpo,{dir='',cls=''}={})=>`<div class="cartao cz ${cls}"><div class="cz-h">${ob}<div>${k?`<small>${k}</small>`:''}<h3>${t}</h3></div>${dir}</div>${corpo}</div>`;
const linhasHTML=l=>`<ul class="lin">${l.map(([ob,t,d,x],i)=>`<li style="--i:${i}">${ob.includes('<')?ob:oi(ob,'')}<span><b>${t}</b><small>${d}</small></span>${x?`<em${/%$|falta|risco/.test(x)?' class="m"':''}>${x}</em>`:''}</li>`).join('')}</ul>`;
const caixas=(l,cls='')=>`<div class="cxs ${cls}" style="--n:${l.length}">${l.map((x,i)=>`<div class="cx ${x.c||''}" style="--i:${i}">${x.h}</div>`).join('')}</div>`;
const mini=c=>{const x=DJ.ca[c];return `<div class="mc">${oi(OBC[c],'')}<div><b>${x.n}</b><small>${x.o}</small></div><dl><div><dt>Dinheiro</dt><dd>${x.d}</dd></div><div><dt>Green Points</dt><dd>${x.g}</dd></div><div><dt>Pontos</dt><dd>${x.p}</dd></div></dl></div>`;};
/* Seis meses de um ganho, para ver o ritmo dele de relance */
function tira(k){const v=S.venda,L={din:{green:'R$ 14',telecom:'R$ 7',seguros:'R$ 15',livre:'2%',solar:'2%',placas:'–'}[v],gp:'0',pts:DJ.ca[v].p}[k],P={din:v==='placas'?'10%':v==='livre'||v==='solar'?'1ª':L,gp:DJ.ca[v].g,pts:L}[k];
  return `<div class="tira" aria-hidden="true">${[0,1,2,3,4,5].map(i=>{const t=i?L:P;return `<span class="cal ${t==='0'||t==='–'?'z':'ok'}" style="--i:${i}"><small class="cal-t">${i+1}º mês</small><b>${t}</b></span>`;}).join('')}</div>`;}
const MOEDA_T={din:['Dinheiro','Todo mês, enquanto o cliente paga'],gp:['Green Points','Entram uma vez e voltam a zero todo dia 1º'],pts:['Pontos de nível','A soma da sua base, recalculada toda noite']};
/* Folhinhas de calendário: a faixa diz o mês, as argolas prendem a folha, e as próximas aparecem por baixo */
const MES_A={janeiro:'Jan',fevereiro:'Fev','março':'Mar',abril:'Abr',maio:'Mai',junho:'Jun',julho:'Jul',agosto:'Ago',setembro:'Set',outubro:'Out',novembro:'Nov',dezembro:'Dez'};
const calT=t=>{const a=MES_A[t.toLowerCase()];return a?`<span class="cal-t ab"><span aria-hidden="true">${a}</span><span class="sr">${t}</span></span>`:`<span class="cal-t">${t}</span>`;};
const mesT=m=>({c:'cal '+(m[3]||''),h:`${calT(m[0])}<span class="cal-c"><i>${m[3]==='ok'?ic('i-check'):m[3]==='nao'?ic('i-x'):''}</i><span>${m[1]}</span><b>${m[2]}</b></span>`});
/* "31 de março" vira a folha do dia 31; "Março" e "Este mês", a folha do mês */
const passaT=(x,i,cai)=>{const d=x[0].match(/^(\d+º?) de (\S+)$/),v=`<b${cai?` data-cai="${cai}"`:''}>${x[1]}</b>`;return `<div class="cx cal ${x[3]||''}" style="--i:${i}">${calT(d?d[2]:x[0])}<span class="cal-c">${d?`<b class="cal-d">${d[1]}</b><span class="cal-v">${v} ${x[2]}</span>`:`${v}${x[2]?`<span>${x[2]}</span>`:''}`}</span></div>`;};
const barraN=(t,v,max,ok)=>`<div class="bn ${ok?'ok':''}"><span>${t}</span><b>${N(v)} de ${N(max)}</b><i><u style="--p:${Math.min(1,v/max)}"></u></i></div>`;
const SELO_PRO={energia:['lampada','PRO Energia','5 Green'],telecom:['celular','PRO Telecom','2 portabilidades'],seguros:['escudo','PRO Seguros','2 seguros'],p360:['','PRO 360','1 de cada']};
const seloPro=k=>{const [o,t,d]=SELO_PRO[k];return {h:`${o?oi(o,''):'<span class="trio">'+['lampada','celular','escudo'].map(x=>oi(x,'')).join('')+'</span>'}<b>${t}</b><small>${d}</small>`};};
/* O desenho de cada regra. Devolve [corpo, título do cartão, rótulo, objeto] */
function desenho(v){
  if(typeof v==='string'){
    if(v.startsWith('moeda:')){const k=v.slice(6);let d=MOEDA_T[k][1];if(k==='din'&&S.venda==='placas')d='Uma vez só, na venda';if(k==='gp'&&S.venda==='solar')d='A Solar não dá';return [tira(k),d,MOEDA_T[k][0],GAN[k][0]];}
    if(v==='tres')return [caixas([['din','É a sua renda'],['gp','Decidem a sua faixa'],['pts','Fazem você subir de nível']].map(([k,t])=>({c:'alto',h:`${oi(GAN[k][0],'')}<b>${GAN[k][1]}</b><small>${t}</small>`}))),'Cada um tem a sua função','Os três ganhos','moedas'];
    if(v==='ritmos')return [linhasHTML([['dinheiro','Dinheiro','Enquanto o cliente paga','todo mês'],['folha','Green Points','Entram na venda e depois zeram','todo dia 1º'],['estrela','Pontos de nível','Recalculados pela base em dia','toda noite']]),'','',''];
    if(v==='calendario')return [`<div class="passa">${passaT(['31 de março','1.200','Green Points','ok'],0)}${ic('i-dir')}${passaT(['1º de abril','0','Green Points'],1,1200)}</div>`,'','',''];
    if(v==='recorrente')return desenho({meses:[['Janeiro','pagou a conta','+R$ 14','ok'],['Fevereiro','pagou a conta','+R$ 14','ok'],['Março','pagou a conta','+R$ 14','ok']],total:['Total em 3 meses','R$ 42']});
    if(v==='atraso')return desenho({meses:[['Dia 0','a conta vence','Conta',''],['Até 30 dias','de atraso','Ainda conta','ok'],['31 dias','ou mais','Sai dos pontos','nao'],['Pagou','a conta','Volta','ok']]});
    if(v==='comparar')return [caixas([{c:'ok alto',h:'<small>Com PRO</small><b class="gr2n">R$ 14</b><span>por mês</span><u style="--p:1"></u>'},{c:'nao alto',h:'<small>Sem PRO</small><b class="gr2n">R$ 7</b><span>por mês</span><u style="--p:.5"></u>'}]),'','',''];
    if(v==='selos')return [caixas(['energia','telecom','seguros','p360'].map(k=>({c:'alto',...seloPro(k)})),'q4'),'Cada área tem a sua meta','PRO do mês','escudo'];
    if(v==='arvore')return [arvore(3),'Cada indicado direto abre uma linha','O seu time','rede'];
    if(v==='origem')return [linhasHTML([['casa','Clientes','Green, Telecom, Seguros e Livre que você vende'],['rede','Indicados ativos','Quem compra uma licença com você e chega a 5 clientes'],['raio','Pontos de nível','O consumo dos clientes, Placas, Livre e Solar, as licenças e as linhas do seu time']]),'','',''];
    if(v==='contam')return desenho({contam:['green','telecom','seguros','livre'],nao:['solar','placas','club','eletro','mob']});
    if(v==='escada')return [`<ol class="esd">${DJ.nv.map((n,i)=>`<li>${estrelaImg(i+1,'')}<b>${n[0]}</b><span>${n[2]}</span></li>`).join('')}</ol>`,'','',''];
    if(v==='cortes')return [`<ol class="deg" aria-label="Green Points para a Elite em cada nível">${DJ.nv.map((n,i)=>`<li style="--i:${i};--h:${.13+.87*Math.sqrt(+n[4].replace('.','')/34000)}"><b>${n[4]}</b><i></i>${estrelaImg(i+1,'')}<small>${n[0]}</small></li>`).join('')}</ol>`,'Green Points no mês para ser Elite','O corte de cada nível','folha'];
    if(v==='faixa')return [caixas([{c:'alto',h:'<b>Base</b><small>Sênior com menos de 1.000 Green Points no mês</small><em>Royalties de 0,2%</em>'},{c:'ok alto',h:'<b>Elite</b><small>Sênior com 1.000 Green Points ou mais no mês</small><em>Royalties de 0,4%</em>'}]),'O mesmo nível, dois ganhos','Exemplo no Sênior','estrela'];
    if(v==='relogios')return [linhasHTML([['estrela','Os clientes em dia','Contam para o seu nível','toda noite'],['escudo','O PRO','Protege a sua comissão','todo mês'],['folha','Os Green Points','Zeram e decidem a faixa','dia 1º'],['cracha','A licença','Precisa ser renovada','todo ano']]),'','',''];
    if(v==='foto')return [`<div class="foto"><div class="ft-g">${[1,1,1,0,1,1].map((x,i)=>`<span class="${x?'on':'off'}" style="--i:${i}">${oi('lampada','')}<small>${x?'400':'atrasado'}</small></span>`).join('')}</div><p><b>2.000</b> pontos contam hoje à noite</p></div>`,'5 clientes em dia, 1 com mais de 30 dias de atraso','Exemplo com 6 clientes Green','casa'];
    if(v==='naovira')return [`<div class="nvr">${[['folha','Green Points','dinheiro','Dinheiro'],['dinheiro','Dinheiro','estrela','Pontos de nível']].map(([a,b,c,d])=>`<div class="cx"><span>${oi(a,'')}<b>${b}</b></span><i>${ic('i-x')}<small>não vira</small></i><span>${oi(c,'')}<b>${d}</b></span></div>`).join('')}</div>`,'','',''];
    return ['','','',''];}
  if(v.tres)return [caixas(v.tres.map(([o,n,t])=>({c:'alto',h:`${oi(o,'')}<b class="gr2n">${n}</b><small>${t}</small>`}))),'Os três ao mesmo tempo','O que o Sênior pede','estrela'];
  if(v.linhas)return [linhasHTML(v.linhas),'','',''];
  if(v.passa)return [`<div class="passa">${v.passa.map((x,i)=>passaT([x[0],x[1],x[2],i===0||/Elite|decidida/.test(x[1])?'ok':''],i)).join(ic('i-dir'))}</div>`,'','',''];
  if(v.meses)return [caixas(v.meses.map(mesT),v.meses.length>3?'q4':'t3')+(v.total?`<p class="tot"><span>${v.total[0]}</span><b>${v.total[1]}</b></p>`:''),'','',''];
  if(v.selos)return [caixas(v.selos.map(k=>({c:'alto',...seloPro(k)}))),'','',''];
  if(v.cartas)return [`<div class="mcs" style="--n:${v.cartas.length}">${v.cartas.map(mini).join('')}</div>`,'','','',1];
  if(v.arvore)return [arvore(v.arvore),'Quem compra a licença com você entra no seu time','O seu time','rede'];
  if(v.dots)return [`<div class="dots">${Array.from({length:v.dots[1]},(_,i)=>`<span class="${i<v.dots[0]?'on':''}" style="--i:${i}">${v.ob?oi(v.ob,''):ic('i-perf')}</span>`).join('')}</div><p class="dots-r">${v.rot}</p>`,'','',''];
  if(v.contam)return [`<div class="ctm">${[['Contam como cliente',v.contam,'sim'],['Não contam',v.nao,'nao']].map(([t,l,c])=>`<div class="${c}"><small>${t}</small><p>${l.map(k=>{const id=k.toLowerCase();return `<span>${oi(OBC[id],'')}${DJ.ca[id].n}</span>`;}).join('')}</p></div>`).join('')}</div>`,'','',''];
  if(v.reqs)return [`<div class="bns">${v.reqs.map(r=>barraN(r[0],r[1],r[2],r[1]>=r[2])).join('')}</div>`,'','',''];
  if(v.barras){const [k,l]=v.barras,mx=Math.max(...l.map(x=>x[1]));return [`<div class="hbs">${l.map((x,i)=>`<div style="--i:${i}">${oi(OBC[x[0].toLowerCase()],'')}<span>${x[0]}</span><i><u style="--p:${x[1]/mx}"></u></i><b>${N(x[1])}</b></div>`).join('')}</div>`,k==='gp'?'Green Points em cada venda':'Pontos de nível, nos exemplos','Compare',GAN[k][0]];}
  if(v.teto){const [g,t]=v.teto;return [`<div class="teto"><div class="tt-b" aria-hidden="true"><u style="--p:${t/g}"></u></div><p><span class="sim"><i></i>O teto conta <b>${N(t)}</b></span><span class="nao"><i></i>Não contam <b>${N(g-t)}</b></span></p></div>`,'','',''];}
  if(v.licenca){const [n,aq]=v.licenca,T=[['ok','Licença valendo','365 dias'],['av','Venceu','Mais 30 dias para renovar, até com o saldo de bônus'],['mau','Comprimida','Clientes e indicados vão para o patrocinador. Por até 60 dias, dá para recuperar pagando uma licença nova'],['fim','Perdida','Depois dos 60 dias, não dá mais para recuperar']];
    return [`<ol class="lic">${T.slice(0,n).map((t,i)=>`<li class="${t[0]}${i===aq?' aq':''}" style="--i:${i}"><i></i><span><b>${t[1]}</b><small>${t[2]}</small></span>${i===aq?'<em>Você está aqui</em>':''}</li>`).join('')}</ol>`,'','',''];}
  return ['','','',''];}
const arvore=n=>`<div class="arv n${n}"><span class="arv-v">${oi('casa','')}Você</span><div>${Array.from({length:n},(_,i)=>`<span style="--i:${i}">${oi('rede','')}<b>${n>1?`Indicado ${i+1}`:'Seu indicado'}</b><small>${n>1?'e o time dele':'comprou a licença com você'}</small></span>`).join('')}</div></div>`;

/* ----- Os ganhos de uma venda: já têm o lugar deles no cartão e acendem um por um ----- */
/* O rótulo já diz o que é: o valor fica só com o número */
const valor=t=>/^Sem /.test(t)?'0':t.replace(/^Pontos a/,'A').replace(/ (Green Points|pontos de nível)$/,'').replace(/ pontos(?= por)/,'');
const ganhos=l=>`<ul class="gan" style="--n:${l.length}">${l.map(x=>`<li>${oi(GAN[x[0]][0],'')}<span><small>${GAN[x[0]][1]}</small><b>${valor(x[1])}</b><em>${x[2]||''}</em></span></li>`).join('')}</ul>`;
const btVender=(t,a='vende',ok='Venda feita')=>`<button type="button" class="b-vende" data-a="${a}"><span>${t}</span><span class="vd">${ic('i-check')}<span>${ok}</span></span></button>`;
const ROT={mob:['Trazer 5','5 novos'],pay:['Ele assinou','Assinado']};

/* ----- Monta cada tela: o que a Sol diz, o cartão e o que falta fazer ----- */
function telas(id){const l=[];
  DJ.ps[id].forEach(p=>{if(p.t==='escolha')l.push({t:'lic',p},{t:'qual',p},{t:'vendeu',p});else{l.push({t:p.t,p});if(FASES[p.t])l.push({t:'fase',f:p.t});}});
  l.push({t:'fim'});return l;}
const FASES={
  contador:{ob:'escudo',de:'Sem PRO',tit:'PRO Energia',diz:'Você bateu o PRO Energia!',txt:'Ele protege a sua comissão de Green neste mês e no próximo.',mapa:[['Este mês','vale','ok'],['Mês que vem','ainda vale','ok'],['Depois','bata de novo','']]},
  soma:{ob:'folha',de:'Faixa Base',tit:'Faixa Elite',diz:'Você passou para a faixa Elite!',txt:'Com 1.000 Green Points neste mês, o mês que vem é Elite. Depois, a contagem começa de novo.',mapa:[['Este mês','1.000 juntados','ok'],['Mês que vem','Elite','ok'],['Depois','junte de novo','']]},
  nivel:{ob:'estrela',de:'Sem nível',tit:'Sênior',diz:'Você chegou ao Sênior!',txt:'Próxima fase: Gestor, com 10 clientes, 5 indicados ativos e 50 mil pontos de nível.',nivel:1}};
function monta(T){const p=T.p&&T.p.por?{...T.p,...(T.p.por[S.venda]||T.p.por.green)}:T.p,ob=oi(OBP[parteDe(S.et)],''),fora=S.prim==='fora';
  switch(T.t){
    case 'lic':return {txt:fora?'Imagine que você fechou o seu primeiro cliente. Qual seria a sua licença? Ela decide o que você pode vender.':'Você fechou o seu primeiro cliente! Qual é a sua licença? Ela decide o que você pode vender.',ops:LICS.map(([k,o,n,d])=>({k,o,n,d})),pose:'cracha'};
    case 'qual':{const l=p.ops.filter(k=>S.lic!=='plus'||k==='telecom'||k==='seguros').sort((a,b)=>S.prods.includes(b)-S.prods.includes(a));
      return {txt:S.lic==='nao'?'Sem problema, aqui estão todas. O que você vendeu?':S.lic==='plus'?'A Connect Plus vende Telecom e Seguros. O que você vendeu?':'Essa licença vende todas estas. O que você vendeu?',ops:l.map(k=>({k,o:OBC[k],n:DJ.ca[k].n,d:DJ.ca[k].o})),pose:'lista'};}
    case 'vendeu':{const c=DJ.ca[S.venda],G=DJ.pv[S.venda],R=G.regras.filter(r=>r[0]!=='lic');
      return {txt:'Toque em Vender e veja o que você ganha.',pose:POSE_C[S.venda],dica:'Toque em Vender',depois:'Uma venda, três ganhos diferentes.',espera:3,card:cz(oi(OBC[S.venda],''),c.o,c.n,ganhos(G.ganhos)+`<p class="regr">${R.map(([k,t])=>`<span class="${k}">${ic(k==='nao'?'i-x':'i-check')}${t}</span>`).join('')}</p>`,{dir:btVender(`Vender ${c.n}`)})};}
    case 'toque':{const c=DJ.ca[p.carta],[r1,r2]=ROT[p.carta]||['Vender','Venda feita'];return {txt:p.txt.replace('Toque no cartão para','Toque para'),pose:POSE_C[p.carta],dica:`Toque em ${r1}`,depois:p.depois,espera:p.ganhos.length,card:cz(oi(OBC[p.carta],''),c.o,c.n,ganhos(p.ganhos),{dir:btVender(r1,'vende',r2)})};}
    case 'contador':return {txt:p.txt.replace('Toque no cartão 5 vezes.','Toque em Vender 5 vezes.'),pose:'green',dica:`Venda ${p.n} Green`,depois:p.depois,vars:[1,2,3,4].map(k=>falta5(k)),auto:2600,card:cz(oi('lampada',''),'Conta de luz com desconto','Green',
        `<div class="ct5"><div class="ct-s">${Array.from({length:p.n},(_,i)=>`<span style="--i:${i}">${oi('lampada','')}</span>`).join('')}</div><i class="ct-l"><u></u></i><div class="ct-f">${oi('escudo','')}</div></div><p class="ct-r"><b data-ct>0</b> de ${p.n} vendas novas no mês<span>${p.selo}</span></p>`,{dir:btVender('Vender 1 Green','conta')})};
    case 'soma':return {txt:p.txt,pose:'guia',dica:'Junte 1.000 Green Points',depois:p.depois,auto:2600,card:cz(oi('folha',''),'Green Points neste mês',`<span data-soma-v>0</span> <em>de ${N(p.meta)}</em>`,
        `<div class="som"><i><u style="--p:0"></u></i><p><span>Faixa Base</span><span class="el">${ic('i-estrela')}Faixa Elite</span></p></div><div class="acs" style="--n:3">${p.cartas.map(k=>`<button type="button" class="ac" data-soma="${k}">${oi(OBC[k],'')}<span><b>Vender ${DJ.ca[k].n}</b><small>+${N(DJ.ca[k].gn)}</small></span></button>`).join('')}</div>`)};
    case 'nivel':return {txt:p.txt,pose:'guia',dica:'Encha as três barras',depois:p.depois,vars:Object.values(DIZ_NV),auto:3200,card:nivelHTML()};
    case 'fase':{const f=FASES[T.f];return {txt:f.diz,pose:f.nivel?'r'+f.nivel:'feliz',festa:f.nivel||0,pensa:120,card:faseHTML(f)};}
    case 'fim':{const e=DJ.et[S.et],i=parteDe(S.et),dela=DJ.pt[i][1],falta=dela.filter(x=>x!==S.et&&!S.vistas.includes(x)).length,ganhou=!falta&&!S.vistas.includes(S.et),tudo=ETAPAS.every(x=>x===S.et||S.vistas.includes(x));
      return {txt:tudo&&!S.vistas.includes(S.et)?'Você completou as 13 etapas! Agora você conhece o plano inteiro.':ganhou?`Etapa concluída, e o selo ${SELOS[i][0]} é seu!`:'Etapa concluída! Isto é o que vale guardar.',pose:'feliz',festa:ganhou?0:undefined,fim:1,
        card:cz(oi(OBP[i],''),`Etapa ${ETAPAS.indexOf(S.et)+1} de ${ETAPAS.length} concluída`,e.t,`<ul class="grd">${e.r.map((x,j)=>`<li style="--i:${j}">${ic('i-check')}<span>${negr(x)}</span></li>`).join('')}</ul><div class="sls"><div>${SELOS.map(([n,o],j)=>{const ok=DJ.pt[j][1].every(x=>x===S.et||S.vistas.includes(x));return `<span class="${ok?'on':''}${ok&&j===i&&ganhou?' novo':''}" title="Selo ${n}">${oi(o,'')}</span>`;}).join('')}</div><p>${falta?`${falta>1?`Faltam ${falta} etapas`:'Falta 1 etapa'} para o selo <b>${SELOS[i][0]}</b>`:`Selo <b>${SELOS[i][0]}</b> completo`}</p></div>`)};}
    case 'exemplo':{const [c]=p.vis?desenho(p.vis):[''],tom=p.tom||'neutro';return {txt:p.txt,pose:{bom:'feliz',ruim:'pensa',neutro:'lista'}[tom],card:cz(ob,'Exemplo',p.se,`${c}<p class="res ${tom}">${ic(tom==='bom'?'i-check':tom==='ruim'?'i-alerta':'i-dir')}<span>${p.entao}</span></p>`,{cls:'exe'})};}
    default:{const [c,t,k,o,so]=desenho(p.vis);const po=['guia','fala','lista'][S.tl%3];
      return {txt:p.txt,pose:/moeda:|tres/.test(p.vis)?'fala':po,card:t?cz(oi(o,''),k,t,c):so?c:`<div class="cartao cz so">${c}</div>`};}}}
const falta5=k=>k===4?'Falta só <b>1</b>!':`Boa! Faltam <b>${5-k}</b>.`;

/* ----- Rumo ao Sênior: três barras que só enchem com as vendas certas ----- */
const META={cli:5,ind:2,pts:10000};
const DIZ_NV={green:'Mais um cliente Green: <b>+1 cliente</b> e <b>+400 pontos</b>, que são o consumo dele.',sobra:'Clientes você já tem. Este só somou <b>+400 pontos</b>.',placa:'Placas não contam como cliente, mas dão <b>+2.000 pontos</b>: 4 vezes a geração.',
  lic:'Alguém comprou a licença com você: <b>+1.000 pontos</b>. Para ficar ativo, ele precisa de 5 clientes.',fecha:'O seu indicado chegou a 5 clientes e ficou <b>ativo</b>. Os <b>+2.000 pontos</b> dele sobem para você.'};
function nivelHTML(){return cz(`<span class="st-ch" style="--p:0">${estrelaImg(1,'a')}${estrelaImg(1,'b')}</span>`,'Meta: Sênior','<span data-falta>Faltam 5 clientes, 2 indicados ativos e 10.000 pontos</span>',
  `<div class="bns">${[['cli','casa','Clientes'],['ind','rede','Indicados ativos'],['pts','raio','Pontos de nível']].map(([k,o,t])=>`<div class="bn" data-bn="${k}">${oi(o,'')}<span>${t}</span><b>0 de ${N(META[k])}</b><i><u style="--p:0"></u></i></div>`).join('')}</div>
   <div class="acs" style="--n:3">${[['green','lampada','Vender 1 Green','+1 cliente, +400 pontos'],['placa','painel','Vender Placas','+2.000 pontos'],['lic','cracha','Trazer 1 indicado','+1.000 pontos']].map(([k,o,t,d])=>`<button type="button" class="ac" data-nv-a="${k}">${oi(o,'')}<span><b>${t}</b><small>${d}</small></span></button>`).join('')}</div>`,{cls:'niv'});}
const juntar=a=>a.length<2?a[0]||'':a.slice(0,-1).join(', ')+' e '+a.at(-1);
function nivelToca(b){const s=S.te,n=s.n||(s.n={cli:0,ind:0,pend:0,pts:0});let a=b.dataset.nvA,som=0;
  if(a==='green'){n.cli++;som=400;if(n.cli>META.cli)a='sobra';}else if(a==='placa')som=2000;else if(n.pend){n.pend=0;n.ind++;som=2000;a='fecha';}else{n.pend=1;som=1000;}
  n.pts+=som;voaMais(b,'+'+N(som));clique();
  const C=$('fio-in').querySelector('.niv'),v={cli:n.cli,ind:n.ind,pts:n.pts};
  for(const k in META){const l=C.querySelector(`[data-bn="${k}"]`),t=`${N(v[k])} de ${N(META[k])}`,e=l.querySelector('b');if(e.textContent!==t){e.textContent=t;pulo(e);}l.querySelector('u').style.setProperty('--p',Math.min(1,v[k]/META[k]));l.classList.toggle('ok',v[k]>=META[k]);}
  const L=C.querySelectorAll('.ac')[2],pend=!!n.pend;
  if(L.dataset.nvA!==(pend?'fecha':'lic')){L.dataset.nvA=pend?'fecha':'lic';L.innerHTML=`${oi(pend?'rede':'cracha','')}<span><b>${pend?'Ele fecha 5 clientes':'Trazer 1 indicado'}</b><small>${pend?'+1 ativo, +2.000 pontos':'+1.000 pontos'}</small></span>`;pulo(L.firstElementChild);}
  L.classList.toggle('pede-t',pend);L.disabled=!pend&&n.ind>=META.ind;
  C.querySelector('.st-ch').style.setProperty('--p',(Math.min(1,n.cli/5)+Math.min(1,n.ind/2)+Math.min(1,n.pts/10000))/3);
  const f=[];if(n.cli<5)f.push(n.cli===4?'1 cliente':`${5-n.cli} clientes`);if(n.ind<2)f.push(n.ind===1?'1 indicado ativo':'2 indicados ativos');if(n.pts<10000)f.push(`${N(10000-n.pts)} pontos`);
  const h=C.querySelector('[data-falta]');
  if(!f.length){h.textContent='As três barras estão cheias';C.classList.add('cheio');C.querySelectorAll('.ac').forEach(x=>x.disabled=true);return feito();}
  h.textContent=`Falta${f.length>1||!/^1 /.test(f[0])?'m':''} ${juntar(f)}`;reage(DIZ_NV[a]);}
/* ----- Bater o PRO: cinco vendas acendem o selo ----- */
function contaToca(b){const s=S.te;if(s.k>=5)return;s.k=(s.k||0)+1;const C=$('fio-in').querySelector('.ct5'),e=C.children[0].children[s.k-1];e.classList.add('on');C.style.setProperty('--p',s.k/5);
  const t=$('fio-in').querySelector('[data-ct]');t.textContent=s.k;pulo(t);voaMais(b,'+1');tom(480+s.k*90,.12,'triangle',.07);
  if(s.k===5){C.classList.add('cheio');b.classList.add('ok');b.disabled=true;b.querySelector('.vd span').textContent='5 vendidas';return feito();}reage(falta5(s.k));}
/* ----- Juntar Green Points até a Elite ----- */
function somaToca(b){const s=S.te;if(s.v>=1000)return;const g=DJ.ca[b.dataset.soma].gn;s.v=(s.v||0)+g;voaMais(b,'+'+N(g));clique();const C=$('fio-in').querySelector('.cz');
  contaN(C.querySelector('[data-soma-v]'),s.v);C.querySelector('.som u').style.setProperty('--p',Math.min(1,s.v/1000));
  if(s.v>=1000){C.classList.add('cheio');C.querySelectorAll('.ac').forEach(x=>x.disabled=true);feito();}}
/* ----- Vender: os ganhos acendem um por um ----- */
const baixa=()=>$('fio').scrollHeight>$('fio').clientHeight+6;
async function vendeToca(b){const tok=S.run,l=[...$('fio-in').querySelectorAll('.gan li')];b.classList.add('ok');b.disabled=true;clique();pose('feliz',0);
  for(const [i,e] of l.entries()){await espera(i?300:140);if(tok!==S.run&&!e.isConnected)return;e.classList.add('on');if(baixa())e.scrollIntoView({block:'nearest',behavior:reduz?'auto':'smooth'});tom(620+i*140,.1,'triangle',.06);}
  const r=$('fio-in').querySelector('.regr');if(r){await espera(240);r.classList.add('on');}await espera(160);if(tok===S.run)feito();}

/* ----- Pequenos movimentos ----- */
const pulo=e=>{if(!reduz&&e)e.animate([{transform:'scale(1)'},{transform:'scale(1.16)',offset:.35},{transform:'scale(1)'}],{duration:340,easing:'cubic-bezier(.16,1,.3,1)'});};
function voaMais(b,t){if(reduz)return;const r=b.getBoundingClientRect(),e=document.createElement('span');e.className='mais';e.textContent=t;e.style.left=r.left+r.width/2+'px';e.style.top=r.top-4+'px';document.body.append(e);
  e.animate([{transform:'translate(-50%,8px) scale(.8)',opacity:0},{transform:'translate(-50%,-10px) scale(1)',opacity:1,offset:.25},{transform:'translate(-50%,-46px) scale(1)',opacity:0}],{duration:950,easing:'cubic-bezier(.16,1,.3,1)'}).onfinish=()=>e.remove();}
function contaN(e,alvo){const de=+(e.textContent.replace(/\D/g,''))||0,t0=performance.now(),id=e._c=(e._c||0)+1;if(reduz){e.textContent=N(alvo);return;}
  const f=t=>{if(e._c!==id)return;const p=Math.min(1,(t-t0)/480),q=1-Math.pow(1-Math.max(0,p),3);e.textContent=N(Math.round(de+(alvo-de)*q));if(p<1)requestAnimationFrame(f);};requestAnimationFrame(f);}
/* A Sol comenta o que você fez: a frase nova entra no lugar da antiga, sem mexer no cartão */
async function reage(txt,ps){const it=$('fio-in').querySelector('.fala.atual'),p=it&&it.querySelector('.dobra>p');if(!p)return;if(ps)pose(ps);
  if(!reduz){const g=p.cloneNode(true);g.className='eco';g.setAttribute('aria-hidden','true');g.style.height=p.offsetHeight+'px';p.after(g);setTimeout(()=>g.remove(),300);}
  p.innerHTML=`<span class="sr">${liso(txt)}</span><span class="tp" aria-hidden="true">${palavras(txt)}</span>`;const tp=p.querySelector('.tp');linhas(tp);await digita(tp,liso(txt));}
/* A tela foi cumprida: libera o Continuar e, quando é uma passagem de fase, segue sozinha */
function feito(){const s=S.te,tok=S.run,i=S.tl;if(s.fez)return;s.fez=s.ok=true;marca();if(s.depois)reage(s.depois,'feliz');
  if(s.auto)setTimeout(()=>{if(tok===S.run&&S.te===s&&S.tl===i&&S.tela==='')tela(i+1);},reduz?700:s.auto);}

/* ----- Passou de fase: o selo antigo se desfaz e o novo aparece ----- */
function faseHTML(f){const G=Array.from({length:16},(_,i)=>`<i style="--a:${Math.round(i*22.5+(i%2?6:-4))}deg;--d:${64+(i%3)*22}px;--s:${4+(i%4)*1.5}px;--t:${(i%5)*30}ms"></i>`).join('');
  return `<div class="cartao cz fase"><div class="fz" aria-hidden="true"><span class="fz-r"></span><span class="fz-a"></span><span class="fz-de">${oi(f.ob,f.ob==='estrela'?'t0':'')}</span>${G}<span class="fz-n">${oi(f.ob,f.ob==='estrela'?'t0':'')}</span></div>
    <small>${f.nivel?'Passou de nível':'Passou de fase'}</small><h3>${f.tit}</h3>
    ${f.nivel?`<ol class="pf-tri" style="--p:0;--c:${COR[1]};--sf:#121716">${NOMES.slice(1).map((n,k)=>`<li class="${k===0?'eu-aqui':k===1?'prox':'dep'}"><span class="pt">${estrelaImg(k+1,'')}</span><span>${k<2?n:''}</span></li>`).join('')}</ol>`:`<div class="fz-m">${f.mapa.map(([a,b,c],i)=>`<span class="cal ${c}" style="--i:${i}">${calT(a)}<span class="cal-c"><b>${c?ic('i-check'):''}${b}</b></span></span>`).join('')}</div>`}
    <p>${f.txt}</p></div>`;}

/* ----- Anda pela etapa ----- */
function etapa(id,i){audio();clique();para();const T=telas(id);S.et=id;S.cv='';S.pausa=null;if(i===undefined)i=S.vistas.includes(id)?0:Math.min(S.tls[id]||0,T.length-1);
  vai('',{prep(sujo){if(sujo)$('fio-in').innerHTML='';S.menor=true;tela(i);},pose:null});}
async function tela(i){const id=S.et,T=telas(id)[i];if(!T)return;S.run++;digId++;falar(false);const tok=S.run;S.tl=i;S.tls[id]=i;S.mx[id]=Math.max(S.mx[id]||0,i);S.q=null;
  const c=monta(T);S.te={...c,ok:!c.dica||S.mx[id]>i,T};
  if(c.fim){if(!S.vistas.includes(id))S.vistas.push(id);S.tls[id]=0;}
  const extra=c.card||'';rumo('etapa',falaHTML(c.txt,extra));if($('fio-in').querySelector('.fala')){S.rumo.resp='';medir();}
  const abre=()=>{S.q='etapa';S.ocup=false;dock();const f=c.ops?$('dock-in').querySelector('.esc'):c.dica&&!S.te.ok?$('fio-in').querySelector('.b-vende,.ac'):$('b-et');if(f)f.focus({preventScroll:true});
    const cai=$('fio-in').querySelector('[data-cai]');if(cai&&!reduz){cai.textContent=N(cai.dataset.cai);setTimeout(()=>contaN(cai,0),900);}
    if(c.festa!==undefined)setTimeout(()=>{if(tok===S.run)festa(c.festa);},c.T||T.t==='fase'&&!reduz?620:0);};
  if(await solDiz(c.txt,{tok,pensa:c.pensa||240,como:c.pose,extra,abre:extra?abre:undefined})&&!extra)abre();}
function etapaOk(){if(!S.et)return;if(S.ocup){pular=true;return;}if(!S.te.ok)return;clique();const T=telas(S.et);if(S.tl<T.length-1)return tela(S.tl+1);
  const i=ETAPAS.indexOf(S.et),px=ETAPAS.slice(i+1).find(e=>!S.vistas.includes(e))||proxEt();if(px)return etapa(px);S.et=null;S.te=null;S.q='livre';S.rumo.alvo='livre';vai('inicio');festa(S.nivel);}
function etapaVolta(){if(S.ocup){pular=true;}clique();if(S.tl>0){$('fio-in').querySelectorAll('.resp').forEach(x=>x.remove());return tela(S.tl-1);}para();vai('passos');}
function escolheOp(b){if(S.ocup||!S.te.ops)return;const o=S.te.ops.find(x=>x.k===b.dataset.op);if(!o)return;audio();clique();if(S.te.T.t==='lic')S.lic=o.k;else S.venda=o.k;S.q=null;eu(o.n,[[oi(o.o,''),o.n]]);tela(S.tl+1);}
/* A moldura da etapa: voltar e continuar ficam sempre no mesmo lugar; nas perguntas, as respostas aparecem em cima */
const etDock=op=>`${op?`<div class="escolha ${S.te.ops.length===4?'quatro':S.te.ops.length>4?'seis':''}" role="group" aria-label="Respostas">${S.te.ops.map(o=>`<button type="button" class="esc" data-op="${o.k}"><span class="bol">${oi(o.o)}</span><span><b>${o.n}</b><small>${o.d}</small></span></button>`).join('')}</div>`:''}<div class="pe-linha">
  <button type="button" class="b-voltar" data-a="et-volta" aria-label="${S.tl?'Voltar uma tela':'Voltar para o passo a passo'}">${ic('i-esq')}</button><button type="button" class="b-acao" data-a="et-ok" id="b-et"></button></div>`;
function marcaEt(){const b=$('b-et');if(!b)return;const s=S.te||{},ult=S.et&&S.tl===telas(S.et).length-1;let h,off=false,fl=false;
  if(S.ocup){h=`${ONDA}<span>Pular a fala</span>`;fl=true;}else if(s.ops){h='Escolha uma opção';off=true;}else if(!s.ok){h=s.dica;off=true;}
  else if(ult){const i=ETAPAS.indexOf(S.et),px=ETAPAS.slice(i+1).find(e=>!S.vistas.includes(e))||proxEt();h=px?`<span class="so-pc">Próxima: ${DJ.et[px].t}</span><span class="so-mob">Próxima etapa</span> ${ic('i-dir')}`:'Concluir o passo a passo';}else h=`Continuar ${ic('i-dir')}`;
  if(b._h!==h){b._h=h;b.innerHTML=h;}b.disabled=off;b.classList.toggle('fl',fl);}
function segsEtapa(){const T=telas(S.et);$('segs').innerHTML=T.map((x,i)=>`<i class="${i<S.tl?'on':i===S.tl?'agora':''}"></i>`).join('');$('cnt').textContent=`${S.tl+1} / ${T.length}`;}

/* ----- As telas: abrem no meio, no lugar da conversa ----- */
const larTopo=()=>{const i=S.nivel,fim=!proxEt(),[a,b]=S.prim==='fora'?['O seu ponto de partida está pronto','Agora, conheça o plano passo a passo']:i===7?['Você é Embaixador','O topo do plano é seu']:[i?`Você está no ${NOMES[i]}`:'O seu ponto de partida está pronto',i?`O próximo nível é o ${NOMES[i+1]}`:'O primeiro nível é o Sênior'];
  return `<div class="casa"><h1 tabindex="-1"><span>${a}</span>${b}</h1></div>`;};
const segsEt=()=>`<div class="ca-seg" aria-hidden="true">${DJ.pt.map(p=>`<i style="--p:${p[1].filter(e=>S.vistas.includes(e)).length/p[1].length}"></i>`).join('')}</div>`;
function cartoes(){const i=S.nivel,px=Math.min(7,i+1),fora=S.prim==='fora',v=S.vistas.length,T=ETAPAS.length,e=proxEt(),usa=S.prods.length?S.prods:['green','telecom','seguros'],P=PR.filter(p=>usa.includes(p.k)),D=P.filter(p=>p.v),soma=D.reduce((a,x)=>a+x.v,0)*S.qt,req=fora?['Virar licenciado',...REQ[px]]:REQ[px];
  const cel=t=>`<small class="so-cel">${t}</small>`;
  const passo=`<article class="ca"><button type="button" class="ca-t" data-jan="passos">${oi('capelo','')}<span><b>Passo a passo</b><small>${v} de ${T} etapas concluídas</small></span>${ic('i-dir')}</button>
      <div class="ca-b">${segsEt()}<div class="ca-p">${e?`<span><small>${v?'Próxima etapa':'Comece por aqui'}</small><b>${DJ.et[e].t}</b></span><button type="button" class="b-peq" data-et="${e}">${v?'Continuar':'Começar'}</button>`:'<span><small>Tudo visto</small><b>Você pode rever quando quiser</b></span>'}</div></div></article>`;
  const nivel=`<article class="ca"><button type="button" class="ca-t" data-jan="niveis">${estrelaImg(px,'')}<span><b>${i<7?`Para chegar ao ${NOMES[px]}`:'Para continuar Embaixador'}</b>${cel(fora?'Virar licenciado e ter 5 clientes':PEDE[px])}</span>${ic('i-dir')}</button>
      <div class="ca-b"><ul class="ca-r">${req.map(x=>`<li>${forteN(x)}</li>`).join('')}</ul></div></article>`;
  const rende=`<article class="ca"><button type="button" class="ca-t" data-jan="rende">${oi('moedas','')}<span><b>Quanto rende</b>${cel(D.length?`${reais(soma)} por mês, no exemplo`:'Varia com o contrato')}</span>${ic('i-dir')}</button>
      <div class="ca-b"><div class="ca-v"><span>${D.length?`${reais(soma)} <em>por mês</em>`:'Varia <em>com o contrato</em>'}</span><span class="obs" aria-hidden="true">${(D.length?D:P).slice(0,3).map(x=>oi(x.ob,'')).join('')}</span></div><p>${D.length?`Exemplo com ${qtTxt(S.qt)} de ${lista(D.map(x=>x.nome))}.`:`${lista(P.map(x=>x.nome))}: o valor é uma parte de cada contrato.`}</p></div></article>`;
  const agora=`<article class="ca"><button type="button" class="ca-t" ${e?`data-et="${e}"`:'data-jan="passos"'}>${oi('capelo','')}<span><b>${e?DJ.et[e].t:'Passo a passo'}</b><small>${e?`Etapa ${T-ETAPAS.length+ETAPAS.indexOf(e)+1} de ${T}`:'Você concluiu as 13 etapas'}</small></span>${e?`<em>${v||S.tls[e]?'Continuar':'Começar'}</em>`:ic('i-dir')}</button></article>`;
  return {passo,nivel,rende,agora};}
const larHTML=()=>{const c=cartoes();return cel()?c.agora+c.nivel: S.prim==='fora'?c.passo+c.nivel+c.rende:c.nivel+c.passo+c.rende;};
const cab=(t,p,x='')=>`<header class="pg-h"><div><h1 tabindex="-1">${t}</h1><p>${p}</p></div>${x}</header>`;
const PAG={
  passos:{pose:'guia',h(){const px=proxEt();let n=0;return cab('Passo a passo','São 13 etapas curtas. Toque em uma, e a Sol faz com você na conversa.',`<span class="pa-n"><b>${S.vistas.length}</b> de ${ETAPAS.length} concluídas</span>`)+DJ.pt.map((p,i)=>{const f=p[1].filter(e=>S.vistas.includes(e)).length,L=p[1].length;return `<section class="cartao pa${f===L?' cheia':''}"><div class="cz-h">${oi(OBP[i],'')}<div><small>Parte ${i+1}</small><h3>${p[0]}</h3></div><span class="pa-q">${f===L?`${ic('i-check')}Selo ${SELOS[i][0]}`:`${f} de ${L}`}</span></div><ol class="pa-l">${p[1].map(e=>{n++;const ok=S.vistas.includes(e),q=e===px,T=telas(e).length,a=S.tls[e]||0;return `<li class="${ok?'ok':q?'prox':''}"><button type="button" class="pa-e" data-et="${e}"><i>${ok?ic('i-check'):n}</i><span><b>${DJ.et[e].t}</b><small>${FAZ[e]}</small></span>${ok?'<span class="sr">Concluída</span><em class="re">Rever</em>':q?`<em>${a?`Continuar da tela ${a+1}`:'Começar'} ${ic('i-dir')}</em>`:a?`<em class="re">Parou na tela ${a+1}</em>`:`<em class="re">${T} telas</em>`}</button></li>`;}).join('')}</ol></section>`;}).join('');}},
  rende:{pose:'feliz',h:()=>cab('Quanto rende','Um exemplo de 12 meses para cada produto, contando a partir da venda.')+anoHTML(PR.map(p=>p.k))},
  niveis:{pose:()=>'r'+S.nivel,h:()=>cab('Níveis do plano','O que cada nível pede, do Sênior ao Embaixador.')+`<div class="cartao">${JAN.niveis.h()}</div>`},
  perfil:{pose:()=>S.prim==='fora'?'fala':'r'+S.nivel,h:()=>cab('Meu perfil','O que você contou para a Sol nas três perguntas.','<button type="button" class="b-peq" data-a="refaz">Refazer as perguntas</button>')+perfilHTML()+(c=>`<div class="pf-mais">${c.passo}${c.rende}</div>`)(cartoes())}};
/* A lista abre já na etapa em que a pessoa está */
function mostraProx(){const P=$('pagina'),e=P.querySelector('.prox');if(!e||!S.vistas.length)return;const c=e.closest('.pa'),y=c.getBoundingClientRect().top-P.getBoundingClientRect().top+P.scrollTop;if(y+c.offsetHeight>P.clientHeight)P.scrollTop=Math.max(0,y-70);}
/* A Sol voa de um lugar para o outro: sai de onde está e chega no tamanho novo, num movimento só */
function voa(fn){const s=$('sol'),p=$('palco'),a=s.getBoundingClientRect();fn();const b=s.getBoundingClientRect();if(reduz||!a.width||!b.width||$('app').classList.contains('ja'))return;p.getAnimations().forEach(x=>x.cancel());
  p.animate([{transform:`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(${a.width/b.width})`},{transform:'none'}],{duration:760,easing:'cubic-bezier(.16,1,.3,1)'});}
const estreita=()=>innerWidth<=1040,cel=()=>innerWidth<=720;
function menu(on,foco){const a=$('app');if(cel())on=false;if(a.hasAttribute('data-menu')===on)return;a.toggleAttribute('data-menu',on);const b=$('bt-menu');b.setAttribute('aria-expanded',String(on));b.setAttribute('aria-label',on?'Recolher o menu':'Abrir o menu');marcador();setTimeout(()=>{medir();marcador();},740);
  if(on&&estreita()&&foco){const c=$('cap').querySelector('[aria-current="true"]');if(c)c.focus({preventScroll:true});}}
function vai(k,{prep,pose:ps}={}){const a=$('app'),de=S.tela,pag=!!k&&k!=='inicio',era=!!de&&de!=='inicio';if(estreita())menu(false);if(k===de&&!prep)return;if(!prep)para();
  const muda=()=>{S.tela=k;if(k)a.dataset.t=pag?'pag':'inicio';else delete a.dataset.t;
    if(k){const P=$('pg-in');P.className='fio-in'+(pag?' pg nova':'');P.innerHTML=pag?PAG[k].h():larTopo();$('pagina').scrollTop=0;if(k==='passos')mostraProx();if(!pag)$('atalhos-in').innerHTML=larHTML();}
    if(pag!==era){if(pag)$('canto').append($('palco'));else $('mesa').insertBefore($('palco'),$('centro'));}
    if(prep)prep(de!=='');barra();dock();conversas();};
  if(pag!==era)voa(muda);else muda();
  if(ps!==null)pose(k==='inicio'?(S.nivel?'r'+S.nivel:'feliz'):pag?(typeof PAG[k].pose==='function'?PAG[k].pose():PAG[k].pose):'fala');
  if(k)$('pg-in').querySelector('h1').focus({preventScroll:true});}
/* O fim das três perguntas: a barra se abre em menu e a tela inicial entra no lugar da conversa */
function painel(tela='inicio'){audio();clique();S.livre=true;S.q='livre';S.sug=sugere();$('app').dataset.livre='';S.rumo={alvo:'livre',resp:'',fala:S.rumo.fala};guardaConv('As três perguntas');menu(!estreita());vai(tela);}
/* Endereço direto, para ver a tela sem responder às perguntas: ?tela=inicio&nivel=1&prods=green,telecom */
function direto(){const q=new URLSearchParams(location.search),t=q.get('tela');if(t!=='inicio'&&!PAG[t])return;const n=q.get('nivel');
  S.prim=PRIM.some(p=>p.k===q.get('prim'))?q.get('prim'):'prim';S.prods=(q.has('prods')?q.get('prods'):'green,telecom,seguros').split(',').filter(k=>PR.some(p=>p.k===k));S.nada=!S.prods.length;S.nivel=S.prim==='fora'||S.nada?0:Math.max(0,Math.min(teto(),n===null?1:+n||0));
  Object.assign(S,{fase:'painel',menor:true,passo:3,q:'fim'});S.rumo={alvo:'fim',resp:'',fala:falaHTML(S.prim==='fora'?PERG.partida:PERG.fim,perfilHTML())};$('fio-in').innerHTML=pronta(S.rumo.fala);const a=$('app');a.classList.add('ja');segs();painel(t);requestAnimationFrame(()=>requestAnimationFrame(()=>{medir();marcador();setTimeout(()=>a.classList.remove('ja'),60);}));}
