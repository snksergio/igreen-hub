const $=id=>document.getElementById(id);
const reduz=matchMedia('(prefers-reduced-motion: reduce)').matches;
const espera=t=>new Promise(r=>setTimeout(r,reduz?0:t));
const ic=(n,c='ic')=>`<svg class="${c}" aria-hidden="true"><use href="#${n}"/></svg>`;
const oi=(k,c='o3')=>`<img class="${c}" src="${O3[k]}" alt="">`;

/* ===== Conteúdo ===== */
const NOMES=['Sem nível','Sênior','Gestor','Executivo','Diretor','Acionista','Royal','Embaixador'];
const PEDE=['Ainda não cheguei ao Sênior','5 clientes · 2 indicados ativos','10 clientes · 5 indicados ativos','20 clientes · 7 indicados ativos','40 clientes · 10 indicados ativos','80 clientes · 15 indicados ativos','Ser Acionista · 5 linhas com Diretor','Ser Acionista · 12 linhas com Diretor'];
const ROUPA=['de moletom cinza','de blazer verde com broche de estrela','de blazer mostarda','de terno azul-marinho','de terno cinza-grafite','de terno preto com detalhes dourados','de blazer de veludo verde-esmeralda','de traje de gala, com faixa e medalha'];
const PRIM=[{k:'fora',ob:'chat',pose:'acena',nome:'Sim, quero conhecer',o:'Ainda não sou licenciado'},{k:'prim',ob:'capelo',pose:'guia',nome:'Sim, sou licenciado novo',o:'Estou começando agora'},{k:'conh',ob:'cracha',pose:'cracha',nome:'Não, já conheço o plano',o:'Quero ir direto ao ponto'}];
/* v é o valor de exemplo por mês, o mesmo do passo a passo. Sem v, o valor depende do contrato e só aparece a porcentagem. */
const PR=[
  {k:'green',cl:1,nome:'Green',o:'Conta de luz com desconto',v:14,regra:'4% da conta de R$ 350',ob:'lampada'},
  {k:'telecom',cl:1,nome:'Telecom',o:'Linha de celular',v:7,regra:'R$ 7 por linha paga',ob:'celular'},
  {k:'seguros',cl:1,nome:'Seguros',o:'Seguro auto e outros',v:15,regra:'5% da parcela de R$ 300',ob:'escudo'},
  {k:'livre',cl:1,nome:'Livre',o:'Energia para empresas',regra:'No fechamento e depois até 2% ao mês',faixa:'até 2% ao mês',varia:'com o contrato',ob:'raio'},
  {k:'placas',nome:'Placas',o:'Energia solar no telhado',regra:'Até 10% do projeto, uma vez',faixa:'',varia:'com o projeto',ob:'painel'},
  {k:'eletro',nome:'Eletroposto',o:'Recarga de carro elétrico',regra:'10% do contrato e 2% de cada recarga',faixa:'2% de cada recarga',varia:'com o posto',ob:'plugue'}];
const COR=['#A1A1AA','#BDDD8C','#FED687','#8BB2D5','#A8B2B1','#FEE987','#56B577','#66AA76'];
const REQ=[[],['5 clientes','2 indicados ativos','10 mil pontos de nível'],['10 clientes','5 indicados ativos','50 mil pontos de nível'],['20 clientes','7 indicados ativos','150 mil pontos de nível','2 linhas com Gestor'],
  ['40 clientes','10 indicados ativos','500 mil pontos de nível','2 linhas com Gestor e 2 com Executivo'],['80 clientes','15 indicados ativos','1 milhão de pontos de nível','4 linhas com Gestor e 4 com Executivo'],['Ser Acionista','5 linhas com Diretor'],['Ser Acionista','12 linhas com Diretor']];
const reais=v=>'R$ '+v.toLocaleString('pt-BR');
const ALT={fala:'A Sol, de óculos e blazer verde, olhando para você.',acena:'A Sol acenando para você.',pensa:'A Sol pensando, com a mão no queixo.',feliz:'A Sol sorrindo de olhos fechados.',
  guia:'A Sol segurando um mapa aberto, pronta para te guiar.',cracha:'A Sol de crachá, fazendo sinal de positivo.',lista:'A Sol anotando numa prancheta.',
  green:'A Sol segurando uma lâmpada verde acesa.',telecom:'A Sol falando ao celular.',seguros:'A Sol mostrando a chave de um carro.',livre:'A Sol segurando a maquete de um prédio.',placas:'A Sol segurando uma placa solar.',eletro:'A Sol segurando o carregador de carro elétrico.'};
ROUPA.forEach((r,i)=>ALT['r'+i]=`A Sol ${r}.`);
const OLA=['Oi, boas-vindas! Eu sou a Sol, a sua agente pessoal.','Vou te ajudar a entender as metas de um licenciado, desde o começo.','Antes, quero te conhecer, para te orientar melhor. São só três perguntas. Vamos começar?'];
const falaNivel=i=>i===0?'Todo mundo começa daqui. O primeiro degrau é o Sênior.':i===7?'Embaixador, o topo do plano. Que orgulho!':i>=5?`${NOMES[i]}! Você já está bem alto. O próximo é o ${NOMES[i+1]}.`:`${NOMES[i]}. O próximo degrau é o ${NOMES[i+1]}.`;
const lista=a=>a.length<2?(a[0]||''):a.slice(0,-1).join(', ')+' e '+a.at(-1);
const estrelaImg=(i,c)=>`<img class="${c} t${i-1}" src="${O3.estrela}" alt="">`;

/* ===== Som: bipes curtos, como em jogo ===== */
let AC=null;
function audio(){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();}catch(e){AC=null;}}
function tom(f,d,tipo,vol,f2){if(!S.som||!AC||AC.state!=='running')return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();
  o.type=tipo;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.03);}
const bipe=()=>tom(560+Math.random()*160,.05,'triangle',.07);
const clique=()=>tom(700,.07,'sine',.07,1050);
const desliga=()=>tom(520,.08,'sine',.05,380);
const troca=()=>tom(880,.09,'sine',.05,1320);
const fanfarra=()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tom(f,.16,'triangle',.06),i*110));

/* ===== A Sol: cada momento tem uma imagem, com as bocas e a piscada dela =====
   ART.bocas[pose] = [fechada, meio aberta, aberta]; vazio quer dizer que a própria imagem já está assim. */
let poseAt='fala',cam=0,poseT=null,poseId=0;
function veste(L,n){const [base,...pt]=L.children,B=ART.bocas[n]||[],lista=[...B.slice(0,3),ART.olhos[n]];L._n=n;L.dataset.b='';L.classList.remove('pisca');
  if(base.getAttribute('src')!==ART.poses[n])base.src=ART.poses[n];
  pt.forEach((e,k)=>{if(lista[k]){if(e.getAttribute('src')!==lista[k])e.src=lista[k];}else e.removeAttribute('src');});
  return Promise.all([base,...pt].filter(e=>e.getAttribute('src')&&e.decode).map(e=>e.decode().catch(()=>{})));}
function pose(n,ms){clearTimeout(poseT);if(!ART.poses[n])n='fala';
  const f=$('sol');f.setAttribute('aria-label',ALT[n]||ALT.fala);
  if(n!==poseAt){const id=++poseId;poseAt=n;
    const a=$('cam'+(cam^1));
    veste(a,n).then(()=>{if(id!==poseId)return;const b=$('cam'+cam);cam^=1;a.style.zIndex=3;b.style.zIndex=2;a.classList.add('on');
      setTimeout(()=>{if(id===poseId){b.classList.remove('on');b.dataset.b='';}},reduz?0:70);
      if(!reduz){f.classList.remove('troca');void f.offsetWidth;f.classList.add('troca');}});}
  if(ms)poseT=setTimeout(()=>pose('fala'),ms);}

/* A boca acompanha as letras: a, e, o abrem; i, u abrem pouco; as consoantes fecham */
let falando=false,bocaK=0,bocaT=0;
function forma(k){const L=$('cam'+cam),B=ART.bocas[L._n];bocaK=k;L.dataset.b=B&&B[k]?k:'';}
function falar(on){falando=on;$('sol').classList.toggle('falando',on&&!reduz);
  if(!on){bocaK=0;document.querySelectorAll('.camada').forEach(L=>L.dataset.b='');}}
function lingua(c){const agora=performance.now();if(agora-bocaT<82)return;const l=c.normalize('NFD')[0].toLowerCase();
  const k='aeo'.includes(l)?2:'iu'.includes(l)?1:/[a-z\d]/.test(l)?(bocaK?0:1):0;
  if(k!==bocaK||k===0){bocaT=agora;forma(k);}}
(function piscar(){setTimeout(()=>{if(!reduz){const L=$('cam'+cam);if(ART.olhos[L._n]){L.classList.add('pisca');setTimeout(()=>L.classList.remove('pisca'),120);}}piscar();},2400+Math.random()*3600);})();

/* Cada palavra acende quando a Sol chega nela. As quebras de linha são medidas antes: a palavra já nasce no lugar certo,
   e a linha seguinte só abre espaço quando a fala chega nela, empurrando a anterior para cima. */
let pular=false,digId=0;
/* A voz: cada letra dá um impulso (vogal forte, consoante média), e o anel, a onda e o fundo leem o mesmo nível */
const VOZ={alvo:0,nivel:0,fala:0};
const palavras=txt=>txt.replace(/<b>(.*?)<\/b>/g,(m,x)=>x.split(' ').map(w=>`<b>${w}</b>`).join(' ')).split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');
function linhas(tp){const g=[];let y=null;for(const w of tp.querySelectorAll('.w')){const a=w.offsetTop;if(y===null||Math.abs(a-y)>4){g.push([]);y=a;}g.at(-1).push(w);}
  tp.replaceChildren(...g.flatMap(l=>{const s=document.createElement('span');s.className='ln';l.forEach((w,i)=>{if(i)s.append(' ');s.append(w);});return [s,' '];}));}
function digita(el,txt){const id=++digId,ws=[...el.querySelectorAll('.w')];return new Promise(res=>{
  const fim=()=>{el.querySelectorAll('.ln').forEach(l=>l.classList.add('on'));ws.forEach(w=>w.classList.add('on'));if(id===digId)falar(false);res();};
  if(reduz){fim();return;}
  let i=0,n=0;pular=false;falar(true);
  const passo=()=>{if(id!==digId||pular||i>=txt.length){fim();return;}
    let quebra=0;if(i===0||txt[i-1]===' '){const w=ws[n++],l=w.parentNode;if(!l.classList.contains('on')){l.classList.add('on');if(n>1)quebra=130;}w.classList.add('on');}
    const c=txt[i++];if(/[\p{L}\d]/u.test(c))VOZ.alvo=/[aeoáéíóúâêôãõà]/i.test(c)?1:.6;if(/[\p{L}\d]/u.test(c)&&i%2===0)bipe();
    if(/[.!?,:;]/.test(c)){forma(0);bocaT=0;}else if(c!==' ')lingua(c);
    setTimeout(passo,quebra+(/[.!?]/.test(c)?250:/[,:;]/.test(c)?140:31)*(S.et||S.mq?.58:1));};
  passo();});}

/* ===== Estado ===== */
let S=null,HIST=[];
const novo=()=>({tela:'',livre:false,vistas:[],conv:[],cv:'',sug:[],et:null,tl:0,tls:{},mx:{},te:null,mt:null,mq:null,lic:null,venda:'green',pausa:null,rumo:{alvo:'inicio',resp:'',fala:''},dita:'',comResp:false,menor:false,fase:'inicio',q:null,ocup:false,passo:0,prim:null,sel:null,prods:[],nada:false,auto:false,nivel:-1,qt:1,run:(S?S.run:0)+1,som:S?S.som:true});
S=novo();

function arte(){const L=$('cam0');ART.poses.fala=$('sol-base').getAttribute('src');
  const pos=(c,b)=>document.querySelectorAll(c).forEach(e=>{e.style.left=b[0]+'%';e.style.top=b[1]+'%';e.style.width=b[2]+'%';e.style.height=b[3]+'%';});
  ['.b0','.b1','.b2'].forEach(c=>pos(c,ART.bb));pos('.olhos',ART.bo);veste(L,'fala');}
function segs(){const n=Math.min(S.passo,3),agora=['prim','prods','nivel'].indexOf(S.q);
  $('segs').innerHTML=[0,1,2].map(i=>`<i class="${i<n?'on':i===agora?'agora':''}"></i>`).join('');$('cnt').textContent=`${n} / 3`;}
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2800);}
/* Se o conteúdo não couber, a lista rola; a fala continua no alto, no mesmo lugar */
let fundo=0;
function corte(){for(const f of [$('fio'),$('pagina')]){f.classList.toggle('subiu',f.scrollTop>6);f.classList.toggle('corta',f.scrollHeight-f.clientHeight-f.scrollTop>8);}}

/* Onde a Sol fica. Ela fica no alto e o texto fica embaixo, junto da moldura; depois da primeira fala, ela diminui um pouco.
   Quando as opções ou o cartão entram, tudo sobe junto, num movimento só. Enquanto ela fala, só o texto se mexe. */
function mede(id,html,gd){const e=$(id);e.classList.toggle('gd',!!gd);e.innerHTML=html.replace(/ id="[^"]*"/g,'');const h=e.offsetHeight;e.innerHTML='';return h;}
const naAbertura=()=>['inicio','ola','pronto'].includes(S.fase);
function rumo(alvo,fala){const p=$('fio-in').querySelector('.resp');S.rumo={alvo,resp:p?p.outerHTML.replace(' sai',''):'',fala};S.ocup=true;faixa();medir();}
const DUAS='<div class="it fala atual"><div class="dobra"><p>A<br>A</p></div></div>';
function medir(){const M=$('mesa'),mob=innerWidth<=720,casa=S.fase==='inicio',lar=S.tela==='inicio',pag=!!S.tela&&!lar,aberto=S.fase==='painel'&&!S.ocup,ru=naAbertura()?{alvo:'inicio',resp:'',fala:CASA}:S.rumo,R=document.documentElement.style;
  const alvoCx=()=>{$('caixa').style.height=$('dock-in').offsetHeight+'px';};if(pag){alvoCx();$('atalhos').style.height='0px';$('atalhos').style.opacity=0;$('atalhos').inert=true;return corte();}
  const cs=getComputedStyle(document.documentElement),extra=parseFloat(cs.getPropertyValue('--ct'))+parseFloat(cs.getPropertyValue('--cp'))+parseFloat(getComputedStyle($('dock')).paddingBottom)+$('abas').offsetHeight,at=mob?0:mede('md-a',ATALHOS);let atH=casa?at:0;
  const alt=M.clientHeight-parseFloat(getComputedStyle(M).paddingTop)-extra,dk=mede('md-d',dockHTML('inicio'));
  /* a tela inicial dá o tamanho cheio; na conversa ela fica 14% menor, e só encolhe mais se o conteúdo precisar */
  const txCasa=mede('md-f',CASA),base=Math.max(96,Math.min(alt-dk-at-txCasa,mob?290:Math.max(300,Math.min(520,innerHeight*.42)))),
    conv=Math.max(Math.min(base,270),base*.86),cabe=(l,x,m)=>Math.max(96,Math.min(l-x,m));
  let livre,tx,h,k,sem=false;
  if(lar){atH=TEC?0:mede('md-a',larHTML());livre=alt-mede('md-d',dockHTML('livre'))-atH;tx=mede('md-f',larTopo());h=Math.max(76,Math.min(livre-tx-4,mob?250:Math.max(150,Math.min(300,innerHeight*.235))));k=.52;const vao=livre-tx-h,gap=mob?14:30;if(vao>gap*2){const sobe=Math.round((vao-gap)*.46);atH+=sobe;livre-=sobe;k=(livre-tx-h-gap)/(livre-tx-h);}}
  /* no passo a passo, a Sol já vai para o lugar final no começo da tela: depois, só o texto e o cartão se mexem */
  else if((S.et||S.mq)&&S.te){const V=[S.te.txt,...(S.te.vars||[]),...(S.te.depois?[S.te.depois]:[])],alt2=rs=>Math.max(...V.map(v=>mede('md-f',rs+falaHTML(v,S.te.card))));{const um=mede('md-f',falaHTML('a')),lh=parseFloat(getComputedStyle($('fio-in')).getPropertyValue('--fg'))*1.28;R.setProperty('--nl',Math.max(1,Math.round((Math.max(...V.map(v=>mede('md-f',falaHTML(v))))-um)/lh)+1));}livre=alt-mede('md-d',psDock(!!S.te.ops));tx=alt2(ru.resp);sem=!!ru.resp&&livre-tx<(mob?120:170);if(sem)tx=alt2('');h=Math.max(innerHeight<=480?56:mob&&innerHeight<700?68:96,Math.min(livre-tx,conv));k=.5;}
  else if(casa){livre=alt-dk-at;tx=txCasa;h=base;k=.6;}
  else if(aberto){const rs=$('fio-in').querySelector('.resp')?ru.resp:'';livre=alt-mede('md-d',dockHTML(ru.alvo));tx=mede('md-f',rs+ru.fala);sem=!!rs&&livre-tx<(mob?110:150);if(sem)tx=mede('md-f',ru.fala);h=cabe(livre,tx,conv);k=ru.fala.includes('class="extra"')?.5:.36;}
  else{const m=S.menor?conv:base;livre=alt-dk;k=.5;tx=ru.resp?mede('md-f',ru.resp+DUAS):mede('md-f',DUAS,true);h=cabe(livre,tx,m);
    const real=S.dita?mede('md-f',(S.comResp?ru.resp:'')+falaHTML(S.dita)):0;if(real>tx+(livre-h-tx)*.5){tx=real;h=cabe(livre,tx,m);}}
  const b=$('fio-in').querySelector('.resp');if(b)b.classList.toggle('sai',sem);
  alvoCx();$('atalhos').style.height=atH+'px';$('atalhos').style.opacity=atH?1:0;$('atalhos').inert=!atH;
  R.setProperty('--sol-h',Math.round(h)+'px');R.setProperty('--sol-mt',Math.round(Math.max(0,livre-h-tx)*k)+'px');
  $('app').toggleAttribute('data-oc',S.ocup||naAbertura());fundo=Math.max(0,Math.round(tx+h-livre));corte();}
const ATALHOS=$('atalhos-in').innerHTML;

/* ===== Falas ===== */
/* A fala que sai continua subindo e se apaga, enquanto a nova nasce embaixo */
function troca2(sai){const F=$('fio-in');if(!sai.length)return;
  if(!reduz){const g=F.cloneNode(false);g.removeAttribute('id');g.removeAttribute('aria-live');g.style.setProperty('--fg',getComputedStyle(F).getPropertyValue('--fg'));g.className='fio-in vai';g.setAttribute('aria-hidden','true');g.style.top=-$('fio').scrollTop+'px';
    [...F.children].forEach(x=>{const c=x.cloneNode(true);c.classList.remove('nova','atual');if(!sai.includes(x))c.style.visibility='hidden';g.appendChild(c);});F.parentNode.appendChild(g);setTimeout(()=>g.remove(),520);}
  sai.forEach(x=>x.remove());$('fio').scrollTop=0;}
function poe(cls,html){const d=document.createElement('div');d.className='it nova '+cls;d.innerHTML=`<div class="dobra">${html}</div>`;$('fio-in').appendChild(d);return d;}
/* O mesmo HTML da fala pronta, para medir antes */
const falaHTML=(txt,extra)=>`<div class="it fala atual"><div class="dobra"><p>${palavras(txt)}</p>${extra?`<div class="extra">${extra}</div>`:''}</div></div>`;
async function solDiz(txt,o){const {tok,extra,pensa=420,antes,como,abre}=o,F=$('fio-in'),velha=F.querySelector('.fala');S.ocup=true;S.dita=txt;S.comResp=!!F.querySelector('.resp')&&!velha;dock();medir();
  troca2([...F.querySelectorAll('.casa')]);if(antes)pose(antes);await espera(Math.max(pensa,240));if(tok!==S.run)return false;if(como)pose(como);
  /* a fala anterior espera a próxima chegar e sobe com ela; se havia uma resposta sua, ela sobe junto */
  if(velha)troca2([...F.children]);
  const d=poe('fala atual',`<p><span class="sr">${liso(txt)}</span><span class="tp" aria-hidden="true">${palavras(txt)}</span></p>`);
  linhas(d.querySelector('.tp'));await espera(40);if(tok!==S.run)return false;
  await digita(d.querySelector('.tp'),liso(txt));if(tok!==S.run)return false;
  if(extra){if(abre)await espera(160);if(tok!==S.run)return false;const x=document.createElement('div');x.className='extra';x.innerHTML=extra;const anda=abre&&!reduz;if(anda)x.style.cssText='height:0;overflow:hidden';d.firstChild.appendChild(x);
    /* o cartão cresce de baixo para cima, na mesma curva em que a Sol sobe: ele empurra a fala, e ela nunca fica sozinha no alto */
    if(abre){abre();if(anda){const H=x.scrollHeight;void x.offsetHeight;x.style.transition='height .7s var(--ease)';x.style.height=H+'px';setTimeout(()=>{x.style.cssText='';corte();},740);}return true;}}
  await espera(260);return tok===S.run;}
/* No balão, cada imagem fica junto do nome dela */
function eu(txt,itens){const n=itens?itens.length:0;troca2([...$('fio-in').children]);
  poe('resp',n?`<div class="eu lst${n>3?' muitos':''}${n>2?' gm':''}"><span class="sr">${txt}</span>${itens.map(([img,nome])=>`<span class="eu-p" aria-hidden="true"><i>${img}</i>${nome}</span>`).join('')}</div>`:`<div class="eu">${txt}</div>`);}

/* ===== Perguntas: escolher na Sol, confirmar no Continuar ===== */
/* A regra do nível: todo nível pede clientes próprios. Contam os de Green, Telecom, Seguros e Livre.
   Placas e Eletroposto dão pontos, mas não contam como cliente: só com eles, o nível pode ir até Executivo. */
const temCliente=()=>PR.some(p=>p.cl&&S.prods.includes(p.k));
const teto=()=>temCliente()?7:3;
/* Textos dos níveis para quem só vende o que não conta como cliente */
const NAO_DA=['Ainda não cheguei ao Sênior','10 mil pontos de nível','50 mil pontos de nível','150 mil pontos de nível','Pede 40 clientes seus','Pede 80 clientes seus','Pede ser Acionista','Pede ser Acionista'];
const snap=()=>(document.querySelectorAll('.nova').forEach(x=>x.classList.remove('nova')),{tipo:S.q,html:$('fio-in').innerHTML.replace('class="tp"','class="tp solto"'),passo:S.passo,pose:poseAt});
function pergunta(tipo){if(tipo==='nivel'&&S.nivel>teto())S.nivel=-1;S.q=tipo;S.ocup=false;S.fase='painel';
  S.sel=tipo==='prim'?S.prim:tipo==='nivel'?(S.nivel>=0?S.nivel:null):null;
  HIST.push(snap());segs();dock();
  const f=$('dock-in').querySelector('.esc');if(f)f.focus({preventScroll:true});}
function escolhaHTML(t){
  if(t==='prim')return `<div class="escolha tres" role="group" aria-label="Primeira vez">${PRIM.map(p=>`<button type="button" class="esc" data-prim="${p.k}"><span class="bol">${oi(p.ob)}</span><span><b>${p.nome}</b><small>${p.o}</small></span></button>`).join('')}</div>`;
  if(t==='prods')return `<div class="escolha seis" role="group" aria-label="${S.prim==='fora'?'Produtos que você quer vender':'Produtos que você vende'}">${PR.map(p=>`<button type="button" class="esc" data-prod="${p.k}"><span class="bol">${oi(p.ob)}</span><span><b>${p.nome}</b><small>${p.o}</small></span></button>`).join('')}<button type="button" class="esc larga" data-nada><span class="bol"><span class="sem-nv"></span></span><span><b>${S.prim==='fora'?'Ainda não sei':'Ainda não vendo nada'}</b><small>${S.prim==='fora'?'Quero ver um exemplo':'Nenhum cliente meu até agora'}</small></span></button></div>`;
  const lim=teto();
  return `<div class="escolha oito" role="group" aria-label="Seu nível hoje">${NOMES.map((n,i)=>`<button type="button" class="esc" data-nv="${i}" ${i>lim?'disabled':''}><span class="bol">${i?estrelaImg(i,'est'):'<span class="sem-nv"></span>'}</span><span><b>${n}</b><small>${lim<7?NAO_DA[i]:PEDE[i]}</small></span></button>`).join('')}</div>`;}
/* A faixa da moldura diz em que ponto da conversa a pessoa está */
function faixa(){$('app').dataset.f=S.fase==='painel'?'p':'o';
  $('faixa').textContent=naAbertura()?'Três perguntas rápidas':S.tela?'Pergunte à Sol':S.mq?mtFaixaT():S.et?`Etapa ${ETAPAS.indexOf(S.et)+1}${innerWidth>720?` de ${ETAPAS.length}`:''} · ${DJ.et[S.et].t}`:S.ocup?'Sol, sua agente pessoal':
    {prim:'Escolha uma opção',prods:S.prim==='fora'?'Marque o que você quer vender':'Marque o que você vende',nivel:'Escolha o seu nível',ano:'Exemplo de 12 meses',fim:'Seu perfil está pronto',livre:'Pergunte à Sol'}[S.q]||'Sol, sua agente pessoal';
  {const e=!!(S.et||S.mq)&&!S.tela&&!naAbertura();$('app').toggleAttribute('data-passo',e);if(e)S.mq?mtSegs():segsEtapa();topoM();trilhoEt();}
  const p=$('tb-perfil'),k=pronto()&&S.nivel>0?S.nivel:0;$('pf-n').textContent=S.prim==='fora'?'Ainda não licenciado':NOMES[Math.max(0,S.nivel)];if(p._k!==k){p._k=k;p.classList.toggle('st',!!k);$('pf-i').innerHTML=k?estrelaImg(k,''):ic('i-perf');}}
const ONDA='<span class="onda" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';
/* Na abertura, a moldura tem sempre a mesma altura: só o texto dela troca */
function dockHTML(q){const volta=(t,off)=>`<button type="button" class="b-voltar" data-a="volta" aria-label="${t}" ${off?'disabled':''}>${ic('i-esq')}</button>`;
  if(q==='inicio')return `<button type="button" class="b-casa" data-a="ola"><span><b>Conversar com a Sol</b><small>A conversa tem som</small></span><span class="vai">${ic('i-sobe')}</span></button>`;
  if(q==='ola'||q==='fala')return `<div class="b-casa parado" role="status"><span><b>A Sol está falando</b><small>${cel()?'Toque para adiantar':'Toque nela para adiantar'}</small></span><span class="vai voz-on">${ONDA}</span></div>`;
  if(q==='pronto')return `<button type="button" class="b-casa" data-a="comeca"><span><b>Vamos começar</b><small>Você responde tocando nas opções</small></span><span class="vai">${ic('i-dir')}</span></button>`;
  if(q==='ano')return `<div class="pe-linha">${volta('Voltar e mudar os produtos')}<button type="button" class="b-acao" data-a="continua">Entendi, continuar</button></div>`;
  if(q==='fim')return `<div class="pe-linha">${volta('Voltar para a última pergunta')}<button type="button" class="b-acao" data-a="painel">${S.prim==='fora'?'Ir para a tela inicial':'Abrir o meu painel'} ${ic('i-dir')}</button></div>`;
  if(q==='livre')return `<form class="pede" autocomplete="off"><input type="text" name="p" maxlength="240" enterkeyhint="send" aria-label="Sua pergunta para a Sol" placeholder="${innerWidth<=720?'Pergunte à Sol':'Pergunte sobre níveis, PRO, pontos, time ou licença'}"><div class="pe-b"><div class="sug" role="group" aria-label="Sugestões de pergunta">${S.pausa?`<button type="button" class="chip volta" data-et="${S.pausa}">${ic('i-rota')}Voltar para ${DJ.et[S.pausa].t}</button>`:''}${(S.sug.length?S.sug:sugere()).slice(0,4).map(t=>t==='mt'?`<button type="button" class="chip volta" data-a="mt-ir">${ic('i-alvo')}${metaPronta()?'Abrir a minha meta':S.mt&&S.mt.em?'Continuar a minha meta':'Traçar a minha meta'}</button>`:t.startsWith('et:')?`<button type="button" class="chip volta" data-et="${t.slice(3)}">${ic('i-rota')}Fazer a etapa ${DJ.et[t.slice(3)].t}</button>`:`<button type="button" class="chip" data-perg="${esc(t)}">${esc(t)}</button>`).join('')}</div><button type="submit" class="env" aria-label="Enviar">${ic('i-sobe')}</button></div></form>`;
  if(q==='mini')return `<form class="pede mini" autocomplete="off"><input type="text" name="p" maxlength="240" enterkeyhint="send" aria-label="Sua pergunta para a Sol" placeholder="Pergunte à Sol"><button type="submit" class="env" aria-label="Enviar">${ic('i-sobe')}</button></form>`;
  return escolhaHTML(q)+`<div class="pe-linha">${volta('Voltar para a pergunta anterior',HIST.length<2)}<button type="button" class="b-acao" data-a="continua" id="b-cont">Continuar</button></div>`;}
function dock(){faixa();const D=$('dock-in'),tl=S.tela===''?'':S.tela==='inicio'?'i':'p',ps=!!((S.et||S.mq)&&S.te)&&!tl&&!naAbertura(),op=ps&&!S.ocup&&S.te.ops,chave=ps?(S.mq?'mt|'+(op?S.mq:mtLista().indexOf(S.mq)>0):'et|'+(op?S.et+S.tl:'linha')):[S.fase,S.ocup,S.q,HIST.length,tl,S.pausa,S.sug].join('|');if(D._k===chave){marca();medir();return;}D._k=chave;
  D.innerHTML=ps?psDock(op):dockHTML(naAbertura()?S.fase:tl==='p'?'mini':tl==='i'?'livre':S.ocup?'fala':S.q||'fala');
  marca();medir();}
function marca(){marcaEt();marcaMt();
  document.querySelectorAll('[data-prim]').forEach(b=>b.setAttribute('aria-pressed',String(S.sel===b.dataset.prim)));
  document.querySelectorAll('[data-prod]').forEach(b=>b.setAttribute('aria-pressed',String(S.prods.includes(b.dataset.prod))));
  document.querySelectorAll('[data-nv]').forEach(b=>b.setAttribute('aria-pressed',String(S.sel===+b.dataset.nv)));
  document.querySelectorAll('[data-nada]').forEach(b=>b.setAttribute('aria-pressed',String(S.nada)));
  const c=$('b-cont');if(c){const ok=S.q==='prods'?S.nada||S.prods.length>0:S.sel!==null&&S.sel!==undefined;c.disabled=!ok;
    c.innerHTML=S.q==='prods'&&S.prods.length?`Continuar com ${S.prods.length} ${S.prods.length>1?'produtos':'produto'}`:'Continuar';}}

/* A Sol experimenta o que você escolhe */
function escolhe(b){const d=b.dataset;if(S.ocup)return;
  if(d.prim){S.sel=d.prim;clique();pose(PRIM.find(p=>p.k===d.prim).pose);}
  else if(d.nada!==undefined){S.nada=!S.nada;if(S.nada){S.prods=[];clique();pose('feliz');}else{desliga();pose('lista');}}
  else if(d.prod){S.nada=false;const k=d.prod,on=!S.prods.includes(k);S.prods=on?[...S.prods,k]:S.prods.filter(x=>x!==k);
    if(on){clique();pose(k);}else{desliga();pose(S.prods.length?S.prods.at(-1):'lista');}}
  else if(d.nv!==undefined){const i=+d.nv;if(S.sel!==i){S.sel=i;troca();pose('r'+i);}}
  marca();}

/* Depois dos produtos: só pergunta o nível quando a resposta ainda não está dada */
const PERG={prim:'Primeiro, me conta: é a sua primeira vez por aqui?',nivel:'E qual é o seu nível hoje? Se ainda não chegou ao Sênior, escolha Sem nível.',fim:'Pronto! Agora eu tenho o seu perfil.',partida:'Pronto! Este é o seu ponto de partida.'};
const vaiFim=()=>rumo('fim',falaHTML(S.prim==='fora'?PERG.partida:PERG.fim,perfilHTML()));
async function depoisDosProdutos(tok){if(S.prim==='fora'||S.nada){S.auto=true;S.nivel=0;vaiFim();}else rumo('nivel',falaHTML(PERG.nivel));const nomes=lista(PR.filter(p=>S.prods.includes(p.k)).map(p=>p.nome));
  if(S.prim==='fora'){S.auto=true;S.nivel=0;
    if(!await solDiz('O plano tem níveis. Você sobe com clientes, time e pontos, e o primeiro é o Sênior.',{tok,pensa:620,antes:'guia'}))return;
    return fecha(tok,PERG.partida);}
  if(S.nada){S.auto=true;S.nivel=0;
    if(!await solDiz('O seu nível eu já sei: ainda sem nível. Mesmo com um time, é preciso ter clientes seus, e o Sênior pede 5.',{tok,pensa:620,como:'r0'}))return;
    return fecha(tok,PERG.fim);}
  if(S.prim==='prim'&&!await solDiz('O nível mostra até onde você chegou no plano. Ele sobe com clientes, time e pontos.',{tok,pensa:620,como:'guia'}))return;
  if(!temCliente()&&!await solDiz(`Um detalhe: ${nomes} ${S.prods.length>1||S.prods[0]==='placas'?'dão pontos, mas não contam':'dá pontos, mas não conta'} como cliente. Por isso, os níveis do Diretor para cima ficam de fora por enquanto.`,{tok,pensa:620,como:'fala'}))return;
  if(await solDiz(PERG.nivel,{tok,pensa:900,antes:'pensa',como:'fala'}))pergunta('nivel');}
async function fecha(tok,txt){S.passo=3;segs();pose('r'+S.nivel);await espera(200);if(tok!==S.run)return;festa(S.nivel);
  await solDiz(txt,{tok,pensa:900,extra:perfilHTML(),abre(){S.q='fim';S.ocup=false;segs();dock();$('dock-in').querySelector('[data-a=painel]').focus({preventScroll:true});}});}
async function continua(){const tok=S.run;
  if(S.q==='prim'){if(!S.sel)return;const P=PRIM.find(p=>p.k===S.sel);
    if(S.prim&&S.prim!==S.sel&&(S.prim==='fora'||S.sel==='fora')){S.prods=[];S.nada=false;S.nivel=-1;}
    S.prim=S.sel;clique();S.q=null;eu(P.nome,[[oi(P.ob,''),P.nome]]);S.passo=1;segs();
    const perg=S.prim==='fora'?'Entre os nossos produtos, quais você gostaria de vender? Pode marcar mais de um.':'Entre os nossos produtos, quais você já vende? Pode marcar mais de um.';rumo('prods',falaHTML(perg));
    if(!await solDiz({fora:'Que bom que você veio conhecer! Eu explico tudo com calma.',prim:'Que bom ter você com a gente! Vou explicando com calma.',conh:'Ótimo, então vou direto ao ponto.'}[S.prim],{tok,pensa:620,como:S.prim==='fora'?'feliz':undefined}))return;
    if(!await solDiz(perg,{tok,pensa:620,antes:'lista'}))return;
    pergunta('prods');return;}
  if(S.q==='prods'){if(!S.nada&&!S.prods.length)return;clique();S.q=null;if(S.auto){S.auto=false;S.nivel=-1;}
    const P=PR.filter(p=>S.prods.includes(p.k)),fora=S.prim==='fora';
    if(S.nada)eu(fora?'Ainda não sei':'Ainda não vendo nada');else eu(lista(P.map(p=>p.nome)),P.map(p=>[oi(p.ob,''),p.nome]));S.passo=2;segs();
    if(S.nada&&S.prim==='conh'){S.auto=true;S.nivel=0;vaiFim();if(!await solDiz('Sem problema, todo mundo começa do zero.',{tok,pensa:620,antes:'feliz'}))return;return depoisDosProdutos(tok);}
    const txt=S.nada?(fora?'Tudo bem! Veja um exemplo com três produtos que rendem todo mês.':'Sem problema, todo mundo começa do zero. Veja um exemplo do que rende todo mês.'):fora?'Boa escolha! Veja um exemplo do que isso rende em 12 meses.':'Anotado! Veja quanto isso rende em 12 meses.';
    const conta=anoHTML(S.nada?['green','telecom','seguros']:S.prods);rumo('ano',falaHTML(txt,conta));
    await solDiz(txt,{tok,pensa:S.nada?620:1000,antes:S.nada?'feliz':'lista',extra:conta,abre(){S.q='ano';S.ocup=false;dock();$('dock-in').querySelector('[data-a=continua]').focus({preventScroll:true});}});return;}
  if(S.q==='ano'){clique();S.q=null;eu('Entendi');return depoisDosProdutos(tok);}
  if(S.q==='nivel'){if(S.sel===null||S.sel===undefined||S.sel>teto())return;const i=S.sel;S.nivel=i;clique();S.q=null;eu(NOMES[i],i?[[estrelaImg(i,''),NOMES[i]]]:null);S.passo=3;segs();pose('r'+i);vaiFim();
    if(!await solDiz(falaNivel(i),{tok,pensa:620}))return;
    return fecha(tok,PERG.fim);}}

function voltar(){if(S.ocup)return;const alvo=S.q==='fim'||S.q==='ano'?HIST.length-1:HIST.length-2;if(alvo<0)return;
  const s=HIST[alvo];HIST.length=alvo;digId++;S.run++;falar(false);$('app').classList.remove('festa');
  $('fio-in').innerHTML=s.html;$('fio').scrollTop=0;S.passo=s.passo;desliga();S.ocup=false;rumo(s.tipo,$('fio-in').querySelector('.fala').outerHTML);
  pose(s.tipo==='prim'&&S.prim?PRIM.find(p=>p.k===S.prim).pose:s.tipo==='prods'?(S.prods.length?S.prods.at(-1):'lista'):s.tipo==='nivel'&&S.nivel>=0?'r'+S.nivel:s.pose);
  pergunta(s.tipo);}

function festa(i){const a=$('app');a.classList.remove('festa');void a.offsetWidth;a.classList.add('festa');fanfarra();
  if(reduz)return;const p=$('palco');
  for(let k=0;k<8;k++){const e=document.createElement('img');e.className='brilho'+(i?' t'+(i-1):'');e.src=O3.estrela;e.alt='';p.appendChild(e);
    const ang=(k/8)*Math.PI*2+.4,r=p.offsetHeight*(.42+.08*(k%2));
    e.animate([{transform:'translate(0,0) scale(.2)',opacity:0},{opacity:1,offset:.25},{transform:`translate(${Math.cos(ang)*r*1.25}px,${Math.sin(ang)*r*.8}px) scale(1) rotate(${k%2?20:-20}deg)`,opacity:0}],{duration:1300+k*40,easing:'cubic-bezier(.16,1,.3,1)'}).onfinish=()=>e.remove();}}

/* ===== Cartões das falas ===== */
const qtTxt=n=>n===1?'1 cliente':`${n} clientes`;
/* O exemplo de 12 meses. Cada mês pago põe mais uma moeda na pilha: em cima dela, a soma até ali. Tocar em um mês, ou passar o mouse, mostra o total até ele. */
for(const k of ['moeda','moeda-venda'])document.documentElement.style.setProperty('--'+k,`url("${new URL(O3[k],document.baseURI).href}")`);
const MO_D=[0,.7,-.6,.3,-.8,.5,-.2,.8,-.5,.2,-.7,.4];
const MO_SO={livre:['Até 2% ao mês','Depois de um valor no fechamento. Em reais, muda a cada contrato.'],placas:['Até 10% do projeto','Uma vez, na venda. Em reais, muda a cada projeto.'],eletro:['10% do contrato','E depois 2% de cada recarga. Em reais, muda a cada contrato.']};
const moPaga=(n,d)=>n*d>1?'se pagarem em dia':'se pagar em dia';
const moTit=m=>m===12?'Soma de 12 meses':m===1?'No primeiro mês':`Soma até o mês ${m}`;
const moPilha=(q,k,c='')=>`<span class="mo-s ${c}" style="--q:${q};--k:${k}">${Array.from({length:q},(_,j)=>`<i style="--j:${j};--d:${MO_D[j]}"></i>`).join('')}</span>`;
function anoHTML(p){const P=PR.filter(x=>p.includes(x.k)),D=P.filter(x=>x.v),F=P.filter(x=>!x.v),n=S.qt,soma=D.reduce((a,x)=>a+x.v,0);if(!P.length)return '';
  const um=P.length===1,semPro=D.filter(x=>x.k!=='seguros'),dp=F.some(x=>x.faixa),so=um?MO_SO[P[0].k]:['O valor muda a cada venda','Porque é uma parte do contrato, e não um valor fixo.'];
  const topo=`<div class="mo-h"><span class="mo-ob" aria-hidden="true">${oi(um?P[0].ob:'moedas','')}</span>
      <div><h3>${D.length?`<span data-qtx>${qtTxt(n)}</span> de ${um?P[0].nome:'cada produto'}`:lista(P.map(x=>x.nome))}</h3><p>${um?(D.length?P[0].regra:P[0].o):D.length?(D.length>1?'Somando ':'Só com ')+lista(D.map(x=>x.nome)):'A partir do mês da venda'}</p></div>
      ${D.length?`<div class="qt" role="group" aria-label="${um?'Clientes':'Clientes de cada produto'}"><span>${um?'Clientes':'Clientes de cada'}</span><span class="qt-op">${[1,5,10].map(q=>`<button type="button" data-qt="${q}" aria-pressed="${q===n}">${q}</button>`).join('')}</span></div>`:''}</div>`;
  const palco=D.length?`<div class="mo-p" data-v="${soma}" data-m="12" data-f="12">
      <div class="mo-n"><small>${moTit(12)}</small><strong data-t="${soma*12}">${reais(soma*12*n)}</strong><p>${oi('dinheiro','')}<span><b data-t="${soma}">${reais(soma)}</b> por mês, <span data-pg="${D.length}">${moPaga(n,D.length)}</span></span></p></div>
      <input type="range" class="mo-r" min="1" max="12" value="12" aria-label="Somar até o mês" aria-valuetext="Soma de 12 meses: ${reais(soma*12*n)}">
      <div class="mo-c" aria-hidden="true">${Array.from({length:12},(_,k)=>`<span class="mo-m${k===11?' sel':''}${[0,2,5,8,11].includes(k)?' mar':''}" style="--k:${k}"><b data-mos="${soma*(k+1)}">${(soma*(k+1)*n).toLocaleString('pt-BR')}</b>${moPilha(k+1,k)}<em>${k+1}</em></span>`).join('')}</div></div>`
    :`<div class="mo-p so"><div class="mo-n"><strong>${so[0]}</strong><p>${so[1]}</p></div>
      <div class="mo-c" aria-hidden="true">${Array.from({length:12},(_,k)=>`<span class="mo-m${k?'':' v1'}" style="--k:${k}">${moPilha(1,k,k?dp?'':'nd':'v1')}<em>${k+1}</em></span>`).join('')}</div></div>
      <div class="mo-lg"><span><i></i>Mês da venda</span>${dp?`<span class="dp"><i></i>Depois, ${um?P[0].faixa:'uma parte menor, conforme o produto'}</span>`:'<span class="nd"><i></i>Não rende de novo</span>'}</div>`;
  return `<div class="cartao ano">${topo}${palco.replace(`>${reais(soma)}</b> por mês`,`>${reais(soma*n)}</b> por mês`)}
    ${um?'':`<ul class="mo-ps n${P.length}${F.length?' f':''}">${P.map(x=>`<li>${oi(x.ob,'')}<span><b>${x.nome}</b><small>${x.regra}</small></span><span class="mo-v">${x.v?`<b data-t="${x.v}">${reais(x.v*n)}</b><small>por mês</small>`:`<b>Varia</b><small>${x.varia}</small>`}</span></li>`).join('')}</ul>`}
    <p class="an-nota">${D.length&&F.length?`${lista(F.map(x=>x.nome))} ${F.length>1?'ficam':'fica'} fora da soma, porque o valor depende de cada contrato. `:''}${semPro.length?`Conta com o PRO, a meta de vendas do mês. Sem ele, ${lista(semPro.map(x=>x.nome))} ${semPro.length>1?'pagam':'paga'} a metade. `:''}${p.includes('eletro')?'No Eletroposto Fast e Ultra, os 10% chegam por parcela. ':''}${p.includes('green')?'O Green está na faixa A do cliente, a de 4%. ':''}É&nbsp;um exemplo, não uma promessa de ganho.</p></div>`;}
/* Vai até o mês: acende as pilhas até ele e refaz o total */
function moVai(p,m,fixa){if(fixa)p.dataset.f=m;const r=p.querySelector('.mo-r'),v=p.dataset.v*m;if(+r.value!==m)r.value=m;if(+p.dataset.m===m)return;p.dataset.m=m;
  p.querySelectorAll('.mo-m').forEach((e,i)=>{e.classList.toggle('fora',i>=m);e.classList.toggle('sel',i===m-1);});
  p.querySelector('.mo-n small').textContent=moTit(m);const t=p.querySelector('.mo-n strong');t.dataset.t=v;conta(t,v*S.qt);r.setAttribute('aria-valuetext',`${moTit(m)}: ${reais(v*S.qt)}`);}
/* Na entrada, o total sobe junto com as moedas, do mês 1 ao 12 */
function moAnda(p){const id=p._a=(p._a||0)+1,t0=performance.now();p.classList.add('anda');moVai(p,1);const N=p.querySelector('.mo-n strong');N._c++;N.textContent=reais(0);
  const f=t=>{if(p._a!==id||!p.isConnected)return;const m=Math.min(12,1+Math.floor((t-t0-480)/112));if(m===1&&!N._u){N._u=1;conta(N,p.dataset.v*S.qt);}if(m>1)moVai(p,m);if(m<12)requestAnimationFrame(f);else p.classList.remove('anda');};requestAnimationFrame(f);}
const moPara=p=>{p._a=(p._a||0)+1;p.classList.remove('anda');};
document.addEventListener('animationstart',e=>{if(e.animationName==='moabre'&&!reduz)moAnda(e.target);});
document.addEventListener('input',e=>{if(e.target.className!=='mo-r')return;const p=e.target.parentNode;moPara(p);moVai(p,+e.target.value,true);});
document.addEventListener('click',e=>{if(e.target.className==='mo-r'){const p=e.target.parentNode;p.dataset.f=p.dataset.m;}});
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.buttons||e.target.className!=='mo-r')return;const p=e.target.parentNode,r=e.target.getBoundingClientRect();moPara(p);moVai(p,Math.max(1,Math.min(12,Math.ceil((e.clientX-r.left)/r.width*12))));});
document.addEventListener('pointerout',e=>{if(e.pointerType==='mouse'&&e.target.className==='mo-r'){const p=e.target.parentNode;if(e.buttons)return;moVai(p,+p.dataset.f);}});
/* Trocar 1, 5 ou 10 clientes refaz as contas no próprio cartão */
function quantos(b){const n=+b.dataset.qt,C=document;S.qt=n;clique();
  C.querySelectorAll('[data-qt]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.qt===n)));
  C.querySelectorAll('[data-qtx]').forEach(x=>x.textContent=qtTxt(n));
  C.querySelectorAll('.mo-m [data-mos]').forEach(x=>x.textContent=(x.dataset.mos*n).toLocaleString('pt-BR'));
  C.querySelectorAll('[data-pg]').forEach(x=>x.textContent=moPaga(n,+x.dataset.pg));
  C.querySelectorAll('.mo-p[data-v]').forEach(p=>p.querySelector('.mo-r').setAttribute('aria-valuetext',`${moTit(+p.dataset.m)}: ${reais(p.dataset.v*p.dataset.m*n)}`));
  C.querySelectorAll('.ano [data-t]').forEach(x=>conta(x,x.dataset.t*n));}
function conta(e,alvo){const de=+(e.textContent.replace(/\D/g,''))||0,t0=performance.now(),id=e._c=(e._c||0)+1;if(reduz){e.textContent=reais(alvo);return;}
  const f=t=>{if(e._c!==id)return;const p=Math.min(1,(t-t0)/420),q=1-Math.pow(1-Math.max(0,p),3);e.textContent=reais(Math.round(de+(alvo-de)*q));if(p<1)requestAnimationFrame(f);};requestAnimationFrame(f);}

function perfilHTML(){const i=S.nivel,px=i<7?i+1:7,P=PR.filter(p=>S.prods.includes(p.k)),D=P.filter(p=>p.v),soma=D.reduce((a,x)=>a+x.v,0)*S.qt;
  const fora=S.prim==='fora',req=fora?['Virar licenciado',...REQ[px]]:REQ[px],dica=!i||!temCliente();
  const forte=s=>s.replace(/^(\d+( milhão| mil)?)/,'<b>$1</b>');
  return `<div class="cartao perf" style="--c:${COR[i]};--cp:${COR[px]}">
    <div class="pf-top"><span class="pf-star">${i?estrelaImg(i,''):'<span class="sem-nv"></span>'}</span><div><small>${fora?'Seu ponto de partida':'Seu nível hoje'}</small><h3>${fora?'Do zero':NOMES[i]}</h3></div>
      <ol class="pf-tri" style="--p:${Math.max(0,i-1)/6}" aria-label="Níveis do plano">${NOMES.slice(1).map((n,k)=>{const j=k+1,c=j<i?'feito':j===i?'eu-aqui':j===i+1?'prox':'dep';return `<li class="${c}" title="${n}"><span class="pt">${estrelaImg(j,'')}</span><span>${c==='eu-aqui'?'Você':c==='prox'?'Próximo':''}</span><span class="sr">${n}</span></li>`;}).join('')}</ol></div>
    <div class="pf-2">
      <div class="pf-b"><h4>${i<7?`Para chegar ao ${NOMES[px]}`:'O que o Embaixador pede'}</h4><ul class="pf-req">${req.map(x=>`<li><span>${forte(x)}</span></li>`).join('')}</ul>${dica?'<p class="pf-din">Contam os clientes de Green, Telecom, Seguros e Livre.</p>':''}</div>
      <div class="pf-b"><h4>${fora?'O que você quer vender':'O que você vende'} <span>${P.length} de 6</span></h4><div class="pf-pr">${PR.map(p=>`<span class="${S.prods.includes(p.k)?'tem':''}">${oi(p.ob,'')}${p.nome}</span>`).join('')}</div>
        <p class="pf-din">${D.length?`${lista(D.map(x=>x.nome))}, com ${qtTxt(S.qt)}${D.length>1?' de cada, rendem':', rende'} <b>${reais(soma)} por mês</b>.`:P.length?'O valor depende de cada contrato.':'Para começar, Green, Telecom e Seguros rendem todo mês.'}</p></div>
    </div></div>`;}

/* ===== Janelas da barra ===== */
let janAt='',janFoco=null;
const forteN=s=>s.replace(/^(\d+( milhão| mil)?)/,'<b>$1</b>');
const JAN={rende:{t:'Quanto rende',i:'i-rende',h:()=>anoHTML(PR.map(p=>p.k))},
  niveis:{t:'Níveis do plano',i:'i-niv',h:()=>`<ul class="nvs">${NOMES.slice(1).map((n,k)=>`<li>${estrelaImg(k+1,'')}<b>${n}</b><span class="ped">${REQ[k+1].map(x=>`<span>${forteN(x)}</span>`).join('')}</span>${pronto()&&S.nivel===k+1?'<span class="aqui">Você</span>':''}</li>`).join('')}</ul><p class="jan-n">Para subir, é preciso cumprir todos os pedidos do nível ao mesmo tempo. Contam os clientes de Green, Telecom, Seguros e Livre.</p>`},
  perfil:{t:'Meu perfil',i:'i-perf',h:()=>pronto()?perfilHTML():`<div class="vazio"><span class="sem-nv"></span><b>O seu perfil aparece aqui</b><p>Responda às três perguntas da Sol para ver o seu nível e o que falta para o próximo.</p><button type="button" class="b-acao" data-a="${S.fase==='inicio'?'ola':'fecha'}">${S.fase==='inicio'?'Conversar com a Sol':'Voltar para a conversa'}</button></div>`}};
function abre(k,de){if(S.livre){audio();clique();return vai(k);}const J=$('janela');if(!k||k===janAt)return fechaJan();if(!janAt)janFoco=de;janAt=k;pular=true;audio();clique();const j=JAN[k];
  J.innerHTML=`<div class="jan"><div class="jan-top">${ic(j.i)}<h2 id="jan-t">${j.t}</h2><button type="button" class="jan-x" data-a="fecha" aria-label="Fechar">${ic('i-x')}</button></div><div class="jan-c nova" tabindex="-1">${j.h()}</div></div>`;
  J.hidden=false;$('mesa').inert=true;barra();J.querySelector('.jan-x').focus({preventScroll:true});}
function fechaJan(){if(!janAt)return;const mt=janAt==='mt';janAt='';$('janela').hidden=true;$('janela').innerHTML='';$('mesa').inert=false;barra();desliga();if(janFoco&&janFoco.isConnected)janFoco.focus({preventScroll:true});janFoco=null;if(mt)mtFechou();}
function barra(){const at=S.livre?S.tela:janAt;document.querySelectorAll('.tb[data-jan]:not(.bt-sai),.ab').forEach(b=>{if(b.dataset.jan===at)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});marcador();aba();}
/* O marcador verde da barra: vai até o item aberto e some quando nenhum da cápsula está aberto */
function marcador(){const c=$('cap'),b=c.querySelector('[aria-current="true"]'),on=!!b&&b.offsetWidth>0;c.classList.toggle('tem',on);if(on){c.style.setProperty('--ix',b.offsetLeft+'px');c.style.setProperty('--iy',b.offsetTop+'px');}}

/* ===== Depois das três perguntas ===== */
/* DJ: as 13 etapas (título e resumo) e a base de regras que responde às perguntas */
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ETAPAS=DJ.pt.flatMap(p=>p[1]),OBP=['raio','escudo','rede','estrela','lampada','calendario'];
const parteDe=id=>DJ.pt.findIndex(p=>p[1].includes(id));
const pronto=()=>S.q==='fim'||S.livre;
const proxEt=()=>ETAPAS.find(e=>!S.vistas.includes(e));
const pronta=h=>h.replaceAll('class="w"','class="w on"');
/* Num item de lista, o que vem antes dos dois-pontos, ou o número do começo, fica em destaque */
const negr=x=>{const t=esc(x);return /^[^:.]{2,34}: ./.test(t)?t.replace(/(^|\. )([A-ZÀ-Ú0-9][^:.]{1,33}:)(?= )/g,'$1<b>$2</b>'):t.replace(/^((?:R\$ )?\d[\d.,]*(?: milhão| mil)?%?)/,'<b>$1</b>');};
const cartaoLista=(tit,l,{img='',k='',x=[],fim=''}={})=>`<div class="cartao cz lis"><div class="cz-h">${img}<div>${k?`<small>${k}</small>`:''}<h3>${esc(tit)}</h3></div></div><ul>${l.map(i=>`<li>${negr(i).replace(/R\$ /g,'R$\u00a0')}</li>`).join('')}</ul>${x.map(p=>`<p>${p}</p>`).join('')}${fim}</div>`;

/* ----- As respostas: a pergunta é comparada com a base de regras, aqui mesmo na página. Quando não acha, a Sol diz ----- */
const semAc=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),PARA=new Set(DJ.para.split(' ')),SIN=DJ.sin;
function tokens(t){return semAc(t).replace(/green\s*points?/g,'greenpoints').replace(/pontos? de nivel/g,'ponto nivel').replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w&&!PARA.has(w)).map(w=>{w=SIN[w]||w;return w.length>6?w.slice(0,6):w;});}
let KB=null,VOC=null;
function kb(){if(KB)return KB;const df={},P=DJ.kb.map(([t,l,s,e,c,a])=>({t,l,s,e,c,a:a||'',tn:[...new Set(tokens(t))],tt:new Set(tokens(t+' '+(a||''))),tb:new Set(tokens(l.join(' ')))}));P.forEach(p=>new Set([...p.tt,...p.tb]).forEach(w=>df[w]=(df[w]||0)+1));return KB={P,df,n:P.length};}
function busca(q,n=4){const K=kb(),qt=[...new Set(tokens(q))];return !qt.length?[]:K.P.map(p=>{let s=0;qt.forEach(w=>{const i=Math.log(1+K.n/(K.df[w]||.5));if(p.tt.has(w))s+=i*2.2;if(p.tb.has(w))s+=i;});if(p.tn.length&&p.tn.every(w=>qt.includes(w)))s*=1.5+.12*p.tn.length;return {p,s:s/(1+.08*Math.log(1+p.tb.size))};}).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,n);}
function voc(){if(VOC)return VOC;const v=new Map(),add=(w,p)=>{if(w.length>=4&&!/\d/.test(w)&&!v.has(w))v.set(w,p);};DJ.prior.forEach(w=>add(w,2));kb().P.forEach(p=>semAc(p.t+' '+p.a+' '+p.l.join(' ')).split(/[^a-z0-9]+/).forEach(w=>add(w,1)));PARA.forEach(w=>add(w,1));Object.keys(SIN).forEach(w=>add(w,1));DJ.comuns.forEach(w=>add(w,1));return VOC={v,lista:[...v.keys()]};}
function osa(a,b,max){const n=a.length,m=b.length;if(Math.abs(n-m)>max)return max+1;const d=[];for(let i=0;i<=n;i++)d[i]=[i];for(let j=1;j<=m;j++)d[0][j]=j;
  for(let i=1;i<=n;i++){let lo=max+1;for(let j=1;j<=m;j++){let x=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])x=Math.min(x,d[i-2][j-2]+1);d[i][j]=x;if(x<lo)lo=x;}if(lo>max)return max+1;}return d[n][m];}
/* Erro de digitação: a palavra que não existe nas regras vira a mais parecida que existe */
function corrige(t){const {v,lista}=voc();return semAc(t).replace(/green\s*points?/g,'greenpoints').replace(/[a-z]{4,}/g,w=>{if(v.has(w))return w;const max=w.length>=8?2:1;let best=null,bd=max+1,bp=0;
  for(const c of lista){if(c[0]!==w[0])continue;const d=osa(w,c,max);if(d<bd||(d===bd&&v.get(c)>bp)){bd=d;best=c;bp=v.get(c);}}return best&&bd<=max?best:w;});}
const NV_RX=[null,/\bsenior/,/\bgestor/,/\bexecutiv/,/\bdiretor/,/\bacionista/,/nivel royalt|\broyal(?!t(?:y|ies?)\b)/,/\bembaixador/];
const PROD_RX=[[/\bgreen\b(?!\s*points?)/,'Green'],[/\btelecom|\bcelular|\bchip\b|portabilidade/,'Telecom'],[/\bseguro/,'Seguros'],[/\blivre\b/,'Livre'],[/\bsolar/,'Solar'],[/\bplaca/,'Placas'],[/eletroposto/,'Eletroposto'],[/motorista|\bmob\b/,'Motoristas Mob'],[/\bclub/,'Club+'],[/igreen pay|\bpay\b/,'iGreen Pay'],[/\bgerador/,'Gerador'],[/\bacqua/,'Upgrade Acqua']];
const OBS={'vg-pro':'escudo','vg-time':'rede','vg-relogios':'calendario','vg-licenca':'cracha','vg-liga':'raio',Green:'lampada',Telecom:'celular',Seguros:'escudo',Livre:'raio',Solar:'painel',Placas:'painel',Eletroposto:'plugue','Motoristas Mob':'plugue','Licença Connect':'cracha'};
const POSE_P={Green:'green',Telecom:'telecom',Seguros:'seguros',Livre:'livre',Solar:'placas',Placas:'placas',Eletroposto:'eletro','Motoristas Mob':'eletro'};
const ASSUNTO={'vg-liga':'Como você ganha','vg-pro':'PRO','vg-niveis':'Níveis','vg-time':'Seu time','vg-conexoes':'Conexões','vg-relogios':'O que fica em dia','vg-licenca':'Licença','vg-confirmar':'Ainda a confirmar'};
const obDe=p=>oi(OBS[p.t]||OBS[p.s]||(p.e?OBP[parteDe(p.e)]:p.s==='vg-niveis'?'estrela':'lampada'),'');
/* O que faz sentido perguntar depois: sem repetir o mesmo assunto com outro nome */
const MESMO=[['A licença','A sua licença'],['Base ou Elite','Faixa Base ou Elite'],['Bata o PRO','Como bater o PRO','PRO, a meta do mês'],['Traga alguém para o time','Seu time'],['Níveis','Chegue a Sênior'],['Licença Connect','Vender uma licença Connect']];
const LIGA={'Como entrar na iGreen':['Preço da licença','Connect ou Connect Plus','A sua licença'],'Preço da licença':['Connect ou Connect Plus','Como entrar na iGreen','A sua licença'],'A licença':['Preço da licença','Os quatro relógios','Patrocinador'],'A sua licença':['Preço da licença','Os quatro relógios','Patrocinador'],'Os quatro relógios':['O PRO vale dois meses','Cliente atrasado ou cancelado','A sua licença'],'Fundador':['Níveis','Linhas e teto','Viagens e prêmios'],'Viagens e prêmios':['Níveis','Fundador','Campanhas'],'Para sacar':['Quando o dinheiro entra','Como bater o PRO','Sem PRO'],'Conexão':['Quais produtos eu posso vender?','Qual rende mais?','O que conta como cliente'],'Gerador':['Placas','Eletroposto','Livre'],'Chegue a Sênior':['Níveis','Indicado ativo','O que conta como cliente'],'Pagamento no cartão':['Telecom','Seguros','Campanhas'],'Royalties do Green':['Base ou Elite','O que você ganha com o time','Green'],'Upgrade Acqua':['Acqua, Club+ e Pay','Preço da licença','Quando o dinheiro entra'],'iGreen Pay':['Acqua, Club+ e Pay','O que você ganha com o time','Club+'],'Como tudo se liga':['Dinheiro','Green Points','Pontos de nível']};
const segue=(p,M)=>{const g=t=>{const i=MESMO.findIndex(m=>m.includes(t));return i<0?t:i;},v=new Set([g(p.t),g('Ainda a confirmar')]);return [...(LIGA[p.t]||[]),...M].filter(t=>!v.has(g(t))&&v.add(g(t))).slice(0,3);};
const ABRE=['Achei nas regras. É assim que funciona.','As regras dizem isto.','Veja como vale hoje.'];
const passa=(p,mais=[])=>({t:p.c?`${p.t}: veja como funciona.`:ABRE[p.t.length%3],card:cartaoLista(p.t,p.l.slice(0,8),{img:obDe(p),k:p.e?'Passo a passo':ASSUNTO[p.s]||'Regras do plano',fim:lcBt(p.t)}),sug:segue(p,mais.map(m=>m.p.t)),pose:POSE_P[p.t]||'guia',kb:p});
const rNivel=i=>({t:`O ${NOMES[i]} pede tudo isto ao mesmo tempo.`,card:cartaoLista(NOMES[i],REQ[i],{img:estrelaImg(i,''),k:'O que o nível pede',x:['Contam os clientes de Green, Telecom, Seguros e Livre. O nível é recalculado toda noite.']}),sug:[i<7?`E o ${NOMES[i+1]}?`:'O que conta como cliente?','O que é indicado ativo?','Quais são as faixas Base e Elite?'],pose:'r'+i});
const rFalta=a=>{const n=S.nivel;if(a>n&&metaPronta())return rMetaAte(a);if(a<=n)return {t:`Você já está no ${NOMES[n]}, que vem depois do ${NOMES[a]}. Para continuar nele, a base precisa ficar em dia.`.replace(/que vem depois do .*?\. /,a===n?'então agora é manter. ':'$&'),sug:sugere(),pose:'r'+n};const r=rNivel(a);
  r.t=S.prim==='fora'?`Primeiro, virar licenciado. Depois, o ${NOMES[a]} pede tudo isto ao mesmo tempo.`:`Para chegar ao ${NOMES[a]}, você precisa de tudo isto ao mesmo tempo.`;r.card=r.card.replace('</div></div><ul>','</div></div><ul>').replace(/<p>.*<\/p>/,'<p>Aqui eu sei só o seu nível. Compare com os clientes, o time e os pontos que você tem hoje.</p>');return r;};
const rGanho=i=>({t:`O Plano de Negócios mostra uma recorrência média para o ${NOMES[i]}.`,card:cartaoLista(`${reais(DJ.previa[i])} por mês`,['É a média que o plano mostra para o nível.','O que você recebe depende de clientes que pagam em dia.'],{img:estrelaImg(i,''),k:`Recorrência média do ${NOMES[i]}`,x:['É informativa: não é meta nem garantia.']}),sug:[`O que o ${NOMES[i]} pede?`,'Quanto rende o que eu vendo?','Quando o dinheiro cai?'],pose:'r'+i});
function rCompara(a,b){if(a>b)[a,b]=[b,a];return {t:`Veja a diferença entre o ${NOMES[a]} e o ${NOMES[b]}.`,card:`<div class="cartao lis"><ul class="nvs">${[a,b].map(i=>`<li>${estrelaImg(i,'')}<b>${NOMES[i]}</b><span class="ped">${REQ[i].map(x=>`<span>${forteN(x)}</span>`).join('')}</span></li>`).join('')}</ul></div>`,sug:[`O que falta para o ${NOMES[b]}?`,'O que é indicado ativo?'],pose:'r'+b};}
const sugere=()=>{const n=Math.min(7,S.nivel+1),mt=S.livre&&!metaPronta()?['mt']:[];return [...mt,...S.prim==='fora'?['O que o Sênior pede?','O que é o PRO?','Como funciona o Green?']:[S.nivel<7?`O que falta para o ${NOMES[n]}?`:'O que o Embaixador pede?','Como bato o PRO?','O que é indicado ativo?']];};
