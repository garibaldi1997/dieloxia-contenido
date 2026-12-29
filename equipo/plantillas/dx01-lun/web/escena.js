import * as T from 'three';import {RoundedBoxGeometry} from './three/examples/jsm/geometries/RoundedBoxGeometry.js';import {RoomEnvironment} from './three/examples/jsm/environments/RoomEnvironment.js';
const J=await(await fetch('tiempos.json')).json(),F=Object.fromEntries(J.frases.map(f=>[f.n,f]));
await Promise.all(['700 40px Co','400 40px Co','700 40px Wo','500 40px Wo','40px An','40px Ds'].map(f=>document.fonts.load(f,'A1ñ¿')));
let s_=7;const rnd=()=>(s_=(s_*16807)%2147483647)/2147483647;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ea=x=>{x=cl(x);return x*x*(3-2*x)},out=x=>1-(1-cl(x))**3,pr=(t,a,d)=>cl((t-a)/d),mix=(a,b,k)=>a+(b-a)*k;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;document.body.prepend(R.domElement);
const S=new T.Scene();S.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
const FOV=28,DZ=9.6/Math.tan(FOV/2*Math.PI/180),cam=new T.PerspectiveCamera(FOV,1080/1920,1,120);
const sol=new T.DirectionalLight('#fff1d6',3);sol.position.set(-7,9,16);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);Object.assign(sol.shadow.camera,{left:-9,right:9,top:13,bottom:-13,near:1,far:50});sol.shadow.radius=5;sol.shadow.bias=-.0006;S.add(sol);
const lamp=new T.SpotLight('#ffb765',0,40,.80,.8,1.2);lamp.position.set(5,3,15);lamp.target.position.set(.4,-3.4,0);S.add(lamp,lamp.target);
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
// tela a cuadros de uniforme
const tela=cv(1024,1024,(g,w)=>{g.fillStyle='#1d4a3d';g.fillRect(0,0,w,w);const B=[[60,150,'#12243f',.62],[250,60,'#a62b2b',.5],[360,14,'#e8c65a',.75],[560,190,'#12243f',.55],[640,18,'#e9e2cf',.55],[830,60,'#a62b2b',.5],[930,10,'#e8c65a',.7]];for(const v of [0,1])for(const[x,a,c,o]of B){g.globalAlpha=o;g.fillStyle=c;v?g.fillRect(x,0,a,w):g.fillRect(0,x,w,a)}g.globalAlpha=1;const d=g.getImageData(0,0,w,w);for(let y=0;y<w;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,k=((x+y)%8<4?1.1:.86)+(rnd()-.5)*.1;d.data[i]*=k;d.data[i+1]*=k;d.data[i+2]*=k}g.putImageData(d,0,0)});tela.wrapS=tela.wrapT=T.RepeatWrapping;tela.repeat.set(3.1,4.4);
{const g=new T.PlaneGeometry(26,37,90,120),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,-.12+.10*Math.sin(x*.5+y*.33)+.05*Math.sin(x*1.1-y*.7))}g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({map:tela,roughness:.95,envMapIntensity:.35}));m.receiveShadow=true;S.add(m)}
const sh=m=>{m.castShadow=m.receiveShadow=true;return m};
// despachador
const D=new T.Group();D.position.set(-.27,3.35,0);S.add(D);
const rojo=new T.MeshPhysicalMaterial({color:'#c3271f',roughness:.32,clearcoat:.8,clearcoatRoughness:.25,envMapIntensity:.7});
D.add(sh(new T.Mesh(new RoundedBoxGeometry(6.6,2.55,1.5,8,.42),rojo)));D.children[0].position.z=.8;
const vis=sh(new T.Mesh(new RoundedBoxGeometry(2.9,1.75,.2,5,.16),new T.MeshBasicMaterial({color:'#0d0605'})));vis.position.set(1.4,.05,1.55);D.add(vis);
const dc=document.createElement('canvas');dc.width=580;dc.height=350;const dt=new T.CanvasTexture(dc);dt.colorSpace=T.SRGBColorSpace;const dig=new T.Mesh(new T.PlaneGeometry(2.8,1.65),new T.MeshBasicMaterial({map:dt,transparent:true,toneMapped:false}));dig.position.set(1.4,.05,1.67);D.add(dig);let ult=-1;
function numero(n){if(n===ult)return;ult=n;const g=dc.getContext('2d');g.clearRect(0,0,580,350);g.font='235px Ds';g.textAlign='right';g.textBaseline='middle';g.fillStyle='#ffffff12';g.fillText('88',545,178);g.shadowColor='#ff3a1f';g.shadowBlur=34;g.fillStyle='#ff5a3c';g.fillText(String(n),545,178);dt.needsUpdate=true}
const et=new T.Mesh(new T.PlaneGeometry(2.75,1.5),new T.MeshStandardMaterial({map:cv(550,300,(g)=>{g.fillStyle='#fff6e2';g.font='118px An';g.textAlign='center';g.fillText('MENSAJES',275,150,500);g.font='700 74px Wo';g.fillText('esta mañana',275,240)}),transparent:true,roughness:.6}));et.position.set(-1.72,.05,1.57);D.add(et);
const ran=new T.Mesh(new T.BoxGeometry(5.6,.12,.5),new T.MeshStandardMaterial({color:'#2a0705',roughness:.9}));ran.position.set(0,-1.24,.36);D.add(ran);
// boletos
const TW=5.3,TH=2.08;
function papel(w,h,f,fondo='#fbf3df'){return cv(w,h,(g)=>{g.fillStyle=fondo;g.fillRect(0,0,w,h);for(let i=0;i<w*h/260;i++){g.fillStyle=rnd()<.5?'#0000000a':'#ffffff30';g.fillRect(rnd()*w,rnd()*h,1+rnd()*4,1)}f(g,w,h)})}
function parte(g,s,mx){const L=[''];for(const p of s.split(' ')){const q=(L.at(-1)+' '+p).trim();if(g.measureText(q).width>mx)L.push(p);else L[L.length-1]=q}return L}
const boleta=(n,q,c='#1c1a18',cab)=>papel(1060,416,(g,w,h)=>{g.fillStyle='#b3261e';g.font='60px An';g.fillText(cab||'N.º '+n,52,92);g.strokeStyle='#1c1a1844';g.lineWidth=3;g.setLineDash([12,10]);g.beginPath();g.moveTo(0,h-3);g.lineTo(w,h-3);g.stroke();g.setLineDash([]);g.fillStyle=c;let z=112;do{z-=4;g.font=`700 ${z}px Co`}while(parte(g,q,w-100).length>2);const L=parte(g,q,w-100);L.forEach((l,i)=>g.fillText(l,52,L.length>1?208+i*(z+8):262))});
const P=['¿Tienen talla 12?','¿Hay talla 12?','Oiga, ¿y la 12?','¿Les queda la 12?','¿Talla 12 sí hay?','Buenas, ¿la 12?'];
const mb=(tex)=>new T.MeshStandardMaterial({map:tex,roughness:.88,side:T.DoubleSide,envMapIntensity:.45});
function geo(w,h,r,sg=1){const g=new T.PlaneGeometry(w,h,16,10),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)/w*2,v=p.getY(i)/h*2;p.setZ(i,r*(.5*v*v+.35*u*u*sg+.18*u*v))}g.computeVertexNormals();return g}
const tira=new T.Group();S.add(tira);const nt=41,ban=[];for(let i=1;i<=nt;i++){const m=sh(new T.Mesh(geo(TW,TH,.05),mb(boleta(i,i===38?'¿Me hace 60 filipinas para mi clínica?':P[i<=3?i-1:(i*5+1)%6]))));tira.add(m);ban.push(m)}
// monton: 41 boletos que caen
const mon=[];for(let i=1;i<=41;i++){const m=sh(new T.Mesh(geo(TW,TH,.14+rnd()*.22,rnd()<.5?1:-1),ban[i-1].material));const a=rnd()*6.28,r=Math.sqrt(rnd());m.userData={i,x:Math.cos(a)*r*3.1-.2,y:-3.1+Math.sin(a)*r*3.5,z:.12+i*.028,rz:(rnd()-.5)*1.15,vx:(rnd()-.5)*5};S.add(m);mon.push(m)}
Object.assign(mon[37].userData,{x:-.1,y:-2.9,rz:-.22});Object.assign(mon[38].userData,{x:-.9,y:-2.2,rz:.16});Object.assign(mon[39].userData,{x:.7,y:-3.5,rz:-.06});Object.assign(mon[40].userData,{x:-.5,y:-3.0,rz:.3});
const resp=sh(new T.Mesh(geo(TW,TH,.07),mb(boleta(38,'Gracias. Ya las encargué en otro lado.','#1c1a18','LE CONTESTAN AL N.º 38'))));S.add(resp);
const sello=new T.Mesh(new T.PlaneGeometry(2.35,.62),new T.MeshBasicMaterial({map:cv(700,200,(g)=>{g.strokeStyle=g.fillStyle='#1f5fa8';g.lineWidth=11;g.strokeRect(10,10,680,180);g.textAlign='center';g.font='108px An';g.fillText('CONTESTADO',350,142,630)}),transparent:true,opacity:.86,depthWrite:false}));sello.rotation.z=.035;mon[37].add(sello);sello.position.set(1.25,.72,.2);
// cierre
const img=new Image();img.src='logo.png';await img.decode();
const CW=7,CH=8.2,fin=sh(new T.Mesh(geo(CW,CH,.04),mb(papel(1400,1640,(g,w)=>{g.strokeStyle='#1c1a1844';g.lineWidth=4;g.setLineDash([16,12]);g.beginPath();g.moveTo(0,1634);g.lineTo(w,1634);g.moveTo(0,6);g.lineTo(w,6);g.stroke();g.textAlign='center';g.fillStyle='#1c1a18';g.font='700 96px Co';g.fillText('Contesta las repetidas',w/2,960,1270);g.fillText('de tu WhatsApp.',w/2,1068);g.fillText('Te avisa cuando',w/2,1220);g.fillText('te toca entrar a ti.',w/2,1328,1270);g.font='92px An';g.fillStyle='#0f5b46';g.fillText('dieloxia.com',w/2,1500)}))));S.add(fin);
// el logo va sin luces ni tono, con sus colores exactos
const lt=new T.Texture(img);lt.colorSpace=T.SRGBColorSpace;lt.anisotropy=8;lt.needsUpdate=true;const LG=new T.Mesh(new T.PlaneGeometry(4.62,4.62),new T.MeshBasicMaterial({map:lt,transparent:true,toneMapped:false}));LG.position.set(0,1.75,.1);fin.add(LG);
// cosas de la mesa
const cinta=cv(2048,64,(g,w,h)=>{g.fillStyle='#f0c33c';g.fillRect(0,0,w,h);g.fillStyle='#1c1a18';g.font='700 30px Wo';for(let i=0;i<64;i++){g.fillRect(i*32,0,3,i%2?16:28);if(i%2===0)g.fillText(String(i/2+1),i*32+8,54)}});
const crv=new T.CatmullRomCurve3([[-7,-8.6],[-4.4,-7.4],[-1.5,-8.3],[1.6,-7.3],[4.6,-5.2],[4.75,-1.2],[4.1,1.6],[5.4,4],[7.5,5]].map(p=>new T.Vector3(p[0],p[1],.08)));
{const n=220,v=[],u=[],ix=[];for(let i=0;i<=n;i++){const p=crv.getPointAt(i/n),q=crv.getTangentAt(i/n),z=.1+.06*Math.sin(i*.25);v.push(p.x-q.y*.3,p.y+q.x*.3,z,p.x+q.y*.3,p.y-q.x*.3,z);u.push(i/n*1.4,1,i/n*1.4,0);if(i<n){const k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();cinta.wrapS=T.RepeatWrapping;var CI=sh(new T.Mesh(g,new T.MeshStandardMaterial({map:cinta,roughness:.6,side:T.DoubleSide,envMapIntensity:.5})));S.add(CI)}
for(const[x,y,c]of[[-4.5,6.6,'#e9e2cf'],[-3.5,7.5,'#12243f'],[4.3,6.9,'#d9a92e']]){const g=new T.Group(),w=new T.MeshStandardMaterial({color:'#c99a62',roughness:.7});for(const z of[.1,1.3]){const m=sh(new T.Mesh(new T.CylinderGeometry(.4,.4,.14,40),w));m.rotation.x=Math.PI/2;m.position.z=z;g.add(m)}const h=sh(new T.Mesh(new T.CylinderGeometry(.56,.56,1.0,40),new T.MeshStandardMaterial({color:c,roughness:.8})));h.rotation.x=Math.PI/2;h.position.z=.7;g.add(h);g.position.set(x,y,0);S.add(g)}
for(let i=0;i<7;i++){const m=sh(new T.Mesh(new T.CylinderGeometry(.27,.29,.1,40),new T.MeshPhysicalMaterial({color:'#f4ecd8',roughness:.35,clearcoat:.5}))),g=new T.Group();m.rotation.x=Math.PI/2;for(const[a,b]of[[.08,.08],[-.08,.08],[.08,-.08],[-.08,-.08]]){const h=new T.Mesh(new T.CircleGeometry(.034,16),new T.MeshBasicMaterial({color:'#3a2f22'}));h.position.set(a,b,.053);g.add(h)}g.add(m);g.position.set([-4.6,-4.1,-4.75,4.2,3.4,-2,1.2][i],[1.4,.7,.3,-8.2,-8.7,6.9,7.6][i],.06);g.rotation.z=i;S.add(g)}
// sombra de la costurera (persona) sobre la mesa
const som=new T.Mesh(new T.PlaneGeometry(10.5,12.4),new T.MeshBasicMaterial({map:cv(680,800,(g)=>{g.filter='blur(6px)';g.fillStyle=g.strokeStyle='#000';g.lineCap=g.lineJoin='round';
 g.beginPath();g.ellipse(436,196,58,70,.08,0,7);g.fill();g.beginPath();g.moveTo(384,170);g.quadraticCurveTo(374,196,358,216);g.quadraticCurveTo(366,226,374,228);g.quadraticCurveTo(366,240,376,250);g.quadraticCurveTo(378,276,408,272);g.lineTo(450,250);g.lineTo(430,160);g.fill();
 g.beginPath();g.ellipse(500,232,30,26,.5,0,7);g.fill();g.beginPath();g.moveTo(412,262);g.quadraticCurveTo(414,310,392,330);g.bezierCurveTo(330,344,306,372,300,430);g.lineTo(310,800);g.lineTo(640,800);g.bezierCurveTo(640,560,630,400,560,352);g.quadraticCurveTo(490,330,482,262);g.fill();
 g.lineWidth=66;g.beginPath();g.moveTo(350,392);g.lineTo(262,520);g.stroke();g.lineWidth=48;g.beginPath();g.moveTo(262,520);g.lineTo(140,440);g.stroke();g.beginPath();g.ellipse(118,424,30,25,.6,0,7);g.fill();g.lineWidth=13;g.beginPath();g.moveTo(104,410);g.quadraticCurveTo(70,520,92,640);g.quadraticCurveTo(100,700,80,760);g.stroke();}),transparent:true,opacity:.42,depthWrite:false,depthTest:false}));som.renderOrder=5;S.add(som);
const wt=(n,k)=>F[n].w[k].t,CAP=[];const sub=(n,a,b,x)=>CAP.push([wt(n,a)-.06,b,x]);
CAP.push([0,wt(1,7)-.05,'41 mensajes en una mañana.']);sub(1,7,F[2].t+.1,'Y yo con la cinta de medir en la mano.');sub(3,0,F[4].t-.55,'Contesté lo mismo 37 veces.');sub(4,0,wt(4,9)-.05,'El 38 lo abrí hasta la noche.');sub(4,9,F[4].e+.35,'Pensé que era otra talla 12.');sub(6,0,F[6].e+.55,'Le contesté en ese instante.');sub(8,0,wt(8,8)-.08,'Las preguntas iguales no me quitaron la mañana.');sub(8,8,J.cierre-.1,'Me taparon el pedido bueno.');
const CE=document.getElementById('c');
const cae0=F[3].t+.05,c37=wt(3,5)+.3,cae1=c37+1.35,noche=F[4].t-.25,saca=F[4].e-.3,TI=i=>i<=3?cae0:i<=37?cae0+.12+(c37-cae0-.12)*((i-3)/34)**.8:c37+.5+(i-37)*.2,lee=F[5].t-.35,sel=wt(6,1),imp=F[7].t-.85,tapa=wt(8,3)-.2,cie=J.cierre;
window.EV={cae0,cae1,TI:[...Array(41)].map((_,i)=>TI(i+1)),noche,saca,asoma:wt(4,1),sel,imp,tapa,cie,t123:[wt(2,0),wt(2,5),wt(2,10)],dur:J.dur};
window.render=t=>{
 // contador: al inicio corre 34->41; luego vuelve a contar desde 1
 const kT=t<wt(2,0)-.35?0:t<cae0?ea(pr(t,wt(2,0)-.3,.38))+ea(pr(t,wt(2,5)-.3,.38))+ea(pr(t,wt(2,10)-.3,.38)):3;
 const n38=(()=>{let n=3;while(n<41&&TI(n+1)<=t)n++;return n})();
 const intro=t<wt(2,0)-.3,ini=Math.min(41,34+Math.floor(t/.17+.35));numero(intro?ini:t<cae0?Math.max(1,Math.round(kT)):Math.max(3,n38));
 // tira
 const kk=intro?ini:kT,sal=intro?ea(pr(t,wt(2,0)-.75,.4)):0;
 ban.forEach((m,i)=>{const id=i+1;let k=intro?Math.min(41,34+t/.17):kT;const y=1.02+TH-(k-id+1)*TH;m.visible=(t<cae0)&&y<TH*.55+2&&y>-9&&(intro?id!==38:id<=3);m.position.set(-.27,Math.min(y,3.2),.18-Math.max(0,y-1)*.05);m.rotation.z=0;if(intro&&sal){m.position.y-=sal*11}if(intro&&id<=38)m.position.y-=pr(t,.62,.6)**1.6*13});
 // caida del monton
 mon.forEach(m=>{const u=m.userData,id=u.i,ti=TI(id),p=out(pr(t,ti-(id<=3?0:.05),.42));m.visible=t>=ti-(id<=3?0:.05);
  let x=mix(-.27,u.x,p),y=mix(id<=3?1.02-(3-id)*TH:1.6,u.y,p),z=u.z+Math.sin(p*Math.PI)*1.6,rz=u.rz*p;
  const tp=ea(pr(t,tapa+(id%9)*.13,.55)),ab=ea(pr(t,saca,.7));
  if(id===38){const q=ab,b=ea(pr(t,tapa,.5)),as=ea(pr(t,wt(4,1),.45))*(1-ab),ba=ea(pr(t,imp,.85));x-=1.5*as;y+=(.25+Math.sin(t*9)*.05*(1-pr(t,wt(4,1)+.4,.8)))*as;x=mix(mix(x,-.27,q),u.x,b);y=mix(mix(y,-.35-2.75*ba,q),-2.6,b);z=mix(z+Math.sin(q*Math.PI)*.6,3.1,q*(1-b))+(b?0:0);if(b>0)z=mix(3.1,1.35,b);rz=mix(mix(rz,.015,q),-.12,b);m.scale.setScalar(mix(1,1.24,q*(1-b)))}
  else if(ab>0){const dx=Math.sign(u.x+.001*id-.27)||1,ap=id>38?1:0;x+=ap*dx*3.1*ab*(1-tp);y+=ap*(-1.6)*ab*(1-tp);
   if(id>=30&&id!==38){const j=id-30-(id>38?1:0);x=mix(x,-.6+((j*37)%11-5)*.27,tp);y=mix(y,-2.6+((j*53)%13-6)*.26,tp);z=mix(z,1.6+j*.09,tp)+Math.sin(tp*Math.PI)*1.6;rz=mix(rz,((j*29)%10-5)*.075,tp)}}
  m.position.set(x,y,z);m.rotation.set(Math.sin(p*3.14)*.7,Math.sin(p*3.14)*u.vx*.08,rz)});
 sello.visible=t>=sel;const sp=out(pr(t,sel,.12));sello.scale.setScalar(mix(1.7,1,sp));sello.material.opacity=.86*sp;
 {const p=pr(t,imp,.85),q=ea(pr(t,imp+.8,.45)),b=ea(pr(t,tapa,.5)),pas=Math.floor(p*7)/7+ea((p*7%1)*1.6)/7;resp.visible=t>imp&&t<tapa+1.1;resp.position.set(-.27,mix(mix(3.1,1.0,Math.min(1,pas)),-.35,q)-b*2.2,p<1?1.42:mix(mix(1.42,3.3,q)+Math.sin(q*3.14)*.4,1.3,b));resp.rotation.z=-.015*q-.1*b;resp.scale.setScalar(mix(1,1.24,q*(1-b)))}
 // luces
 const nn=ea(pr(t,noche,.9)),cc=ea(pr(t,cie,.7)),dia=1-nn*(1-cc*.95);sol.intensity=2.45*mix(.09,1,dia);sol.color.set(dia>.5?'#fff1d6':'#8fb0ff');lamp.intensity=165*(1-dia);S.environmentIntensity=mix(.16,.62,dia);
 // sombra
 const co=t*7.4;som.position.set(1.5+Math.sin(t*.7)*.3+nn*.75+nn*Math.sin(t*.9)*.18,-6.5-nn*.85+Math.sin(co)*.10*(1-nn)+Math.sin(t*1.1)*.2-cc*6,4.5);som.rotation.z=.10+Math.sin(t*.9)*.025;som.material.opacity=.42*(1-cc)*mix(1,1.38,nn);
 // cierre
 {const p=ea(pr(t,cie,.75));fin.visible=t>cie;fin.position.set(-.27,mix(-14,-.2+.55,p),4.6);fin.rotation.z=mix(.12,0,p)}
 D.position.x=-.27+((t>cae0&&t<cae1)||(t<1.2)||(t>imp&&t<imp+.85)?Math.sin(t*140)*.022:0);
 const e=ea(pr(t,F[5].t-.3,3.5))*(1-ea(pr(t,tapa-.3,1)));cam.position.set(Math.sin(t*.35)*.22,-1.1-e*.5+Math.sin(t*.27)*.12,DZ-1.0*e-.5*ea(pr(t,wt(2,0)-.4,6))*(1-nn));if(cc)cam.position.lerp(new T.Vector3(0,0,DZ),cc);cam.lookAt(mix(cam.position.x*.6,0,cc),mix(-.12,0,cc),0);
 const c=CAP.find(c=>t>=c[0]&&t<c[1]);CE.textContent=c?c[2]:'';CE.style.opacity=c?1:0;
 R.render(S,cam)};
render(0);window.LISTO=true;
