/* ===== Fundos: nove luzes desenhadas na placa de vídeo, sempre escuras e com grão de filme =====
   R = tamanho em pixels, T = tempo, V = voz da Sol (0 a 1), E = pixels por ponto da tela, M = mouse */
const GLSL=`precision highp float;uniform vec2 R,M;uniform float T,V,E,K;uniform vec4 J;uniform sampler2D G;vec2 FC;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float f3(vec2 p){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s/.875;}
float g(float x,float s){x/=s;return exp(-x*x);}
vec3 base(vec2 u){return mix(vec3(.034,.046,.054),vec3(.007,.009,.010),smoothstep(0.,.95,u.y));}
`;
/* O vidro líquido: a janela vira uma lente. O miolo ondula devagar, como água parada, e a borda dobra a luz que vem de fora */
const FIM=`float onda(vec2 q){float t=T*.055;vec2 w=vec2(n(q*.95+vec2(t,3.)),n(q*.95+vec2(7.,-t*.8)));return n(q*1.15+w*2.1+vec2(-t*.5,t*.7));}
void main(){FC=gl_FragCoord.xy;float ca=0.,lu=0.,so=0.;
if(K>0.){vec2 me=(J.zw-J.xy)*.5,d0=FC-(J.xy+J.zw)*.5,q=abs(d0)-me+K;ca=1.-smoothstep(-1.,0.,length(max(q,0.))+min(max(q.x,q.y),0.)-K);
if(ca>0.){float Z=max(K,62.*E),es=min(R.x,R.y)*.5;vec2 z=max(abs(d0)-(me-Z),0.);float l=length(z),b=clamp(l/Z,0.,1.);vec2 N=l>0.?sign(d0)*z/l:vec2(0.),a=d0/es;b=b*b*b;
float o=onda(a);vec2 gr=vec2(onda(a+vec2(.02,0.))-o,onda(a+vec2(0.,.02))-o)/.02;
FC+=gr*es*.105+N*b*46.*E;vec3 L=normalize(vec3(-.45,.78,.60)),no=normalize(vec3(-gr*.42,1.));
lu=pow(max(dot(no,normalize(L+vec3(0.,0.,1.))),0.),70.)*(1.-b);so=dot(no.xy,L.xy)*(1.-b*.6);}}
vec2 p=(FC*2.-R)/min(R.x,R.y)+M*.035,u=FC/R;vec3 c=cena(p,u)*(1.+V*.16);
c*=1.+ca*so*.55;c+=ca*lu*vec3(.60,.86,.70)*(.030+.34*dot(c,vec3(.34)));
c+=(h(gl_FragCoord.xy/E+.5)-.5)*mix(.012+.05*dot(c,vec3(.3,.5,.2)),.008,ca);gl_FragColor=vec4(c,1.);}`;
/* A borda: em cada ponto, olha a luz do fundo logo ali atrás e devolve essa mesma luz. Onde passa a aurora, ela acende; no escuro, quase some.
   Um fio fino, um segundo fio por dentro (a espessura do vidro), um brilho que se espalha para dentro e uma sombra macia para fora. F = força */
const BORDA=`vec3 olha(vec2 x){FC=x;return cena((x*2.-R)/min(R.x,R.y)+M*.035,x/R);}
void main(){vec2 d0=gl_FragCoord.xy-(J.xy+J.zw)*.5,q=abs(d0)-(J.zw-J.xy)*.5+K;float d=(length(max(q,0.))+min(max(q.x,q.y),0.)-K)/E;
if(d>60.||d<-54.){gl_FragColor=vec4(0.);return;}
vec2 N=(q.x>0.&&q.y>0.?normalize(q):q.x>q.y?vec2(1.,0.):vec2(0.,1.))*sign(d0),b=gl_FragCoord.xy-N*d*E,g2=vec2(-N.y,N.x);
vec3 l=olha(b+N*26.*E)*.34+olha(b-N*34.*E+g2*30.*E)*.33+olha(b-N*34.*E-g2*30.*E)*.33;
float lu=dot(l,vec3(.30,.55,.15)),cima=max(dot(N,normalize(vec2(-.35,.94))),0.);
l=max(l-vec3(.016,.020,.022),0.);vec3 co=mix(l*1.55,vec3(.80,1.,.90)*lu*1.5,.38);co=co/(1.+co*.55);
float fi=exp(-pow((d+.7)/.85,2.)),se=exp(-pow((d+5.)/2.4,2.)),de=smoothstep(.6,-.6,d)*exp(min(d,0.)/8.),la=smoothstep(.6,-.6,d)*exp(min(d,0.)/24.),fo=smoothstep(-.6,.6,d)*exp(-max(d,0.)/14.);
vec3 c=co*(fi*.66+se*.10+de*.20+la*.12+fo*.10)*F+vec3(.62,.74,.68)*(fi*(.030+.050*cima)+de*.010*cima)*F;
c+=(h(gl_FragCoord.xy)-.5)*.006*smoothstep(54.,20.,abs(d));c=max(c,0.);
float so=step(0.,d)*exp(-d/17.)*(.24-.12*N.y)*smoothstep(60.,30.,d);
gl_FragColor=vec4(c,clamp(max(so,max(c.r,max(c.g,c.b))*.5),0.,1.));}`;
const FORCA={fosco:1,cristal:1.2,liquido:1.25,fume:.7};
const FUNDOS=[
{k:'aurora',nome:'Aurora',vidro:34,lx:'24%',ly:'0%',cena:`
vec3 cena(vec2 p,vec2 u){float t=T*.045,la=step(1.,R.x/R.y),an=mix(.98,.60,la);vec2 e=vec2(cos(an),sin(an)),k=vec2(dot(p-vec2(-.12,.12),e),dot(p-vec2(-.12,.12),vec2(-e.y,e.x)));
float w=(f3(vec2(k.x*.6-t,t*.7))-.5)*.62,d=k.y-w,lu=g(k.x+.30,1.05);
float a=mix(.09,.20,smoothstep(.9,-1.3,k.x));
float fio=(d>0.?g(d,a*1.35):g(d,a*.8))*lu;
float sobe=(d>0.?exp(-d/.62):exp(d/.13))*g(k.x+1.25,1.15);
float dobra=p.y+.42-.30*sin(p.x*1.25+.6+t)-.18*f3(p*.8+t);
float desce=smoothstep(.10,-.20,d)*smoothstep(-.34,.70,dobra)*exp(-max(-d,0.)*.42)*smoothstep(-.9,1.1,p.x);
float veu=f3(vec2(k.x*.8+3.,k.y*2.6-t*1.6));
return base(u)+vec3(.225,.500,.355)*fio*(.72+.42*veu)+vec3(.115,.300,.150)*sobe*(.70+.5*veu)+vec3(.050,.168,.134)*desce*(.7+.6*veu);}`},
{k:'feixes',nome:'Feixes',vidro:15,lx:'66%',ly:'0%',cena:`
vec3 cena(vec2 p,vec2 u){float as=R.x/min(R.x,R.y),al=R.y/min(R.x,R.y);vec2 o=vec2(as*.34,al+.22),v=p-o;float a=atan(v.x,-v.y)+.16,l=length(v);
float r=pow(n(vec2(a*5.2+T*.035,1.7)),2.)*.92+pow(n(vec2(a*10.-T*.05,8.3)),3.)*.42;
float co=g(a,.78),q=exp(-l*.74),ne=exp(-l*1.55);float po=.86+.28*f3(p*1.4+vec2(T*.03,-T*.05));
vec3 pe=mix(vec3(.62,.86,.70),vec3(.16,.44,.31),smoothstep(.15,1.7,l));pe=mix(pe,vec3(.10,.36,.36),smoothstep(-.1,.9,a)*.55);
return base(u)+pe*(1.-exp(-(r*co*q*2.1*po+ne*.26)*1.15))*.92;}`},
{k:'pontos',nome:'Pontos',vidro:11,lx:'18%',ly:'0%',cena:`
vec3 cena(vec2 p,vec2 u){float as=R.x/min(R.x,R.y),al=R.y/min(R.x,R.y);vec2 e=normalize(vec2(.80,-.60)),q=p-vec2(-as,al);float x=dot(q,e),y=dot(q,vec2(-e.y,e.x));
float w=(f3(vec2(x*.7-T*.03,2.))-.5)*.16;
float a=g(y+.18+w,.40)*exp(-x*.62),b=g(y-as*.62-w,.21)*exp(-max(x,0.)*.50)*.80;
vec3 l=vec3(.055,.235,.180)*a*1.5+vec3(.075,.270,.165)*b*1.75;
vec2 c=mod(FC,22.*E)-11.*E;float pt=1.-smoothstep(.55*E,1.25*E,length(c));
float br=n(floor(FC/(22.*E))*.35+T*.12);
return base(u)*.85+l+pt*(vec3(.075,.090,.085)+l*2.4*(.45+br));}`},
{k:'letras',nome:'Caracteres',vidro:14,lx:'50%',ly:'0%',cena:`
vec3 cena(vec2 p,vec2 u){float as=R.x/min(R.x,R.y),al=R.y/min(R.x,R.y);vec2 ce=vec2(12.,18.)*E,id=floor(FC/ce),q=((id+.5)*ce*2.-R)/min(R.x,R.y);
vec2 z=(p-vec2(0.,-al*1.05))/vec2(as*1.12,al*1.72),y=(q-vec2(0.,-al*1.05))/vec2(as*1.12,al*1.72);
float on=(f3(vec2(q.x*1.1+T*.05,q.y*1.3-T*.03))-.5)*.34,ca=smoothstep(.70,1.30,length(y)+on),gl=smoothstep(.62,1.45,length(z)+on*.6);
float ru=h(id+floor(T*.7+h(id)*9.)*.37),i=floor(clamp(ca*9.+(ru-.5)*1.6,0.,9.));
vec2 f=fract(FC/ce);float gf=texture2D(G,vec2((i+f.x)/10.,f.y)).r;
vec3 co=mix(vec3(.05,.22,.17),vec3(.24,.62,.36),smoothstep(.1,.9,ca));co=mix(co,vec3(.60,.80,.48),smoothstep(.72,1.,ca)*.6);
float livre=mix(.20,1.,smoothstep(as*.34,as*.88,abs(p.x)));livre=mix(livre,1.,smoothstep(al*.62,al*.95,p.y));
return base(u)*.9+vec3(.048,.190,.130)*gl*1.05+co*gf*ca*.80*livre;}`},
{k:'orbita',nome:'Órbita',vidro:13,lx:'80%',ly:'12%',cena:`
vec3 cena(vec2 p,vec2 u){float as=R.x/min(R.x,R.y),al=R.y/min(R.x,R.y);vec2 q=p-vec2(0.,al*.10);float a=atan(q.y,q.x),l=length(q);vec2 d=q/max(l,.001);
float w=(f3(d*1.25+vec2(T*.06,-T*.04))-.5)*.035,r0=mix(1.02,1.24,step(1.2,as)),x=l-r0-w;
float lz=pow(.5+.5*cos(a-1.05-T*.07),2.4),l2=pow(.5+.5*cos(a+2.35-T*.05),3.);
float fi=exp(-abs(x)/.009),de=x<0.?exp(x/.30):exp(-x/.075),fo=exp(-max(x,0.)/.42)*step(0.,x);
vec3 co=mix(vec3(.10,.42,.30),vec3(.44,.74,.36),lz);co=mix(co,vec3(.07,.40,.42),l2*.8);
float b=.10+lz+l2*.62;
return base(u)*.9+co*(de*.46*b+fo*.17*b)+(co*.75+.25)*fi*b*.72;}`},
{k:'seda',nome:'Seda',vidro:16,lx:'22%',ly:'0%',cena:`
float dobra(float f){float x=fract(f);return pow(x,1.9)*smoothstep(1.,.84,x);}
vec3 cena(vec2 p,vec2 u){float t=T*.030;vec2 q=mat2(.80,-.60,.60,.80)*p;
float a=n(q*vec2(.42,.70)+vec2(t,-t*.6)+2.),b=n(q*vec2(.75,1.05)+a*1.5+vec2(4.-t*.8,t*.4));
float f=q.y*1.35+a*2.3+b*1.25,s=dobra(f),s2=dobra(f*1.7+b*.9+.35);
float lz=.20+.80*smoothstep(-1.1,1.5,p.y*.75-p.x*.50),fi=exp(-pow((fract(f)-.86)/.035,2.));
return base(u)+mix(vec3(.03,.11,.085),vec3(.15,.41,.27),s)*(s*.92+s2*.26)*lz+vec3(.40,.70,.52)*fi*lz*.13;}`},
{k:'fios',nome:'Fios',vidro:12,lx:'70%',ly:'0%',cena:`
vec3 cena(vec2 p,vec2 u){float t=T*.10,px=2.*E/min(R.x,R.y);vec2 q=mat2(.95,.31,-.31,.95)*p;vec3 c=vec3(0.);
float ab=.05+.42*smoothstep(0.,1.7,abs(q.x+.55)),me=.24*sin(q.x*1.1+t*1.2)+.10*sin(q.x*2.3-t*.8);
for(int i=0;i<20;i++){float k=float(i)/19.-.5,y=me+k*ab*2.3+.12*ab*sin(q.x*2.6-t*1.4+k*9.),d=abs(q.y-y);
float br=.22+.78*pow(.5+.5*sin(q.x*1.5-t*4.+k*7.),4.);
c+=mix(vec3(.07,.34,.27),vec3(.40,.70,.32),k+.5)*(exp(-d/(px*.9))*.46+exp(-d/.05)*.035)*br;}
return base(u)+c+vec3(.05,.17,.12)*g(q.y-me,.42)*.55;}`},
{k:'relevo',nome:'Relevo',vidro:9,lx:'30%',ly:'0%',cena:`
float ht(vec2 p){vec2 o=vec2(T*.014,-T*.010),q=mat2(.80,.60,-.60,.80)*p;return n(q*.85+o+3.)*.56+n(p*1.05-o+vec2(9.,1.))*.30+n(q*2.1+o*1.6+5.)*.14;}
vec3 cena(vec2 p,vec2 u){float a=ht(p),e=.01;vec2 gr=vec2(ht(p+vec2(e,0.))-a,ht(p+vec2(0.,e))-a)/e;float N=30.,v=a*N,le=length(gr);
float d=abs(fract(v+.5)-.5)/(N*le+.03)*min(R.x,R.y)*.5,mt=step(mod(floor(v+.5),4.),.5);
float li=(1.-smoothstep(mix(.35,.75,mt)*E,mix(1.15,1.7,mt)*E,d))*smoothstep(.05,.22,le);
float so=clamp(.5+dot(gr,vec2(-.60,.80))*.85,0.,1.),lz=1.-.72*smoothstep(.3,2.3,length(p-vec2(-1.1,.9)));
return base(u)*.95+vec3(.050,.180,.125)*so*so*lz*.75+li*mix(vec3(.08,.23,.17),vec3(.36,.70,.45),so)*(.34+.5*mt)*lz;}`},
{k:'agua',nome:'Água',vidro:12,lx:'36%',ly:'0%',cena:`
vec3 cena(vec2 p,vec2 u){float t=T*.22,c=1.,as=R.x/min(R.x,R.y);vec2 q=mat2(.92,.39,-.39,.92)*p*vec2(1.9,2.5)+n(p*.7+T*.03)*1.1-250.,i=q;
for(int k=0;k<5;k++){float w=t*(1.-3.5/float(k+1));i=q+vec2(cos(w-i.x)+sin(w+i.y),sin(w-i.y)+cos(w+i.x));c+=1./length(vec2(q.x/(sin(i.x+w)*200.),q.y/(cos(i.y+w)*200.)));}
c=1.17-pow(c/5.,1.4);c=clamp(pow(abs(c),7.),0.,1.);
float lz=exp(-length((p-vec2(-as*.25,1.15))*vec2(.62,1.))*.95);
return base(u)+vec3(.045,.190,.140)*lz*1.25+mix(vec3(.10,.38,.28),vec3(.52,.84,.60),c)*c*lz*.80;}`}];

function motor(cv,op){const gl=cv.getContext('webgl',Object.assign({antialias:false,depth:false,powerPreference:'low-power'},op));if(!gl)return null;
  const P={};let tex=null;
  const casca=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost())console.error(gl.getShaderInfoLog(o));return o;};
  function prog(k,src){if(P[k])return P[k];const p=gl.createProgram();gl.attachShader(p,casca(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(p,casca(gl.FRAGMENT_SHADER,src));
    gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);const u={};['R','M','T','V','E','G','F','J','K','S','W','B','Q','D','L','A','X','Y','P','Z','C','H','I','O'].forEach(n=>u[n]=gl.getUniformLocation(p,n));return P[k]={p,u};}
  function monta(){for(const k in P)delete P[k];gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);tex=null;}
  function letras(){if(tex)return;const c=document.createElement('canvas'),x=c.getContext('2d');c.width=480;c.height=72;x.fillStyle='#000';x.fillRect(0,0,480,72);x.fillStyle='#fff';x.font='500 50px "Geist Mono",ui-monospace,Consolas,monospace';x.textAlign='center';x.textBaseline='middle';
    [...' ·:+x%G8#@'].forEach((l,i)=>x.fillText(l,i*48+24,38));tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,gl.LUMINANCE,gl.UNSIGNED_BYTE,c);
    [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(a=>gl.texParameteri(gl.TEXTURE_2D,a[0],a[1]));}
  cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',monta);monta();
  return {gl,refazLetras(){tex=null;},desenha(k,src,v){if(gl.isContextLost())return;const {p,u}=prog(k,src);gl.useProgram(p);const al=v.alvo,vw=al?al.w:cv.width,vh=al?al.h:cv.height;gl.bindFramebuffer(gl.FRAMEBUFFER,al?al.f:null);if(u.G){letras();gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(u.G,0);}
    if(v.B&&u.B){gl.bindTexture(gl.TEXTURE_2D,v.B);gl.uniform1i(u.B,0);}if(u.S)gl.uniform1f(u.S,v.S);if(u.W)gl.uniform2fv(u.W,v.W);if(u.Q)gl.uniform2fv(u.Q,v.Q);if(u.D)gl.uniform4fv(u.D,v.D);if(u.L)gl.uniform1f(u.L,v.L);if(u.A)gl.uniform1f(u.A,v.A);if(u.X){gl.uniform3fv(u.X,v.X);gl.uniform3fv(u.Y,v.Y);gl.uniform4fv(u.P,v.P);gl.uniform4fv(u.Z,v.Z);gl.uniform1f(u.C,v.C);}if(u.I){gl.uniform1f(u.I,v.I||0);if(v.H){gl.uniform4fv(u.H,v.H);gl.uniform1f(u.O,v.O);}}
    gl.viewport(0,0,vw,vh);gl.uniform2f(u.R,vw,vh);gl.uniform1f(u.T,v.t);gl.uniform1f(u.V,v.v||0);gl.uniform1f(u.E,v.e||1);gl.uniform2f(u.M,v.mx||0,v.my||0);if(u.F)gl.uniform1f(u.F,v.f||0);if(u.K){gl.uniform1f(u.K,v.jan?v.raio:0);if(v.jan)gl.uniform4fv(u.J,v.jan);}
    gl.drawArrays(gl.TRIANGLES,0,3);}};}
const fonteFundo=k=>{const F=FUNDOS.find(f=>f.k===k);return GLSL+F.cena+FIM;},fonteBorda=k=>GLSL.replace('uniform float T,V,E,K;','uniform float T,V,E,K,F;')+FUNDOS.find(f=>f.k===k).cena+BORDA;

/* A base da janela, onde fica o menu: vidro grosso e jateado. A luz do fundo passa por trás dela, bem desfocada, e o cartão do conteúdo
   fica por cima, com sombra na base e uma borda que acende onde a luz passa. Quatro passos: o fundo em miniatura, dois desfoques e o acabamento */
const MINI=8;
const BASE_A=`uniform float S;uniform vec2 W;
vec3 olha(vec2 x){FC=x;return cena((x*2.-W)/min(W.x,W.y)+M*.035,x/W);}
void main(){vec2 i=gl_FragCoord.xy;vec3 c=vec3(0.);for(int k=0;k<4;k++){float f=float(k);c+=olha((i-.5+vec2(h(i+f*7.1),h(i*1.3+f*3.7+9.)))*S);}
gl_FragColor=vec4(sqrt(clamp(c*.25,0.,1.)),1.);}`;
const BASE_B=`precision highp float;uniform sampler2D B;uniform vec2 R,Q;
void main(){vec2 u=gl_FragCoord.xy/R;vec3 c=vec3(0.);float s=0.;for(int i=-14;i<=14;i++){float f=float(i),w=exp(-f*f/72.);vec3 t=texture2D(B,u+Q*f/R).rgb;c+=t*t*w;s+=w;}
gl_FragColor=vec4(sqrt(c/s),1.);}`;
const BASE_C=`uniform sampler2D B;uniform vec4 D;uniform float L,A;uniform vec3 X,Y;uniform vec4 P,Z,H;uniform float C,I,O;
vec3 des(vec2 x){vec3 c=texture2D(B,clamp(x/R,.002,.998)).rgb;return c*c;}
float onda(vec2 q){float t=T*.05;vec2 w=vec2(n(q*.8+vec2(t,3.)),n(q*.8+vec2(7.,-t*.8)));return n(q*.95+w*1.8+vec2(-t*.5,t*.7));}
float cx(vec2 x){vec2 q=abs(x-(D.xy+D.zw)*.5)-(D.zw-D.xy)*.5+L;return (length(max(q,0.))+min(max(q.x,q.y),0.)-L)/E;}
float ct(vec2 x){vec2 q=abs(x-(H.xy+H.zw)*.5)-(H.zw-H.xy)*.5+O;return (length(max(q,0.))+min(max(q.x,q.y),0.)-O)/E;}
void main(){vec2 x=gl_FragCoord.xy,j=J.zw-J.xy,u=(x-J.xy)/j,a=(x*2.-R)/min(R.x,R.y);float d=cx(x),k=I>.003?ct(x):99.;if(d<-60.&&k>2.){gl_FragColor=vec4(0.);return;}
float o=onda(a);vec2 gr=vec2(onda(a+vec2(.03,0.))-o,onda(a+vec2(0.,.03))-o)/.03;
/* Z.w = quanto o vidro escorre: dobras largas que entortam o fundo e pegam a luz */
vec2 g2=vec2(0.);float fo=0.,br2=0.;if(Z.w>0.){vec2 q=a*1.45+vec2(4.,1.);float k=onda(q);g2=vec2(onda(q+vec2(.03,0.))-k,onda(q+vec2(0.,.03))-k)/.03;vec3 n2=normalize(vec3(-g2*1.25,1.));fo=clamp(dot(n2,normalize(vec3(-.52,.62,.58)))-.58,-.36,.5)*Z.w;br2=pow(max(dot(n2,normalize(vec3(-.40,.46,1.))),0.),26.)*Z.w;}
vec3 b=des(x+gr*34.*E*P.w-g2*62.*E*Z.w);float lb=dot(b,vec3(.30,.55,.15));b=max(mix(vec3(lb),b,1.04*P.y),0.);b=b/(1.+dot(b,vec3(.30,.55,.15))*2.4);
vec2 pe=(x-vec2(J.x,J.w))/E;float canto=exp(-length(pe*vec2(1.,.62))/300.),alto=smoothstep(-.1,1.,u.y);
vec3 c=b*mix(.56,.96,alto)*P.x+mix(Y,X,alto)+mix(vec3(.066),vec3(.054,.076,.065),min(P.y,1.))*canto*Z.x;
c*=1.+dot(gr,vec2(-.45,.78))*.16*P.w+fo*.95;c+=br2*vec3(.62,1.,.78)*(.012+.34*lb);
vec3 no=normalize(vec3(-gr*.55,1.));c+=pow(max(dot(no,normalize(normalize(vec3(-.45,.78,.60))+vec3(0.,0.,1.))),0.),64.)*Z.y*vec3(.62,.88,.72)*(.050+.55*lb);
/* C = mais escuro ou mais claro. O teto segura a leitura do texto branco */
c=c*C+max(C-1.,0.)*vec3(.030,.037,.034);c/=1.+max(dot(c,vec3(.30,.55,.15))-.20,0.)*2.2;
/* A sombra do cartão: larga e quase imperceptível, sem faixa escura na divisa */
vec3 cv=c;float so=(exp(-max(cx(x+vec2(0.,8.*E)),0.)/30.)*.10+exp(-max(cx(x+vec2(0.,20.*E)),0.)/90.)*.09)*Z.z;c*=1.-so;
vec2 m=(D.xy+D.zw)*.5,q=abs(x-m)-(D.zw-D.xy)*.5+L,N=(q.x>0.&&q.y>0.?normalize(q):q.x>q.y?vec2(1.,0.):vec2(0.,1.))*sign(x-m);
vec2 bo=x-N*d*E;vec3 l=des(bo-N*26.*E)*.6+des(bo+N*16.*E)*.4;float lu=dot(l,vec3(.30,.55,.15)),ci=max(dot(N,normalize(vec2(-.40,.92))),0.);
l=max(l-vec3(.014,.018,.020),0.);vec3 co=mix(l*1.7,vec3(.80,1.,.90)*lu*1.6,.40);co=co/(1.+co*.55);
float fi=exp(-pow((d+.7)/.8,2.)),se=exp(-pow((d+4.6)/2.2,2.)),de=step(d,.4)*exp(min(d,0.)/9.),la=step(d,.4)*exp(min(d,0.)/26.);
vec3 br=co*(fi*.80+se*.10+de*.16+la*.10)+vec3(.62,.76,.69)*(fi*(.050+.120*ci)+de*.012*ci);
float co2=smoothstep(-.6,.6,d),gz=(h(x+fract(T)*61.)+h(x*1.7+11.)-1.)/255.*1.6;
float cb=P.z;vec3 f=c*co2*cb+br+gz*co2;float al=max(co2*(cb+(1.-cb)*so),clamp(max(br.r,max(br.g,br.b))*.6,0.,1.));vec4 fim=vec4(max(f,0.),al);
/* O cartão do trilho: mais luz no alto, e embaixo ele se desfaz na página. A borda só acende onde a luz do fundo passa */
if(k<2.){float y=clamp((x.y-H.y)/(H.w-H.y),0.,1.);vec2 m2=(H.xy+H.zw)*.5,q2=abs(x-m2)-(H.zw-H.xy)*.5+O,N2=(q2.x>0.&&q2.y>0.?normalize(q2):q2.x>q2.y?vec2(1.,0.):vec2(0.,1.))*sign(x-m2);
vec3 l2=max(des(x-N2*(k+14.)*E)-vec3(.010,.014,.015),0.);float lu2=dot(l2,vec3(.30,.55,.15)),c2=max(dot(N2,normalize(vec2(-.30,.95))),0.);
float cob=mix(.44,.91,smoothstep(0.,1.,y))*mix(.7,1.,cb),f2=exp(-pow((k+.8)/.9,2.)),d2=step(k,.4)*exp(min(k,0.)/18.);
vec3 co2b=mix(l2*1.6,vec3(.80,1.,.90)*lu2*1.5,.4);co2b=co2b/(1.+co2b*.6);
vec3 vi=(cv*1.18+vec3(.013,.0175,.0155))*cob+(co2b*(f2*.55+d2*.13)+vec3(.62,.76,.69)*(f2*(.014+.080*c2)+d2*.011*c2))*mix(.30,1.,y)+gz;
float bo2=smoothstep(.7,-.7,k)*I;fim=vec4(max(vi,0.),cob)*bo2+fim*(1.-cob*bo2);}
gl_FragColor=fim*A;}`;
/* Os acabamentos do menu. x e y = a cor do vidro no alto e embaixo; p = luz do fundo, saturação, quanto cobre, relevo; z = luz no canto, brilho, sombra do cartão */
const MENUS=[
{k:'fosco',nome:'Fosco',x:[.052,.067,.062],y:[.030,.038,.037],p:[1,1,1,1],z:[1,0,1]},
{k:'cristal',nome:'Cristal',x:[.150,.190,.172],y:[.050,.064,.060],p:[.9,1.1,.34,1.2],z:[1.6,.5,1.1]},
{k:'liquido',nome:'Líquido',x:[.060,.080,.072],y:[.030,.042,.038],p:[1.2,1.15,.86,1.4],z:[.9,.4,1],w:1},
{k:'fume',nome:'Fumê',x:[.021,.026,.025],y:[.010,.013,.013],p:[.40,.9,.92,1],z:[.40,0,1]},
{k:'esmeralda',nome:'Esmeralda',x:[.022,.118,.074],y:[.010,.058,.038],p:[1.05,1.25,1,1.2],z:[.8,.25,1]},
{k:'grafite',nome:'Grafite',x:[.086,.090,.092],y:[.048,.051,.053],p:[.55,.10,1,.8],z:[.9,0,1]},
{k:'nevoa',nome:'Névoa',x:[.158,.188,.176],y:[.096,.116,.108],p:[1,.85,1,1],z:[1.3,0,1.3]},
{k:'noite',nome:'Noite',x:[.016,.020,.020],y:[.007,.009,.009],p:[.10,.8,1,.6],z:[.20,0,.6]}];
let MENU='fosco',MCLARO=0;
const alvoMenu=(k=MENU,c=MCLARO)=>{const m=MENUS.find(f=>f.k===k);return [...m.x,...m.y,...m.p,...m.z,m.w||0,c<0?1+c/100*.62:1+c/100*1.25];};
const dadosMenu=v=>({X:v.slice(0,3),Y:v.slice(3,6),P:v.slice(6,10),Z:v.slice(10,14),C:v[14]});
/* Quanto mais claro o menu, menos apagado o texto pequeno */
const apagadoMenu=()=>$('app').style.setProperty('--ap',(.64+(MENU==='nevoa'?.10:0)+Math.max(0,MCLARO)/100*.16).toFixed(2));
function usaMenu(k,guarda){if(!MENUS.some(f=>f.k===k))k='fosco';const muda=k!==MENU;MENU=k;$('app').dataset.fmenu=k;apagadoMenu();marcaGrupo('fu-n','menu',k);if(LUZ)LUZ.pinta();if(guarda){if(muda){audio();troca();}guardaE('sol-menu-2',k);}}
function claroMenu(v,guarda){MCLARO=Math.max(-100,Math.min(100,Math.round(+v||0)));const r=$('fu-luz');r.value=MCLARO;apagadoMenu();r.setAttribute('aria-valuetext',MCLARO?`${Math.abs(MCLARO)}% mais ${MCLARO<0?'escuro':'claro'}`:'Padrão');if(LUZ)LUZ.pinta();if(guarda)guardaE('sol-menuluz-2',MCLARO);}
/* As amostras do menu usam o mesmo desenho da base, em miniatura, sobre o fundo escolhido */
let AMB=null;
function menuzinhos(){const L=$('fu-n');if(!AM||!L.children.length)return;if(!AMB){const c=document.createElement('canvas');c.width=264;c.height=190;AMB={c,m:vidroBase(c)};}if(!AMB.m)return;
  const J=[22,-40,320,168],D=[126,-50,340,156],v={t:12,e:.62,jan:J,raio:24,D,L:18,A:1};AM.c.height=190;AM.m.desenha(FUNDO,fonteFundo(FUNDO),{t:12,e:.62,jan:VIDRO==='liquido'?J:null,raio:24});AMB.m.mini(FUNDO,v);
  L.querySelectorAll('.fu').forEach(b=>{const cv=b.querySelector('canvas'),x=cv.getContext('2d');cv.width=264;cv.height=190;x.drawImage(AM.c,0,0);x.save();x.beginPath();x.roundRect(22,22,320,260,24);x.clip();x.fillStyle='rgba(9,12,13,.42)';x.fillRect(0,0,264,190);
    AMB.m.fim({...v,...dadosMenu(alvoMenu(b.dataset.menu))});x.drawImage(AMB.c,0,0);x.restore();
    x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.roundRect(36,54,78,26,13);x.fill();x.fillStyle='#56E67A';x.beginPath();x.arc(49,67,13,0,7);x.fill();x.fillStyle='rgba(255,255,255,.86)';x.beginPath();x.roundRect(69,63,34,8,4);x.fill();
    x.fillStyle='rgba(255,255,255,.42)';[96,122].forEach((y,i)=>{x.beginPath();x.arc(49,y,6,0,7);x.roundRect(69,y-4,i?28:38,8,4);x.fill();});});
  AM.c.height=166;}

function vidroBase(cv){const op={alpha:true,premultipliedAlpha:true},m=motor(cv,op);if(!m)return null;const gl=m.gl;let al=[],tw=0,th=0;
  const alvo=()=>{const t=gl.createTexture(),f=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,tw,th,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(a=>gl.texParameteri(gl.TEXTURE_2D,a[0],a[1]));
    gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return {t,f,w:tw,h:th};};
  cv.addEventListener('webglcontextrestored',()=>{al=[];tw=th=0;});
  return {refazLetras:m.refazLetras,mini(k,v){const s=MINI*v.e,w=Math.max(2,Math.ceil(cv.width/s)),h=Math.max(2,Math.ceil(cv.height/s));
      if(w!==tw||h!==th||!al.length){al.forEach(a=>{gl.deleteTexture(a.t);gl.deleteFramebuffer(a.f);});tw=w;th=h;al=[alvo(),alvo()];}
      const src=GLSL+FUNDOS.find(f=>f.k===k).cena+BASE_A;m.desenha('a-'+k,src,{...v,alvo:al[0],S:cv.width/w,W:[cv.width,cv.height]});
      m.desenha('b',BASE_B,{...v,alvo:al[1],B:al[0].t,Q:[1,0]});m.desenha('b',BASE_B,{...v,alvo:al[0],B:al[1].t,Q:[0,1]});},
    fim(v){if(al.length)m.desenha('c',GLSL+BASE_C,{...v,B:al[0].t});},
    limpa(){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);}};}

/* O anel de voz: um fio de luz em volta da Sol. Quando ela fala, quatro linhas ondulam e se abrem conforme o volume. F = está falando */
const ANEL=`precision highp float;uniform vec2 R;uniform float T,V,F;
float h(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec2 p=(gl_FragCoord.xy*2.-R)/R.y*1.6;float d=length(p),a=atan(p.y,p.x);vec2 u=p/max(d,.001);float px=3.2/R.y;vec3 c=vec3(0.);float al=0.;
float gira=pow(.5+.5*cos(a-1.9+T*.32),2.2),fora=smoothstep(.992,1.004,d);
for(int i=0;i<4;i++){float k=float(i),am=.006+F*(.012+.012*k)+V*(.052+.040*k);
float o=(n(vec3(u*(1.5+k*.45)+5.,T*(.42+.16*k)+k*7.))-.42)*1.25+(n(vec3(u*(3.4+k*.9)+9.,T*(.95+.22*k)+k*3.))-.5)*.75;
float ra=1.012+k*.006*F+max(o,-.25)*am,e=abs(d-ra),li=exp(-pow(e/(px*(1.05+.25*k)),2.))+.34*exp(-e/(.012+.030*V+.004*k));
float fo=(i==0?.42+.58*gira:F*(.62-.12*k)*(.45+.55*pow(.5+.5*cos(a+k*1.7+T*(.5-.23*k)),1.5)));
vec3 co=i==0?mix(vec3(.30,.78,.50),vec3(.80,1.,.82),gira):i==1?vec3(.34,.86,.50):i==2?vec3(.66,.88,.40):vec3(.18,.66,.62);
c+=co*li*fo;al+=li*fo;}
float halo=exp(-max(d-1.,0.)/(.055+.12*V))*(.05+.13*F+.34*V)*(.55+.45*gira);c+=vec3(.26,.78,.48)*halo;al+=halo*.8;
float fim=smoothstep(1.6,1.32,d)*fora;gl_FragColor=vec4(c*fim,clamp(al,0.,1.)*fim);}`;
let FUNDO='aurora',VIDRO='liquido',LUZ=null;
const VIDROS=[{k:'liquido',nome:'Líquido'},{k:'fosco',nome:'Fosco'},{k:'cristal',nome:'Cristal'},{k:'fume',nome:'Fumê'}];
const guardaE=(n,v)=>{try{localStorage.setItem(n,v);}catch(e){}};
const marcaGrupo=(id,at,k)=>document.querySelectorAll(`#${id} .fu`).forEach(b=>{const on=b.dataset[at]===k;b.setAttribute('aria-checked',String(on));b.tabIndex=on?0:-1;});
function usaFundo(k,guarda){if(!FUNDOS.some(f=>f.k===k))k='aurora';const muda=k!==FUNDO,F=FUNDOS.find(f=>f.k===k),R=document.documentElement.style;
  if(muda&&LUZ)LUZ.fotografa();FUNDO=k;R.setProperty('--vidro',F.vidro+'px');R.setProperty('--lx',F.lx);R.setProperty('--ly',F.ly);
  marcaGrupo('fu-l','fundo',k);vidrinhos();if(LUZ)LUZ.pinta();if(guarda){if(muda){audio();troca();}guardaE('sol-fundo-2',k);}}
function usaVidro(k,guarda){if(!VIDROS.some(f=>f.k===k))k='liquido';const muda=k!==VIDRO;if(muda&&LUZ)LUZ.fotografa();VIDRO=k;$('app').dataset.vidro=k;
  marcaGrupo('fu-j','usa',k);menuzinhos();if(LUZ)LUZ.pinta();if(guarda){if(muda){audio();troca();}guardaE('sol-vidro-2',k);}}
function abreFundos(on){if(cel())return folhao(on?'fundo':'');const P=$('fundos'),b=$('bt-fundo');if(P.hidden===!on)return;P.hidden=!on;b.setAttribute('aria-expanded',String(on));if(on){b.setAttribute('aria-current','true');amostras();const s=P.querySelector('[aria-checked="true"]');if(s){s.focus({preventScroll:true});$('fu-l').scrollLeft=s.offsetLeft-$('fu-l').clientWidth/2+s.offsetWidth/2;}}else b.removeAttribute('aria-current');}
/* As amostras são os próprios fundos, desenhados pequenos; os vidros aparecem sobre o fundo escolhido */
function grupo(L,itens,at,usa,atual){itens.forEach(F=>{const b=document.createElement('button');b.type='button';b.className='fu';b.dataset[at]=F.k;b.setAttribute('role','radio');b.innerHTML=`<span class="fu-q"><canvas></canvas>${at==='usa'?`<span class="fu-v" data-vidro="${F.k}"></span>`:''}</span>${F.nome}`;b.onclick=()=>usa(F.k,true);L.appendChild(b);});marcaGrupo(L.id,at,atual());
  L.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const i=(itens.findIndex(f=>f.k===atual())+d+itens.length)%itens.length;usa(itens[i].k,true);L.children[i].focus();});}
let AM=null;
function amostras(){const L=$('fu-l');if(L.children.length)return;grupo(L,FUNDOS,'fundo',usaFundo,()=>FUNDO);grupo($('fu-j'),VIDROS,'usa',usaVidro,()=>VIDRO);grupo($('fu-n'),MENUS,'menu',usaMenu,()=>MENU);
  const c=document.createElement('canvas'),m=motor(c,{alpha:false,preserveDrawingBuffer:true});c.width=264;c.height=166;if(m)AM={c,m};
  FUNDOS.forEach((F,i)=>{const v=L.children[i].querySelector('canvas');v.width=264;v.height=166;if(m){m.desenha(F.k,fonteFundo(F.k),{t:12,e:1});v.getContext('2d').drawImage(c,0,0);}});vidrinhos();}
/* O líquido entorta o próprio fundo, então a amostra dele é desenhada de novo com a janela dentro */
function vidrinhos(){const o=document.querySelector(`#fu-l [data-fundo="${FUNDO}"] canvas`);if(!o)return;
  document.querySelectorAll('#fu-j .fu').forEach(b=>{const v=b.querySelector('canvas'),x=v.getContext('2d');v.width=264;v.height=166;
    if(b.dataset.usa==='liquido'&&AM){AM.m.desenha(FUNDO,fonteFundo(FUNDO),{t:12,e:.55,jan:[34,-33,230,138],raio:26});x.drawImage(AM.c,0,0);}else x.drawImage(o,0,0);});menuzinhos();}
$('fu-luz').oninput=e=>claroMenu(Math.abs(+e.target.value)<8?0:e.target.value,true);
$('bt-fundo').onclick=()=>{audio();clique();abreFundos($('fundos').hidden);};
function luz(){const g=document.createElement('canvas'),x=g.getContext('2d');g.width=g.height=128;const d=x.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){const v=Math.random()<.5?0:255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=Math.random()*2.4;}x.putImageData(d,0,0);
  document.documentElement.style.setProperty('--grao',`url(${g.toDataURL()})`);
  const cf=$('fundo'),cb=$('fundo-b'),ca=$('anel'),mf=motor(cf,{alpha:false}),cd=$('borda'),md=motor(cd,{alpha:true,premultipliedAlpha:true}),ma=motor(ca,{alpha:true,premultipliedAlpha:true});let t=12,ant=0,ult=0,mx=0,my=0,ax=0,ay=0,brilho=0,soma=0,nq=0,lento=false,caixaJ=null,raioJ=1;
  const ondas=document.getElementsByClassName('onda');
  const ajusta=(c,w,h,e)=>{w=Math.max(1,Math.round(w*e));h=Math.max(1,Math.round(h*e));if(c.width!==w||c.height!==h){c.width=w;c.height=h;return true;}return false;};
  function pinta(){if(!mf)return;const e=lento?.6:Math.min(devicePixelRatio||1,1.25);if(ajusta(cf,innerWidth,innerHeight,e)||!caixaJ){const b=$('app').getBoundingClientRect();caixaJ=[b.left*e,(innerHeight-b.bottom)*e,b.right*e,(innerHeight-b.top)*e];raioJ=Math.max(1,parseFloat(getComputedStyle($('app')).borderTopLeftRadius)*e);}
    mf.desenha(FUNDO,fonteFundo(FUNDO),{t,v:brilho,e,mx:ax,my:ay,jan:VIDRO==='liquido'?caixaJ:null,raio:raioJ});
    const jm=innerWidth>720;cd.style.display=jm?'':'none';if(md&&jm){ajusta(cd,innerWidth,innerHeight,e);md.desenha(FUNDO,fonteBorda(FUNDO),{t,e,mx:ax,my:ay,jan:caixaJ,raio:raioJ,f:FORCA[VIDRO]});}base(true);}
  if(md)$('app').dataset.gl='';
  /* O fundo da base muda devagar; o recorte do cartão acompanha o menu abrindo, quadro a quadro */
  const ce=$('base'),me=vidroBase(ce),fo=$('folha');if(me)$('app').dataset.base='';let foi='',vazio=true,quente='',MV=null;
  function base(tudo){if(!me)return;const s=getComputedStyle(fo),A=+s.opacity;
    /* Prepara o vidro antes de ele aparecer, para o menu abrir sem engasgo */
    if(A<.004&&quente===FUNDO){if(!vazio){me.limpa();vazio=true;foi='';}return;}
    const e=lento?.75:Math.min(devicePixelRatio||1,1.5),b=fo.getBoundingClientRect(),H=innerHeight,D=[b.left*e,(H-b.bottom)*e,b.right*e,(H-b.top)*e],L=parseFloat(s.borderTopLeftRadius)*e,tr=$('trl'),ts=tr.firstChild&&innerWidth>1040?getComputedStyle(tr):null,I=ts?+ts.opacity:0,tb=I>.003?tr.getBoundingClientRect():null,Ht=tb&&[tb.left*e,(H-tb.bottom)*e,tb.right*e,(H-tb.top)*e],ch=D.map(x=>x.toFixed(1)).join()+L.toFixed(1)+A.toFixed(3)+(Ht?Ht.map(x=>x.toFixed(1)).join()+I.toFixed(3):'');
    const cresceu=ajusta(ce,innerWidth,H,e);if(!tudo&&!cresceu&&!vazio&&ch===foi)return;foi=ch;
    const a=$('app').getBoundingClientRect(),v={t,v:brilho,e,mx:ax,my:ay,jan:[a.left*e,(H-a.bottom)*e,a.right*e,(H-a.top)*e],raio:1,D,L:Math.max(1,L),A,I,H:Ht,O:ts?Math.max(1,parseFloat(ts.borderTopLeftRadius)*e):1};
    /* Ao trocar de acabamento, um vira o outro aos poucos */
    const am=alvoMenu();if(!MV||reduz)MV=am;else if(tudo)MV=MV.map((m,i)=>m+(am[i]-m)*.2);Object.assign(v,dadosMenu(MV));
    if(tudo||cresceu||vazio)me.mini(FUNDO,v);vazio=false;me.fim(v);quente=FUNDO;}
  function anel(){if(!ma)return;const L=ca.offsetHeight,e=Math.min(devicePixelRatio||1,2);if(!L)return;ajusta(ca,L,L,e);ma.desenha('anel',ANEL,{t:t*1.6,v:VOZ.nivel,f:VOZ.fala});}
  LUZ={pinta,fotografa(){if(!mf||reduz)return;pinta();cb.width=cf.width;cb.height=cf.height;cb.getContext('2d').drawImage(cf,0,0);cb.getAnimations().forEach(a=>a.cancel());cb.animate([{opacity:1},{opacity:0}],{duration:900,easing:'ease-in-out'});cd.animate([{opacity:0},{opacity:1}],{duration:900,easing:'ease-in-out'});}};
  const lido=n=>{try{return new URLSearchParams(location.search).get(n)||localStorage.getItem('sol-'+n+'-2')||'';}catch(e){return '';}};usaVidro(lido('vidro'));usaFundo(lido('fundo'));usaMenu(lido('menu'));claroMenu(lido('menuluz'));
  if(!reduz)addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=1-e.clientY/innerHeight*2;}},{passive:true});
  document.fonts&&document.fonts.load('500 50px "Geist Mono"').then(()=>{if(mf)mf.refazLetras();if(md)md.refazLetras();if(me)me.refazLetras();pinta();});
  if(reduz){const so=()=>{pinta();VOZ.fala=0;anel();};so();addEventListener('resize',so);new ResizeObserver(anel).observe(ca);new MutationObserver(()=>pinta()).observe($('app'),{attributes:true,attributeFilter:['data-menu','data-livre']});return;}
  const quadro=a=>{const dt=Math.min(.05,(a-ant)/1000||.016);ant=a;t+=dt;const k=dt*60;
    /* Computador lento: o fundo gasta menos, e a conversa continua lisa */
    if(!lento){soma+=dt;if(++nq===120){if(soma/nq>.026)lento=true;soma=nq=0;}}
    VOZ.nivel+=((falando?VOZ.alvo:0)-VOZ.nivel)*(1-Math.pow(falando&&VOZ.alvo>VOZ.nivel?.74:.90,k));VOZ.alvo*=Math.pow(.93,k);VOZ.fala+=((falando?1:0)-VOZ.fala)*(1-Math.pow(.93,k));
    brilho+=(VOZ.nivel-brilho)*(1-Math.pow(.96,k));ax+=(mx-ax)*(1-Math.pow(.97,k));ay+=(my-ay)*(1-Math.pow(.97,k));
    anel();for(const o of ondas)for(let i=0;i<5;i++)o.children[i].style.transform=`scaleY(${(.18+.82*Math.min(1,VOZ.nivel*1.15)*(.45+.55*Math.abs(Math.sin(t*(5.2+i*1.3)+i*1.9)))).toFixed(3)})`;
    if(a-ult>(lento?64:31)){ult=a;pinta();}else base(false);requestAnimationFrame(quadro);};requestAnimationFrame(quadro);}
