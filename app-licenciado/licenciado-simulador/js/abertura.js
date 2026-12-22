/* ===== Abertura ===== */
const CASA='<div class="casa"><h1><span>Conheça a Sol</span>Sua agente pessoal</h1><p>Responda três perguntas e veja onde você está no plano de licenciado.</p></div>';
async function ola(){audio();clique();const tok=S.run;S.fase='ola';
  for(const [n,t] of OLA.entries()){if(n)S.menor=true;if(!await solDiz(t,{tok,pensa:n===2?280:620,como:n===0?'acena':n===1?'fala':'feliz'}))return;}
  pose('fala');S.fase='pronto';S.ocup=false;dock();$('dock-in').querySelector('[data-a=comeca]').focus({preventScroll:true});}
async function comeca(){audio();clique();const tok=S.run;troca2([...$('fio-in').children]);S.fase='painel';S.menor=true;rumo('prim',falaHTML(PERG.prim));
  if(!await solDiz(PERG.prim,{tok,pensa:460,como:'fala'}))return;
  pergunta('prim');}
function reinicia(){digId++;falar(false);S=novo();HIST=[];{const a=$('app');menu(false);delete a.dataset.livre;delete a.dataset.t;$('atalhos-in').innerHTML=ATALHOS;$('cvx').hidden=true;if($('canto').firstChild)voa(()=>$('mesa').insertBefore($('palco'),$('centro')));barra();}$('dock-in')._k='';document.querySelectorAll('.fio-in.vai').forEach(x=>x.remove());$('fio-in').innerHTML=CASA;$('fio').scrollTop=0;$('app').classList.remove('festa');pose('fala');segs();dock();}

/* ===== Eventos ===== */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!$('fundos').hidden&&!e.target.closest('#fundos,#bt-fundo,#fh'))abreFundos(false);
  if(b&&b.id==='bt-sai'&&S.mq)return mtSai();if(b&&b.id==='bt-sai'&&S.et)return saiEt();if(FH&&b&&b.closest('#fh')&&(b.dataset.jan!==undefined||b.dataset.cv))folhao('');
  if(!b){if(e.target.id==='veu')menu(false);else if(e.target.id==='fh-veu')folhao('');else if(e.target.closest('#canto')){clique();vai('');}else if(e.target.closest('#fio,#palco,.b-casa.parado'))pular=S.ocup||falando;else if(e.target.id==='janela')fechaJan();else if(e.target.id==='lcj')lcFecha();return;}
  if(b.disabled)return;const a=b.dataset.a;
  if(lcToca(b,a)||mtToca(b,a))return;
  if(b.dataset.qt)return quantos(b);
  if(b.dataset.jan!==undefined)return abre(b.dataset.jan,b);
  if(b.dataset.perg)return pergunte(b.dataset.perg);if(b.dataset.et)return etapa(b.dataset.et);if(b.dataset.op)return escolheOp(b);if(b.dataset.soma)return somaToca(b);if(b.dataset.nvA)return nivelToca(b);if(a==='vende')return vendeToca(b);if(a==='conta')return contaToca(b);if(b.dataset.cv)return abreConv(+b.dataset.cv);
  if(a&&a.startsWith('fh-'))return folhaToca(a);if(a==='menu'){audio();clique();if(cel())return folhao(FH?'':'op');return menu(!$('app').hasAttribute('data-menu'),true);}if(a==='et-ok')return etapaOk();if(a==='et-volta')return etapaVolta();if(a==='refaz')return $('refaz').click();
  if(a==='fecha')return fechaJan();
  if(a==='ola'&&janAt)fechaJan();
  if(b.classList.contains('esc'))return escolhe(b);
  if(a==='ola')ola();else if(a==='comeca')comeca();else if(a==='continua')continua();
  else if(a==='volta')voltar();else if(a==='painel')painel();});
document.addEventListener('submit',e=>{const f=e.target.closest('.pede');if(!f)return;e.preventDefault();pergunte(f.elements.p.value);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&LC)return lcFecha();if(e.key==='Escape'&&FH)return folhao('');if(e.key==='Escape'&&estreita()&&$('app').hasAttribute('data-menu')){menu(false);return $('bt-menu').focus();}if(e.key==='Escape'&&!$('fundos').hidden){abreFundos(false);return $('bt-fundo').focus();}if(e.key==='Escape'&&janAt)return fechaJan();if(e.key==='Enter'&&e.target.classList&&e.target.classList.contains('esc')&&(S.q==='prim'||S.q==='nivel')&&S.sel!==null){
  const d=e.target.dataset;if((d.prim&&d.prim===S.sel)||(d.nv!==undefined&&+d.nv===S.sel)){e.preventDefault();continua();}}});
$('fio').addEventListener('scroll',corte,{passive:true});$('pagina').addEventListener('scroll',corte,{passive:true});matchMedia('(max-width:1040px)').addEventListener('change',e=>{if(S.livre)menu(!e.matches);});
$('som').onclick=()=>{S.som=!S.som;audio();const b=$('som');b.setAttribute('aria-pressed',String(S.som));b.setAttribute('aria-label',S.som?'Desligar o som':'Ligar o som');b.innerHTML=ic(S.som?'i-som':'i-mudo');if(S.som)clique();};
$('refaz').onclick=()=>{audio();fechaJan();mtApaga();MTA='hoje';reinicia();};
let rz=0;addEventListener('resize',()=>{document.querySelectorAll('#fio-in .tp').forEach(x=>x.classList.add('solto'));cancelAnimationFrame(rz);rz=requestAnimationFrame(medir);});
if(window.ResizeObserver)new ResizeObserver(()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(medir);}).observe($('dock-in'));
if(window.ResizeObserver)new ResizeObserver(corte).observe($('fio'));

/* ===== Celular: topo limpo, abas embaixo e as opções numa folha que sobe ===== */
let FH='';
$('tp-g').innerHTML=document.querySelector('.marca').innerHTML;{const s=$('tp-g').firstElementChild;s.setAttribute('viewBox','19.65 3.04 59 83');s.querySelector('.lt').remove();}
/* A Sol pousa nas abas; no computador, na moldura do campo */
function pousa(){const m=cel(),c=$('canto'),f=$('fundos');
  if(m){if(c.parentNode!==$('ab-sol'))$('ab-sol').appendChild(c);if(f.parentNode!==$('fh-c'))$('fh-c').appendChild(f);}
  else{if(c.parentNode!==$('compo'))$('compo').insertBefore(c,$('caixa'));if(f.parentNode!==$('app'))$('app').insertBefore(f,$('base'));}}
function aba(){const B=[...document.querySelectorAll('.ab')],i=S.livre?B.findIndex(b=>b.dataset.jan===S.tela):-1,P=$('abas-in');if(i>=0)P.style.setProperty('--i',i);P.toggleAttribute('data-on',i>=0);}
/* No passo a passo, o topo diz em que etapa e em que tela a pessoa está */
function topoM(){if(!cel())return;const p=$('app').hasAttribute('data-passo'),T=p&&S.et?telas(S.et):[],h=p&&S.mq?mtTopoCel():p?`<small>Etapa ${ETAPAS.indexOf(S.et)+1} de ${ETAPAS.length} · Rascunho interno</small><b>${DJ.et[S.et].t}</b><span class="tp-s" role="img" aria-label="Tela ${S.tl+1} de ${T.length}">${T.map((x,i)=>`<i class="${i<S.tl?'on':i===S.tl?'agora':''}"></i>`).join('')}</span>`:'Rascunho interno',e=$('tp-t');if(e._h!==h){e._h=h;e.innerHTML=h;}}
const linhaF=(at,i,t,d,x=ic('i-dir'))=>`<button type="button" class="fh-l" ${at}><i>${ic(i)}</i><span><b>${t}</b>${d?`<small>${d}</small>`:''}</span>${x}</button>`;
function opHTML(){const n=(L,k)=>L.find(x=>x.k===k).nome,cs=S.livre&&S.conv.length>1;
  return (cs?`<h3 class="fh-t">Conversas</h3><div class="fh-g">${S.conv.slice(0,5).map((c,i)=>`<button type="button" class="fh-l cv-l" data-cv="${i}" ${S.cv===c.t&&S.tela===''?'aria-current="true"':''}><span><b>${c.t}</b></span>${ic('i-dir')}</button>`).join('')}</div><h3 class="fh-t">Ajustes</h3>`:'')
    +(S.livre?'':`<div class="fh-g">${linhaF('data-jan="rende"','i-rende','Quanto rende','Um exemplo de 12 meses')}${linhaF('data-jan="niveis"','i-niv','Níveis do plano','O que cada um pede')}</div>`)
    +`<div class="fh-g">${S.livre?linhaF('data-jan="niveis"','i-niv','Níveis do plano','O que cada um pede'):''}${linhaF('data-a="fh-fundo"','i-fundo','Fundo e vidro',`${n(FUNDOS,FUNDO)} com ${n(VIDROS,VIDRO).toLowerCase()}`)}${linhaF(`data-a="fh-som" role="switch" aria-checked="${S.som}"`,S.som?'i-som':'i-mudo','Som da Sol',S.som?'Ligado':'Desligado','<span class="lig" aria-hidden="true"></span>')}${linhaF('data-a="fh-zera"','i-denovo','Recomeçar','Volta para a primeira pergunta')}</div><p class="fh-p">Regras de dezembro de 2026</p>`;}
function folhao(k){if(k===FH)return;const F=$('fh'),C=$('fh-c'),a=$('app'),era=FH,h0=C.offsetHeight;FH=k;if(k)a.dataset.fh=k;else delete a.dataset.fh;
  F.inert=!k;$('mesa').inert=!!k;document.querySelector('.trilho').inert=!!k;$('bt-menu').setAttribute('aria-expanded',String(!!k));
  if(!k){setTimeout(()=>{if(!FH)$('fundos').hidden=true;},reduz?0:520);$('bt-menu').focus({preventScroll:true});return;}
  const op=k==='op';$('fundos').hidden=op;$('fh-op').hidden=!op;$('fh-volta').hidden=op;$('fh-t').textContent=op?'Opções':'Fundo e vidro';
  if(op)$('fh-op').innerHTML=opHTML();else{$('fundos').dataset.g=$('fundos').dataset.g||'l';amostras();abaFu($('fundos').dataset.g);}
  C.scrollTop=0;if(era&&!reduz){const h1=C.offsetHeight;C.animate([{height:h0+'px'},{height:h1+'px'}],{duration:420,easing:'cubic-bezier(.16,1,.3,1)'});(op?$('fh-op'):$('fundos')).animate([{opacity:0,transform:`translateX(${op?-18:18}px)`},{opacity:1,transform:'none'}],{duration:360,easing:'cubic-bezier(.16,1,.3,1)'});}
  F.focus({preventScroll:true});}
function abaFu(g){$('fundos').dataset.g=g;document.querySelectorAll('.fu-abas button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.a==='fh-g-'+g)));}
/* No celular, sair da etapa deixa a conversa livre, com o atalho para voltar */
function saiEt(){const e=S.et;audio();clique();para();pausa();S.cv='';S.q='livre';S.ocup=false;S.sug=sugere();
  const h=falaHTML(S.pausa?`Paramos na etapa “${DJ.et[e].t}”. Quer continuar ou me perguntar algo?`:'O que você quer saber agora?','');
  vai('passos',{prep(){$('fio-in').innerHTML=pronta(h);$('fio').scrollTop=0;S.rumo={alvo:'livre',resp:'',fala:h};}});}
/* Recomeçar apaga o que a pessoa já fez, então a folha pergunta antes */
function folhaToca(a){audio();clique();
  if(a==='fh-fecha')folhao('');else if(a==='fh-volta')folhao('op');else if(a==='fh-fundo')folhao('fundo');else if(a==='fh-g-l'||a==='fh-g-j')abaFu(a.slice(-1));
  else if(a==='fh-som'){$('som').click();$('fh-op').innerHTML=opHTML();const b=$('fh-op').querySelector('[data-a="fh-som"]');b.focus({preventScroll:true});}
  else if(a==='fh-zera'){if(!S.passo&&!S.livre){folhao('');return $('refaz').click();}$('fh-op').innerHTML=`<div class="fh-g fh-q"><b>Recomeçar do zero?</b><p>As suas respostas, as etapas concluídas, a sua meta e as conversas são apagadas.</p><div><button type="button" data-a="fh-nao">Cancelar</button><button type="button" data-a="fh-sim">Recomeçar</button></div></div>`;$('fh-op').querySelector('button').focus({preventScroll:true});}
  else if(a==='fh-nao')$('fh-op').innerHTML=opHTML();
  else if(a==='fh-sim'){folhao('');$('refaz').click();}}
/* Puxar a folha para baixo fecha */
{const F=$('fh'),C=$('fh-cab');let y0=null,t0=0,dy=0;C.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;y0=e.clientY;t0=performance.now();dy=0;C.setPointerCapture(e.pointerId);F.style.transition='none';});
  C.addEventListener('pointermove',e=>{if(y0===null)return;dy=Math.max(0,e.clientY-y0);F.style.transform=`translateY(${dy}px)`;});
  const fim=()=>{if(y0===null)return;y0=null;F.style.transition='';F.style.transform='';if(dy>90||(dy>24&&dy/(performance.now()-t0)>.55))folhao('');};C.addEventListener('pointerup',fim);C.addEventListener('pointercancel',fim);}
/* O teclado do celular cobre a página sem avisar: a janela encolhe junto com o que sobra da tela */
let TEC=false;
function teclado(){const V=window.visualViewport,a=$('app'),f=document.activeElement,meu=!!f&&f.matches('[data-mti]'),campo=cel()&&!!f&&(meu||f.matches('.pede input')),falta=V&&V.scale<1.05?Math.round(innerHeight-V.height-V.offsetTop):0,on=campo&&(falta>120||innerHeight<520);
  a.style.top=on&&V.offsetTop>1?V.offsetTop+'px':'';a.style.bottom=on&&falta>1?falta+'px':'';if(on!==TEC){TEC=on;a.toggleAttribute('data-tec',on);}medir();if(on){if(meu)f.scrollIntoView({block:'center'});else $('fio').scrollTop=0;}}
if(window.visualViewport){visualViewport.addEventListener('resize',teclado);visualViewport.addEventListener('scroll',teclado);}
document.addEventListener('focusin',e=>{if(e.target.matches&&e.target.matches('.pede input,[data-mti]'))setTimeout(teclado,60);});document.addEventListener('focusout',()=>setTimeout(teclado,60));
matchMedia('(max-width:720px)').addEventListener('change',()=>{folhao('');pousa();menu(!estreita()&&S.livre);if(S.livre&&S.tela==='inicio')$('atalhos-in').innerHTML=larHTML();$('dock-in')._k='';dock();aba();});
pousa();
/* ----- O trilho das etapas, à direita da conversa: cartão com progresso quando sobra espaço, só os círculos quando sobra pouco ----- */
let TRL='',TRE='',TRP=-1;
function trilhoEt(){const n=$('trl'),m=$('mesa'),lado=(m.clientWidth-$('compo').offsetWidth)/2,k=!S.et||!$('app').hasAttribute('data-passo')||innerWidth<=1040||m.clientHeight<520?'':lado>=304?'nomes':lado>=94?'pontos':'';
  if(k){n.style.setProperty('--tw',Math.max(256,Math.min(312,lado-48))+'px');if(k!==n.dataset.k)n.dataset.k=k;}if(k!==TRL){TRL=k;TRE='';n.toggleAttribute('data-on',!!k);n.inert=!k;}
  if(!k)return;
  if(!n.firstChild){let i=0;n.innerHTML=`<h2>Passo a passo</h2><div class="trl-m"><span id="trl-e"></span><span><b><span id="trl-p">0</span>%</b> concluído</span></div><div class="trl-s" aria-hidden="true">${ETAPAS.map(()=>'<i><u></u></i>').join('')}</div>
    <ol>${ETAPAS.map(e=>`<li data-e="${e}"><button type="button" data-et="${e}"><span class="trl-c" aria-hidden="true"><b>${++i}</b><i>${ic('i-check')}</i></span><span class="trl-t">${DJ.et[e].t}</span><span class="trl-q"></span></button></li>`).join('')}</ol>`;
    n.insertAdjacentHTML('beforeend','<span class="trl-d" aria-hidden="true"></span>');
    const d=n.lastElementChild,o=n.querySelector('ol'),fecha=()=>d.classList.remove('on'),abre=x=>{const l=x.target.closest('li');if(!l)return fecha();d.textContent=DJ.et[l.dataset.e].t;d.style.top=l.getBoundingClientRect().top-n.getBoundingClientRect().top+l.offsetHeight/2+'px';d.classList.add('on');};
    o.addEventListener('scroll',()=>{bordaTrl();fecha();},{passive:true});o.addEventListener('pointerover',abre);o.addEventListener('pointerleave',fecha);o.addEventListener('focusin',abre);o.addEventListener('focusout',fecha);}
  const L=[...n.querySelectorAll('li')],G=n.querySelectorAll('.trl-s i');let soma=0;
  $('trl-e').textContent=`Etapa ${ETAPAS.indexOf(S.et)+1} de ${ETAPAS.length}`;
  L.forEach((l,i)=>{const e=l.dataset.e,ok=S.vistas.includes(e),eu=e===S.et,b=l.firstElementChild,a=S.tls[e]||0,T=telas(e).length,p=ok?1:eu||a?a/(T-1):0;soma+=p;
    for(const x of [l,G[i]]){x.classList.toggle('ok',ok);x.classList.toggle('nesta',eu);x.style.setProperty('--p',p.toFixed(3));}
    b.disabled=eu;if(eu)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
    b.lastElementChild.innerHTML=eu?`<span class="sr">Tela </span>${S.tl+1}<span aria-hidden="true">/</span><span class="sr"> de </span>${T}`:ok?'<span class="sr">Concluída</span>':a?`<span class="sr">Parou na tela ${a+1}</span>`:'';});
  const pc=Math.round(soma/ETAPAS.length*100);if(pc!==TRP){TRP=pc;contaN($('trl-p'),pc);}
  const o=n.querySelector('ol'),eu=n.querySelector('li.nesta');if(eu&&TRE!==S.et+k){const vai=TRE!=='';TRE=S.et+k;o.scrollTo({top:eu.offsetTop-(o.clientHeight-eu.offsetHeight)/2,behavior:vai&&!reduz?'smooth':'instant'});}
  bordaTrl();}
function bordaTrl(){const o=$('trl').querySelector('ol');if(!o)return;o.toggleAttribute('data-c',o.scrollTop>4);o.toggleAttribute('data-b',o.scrollHeight-o.clientHeight-o.scrollTop>4);}
if(window.ResizeObserver){const o=new ResizeObserver(trilhoEt);o.observe($('mesa'));o.observe($('compo'));}
