/* ===== Minha meta: traçar com a Sol, acompanhar e saber o que fazer =====
   As contas seguem as regras de nível, PRO e Elite do plano. S.mt guarda o que a pessoa contou; S.mq é a pergunta aberta na conversa. */
const RQ=[null,{cli:5,ind:2,pts:1e4},{cli:10,ind:5,pts:5e4},{cli:20,ind:7,pts:15e4,g:2},{cli:40,ind:10,pts:5e5,g:2,e:2},{cli:80,ind:15,pts:1e6,g:4,e:4},{cli:80,ind:15,pts:1e6,g:4,e:4,d:5},{cli:80,ind:15,pts:1e6,g:4,e:4,d:12},{cli:80,ind:15,pts:1e6,g:4,e:4,d:25}];
const MT_TETO=[3000,15000,45000,150000,300000,600000,600000,600000],MT_ELITE=[0,1000,2000,5000,8000,11500,23000,34000];
const MTP=[{k:'G',pr:'green',nome:'Green',o:'Conta de luz',ob:'lampada',pts:400,gp:15,en:1},{k:'T',pr:'telecom',nome:'Telecom',o:'Linha de celular',ob:'celular',pts:200,gp:10},{k:'S',pr:'seguros',nome:'Seguros',o:'Apólice em dia',ob:'escudo',pts:300,gp:30},{k:'L',pr:'livre',nome:'Livre',o:'Energia para empresas',ob:'raio',pts:1e4,gp:250,en:1}];
const MT_LIC=[['connect','Connect','Vende energia, Telecom e Seguros','cracha'],['acqua','Connect + Acqua','Tudo da Connect, mais o Acqua','gota'],['plus','Connect Plus','Só Telecom e Seguros, sem energia','celular']];
const MT_L=[['cli','Clientes','casa',['cliente','clientes']],['ind','Indicados ativos','rede',['indicado ativo','indicados ativos']],['pts','Pontos de nível','raio',['ponto','pontos']],['g','Linhas com Gestor','',['linha com Gestor','linhas com Gestor']],['e','Linhas com Executivo','',['linha com Executivo','linhas com Executivo']],['d','Linhas com Diretor','',['linha com Diretor','linhas com Diretor']]];
const MT_LIN={g:['lg',2],e:['le',3],d:['ld',4]};
const mtNova=()=>({alvo:0,lic:'connect',cG:0,cT:0,cS:0,cL:0,nG:0,nT:0,nS:0,nL:0,ind:0,pts:0,lg:0,le:0,ld:0,grande:false,con:0,eletro:false,proPassado:false,gp:0,vence:'',em:'',pronta:false,ex:false});
/* mtTem = a página tem o que mostrar (vale o exemplo); metaPronta = são os números da própria pessoa */
const mtTem=()=>!!S.mt&&S.mt.pronta,metaPronta=()=>mtTem()&&!S.mt.ex,pl=(n,a,b)=>n===1?a:b,fal=n=>n===1||n>=1e6&&n<2e6?'falta':'faltam';
const mtGuarda=()=>{try{if(metaPronta())localStorage.setItem('sol-meta-1',JSON.stringify(S.mt));}catch(e){}};
const mtApaga=()=>{try{localStorage.removeItem('sol-meta-1');}catch(e){}};
function mtTraz(){try{const m=JSON.parse(localStorage.getItem('sol-meta-1')||'null');if(m&&m.pronta)S.mt=Object.assign(mtNova(),m);}catch(e){}}
const mtN=()=>Math.max(0,S.nivel),mtPlus=()=>S.mt.lic==='plus',mtV=()=>MTP.filter(p=>!(p.en&&mtPlus()));
const mtSoma=f=>mtV().reduce((s,p)=>s+f(p),0),mtCli=()=>mtSoma(p=>S.mt['c'+p.k]),mtPtsE=()=>Math.min(150000,mtSoma(p=>S.mt['c'+p.k]*p.pts)),mtPts=()=>S.mt.pts||mtPtsE(),mtGpE=()=>mtSoma(p=>S.mt['n'+p.k]*p.gp),mtGp=()=>S.mt.gp||mtGpE();
const mtC=x=>x>=1e6?(x/1e6).toLocaleString('pt-BR',{maximumFractionDigits:1})+(x>=2e6?' milhões':' milhão'):x>=1e4?N(Math.round(x/1e3))+' mil':N(x);
/* A meta escolhida; sem escolha, o próximo nível. Depois do Embaixador vem o Fundador (8) */
const mtAlvo=()=>{const n=mtN(),a=S.mt?S.mt.alvo:0;return n>=7?8:a>n&&a<=7?a:n+1;},mtNome=a=>a>=8?'Fundador':NOMES[a],mtImg=(a,c='')=>a>=8?oi('trofeu',c):a?estrelaImg(a,c):'<span class="sem-nv"></span>',mtCor=a=>a>=8?'#F2D27A':COR[a];
/* Cada linha conta pelo maior nível dela e serve para um pedido só: a que sobra num nível ajuda no de baixo */
function mtLinhas(r){const m=S.mt,d=r.d||0,e=r.e||0,g=r.g||0,sD=Math.max(0,m.ld-d),pE=m.le+sD,sE=Math.max(0,pE-e);return {d:Math.max(0,d-m.ld),e:Math.max(0,e-pE),g:Math.max(0,g-(m.lg+sE))};}
const mtVal=k=>k==='cli'?mtCli():k==='ind'?S.mt.ind:k==='pts'?mtPts():S.mt[MT_LIN[k][0]];
const mtFalta=(k,r)=>!r||!r[k]?0:MT_LIN[k]?mtLinhas(r)[k]:Math.max(0,r[k]-mtVal(k));
const mtFaltas=r=>MT_L.map(([k])=>[k,mtFalta(k,r)]).filter(x=>x[1]>0);
const mtQ=(k,x)=>{const t=MT_L.find(l=>l[0]===k)[3];return `${mtC(x)}${x>=1e6?' de':''} ${pl(x,t[0],t[1])}`;};
const mtFalTx=L=>`${L.length===1?fal(L[0][1]):'faltam'} ${juntar(L.map(([k,f])=>mtQ(k,f)))}`,mai=t=>t[0].toUpperCase()+t.slice(1);
/* Quanto do caminho: a média do que cada pedido já alcançou */
function mtCaminho(r=RQ[mtAlvo()]){const f=[Math.min(1,mtCli()/r.cli),Math.min(1,S.mt.ind/r.ind),Math.min(1,mtPts()/r.pts)],t=(r.g||0)+(r.e||0)+(r.d||0);if(t){const l=mtLinhas(r);f.push(1-(l.g+l.e+l.d)/t);}return f.reduce((a,b)=>a+b,0)/f.length;}
const mtPc=()=>{const f=mtCaminho();return f>=1?100:Math.min(99,Math.round(f*100));};
const mtPede=()=>{const a=RQ[mtAlvo()],m=RQ[mtN()];return MT_L.filter(([k])=>a[k]||m&&m[k]);};
const mtIcone=l=>l[2]?oi(l[2],''):estrelaImg(MT_LIN[l[0]][1],'');
/* A situação de um pedido: já basta, mantém o nível de hoje ou está abaixo dele */
function mtSit(k){const n=mtN(),a=mtAlvo(),fA=mtFalta(k,RQ[a]),fM=mtFalta(k,RQ[n]);return !fA?['ok',`Já basta para o ${mtNome(a)}`]:fM&&mtVal(k)?['av',`Abaixo do ${NOMES[n]}: ${fal(fM)} ${mtC(fM)}`]:['',`${mai(fal(fA))} ${mtC(fA)} para o ${mtNome(a)}`];}

/* ----- O mês: PRO, faixa e licença ----- */
const mtOu=l=>l.length<2?l[0]||'':l.slice(0,-1).join(', ')+' ou '+l.at(-1);
function mtPro(){const m=S.mt,P=mtPlus(),g=P?0:m.nG,t=m.nT,s=m.nS,c=m.con,gd=!P&&(m.grande||m.nL>=1),cb=x=>x>=1?Math.max(g?0:1,5-g-x):99,cT=cb(t),cS=cb(s),d=Math.max(0,5-g);
  const en=!P&&(gd||!d||!cT||!cS),te=t>=2,se=s>=2,tp=[['Green',g>=1||gd],['Telecom',t>=1],['Seguros',s>=1]],tem=tp.filter(x=>x[1]).length,fl=tp.filter(x=>!x[1]).map(x=>x[0]==='Green'?(P?'1 licença Connect no lugar da energia':'1 de energia'):`1 ${x[0]}`);
  const ne=Math.max(0,3-tem-(c>=1?1:0)),p3=!ne||c>=2||m.eletro,mc=cT<=cS?['Telecom',cT]:['Seguros',cS],ct=n=>`${n} ${pl(n,'venda','vendas')} de Green ou ${mc[0]}${g?'':', com pelo menos 1 Green'}`;
  const f3=ne>=fl.length?juntar(fl):`${ne} entre ${mtOu(fl.map(x=>x.replace(/^1 (de )?/,'')))}`;
  const rows=[!P&&['Energia','lampada',en,`${pl(d,'Falta 1 Green',`Faltam ${d} Green`)}${mc[1]<d?`, ou ${ct(mc[1])}`:''}. Vale também 1 Placa, Livre ou Solar.`],['Telecom','celular',te,`${pl(2-t,'Falta 1 portabilidade','Faltam 2 portabilidades')}.`],['Seguros','escudo',se,`${pl(2-s,'Falta 1 seguro pago','Faltam 2 seguros pagos')}.`],
    ['360','rede',p3,`${pl(ne,'Falta','Faltam')} ${f3}. Vale também ${c>=1?'mais 1 licença Connect':'2 licenças Connect'} ou um eletroposto.`]].filter(Boolean);
  const cob=[!P&&['Green',en||p3],['Telecom',te||p3],['Seguros',se]].filter(Boolean),sim=cob.filter(x=>x[1]).map(x=>x[0]);
  const op=[[P?99:Math.min(d,mc[1]),'Energia','lampada',d<=mc[1]?pl(d,'falta 1 Green',`faltam ${d} Green`):`${pl(mc[1],'falta','faltam')} ${ct(mc[1])}`],[2-t,'Telecom','celular',pl(2-t,'falta 1 portabilidade','faltam 2 portabilidades')],[2-s,'Seguros','escudo',pl(2-s,'falta 1 seguro pago','faltam 2 seguros pagos')],[Math.min(ne,2-c),'360','rede',ne<=2-c?`${pl(ne,'falta','faltam')} ${f3}`:pl(2-c,'falta 1 licença Connect','faltam 2 licenças Connect')]].reduce((a,b)=>b[0]<a[0]?b:a);
  return {rows,sim,nao:cob.filter(x=>!x[1]).map(x=>x[0]),perto:op};}
function mtProTx(){const p=mtPro();return p.sim.length?[true,`PRO batido em ${juntar(p.sim)}`,'Vale neste mês e no próximo.']:[S.mt.proPassado?null:false,`PRO mais perto: ${p.perto[1]}`,`${mai(p.perto[3])}. ${S.mt.proPassado?'Este mês já está coberto pelo PRO do mês passado.':'Sem PRO, a comissão cai pela metade e a rede não rende.'}`];}
function mtElite(){const n=mtN();if(n<1)return [null,'Faixa Base ou Elite','Ela começa no Sênior.'];const c=MT_ELITE[n],v=mtGp(),f=c-v,e=!S.mt.gp&&v?' Conta só as suas vendas: o app soma também o time.':'';
  if(f<=0)return [true,'Elite no mês que vem',`Você tem ${e?'≈ ':''}${N(v)} Green Points, e a Elite pede ${N(c)}.`];
  const s=Math.ceil(f/30),g=Math.ceil(f/15),l=Math.ceil(f/250);return [null,`Elite: ${pl(f,'falta','faltam')} ${N(f)} Green Points`,`Por exemplo, ${mtPlus()?`${s} ${pl(s,'seguro','seguros')}`:`${l} ${pl(l,'empresa Livre','empresas Livre')}, ${s} ${pl(s,'seguro','seguros')} ou ${g} Green`}. No dia 1º, a conta volta a zero.${e}`];}
const mtHoje=()=>{const h=new Date();h.setHours(0,0,0,0);return h;},mtIso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,mtDe=t=>{const [y,m,d]=t.split('-').map(Number);return new Date(y,m-1,d);};
function mtVence(){if(!S.mt.vence)return [null,'Vencimento da licença','Conte a data, e eu aviso o prazo para renovar.'];
  const v=mtDe(S.mt.vence),k=Math.round((v-mtHoje())/864e5),dt=v.toLocaleDateString('pt-BR'),D=n=>`${n} ${pl(n,'dia','dias')}`;
  if(k>30)return [true,`A licença vence em ${D(k)}`,`Em ${dt}. Está em dia.`];if(k>0)return [false,`A licença vence em ${D(k)}`,`Em ${dt}. Já dá para renovar, inclusive com o saldo de bônus.`];
  if(!k)return [false,'A licença vence hoje','Depois, você ainda tem 30 dias para renovar.'];if(k>-30)return [false,`A licença venceu há ${D(-k)}`,`Você tem mais ${D(30+k)} para renovar, e dá para pagar com o saldo de bônus.`];
  const x=-k-30;return x<=60?[false,'A licença foi comprimida',`Clientes e indicados passaram para o patrocinador, e o saldo está retido. Dá para recuperar em até ${D(60-x)}, pagando uma licença nova.`]:[false,'O prazo de recuperação passou','Depois de 60 dias da compressão, a licença não pode mais ser recuperada.'];}

/* ----- As perguntas ----- */
const mtFora=()=>S.prim==='fora',mtUsa=k=>!S.prods.length||S.prods.includes(k),mtDaqui=()=>{const L=mtV().filter(p=>S.prods.includes(p.pr));return L.length?L:mtV();};
/* Só pergunta o que ainda não sabe: os produtos e o nível vieram das três primeiras perguntas */
const mtLista=()=>S.mq==='bateu'?['bateu']:mtFora()?['alvo','fim']:[mtN()<7&&'alvo',!['green','livre','placas'].some(k=>S.prods.includes(k))&&'lic',temCliente()&&'cli','time','mes','vence','fim'].filter(Boolean);
const mtSt=(k,rot)=>`<span class="mt-st"><button type="button" data-mtd="-1" data-k="${k}" aria-label="Menos 1 em ${rot}">${ic('i-menos')}</button><input type="text" inputmode="numeric" autocomplete="off" maxlength="5" data-mti="${k}" value="${S.mt[k]}" aria-label="${rot}"><button type="button" data-mtd="1" data-k="${k}" aria-label="Mais 1 em ${rot}">${ic('i-mais')}</button></span>`;
const mtNu=(k,rot,est)=>`<input class="mt-nu" type="text" inputmode="numeric" autocomplete="off" maxlength="11" data-mti="${k}" value="${S.mt[k]?N(S.mt[k]):''}" placeholder="${est?`≈ ${N(est)}`:'0'}" aria-label="${rot}">`;
const mtL=(img,t,d,x,b='')=>`<li class="mt-l">${img}<span class="mt-tx"><b>${t}</b><small>${d}</small></span>${x}${b}</li>`;
const mtSw=(k,img,t,d)=>`<li><button type="button" class="mt-l" role="switch" data-mts="${k}" aria-checked="${!!S.mt[k]}">${img}<span class="mt-tx"><b>${t}</b><small>${d}</small></span><i class="mt-sw" aria-hidden="true"></i></button></li>`;
const mtBar=k=>{const a=RQ[mtAlvo()],m=RQ[mtN()],p=a[k]?1-mtFalta(k,a)/a[k]:1,mi=m&&m[k]&&m[k]<a[k]?m[k]/a[k]:0;return `<span class="mt-b${p>=1?' ok':''}" data-mtb="${k}" style="--p:${p.toFixed(3)}" aria-hidden="true"><u></u>${mi?`<s style="left:${(mi*100).toFixed(1)}%"></s>`:''}</span>`;};
const mtDeQ=k=>`${k==='pts'&&!S.mt.pts&&mtPts()?'≈ ':''}${mtC(MT_LIN[k]?(RQ[mtAlvo()][k]||0)-mtFalta(k,RQ[mtAlvo()]):mtVal(k))} de ${mtC(RQ[mtAlvo()][k]||0)}`;
const mtSitH=k=>{const s=mtSit(k);return `<span class="mt-si ${s[0]}" data-mtsi="${k}">${s[1]}</span>`;};
const mtCabC=()=>{const f=mtFalta('cli',RQ[mtAlvo()]);return f?`${pl(f,'Falta','Faltam')} ${mtQ('cli',f)} para o ${mtNome(mtAlvo())}`:`Você já tem os clientes do ${mtNome(mtAlvo())}`;},mtMin=K=>K.some(k=>{const m=RQ[mtN()],a=RQ[mtAlvo()];return m&&m[k]&&m[k]<a[k];})?` O tracinho branco é o mínimo para continuar ${NOMES[mtN()]}.`:'';
function mtEsc(k){if(k==='lic')return `<div class="escolha tres" role="group" aria-label="Sua licença">${MT_LIC.map(([i,n,o,ob])=>lcPor(i,`<button type="button" class="esc" data-licm="${i}"><span class="bol">${oi(ob)}</span><span><b>${n}</b><small>${o}</small></span></button>`)).join('')}</div>`;
  const n=mtN();return `<div class="escolha oito" role="group" aria-label="A sua meta">${NOMES.map((x,i)=>`<button type="button" class="esc${i===n?' mt-aq':''}" data-alvo="${i}" ${i<=n?'disabled':''}><span class="bol">${i?estrelaImg(i,'est'):'<span class="sem-nv"></span>'}</span><span><b>${x}</b><small>${i===n?'Você está aqui':i<n?'Já passou':PEDE[i]}</small></span></button>`).join('')}</div>`;}
/* Cada pergunta: o que a Sol diz, o cartão e a resposta da pessoa. tudo = a janela de edição mostra todos os campos */
const MTQ={
  alvo:{pose:'guia',ops:1,t:'Sua meta',txt:()=>'Vamos traçar a sua meta! Qual nível você quer alcançar?',re:()=>[[mtImg(mtAlvo()),mtNome(mtAlvo())]]},
  lic:{pose:'cracha',ops:1,t:'Sua licença',txt:()=>'E qual é a sua licença? Ela muda o que dá para vender.',re(){const l=MT_LIC.find(x=>x[0]===S.mt.lic);return [[oi(l[3],''),l[1]]];}},
  cli:{pose:'lista',t:'Clientes',txt:()=>'Quantos clientes em dia você tem hoje? Conte também os novos deste mês.',
    card:tudo=>cz(mtImg(mtAlvo()),`Meta: ${mtNome(mtAlvo())}`,`<span data-mth="cli">${mtCabC()}</span>`,`<ul class="mt-g">${(tudo?mtV():mtDaqui()).map(p=>mtL(oi(p.ob,''),p.nome,p.o,mtSt('c'+p.k,`Clientes ${p.nome}`))).join('')}</ul><div class="mt-to"><span>Total</span>${mtBar('cli')}<b data-mtv="cli">${mtDeQ('cli')}</b></div>${mtMin(['cli'])?`<p>${mtMin(['cli']).trim()}</p>`:''}`,{cls:'mt-q'}),
    re:()=>mtV().filter(p=>S.mt['c'+p.k]).map(p=>[oi(p.ob,''),`${N(S.mt['c'+p.k])} ${p.nome}`]),nada:'Nenhum cliente ainda'},
  time:{pose:'guia',t:'Time e pontos',txt:()=>'Agora, o seu time. Quantos indicados ativos e pontos de nível você tem?',
    card:()=>cz(mtImg(mtAlvo()),`Meta: ${mtNome(mtAlvo())}`,`O que o ${mtNome(mtAlvo())} pede do seu time`,`<ul class="mt-g mt-gb">${mtPede().filter(l=>l[0]!=='cli').sort((a,b)=>(a[0]==='pts')-(b[0]==='pts')).map(l=>mtL(mtIcone(l),l[1],mtSitH(l[0]),l[0]==='pts'?mtNu('pts','Seus pontos de nível',mtPtsE()):mtSt(MT_LIN[l[0]]?MT_LIN[l[0]][0]:'ind',l[1]),mtBar(l[0]))).join('')}</ul>
      <p>Ativo é quem tem 5 clientes, ou vendeu 1 Livre ou 1 Placa no último ano. ${mtPede().some(l=>MT_LIN[l[0]])?'Linha é cada indicado direto, com todo o time dele. ':''}Sem os pontos do app, eu estimo pelos seus clientes.${mtMin(['ind','pts','g','e','d'])}</p>`,{cls:'mt-q'}),
    re(){const m=S.mt;return [m.ind&&[oi('rede',''),`${N(m.ind)} ${pl(m.ind,'indicado','indicados')}`],...['g','e','d'].map(k=>m[MT_LIN[k][0]]&&[estrelaImg(MT_LIN[k][1],''),`${N(m[MT_LIN[k][0]])} com ${NOMES[MT_LIN[k][1]]}`]),m.pts&&[oi('raio',''),`${mtC(m.pts)} pontos`]].filter(Boolean);},nada:'Ainda não tenho time'},
  mes:{pose:'lista',t:'Este mês',txt:()=>'E neste mês, o que você já vendeu? Com isso, eu vejo o seu PRO.',
    card(tudo){const L=tudo?mtV():mtDaqui();return cz(oi('escudo',''),'Este mês',`<span data-mth="mes">${mtProTx()[1]}</span>`,`<ul class="mt-g mt-gm">${L.map(p=>mtL(oi(p.ob,''),p.nome,p.k==='L'?'Empresas novas':p.k==='T'?'Portabilidades novas':'Vendas novas',mtSt('n'+p.k,`${p.nome}, vendas novas`))).join('')}${mtL(oi('cracha',''),'Licença Connect','Que você vendeu',mtSt('con','Licenças Connect vendidas'))}
      ${!mtPlus()&&(tudo||mtUsa('placas'))?mtSw('grande',oi('painel',''),'Placas ou Solar','Vendi neste mês'):''}${tudo||mtUsa('eletro')?mtSw('eletro',oi('plugue',''),'Eletroposto','Vendi, comprei ou migrei'):''}${mtSw('proPassado',oi('escudo',''),'PRO do mês passado','Bati, e ele cobre este mês')}${mtL(oi('folha',''),'Green Points','O total do mês no app',mtNu('gp','Green Points deste mês',mtGpE()))}</ul><p data-mth="mesp">${mtProTx()[2]}</p>`,{cls:'mt-q'});},
    re(){const m=S.mt;return [...mtV().filter(p=>m['n'+p.k]).map(p=>[oi(p.ob,''),`${N(m['n'+p.k])} ${p.nome}`]),m.con&&[oi('cracha',''),`${N(m.con)} ${pl(m.con,'licença','licenças')}`],m.grande&&[oi('painel',''),'Placas ou Solar'],m.eletro&&[oi('plugue',''),'Eletroposto'],m.proPassado&&[oi('escudo',''),'PRO passado']].filter(Boolean);},nada:'Nada novo ainda'},
  vence:{pose:'fala',t:'Vencimento da licença',txt:()=>'Por último, quando vence a sua licença?',
    card(){const v=S.mt.vence?mtDe(S.mt.vence):mtHoje();MTC=[v.getFullYear(),v.getMonth()];return cz(oi('calendario',''),'Sua licença',`<span data-mth="vence">${S.mt.vence?mtVence()[1]:'Toque no dia do vencimento'}</span>`,`<div class="mt-cal" id="mt-cal">${mtCal()}</div><p data-mth="vencep">${S.mt.vence?mtVence()[2]:'Com a data, eu aviso o prazo para renovar, e você não perde clientes nem indicados.'}</p>`,{cls:'mt-q mt-qv'});},
    re:()=>S.mt.vence?[[oi('calendario',''),mtDe(S.mt.vence).toLocaleDateString('pt-BR')]]:[],nada:'Não sei agora'},
  fim:{pose:'feliz',t:'Sua meta',txt(){const n=mtNome(mtAlvo()),p=mtPc();return mtFora()?`Pronto! A sua meta é o ${n}. O primeiro passo é virar licenciado.`:p>=100?`Pronto! Você já cumpre tudo para o ${n}.`:p?'Pronto! A sua meta está traçada. Veja quanto falta.':`Pronto! A sua meta é o ${n}. Agora é dar o primeiro passo.`;},card:()=>mtTopo()},
  bateu:{pose:()=>'r'+mtN(),t:'Meta batida',txt:()=>`Parabéns! Você bateu a meta e agora é ${NOMES[mtN()]}.`,card:()=>faseHTML({ob:'estrela',nivel:true,n:mtN(),tit:`Você é ${NOMES[mtN()]}`,txt:mtN()<7?`O próximo nível é o ${NOMES[mtN()+1]}. Os seus números continuam guardados, e a conta já recomeçou daqui.`:'O topo do plano é seu. Depois dele, vem o Fundador.'})}};
let MTC=[2026,11];
function mtCal(){const [y,m]=MTC,p=new Date(y,m,1),v=p.getDay(),n=new Date(y,m+1,0).getDate(),h=mtIso(mtHoje());
  return `<div class="cal"><span class="cal-t"><button type="button" data-cmes="-1" aria-label="Mês anterior">${ic('i-esq')}</button><span aria-live="polite">${mai(p.toLocaleDateString('pt-BR',{month:'long',year:'numeric'}))}</span><button type="button" data-cmes="1" aria-label="Próximo mês">${ic('i-dir')}</button></span>
    <span class="mt-sem" aria-hidden="true">${['D','S','T','Q','Q','S','S'].map(d=>`<i>${d}</i>`).join('')}</span><span class="mt-dias">${Array.from({length:42},(_,i)=>{const d=i-v+1;if(d<1||d>n)return '<i></i>';const t=mtIso(new Date(y,m,d));return `<button type="button" data-cdia="${t}" aria-pressed="${S.mt.vence===t}" ${t===h?'class="hj" aria-label="'+d+', hoje"':''}>${d}</button>`;}).join('')}</span></div>`;}

/* ----- A conversa: uma pergunta por vez, no mesmo ritmo do passo a passo ----- */
function mtTraca(){audio();clique();if(S.mq!==null&&S.te){if(S.tela!=='')vai('');return;}para();const era=S.mt;if(!era||era.ex)S.mt=mtNova();const L=mtLista(),em=S.mt.pronta?'':S.mt.em;S.mt.pronta=false;
  pausa();S.cv='';vai('',{prep(sujo){if(sujo)$('fio-in').innerHTML='';S.menor=true;mtTela(L.includes(em)?em:L[0]);},pose:null});}
async function mtTela(q){S.run++;digId++;falar(false);const tok=S.run,Q=MTQ[q];S.mq=q;S.mt.em=q;S.q=null;if(q==='alvo'&&!S.mt.alvo)S.mt.alvo=mtAlvo();if(q==='fim'){S.mt.pronta=true;S.mt.em='';mtGuarda();}
  const txt=Q.txt(),card=Q.card?Q.card():'';S.te={txt,card,ops:Q.ops?1:0};document.documentElement.style.setProperty('--nl',1);
  rumo('mt',falaHTML(txt,card));if($('fio-in').querySelector('.fala')){S.rumo.resp='';medir();}
  const abre=()=>{S.q='mt';S.ocup=false;dock();$('b-mt').focus({preventScroll:true});if(q==='fim'){guardaConv('Minha meta');festa(Math.min(7,mtAlvo()));}if(q==='bateu')setTimeout(()=>{if(tok===S.run)festa(mtN());},reduz?0:620);};
  if(await solDiz(txt,{tok,pensa:240,como:typeof Q.pose==='function'?Q.pose():Q.pose,extra:card,abre:card?abre:undefined})&&!card)abre();}
function mtOk(){if(S.ocup){pular=true;return;}const q=S.mq,Q=MTQ[q],L=mtLista();clique();if(q==='fim'||q==='bateu')return mtFim();const r=Q.re();S.q=null;
  eu(r.length?lista(r.map(x=>x[1])):Q.nada,r.length&&r.length<7?r:null);mtTela(L[L.indexOf(q)+1]);}
function mtFim(){S.mq=null;S.te=null;S.q='livre';S.rumo.alvo='livre';S.sug=sugere();MTA=S.mt.pronta&&mtFora()?'fazer':'hoje';vai('meta');}
function mtVolta(){if(S.ocup)pular=true;clique();const L=mtLista(),i=L.indexOf(S.mq);if(S.mq==='bateu')return mtFim();if(i>0){S.mt.pronta=false;$('fio-in').querySelectorAll('.resp').forEach(x=>x.remove());return mtTela(L[i-1]);}mtSai();}
/* Sair no meio guarda o que já foi respondido */
function mtSai(){audio();clique();para();if(S.mq==='fim'||S.mq==='bateu')return mtFim();S.mt.pronta=false;vai('meta');}
const mtDock=op=>`${op?mtEsc(S.mq):''}<div class="pe-linha"><button type="button" class="b-voltar" data-a="mt-volta" aria-label="${mtLista().indexOf(S.mq)>0?'Voltar para a pergunta anterior':'Voltar para a Minha meta'}">${ic('i-esq')}</button><button type="button" class="b-acao" data-a="mt-ok" id="b-mt"></button></div>`;
function marcaMt(){const m=S.mt;if(!m)return;document.querySelectorAll('[data-alvo]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.alvo===mtAlvo())));document.querySelectorAll('[data-licm]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.licm===m.lic)));
  const b=$('b-mt');if(!b)return;const h=S.ocup?`${ONDA}<span>Pular a fala</span>`:S.mq==='alvo'?`Quero ser ${mtNome(mtAlvo())} ${ic('i-dir')}`:S.mq==='fim'||S.mq==='bateu'?`Ver a minha meta ${ic('i-dir')}`:S.mq==='vence'&&!m.vence?'Não sei agora':`Continuar ${ic('i-dir')}`;if(b._h!==h){b._h=h;b.innerHTML=h;}b.classList.toggle('fl',S.ocup||S.mq==='vence'&&!m.vence);}
const mtPasso=()=>{const L=mtLista(),i=Math.max(0,L.indexOf(S.mq)),n=Math.max(1,L.length-1);return [i,n];};
function mtSegs(){const [i,n]=mtPasso();$('segs').innerHTML=Array.from({length:n},(_,k)=>`<i class="${k<i?'on':k===i?'agora':''}"></i>`).join('');$('cnt').textContent=`${Math.min(i+1,n)} / ${n}`;}
const mtFaixaT=()=>S.mq==='alvo'||mtLista()[0]===S.mq&&S.mq==='bateu'?'Minha meta':`Minha meta: ${mtNome(mtAlvo())}`;
function mtTopoCel(){const [i,n]=mtPasso();return `<small>${S.mq==='fim'||S.mq==='bateu'?'Tudo respondido':`Pergunta ${i+1} de ${n}`} · Rascunho interno</small><b>${mtFaixaT()}</b><span class="tp-s" aria-hidden="true">${Array.from({length:n},(_,k)=>`<i class="${k<i?'on':k===i?'agora':''}"></i>`).join('')}</span>`;}

/* ----- Mexer nos números: a conta se refaz na hora, no mesmo cartão ----- */
function mtMexe(k){const m=S.mt;mtGuarda();
  document.querySelectorAll('[data-mtb]').forEach(e=>{const r=RQ[mtAlvo()],x=e.dataset.mtb,p=r[x]?1-mtFalta(x,r)/r[x]:1,ok=p>=1;e.style.setProperty('--p',p.toFixed(3));if(ok&&!e.classList.contains('ok')){tom(880,.14,'triangle',.05,1320);}e.classList.toggle('ok',ok);});
  const poe=(s,f)=>document.querySelectorAll(s).forEach(e=>{const h=f(e);if(e._h!==h){e._h=h;e.innerHTML=h;}}),H={cli:mtCabC,mes:()=>mtProTx()[1],mesp:()=>mtProTx()[2],vence:()=>mtVence()[1],vencep:()=>mtVence()[2]};
  poe('[data-mtv]',e=>mtDeQ(e.dataset.mtv));poe('[data-mth]',e=>H[e.dataset.mth]());document.querySelectorAll('[data-mtsi]').forEach(e=>{const s=mtSit(e.dataset.mtsi);e.className='mt-si '+s[0];e.textContent=s[1];});
  document.querySelectorAll('.mt-nu').forEach(e=>{const v=e.dataset.mti==='pts'?mtPtsE():mtGpE();e.placeholder=v?`≈ ${N(v)}`:'0';});
  document.querySelectorAll('[data-mts]').forEach(e=>e.setAttribute('aria-checked',String(!!m[e.dataset.mts])));document.querySelectorAll(`[data-mti="${k}"]`).forEach(e=>{if(e!==document.activeElement)e.value=e.classList.contains('mt-nu')?(m[k]?N(m[k]):''):m[k];});marcaMt();}
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.mti;if(!k)return;const v=Math.min(e.target.classList.contains('mt-nu')?99999999:9999,+e.target.value.replace(/\D/g,'')||0);S.mt[k]=v;if(e.target.classList.contains('mt-nu'))e.target.value=v?N(v):'';else if(/\D|^0\d/.test(e.target.value))e.target.value=v;mtMexe(k);});
document.addEventListener('focusin',e=>{if(e.target.dataset&&e.target.dataset.mti)e.target.select();});
document.addEventListener('focusout',e=>{const k=e.target.dataset&&e.target.dataset.mti;if(k&&!e.target.classList.contains('mt-nu'))e.target.value=S.mt[k];});
document.addEventListener('keydown',e=>{const t=e.target;if(!t.closest)return;
  if(t.dataset.mti){const d=e.key==='ArrowUp'?1:e.key==='ArrowDown'?-1:0;if(d&&!t.classList.contains('mt-nu')){e.preventDefault();S.mt[t.dataset.mti]=Math.max(0,S.mt[t.dataset.mti]+d);t.value=S.mt[t.dataset.mti];mtMexe(t.dataset.mti);}else if(e.key==='Enter'){e.preventDefault();t.blur();if(janAt==='mt')fechaJan();else mtOk();}}
  if(t.dataset.mta&&/^Arrow(Left|Right)$/.test(e.key)){const i=MT_ABAS.findIndex(x=>x[0]===MTA),n=MT_ABAS.length;e.preventDefault();mtAba(MT_ABAS[(i+(e.key==='ArrowRight'?1:n-1))%n][0]);}
  if(t.dataset.cdia){const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];if(!d)return;e.preventDefault();const v=mtDe(t.dataset.cdia);v.setDate(v.getDate()+d);if(v.getMonth()!==MTC[1]){MTC=[v.getFullYear(),v.getMonth()];$('mt-cal').innerHTML=mtCal();}const b=$('mt-cal').querySelector(`[data-cdia="${mtIso(v)}"]`);if(b)b.focus();}});
function mtToca(b,a){const d=b.dataset,m=S.mt;
  if(d.mtd){const k=d.k,v=Math.max(0,Math.min(9999,m[k]+ +d.mtd));if(v===m[k])return true;m[k]=v;+d.mtd>0?clique():desliga();const i=b.parentNode.querySelector('input');i.value=v;pulo(i);mtMexe(k);return true;}
  if(d.alvo){if(S.ocup)return true;const i=+d.alvo;if(mtAlvo()!==i){m.alvo=i;troca();pose('r'+i);if(janAt==='mt')mtMexe('');}marcaMt();return true;}
  if(d.licm){if(S.ocup)return true;m.lic=d.licm;clique();mtMexe('');return true;}
  if(d.mts){m[d.mts]=!m[d.mts];m[d.mts]?clique():desliga();mtMexe('');return true;}
  if(d.cmes){const v=new Date(MTC[0],MTC[1]+ +d.cmes,1);MTC=[v.getFullYear(),v.getMonth()];clique();$('mt-cal').innerHTML=mtCal();$('mt-cal').querySelector(`[data-cmes="${d.cmes}"]`).focus();return true;}
  if(d.cdia){m.vence=m.vence===d.cdia?'':d.cdia;clique();$('mt-cal').querySelectorAll('[data-cdia]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.cdia===m.vence)));mtMexe('');return true;}
  if(d.mte){mtEdita(d.mte,b);return true;}if(d.mta){if(d.mta!==MTA){clique();mtAba(d.mta);}return true;}
  if(a==='mt-traca'){mtTraca();return true;}if(a==='mt-ver'||a==='mt-ir'){if(!mtTem()||a==='mt-ir'&&!metaPronta())mtTraca();else{MTA=a==='mt-ver'?'fazer':'hoje';audio();clique();vai('meta');}return true;}if(a==='mt-ok'){mtOk();return true;}if(a==='mt-volta'){mtVolta();return true;}
  if(a==='mt-ex'){audio();clique();S.mt=mtExemplo();MTA='hoje';mtPinta(true);S.sug=sugere();toast('Exemplo preenchido. Toque num número para mudar.');return true;}
  if(a==='mt-nova'){audio();clique();mtApaga();S.mt=null;S.mq=null;S.te=null;mtTraca();return true;}
  if(a==='mt-subi'){audio();clique();S.nivel=Math.min(7,mtAlvo());m.alvo=0;mtGuarda();para();pausa();vai('',{prep(sujo){if(sujo)$('fio-in').innerHTML='';S.menor=true;mtTela('bateu');},pose:null});return true;}
  return false;}

/* ----- A janela para atualizar um número sem refazer as perguntas ----- */
function mtEdita(q,de){const J=$('janela'),Q=MTQ[q];if(!Q||!mtTem())return;audio();clique();janFoco=null;MT0=mtPc();MTF=de?[de.dataset.mte,[...document.querySelectorAll(`[data-mte="${de.dataset.mte}"]`)].indexOf(de)]:null;janAt='mt';
  J.innerHTML=`<div class="jan mt-jan"><div class="jan-top">${ic('i-alvo')}<h2 id="jan-t">${Q.t}</h2><button type="button" class="jan-x" data-a="fecha" aria-label="Fechar">${ic('i-x')}</button></div><div class="jan-c" tabindex="-1">${Q.ops?mtEsc(q):Q.card(true)}</div><div class="mt-pe"><button type="button" class="b-acao" data-a="fecha">Pronto</button></div></div>`;
  J.hidden=false;$('mesa').inert=true;marcaMt();J.querySelector('.jan-x').focus({preventScroll:true});}
let MTF=null,MT0=0;
/* Um exemplo no meio do caminho entre o nível de hoje e o próximo */
function mtExemplo(){const m=mtNova(),n=mtN(),d=new Date();d.setDate(d.getDate()+20);Object.assign(m,{pronta:true,ex:true,proPassado:true,vence:mtIso(d)});
  if(n===1)return Object.assign(m,{cG:4,cT:2,cS:1,nG:2,nT:1,ind:3,pts:24000,gp:640});const a=RQ[n]||{cli:0,ind:0,pts:0},b=RQ[Math.min(8,n+1)],v=(k,f=.45)=>Math.round((a[k]||0)+((b[k]||0)-(a[k]||0))*f),c=Math.max(3,v('cli')+(n>=5?6:0));
  m.cT=Math.floor(c*.28);m.cS=Math.floor(c*.16);m.cG=c-m.cT-m.cS;return Object.assign(m,{nG:2,nT:1,ind:v('ind')||1,pts:Math.round(v('pts')/1000)*1000,lg:v('g'),le:v('e'),ld:v('d'),gp:n?Math.round(MT_ELITE[n]*.64/10)*10:0});}

/* ----- A página ----- */
const MT_ABAS=[['hoje','Hoje'],['fazer','O que fazer'],['meta','A meta']];let MTA='hoje';
/* O nível de hoje, a meta e o quanto falta: sempre em cima */
function mtTopo(bt=''){const n=mtN(),a=mtAlvo(),p=mtPc(),L=mtFaltas(RQ[a]),nm=mtNome(a),on=p>=100?24:Math.floor(p/100*24+.001);
  return `<div class="cartao mt-topo${p>=100?' cheio':''}" style="--c:${COR[n]};--cp:${mtCor(a)}"><span class="mt-no">${mtImg(n)}<span><small>Hoje</small><b>${mtFora()?'Do zero':NOMES[n]}</b></span></span>
    <div class="mt-me"><h2>${p>=100?`Tudo pronto para o ${nm}`:`<span class="mt-pc">${p}%</span> do caminho até o ${nm}`}</h2><div class="mt-tk" aria-hidden="true">${Array.from({length:24},(_,i)=>`<i class="${i<on?'on':''}" style="--i:${i}"></i>`).join('')}</div></div>
    <span class="mt-no al">${mtImg(a)}<span><small>Meta</small><b>${nm}</b></span></span><p>${mtFora()?'Primeiro, virar licenciado. ':''}${L.length?`${mai(mtFalTx(L))}. Vale tudo ao mesmo tempo.`:'O sistema confere tudo toda noite e muda o seu nível sozinho.'}</p>${bt}</div>`;}
const mtAbasH=()=>`<div class="mt-ab" role="tablist" aria-label="Partes da meta" style="--i:${MT_ABAS.findIndex(x=>x[0]===MTA)}">${MT_ABAS.map(([k,t])=>`<button type="button" role="tab" id="mta-${k}" data-mta="${k}" aria-controls="mt-p" aria-selected="${k===MTA}" tabindex="${k===MTA?0:-1}">${t}</button>`).join('')}</div>`;
const mtLi=(img,t,d,q,s)=>`<li><button type="button" class="mt-li" data-mte="${q}">${img}<span><b>${t}</b><small>${d}</small></span>${s===undefined?ic('i-dir'):`<i class="mt-se ${s===null?'':s?'ok':'av'}">${ic(s===null?'i-dir':s?'i-check':'i-alerta')}</i>`}</button></li>`;
const mtPara=k=>k==='cli'?'cli':'time';
function mtHojeH(){const m=S.mt,n=mtN(),R=RQ[n],L=mtPede(),nv=mtV().filter(p=>m['n'+p.k]),pr=mtV().filter(p=>m['c'+p.k]),e=!m.gp&&mtGpE();
  return `<section class="cartao cz"><div class="cz-h">${oi('rede','')}<div><small>${n?`Comparados com o mínimo do ${NOMES[n]}`:'O que você já tem'}</small><h3>Seus números hoje</h3></div></div>
    <div class="cxs mt-ts mt-tl" style="--n:${L.length>3&&L.length<6?L.length:3}">${L.map(l=>{const k=l[0],min=R&&R[k],f=mtFalta(k,R);return `<button type="button" class="cx" data-mte="${mtPara(k)}">${mtIcone(l)}<b class="gr2n">${k==='pts'&&!m.pts&&mtPts()?'≈ ':''}${mtC(mtVal(k))}</b><small>${l[1]}</small>${min?`<em class="${f?'av':'ok'}">${ic(f?'i-alerta':'i-check')}${f?`Abaixo do mínimo: ${mtC(min)}`:`Mantém o ${NOMES[n]}`}</em>`:''}</button>`;}).join('')}</div>
    ${pr.length?`<div class="mt-ch">${pr.map(p=>`<span>${oi(p.ob,'')}<b>${N(m['c'+p.k])}</b> ${p.nome}</span>`).join('')}</div>`:''}</section>
  ${mtFora()?'':`<section class="cartao cz"><div class="cz-h">${oi('calendario','')}<div><small>PRO, faixa e licença</small><h3>Este mês</h3></div></div><ul class="mt-ls">${mtLi(oi('folha',''),nv.length?juntar(nv.map(p=>`${N(m['n'+p.k])} ${p.nome}`)):'Nenhuma ainda','Vendas novas','mes')}${mtLi(oi('moedas',''),m.gp?N(m.gp):e?`≈ ${N(e)}`:'0','Green Points do mês','mes')}${mtLi(oi('escudo',''),m.proPassado?'Bateu, e ainda cobre este mês':'Não bateu','PRO do mês passado','mes')}${mtLi(oi('cracha',''),m.vence?mtVence()[1].replace('A licença ','').replace(/^./,x=>x.toUpperCase()):'Sem data ainda',mtLista().includes('lic')?`Licença ${MT_LIC.find(x=>x[0]===m.lic)[1]}`:'Vencimento da licença','vence')}</ul></section>`}
  ${n?`<p class="mt-nt">Recorrência média do ${NOMES[n]}: <b>${reais(DJ.previa[n])} por mês</b>. É informativa: não é meta nem garantia.</p>`:''}`;}
/* O que fazer: cada pedido que falta vira um passo, com o jeito de cumprir */
function mtPassosL(){const m=S.mt,n=mtN(),a=mtAlvo(),A=RQ[a],M=RQ[n],ch=(i,t)=>`<span>${i}${t}</span>`,P=[],ja=[];let novos=0;
  const rit=mtV().filter(p=>p.k!=='L').map(p=>[p,p.k==='G'?5:2]),mes=rit.reduce((s,x)=>s+x[1],0);
  mtPede().filter(l=>A[l[0]]).forEach(l=>{const k=l[0],f=mtFalta(k,A),fM=mtFalta(k,M),s={k,l,f,fM};if(!f)return ja.push(mtQ(k,A[k]));
    if(k==='cli'){let r=f;const mix=rit.map(([p,v],i)=>{const x=i===rit.length-1?r:Math.min(r,Math.round(f*v/mes));r-=x;return [p,x];}).filter(x=>x[1]),q=Math.ceil(f/mes);novos=mix.reduce((t,[p,x])=>t+x*p.pts,0);
      s.tit=`Conquiste mais ${mtQ(k,f)}`;s.ch=mix.map(([p,x])=>ch(oi(p.ob,''),`<b>${N(x)}</b> ${p.nome}`)).join('');s.d=`Um ritmo de exemplo: ${juntar(rit.map(([p,v])=>p.k==='T'?`${v} portabilidades Telecom`:`${v} ${p.nome}`))} por mês, que também batem o PRO. ${q<=1?'Dá em 1 mês':`São cerca de ${q} meses`}.`;}
    else if(k==='ind'){s.tit=`Traga mais ${mtQ(k,f)}`;s.ch=ch(oi('cracha',''),`<b>${N(f)}</b> ${pl(f,'pessoa','pessoas')} com a licença`)+ch(oi('casa',''),'<b>5</b> clientes cada uma');s.d='Também conta como ativo quem vendeu 1 Livre ou 1 Placa no último ano.';}
    else if(k==='pts'){const t=MT_TETO[n],c=Math.min(novos,Math.max(0,150000-mtPtsE()),f),r=Math.max(0,f-c),li=Math.ceil(r/t);s.tit=`Some mais ${mtQ(k,f)} de nível`;
      s.ch=(c?ch(oi('casa',''),`<b>≈ ${mtC(c)}</b> dos clientes novos`):'')+(r?ch(oi('rede',''),`<b>${N(li)}</b> ${pl(li,'linha','linhas')} do time no teto de ${mtC(t)}`):'');s.d=r?`Cada linha do time conta até ${N(t)} pontos para você. Os seus próprios clientes contam até 150.000.`:'Os clientes novos do primeiro passo já cobrem estes pontos.';}
    else{const v=MT_LIN[k][1],r=RQ[v];s.tit=`Tenha mais ${mtQ(k,f)}`;s.ch=ch(estrelaImg(v,''),`<b>${N(f)}</b> ${pl(f,'pessoa','pessoas')} no ${NOMES[v]}, ${pl(f,'numa linha','cada uma numa linha')}`);s.d=`Para o ${NOMES[v]}, cada pessoa precisa de ${r.cli} clientes, ${r.ind} indicados ativos e ${mtC(r.pts)} pontos${r.g?`, além de ${r.g} linhas com Gestor`:''}.`;}
    P.push(s);});return {P,ja};}
function mtFazerH(){const n=mtN(),a=mtAlvo(),nm=mtNome(a),{P,ja}=mtPassosL(),fM=n?mtFaltas(RQ[n]):[],fo=mtFora(),T=P.length+(fo?1:0);let i=0;
  const num=()=>`<span class="mt-n" aria-hidden="true">${++i}</span>`,pro=mtProTx();
  return `${fM.length?`<div class="cz"><div class="res ruim">${ic('i-alerta')}<span>Para continuar ${NOMES[n]}, ${mtFalTx(fM)}. O nível é recalculado toda noite e pode cair.</span></div></div>`:''}
  ${T?`<p class="mt-ld">Para chegar ao <b>${nm}</b>, ${T===1?'falta <b>1 passo</b>':`faltam <b>${T} passos</b>`}. Vale tudo ao mesmo tempo.</p>`:`<section class="cartao cz so"><div class="cz-h">${oi('trofeu','')}<div><small>Meta batida</small><h3>Você já cumpre tudo para o ${nm}</h3></div></div></section>`}
  <ol class="mt-ps">${fo?`<li class="cartao cz">${num()}<div class="cz-h">${oi('cracha','')}<div><h3>Vire licenciado</h3><small>Com a licença, você já pode vender e montar o time.</small></div><button type="button" class="b-peq" data-et="licenca">Ver a etapa</button></div></li>`:''}
  ${P.map(s=>`<li class="cartao cz">${num()}<div class="cz-h">${mtIcone(s.l)}<div><h3>${s.tit}</h3><small>${mtDeQ(s.k)} no ${nm}${s.fM?`. Para continuar ${NOMES[n]}, ${pl(s.fM,'falta','faltam')} ${mtC(s.fM)}`:''}</small></div>${fo?'':`<button type="button" class="b-peq vz" data-mte="${mtPara(s.k)}">Atualizar<span class="sr"> ${s.l[1]}</span></button>`}</div>${mtBar(s.k)}<div class="mt-ch">${s.ch}</div><p>${s.d}</p></li>`).join('')}</ol>
  ${ja.length&&P.length?`<p class="mt-ja">${ic('i-check')}<span>Você já tem ${juntar(ja)}.</span></p>`:''}
  ${fo?'':`<section class="cartao cz"><div class="cz-h">${oi('calendario','')}<div><small>Além da meta</small><h3>Para fazer neste mês</h3></div></div><ul class="mt-ls um">${mtLi(oi('escudo',''),pro[1],pro[2],'mes',pro[0])}${(e=>mtLi(oi('folha',''),e[1],e[2],'mes',e[0]))(mtElite())}${(v=>mtLi(oi('cracha',''),v[1],v[2],'vence',v[0]))(mtVence())}</ul>
    <details class="mt-de"><summary>Ver os ${mtPlus()?'três':'quatro'} PRO${ic('i-dir')}</summary><ul class="lin">${mtPro().rows.map(([k,ob,ok,d])=>`<li>${oi(ob,'')}<span><b>PRO ${k}</b><small>${ok?'Batido neste mês.':d}</small></span><em class="${ok?'':'m'}">${ok?'Batido':'Falta'}</em></li>`).join('')}</ul><p>${mtPlus()?'':'O Energia cobre o Green. '}O Telecom cobre o Telecom, o Seguros cobre o Seguros, e o 360 cobre ${mtPlus()?'':'o Green e '}o Telecom.</p></details></section>`}`;}
function mtMetaH(){const a=mtAlvo(),A=RQ[a],nm=mtNome(a),v=a<8?DJ.nv[a-1]:null,L=MT_L.filter(l=>A[l[0]]);
  return `<section class="cartao mt-he" style="--c:${mtCor(a)}">${mtImg(a)}<div><small>${a<8?`Nível ${a} de 7`:'Depois do Embaixador'}</small><h3>${nm}</h3>${v?`<b>${reais(DJ.previa[a])} <em>por mês, em média</em></b><p>Recorrência média do Plano de Negócios. É informativa: não é meta nem garantia.</p>`:'<p>O Fundador também pode ser dado como título honorário.</p>'}</div></section>
  <section class="cartao cz"><div class="cz-h">${oi('estrela','t0')}<div><small>Tudo ao mesmo tempo</small><h3>O que o ${nm} pede</h3></div></div><div class="cxs mt-ts mt-tl" style="--n:${L.length>3&&L.length<6?L.length:3}">${L.map(l=>{const k=l[0],f=mtFalta(k,A),t=A[k]-f;return `<button type="button" class="cx" data-mte="${mtPara(k)}">${mtIcone(l)}<b class="gr2n">${mtC(A[k])}</b><small>${l[1]}</small>${mtBar(k).replace(/<s .*?<\/s>/,'')}<em class="${f?'':'ok'}">${f?`Você tem ${mtC(MT_LIN[k]?t:mtVal(k))}`:`${ic('i-check')}Você já tem`}</em></button>`;}).join('')}</div></section>
  ${v?`<section class="cartao cz"><div class="cz-h">${oi('presente','')}<div><small>Quando você chegar</small><h3>O que o ${nm} libera</h3></div></div><div class="cxs mt-ts" style="--n:4">${[['rede',v[3],'pontos de teto por linha'],['folha',v[4],'Green Points para a Elite'],['moedas',v[5]+'%','royalties do Green na Base'],['trofeu',v[6]+'%','royalties do Green na Elite']].map(([o,x,t])=>`<div class="cx">${oi(o,'')}<b class="gr2n">${x}</b><small>${t}</small></div>`).join('')}</div></section>`:''}
  <div class="mt-fi"><button type="button" class="b-acao fl" data-jan="niveis">Ver todos os níveis</button></div>`;}
const mtPainel=()=>MTA==='hoje'?mtHojeH():MTA==='fazer'?mtFazerH():mtMetaH();
/* Antes de traçar: o convite, com o que a pessoa vai receber */
const mtVazia=()=>{const n=mtN(),em=S.mt&&!S.mt.pronta&&S.mt.em&&S.mt.em!=='alvo';return `<section class="cartao mt-va" style="--c:${COR[n]};--cp:${mtCor(Math.min(8,n+1))}"><div class="mt-vt" aria-hidden="true">${mtImg(n)}<i></i>${mtImg(Math.min(8,n+1))}</div>
  <h2>${em?'A sua meta está quase pronta':'Escolha aonde quer chegar'}</h2><p>${em?'Eu guardei o que você já respondeu. Continue de onde parou.':mtFora()?'Diga o nível que você quer alcançar, e eu mostro o caminho desde o começo.':'Conte como você está hoje, e eu mostro quanto falta e o que fazer primeiro. São poucas perguntas.'}</p>
  <div class="mt-vb"><button type="button" class="b-acao" data-a="mt-traca">${em?'Continuar a minha meta':'Traçar a minha meta'} ${ic('i-dir')}</button>${em||mtFora()?'':'<button type="button" class="b-acao fl" data-a="mt-ex">Ver um exemplo</button>'}</div></section>
  <div class="mcs mt-vc" style="--n:3">${[['rede','Hoje','Os seus clientes, o time, os pontos e se o seu nível está seguro.'],['lampada','O que fazer','O que falta vira uma lista de passos, com um ritmo por mês.'],['trofeu','A meta','O que o nível pede e o que ele libera quando você chega.']].map(([o,t,d],i)=>`<div class="mc" style="--i:${i+1}">${oi(o,'')}<div><b>${t}</b><small>${d}</small></div></div>`).join('')}</div>`;};
PAG.meta={pose:()=>mtTem()?mtPc()>=100?'feliz':'r'+mtN():'guia',h(){if(!mtTem())return cab('Minha meta','Trace a sua meta com a Sol e acompanhe quanto falta para chegar nela.')+mtVazia();const p=mtPc(),a=mtAlvo();
  return cab('Minha meta',S.mt.ex?'Estes números são só um exemplo. Toque num deles para ver a conta mudar.':'Toque num número para atualizar. A conta se refaz na hora.',S.mt.ex?'<button type="button" class="b-peq" data-a="mt-nova">Traçar a minha</button>':mtN()<6?'<button type="button" class="b-peq" data-mte="alvo">Trocar a meta</button>':'')
    +mtTopo(p>=100&&a<=7&&!mtFora()?`<div class="mt-su"><button type="button" class="b-vende" data-a="mt-subi"><span>Já sou ${NOMES[a]}</span></button></div>`:'')+mtAbasH()+`<div class="mt-p" id="mt-p" role="tabpanel" aria-labelledby="mta-${MTA}">${mtPainel()}</div><p class="mt-nt">Simulação com as regras de dezembro de 2026. Os números oficiais são os do sistema, que confere tudo toda noite. Não é promessa de ganho.</p>`;}};
function mtPinta(nova){if(S.tela!=='meta')return;const P=$('pagina'),y=P.scrollTop;$('pg-in').className='fio-in pg'+(nova?' nova':'');$('pg-in').innerHTML=PAG.meta.h();P.scrollTop=nova?0:y;corte();}
function mtAba(k){MTA=k;const A=document.querySelector('.mt-ab');A.style.setProperty('--i',MT_ABAS.findIndex(x=>x[0]===k));A.querySelectorAll('button').forEach(b=>{const on=b.dataset.mta===k;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;if(on)b.focus({preventScroll:true});});
  const p=$('mt-p');p.setAttribute('aria-labelledby','mta-'+k);p.classList.remove('entra');p.innerHTML=mtPainel();void p.offsetWidth;p.classList.add('entra');const P=$('pagina'),y=A.offsetTop-14;if(P.scrollTop>y)P.scrollTop=y;corte();}
/* Fechou a janela: a página mostra a conta nova, e o foco volta para onde estava */
function mtFechou(){const antes=MT0;mtPinta();pose(PAG.meta.pose());const p=mtPc();if(p!==antes){const e=$('pg-in').querySelector('.mt-pc');if(e)pulo(e);if(p>=100&&antes<100)festa(Math.min(7,mtAlvo()));}
  if(MTF){const b=document.querySelectorAll(`[data-mte="${MTF[0]}"]`)[MTF[1]];if(b)b.focus({preventScroll:true});MTF=null;}}

/* ----- No início e na conversa ----- */
function mtCartao(){const n=mtN(),px=Math.min(7,n+1),fo=mtFora();
  if(metaPronta()){const a=mtAlvo(),p=mtPc(),L=mtFaltas(RQ[a]),q=L[0];return `<article class="ca mt-ca"><button type="button" class="ca-t" data-jan="meta">${mtImg(a)}<span><b>Minha meta: ${mtNome(a)}</b><small>${p>=100?'Tudo pronto':`${p}% do caminho`}</small></span>${ic('i-dir')}</button>
    <div class="ca-b"><div class="ca-seg" aria-hidden="true">${Array.from({length:12},(_,i)=>`<i style="--p:${Math.max(0,Math.min(1,p/100*12-i)).toFixed(2)}"></i>`).join('')}</div><div class="ca-p"><span><small>${q?'O que falta primeiro':'Meta batida'}</small><b>${q?mai(mtQ(q[0],q[1])):'Você cumpre todos os pedidos'}</b></span><button type="button" class="b-peq" data-a="mt-ver">Ver</button></div></div></article>`;}
  const req=fo?['Virar licenciado',...REQ[px]]:REQ[px],em=S.mt&&S.mt.em&&S.mt.em!=='alvo';
  return `<article class="ca mt-ca"><button type="button" class="ca-t" data-jan="meta">${estrelaImg(px,'')}<span><b>${n<7?`Para chegar ao ${NOMES[px]}`:'Para continuar Embaixador'}</b><small>${em?'A sua meta está pela metade':'Veja quanto falta para você'}</small></span><em>${em?'Continuar':'Traçar'}</em>${ic('i-dir')}</button>
    <div class="ca-b"><ul class="ca-r">${req.map(x=>`<li>${forteN(x)}</li>`).join('')}</ul></div></article>`;}
const rMeta=()=>{const p=mtPc(),a=mtAlvo(),n=mtNome(a);return {t:p>=100?`Você já cumpre tudo para o ${n}!`:`Você já fez ${p}% do caminho até o ${n}.`,card:mtTopo(),sug:['mt','Como bato o PRO?','O que é indicado ativo?'],pose:p>=100?'feliz':'r'+mtN()};};
const rMetaAte=a=>{const r=RQ[a],n=NOMES[a];return {t:mtFaltas(r).length?`Pelo que você me contou, é isto que falta para o ${n}.`:`Pelo que você me contou, você já cumpre tudo para o ${n}.`,card:cartaoLista(n,MT_L.filter(l=>r[l[0]]).map(l=>{const f=mtFalta(l[0],r),t=MT_LIN[l[0]]?r[l[0]]-f:mtVal(l[0]);return `${l[1]}: ${mtC(t)} de ${mtC(r[l[0]])}. ${f?`${pl(f,'Falta','Faltam')} ${mtC(f)}.`:'Já basta.'}`;}),{img:estrelaImg(a,''),k:'O que você tem e o que falta',x:['Tudo precisa valer ao mesmo tempo. Para mudar os números, abra a Minha meta.']}),sug:['mt','O que é indicado ativo?',a<7?`O que o ${NOMES[a+1]} pede?`:'Como bato o PRO?'],pose:'r'+a};};
/* "Quero traçar minha meta", "como está a minha meta", "quanto falta para mim" */
function rMinha(l){l=l.replace(/[!?.,;)(]+/g,' ').replace(/\s+/g,' ').trim();const meta=/\bmetas?\b/.test(l)&&!/\b(do|deste|desse|neste|nesse|este|esse) mes\b|mensa|\bpro\b/.test(l)&&(/\bminhas?\b|\b(trac|mont|cri|defin|mud|troc|acompanh|verific|confer|atualiz|simul|calcul)\w*/.test(l)||/^(a |ver |abrir )*metas?$/.test(l)),eu=/\bfalta\w* para (mim|eu)\b|\bmeu progresso\b|^como (eu )?(estou|to|ando)( indo)?$|\bestou (perto|longe)\b/.test(l);
  if(!meta&&!eu)return null;return metaPronta()?rMeta():{t:'Ainda não traçamos a sua meta. São poucas perguntas, e eu faço as contas.',sug:['mt',...sugere()],pose:'guia'};}
