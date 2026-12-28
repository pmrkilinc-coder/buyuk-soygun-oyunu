(()=>{
// ===== ek11: taksi işi, gizli altın simitler =====
const H2=(a,b,c,e)=>Math.hypot(a-c,b-e),TL=n=>"₺"+Math.round(n).toLocaleString("tr-TR");
let X11={got:{},fares:0};try{X11=Object.assign(X11,JSON.parse(localStorage.bs_x11||"{}"))}catch(e){}
const sv=()=>{try{localStorage.bs_x11=JSON.stringify(X11)}catch(e){}};
let ring=null;const mkRing=()=>{ring=new L0(new Rt(3,3,5,18,1,!0),new Nt({color:0x40c4ff,transparent:!0,opacity:.35,side:2,depthWrite:!1}));N0.add(ring)};
// --- taksi ---
let TX=null,hintT=0;
const node=(P,a,b)=>{let c=fe.filter(n=>{let D=H2(n.x,n.z,P.x,P.z);return D>a&&D<b});return c.length?Lt(c):null};
const taxiStart=()=>{let P=d.player,c=P.car;if(!c||c.type!=="taksi"){d.note("Taksi işi için sarı bir taksiye bin");return}let n=node(P.pos,60,260);if(!n){d.note("Yakında yolcu yok");return}TX={st:0,p:{x:n.x+4,y:n.y,z:n.z+4},n:0,earn:0};d.note("🚕 Taksi işi başladı: mavi halkadaki yolcuyu al")};
const taxiNext=()=>{let P=d.player,n=node(P.pos,60,260);if(!n){TX=null;return}TX.st=0;TX.p={x:n.x+4,y:n.y,z:n.z+4};TX.c=null};
const taxi=dt=>{let P=d.player;if(!TX){ring&&(ring.visible=!1);if(P.car&&P.car.type==="taksi"&&P.car.seats[0]===P&&d.t>hintT){hintT=d.t+90;d.note("🚕 Taksidesin: telefondan 'Taksi işi' ile yolcu taşıyıp para kazanabilirsin")}return}
 ring||mkRing();let c=P.car;if(!c||c.type!=="taksi"||P.dead||d.jail){TX.c&&!TX.c.dead&&(TX.c.car&&TX.c.exit(!0),TX.c.keep=!1);d.note(`Taksi işi bitti. ${TX.n} yolcu, ${TL(TX.earn)} kazanç`);TX=null;return}
 let p=TX.p;ring.visible=!0;ring.position.set(p.x,Mt(p.x,p.z,p.y+3)+2.5,p.z);ring.rotation.y+=dt;let D=H2(p.x,p.z,P.pos.x,P.pos.z),slow=Math.abs(c.fwd||0)<2.5;
 if(TX.st===0){if(!TX.c&&D<90){TX.c=new Ue(Lt(n4),p.x,p.z,{k:"npc",hp:60});TX.c.keep=!0;TX.c.name="Yolcu";TX.c.task=s=>{s.a.pose=D<25?"give":null}}
  if(D<7&&slow&&TX.c){let i=[1,2,3].find(i=>!c.seats[i]);if(i===void 0){d.note("Takside boş koltuk yok");return}TX.c.task=()=>{};TX.c.enter(c,i);let n=node(P.pos,280,950)||node(P.pos,120,2e3);if(!n){TX=null;return}TX.st=1;TX.p={x:n.x+4,y:n.y,z:n.z+4};TX.L=H2(n.x,n.z,P.pos.x,P.pos.z);TX.t=0;TX.hp=c.hp;TX.c.say&&TX.c.say(Lt(["Şoför bey, acelem var!","Hızlı ama dikkatli lütfen.","Kısa yoldan gidelim abi."]));d.note(`Yolcu bindi. Hedef ${Math.round(TX.L)} m ileride (haritada mavi)`)}return}
 TX.t+=dt;if(D<8&&slow){let dmg=Math.max(0,TX.hp-c.hp),fast=TX.t<TX.L/11+10,m=Math.round((120+TX.L*1.9)*(fast?1.5:1)-Math.min(dmg*3,TX.L));m=Math.max(60,m);cn(m);TX.n++;TX.earn+=m;X11.fares++;sv();let q=TX.c;q.exit(!0);q.keep=!1;q.task=null;q.k="civ";q.say&&q.say(dmg>40?"Bir daha binmem bu taksiye!":fast?"Eline sağlık, üstü kalsın!":"Sağ ol şoför bey.");d.note(`💰 ${TL(m)}${fast?" (hızlı teslim bahşişi)":""}${dmg>40?" · araç hasarı ücretten düştü":""}`);TX.n%5||(cn(1500),d.note("🏅 5 yolcu serisi: ₺1.500 prim"));taxiNext()}};
// --- gizli altın simitler ---
const SM=[];let sIni=0,sGeo=null;
const simInit=()=>{let rnd=r2(4711),k=0;for(let c of ft){let L=c.list.filter(b=>b.door),n=Math.min(5,L.length);for(let j=0;j<n;j++){let b=L[Math.floor(rnd()*L.length)],[nx,s]=xs[b.f],side=(rnd()<.5?-1:1)*(b.hw-.6),x=b.door.x+s*side+nx*.9,z=b.door.z-nx*side+s*.9,y=Mt(x,z,b.y+2);if(Math.abs(y-b.y)>.7)continue;let id=c.id+j;if(X11.got[id])continue;let m=new L0(sGeo||(sGeo=new Rt(.3,.3,.13,18,1,!0)),new Nt({color:0xffc400,side:2}));m.rotation.x=Math.PI/2;m.position.set(x,y+.9,z);N0.add(m);SM.push({id,x,y,z,m});k++}}};
const sim=dt=>{let P=d.player;for(let i=SM.length;i--;){let a=SM[i],D=H2(a.x,a.z,P.pos.x,P.pos.z);a.m.visible=D<140;if(!a.m.visible)continue;a.m.rotation.z+=dt*2.5;a.m.position.y=a.y+.9+Math.sin(d.t*2+i)*.12;if(D<1.4&&Math.abs(P.pos.y-a.y)<2.5&&!P.car){N0.remove(a.m);SM.splice(i,1);X11.got[a.id]=1;sv();let n=Object.keys(X11.got).length;cn(2500);J0.cash&&J0.cash();d.note(`🥯 Altın simit bulundu! +₺2.500 (${n} adet bulundu, ${SM.length} kaldı)`);if(!SM.length){cn(1e5);d.note("👑 Bütün altın simitleri topladın: ₺100.000 ödül!")}}}};
try{EK.fp=localStorage.bs_fp==='1'}catch(e){}
EK.fpT=()=>{EK.fp=!EK.fp;try{localStorage.bs_fp=EK.fp?'1':'0'}catch(e){}d.note(EK.fp?'👁️ Birinci kişi bakışı açık (yürürken ve direksiyonda)':'Üçüncü kişi bakışı')};
addEventListener('keydown',e=>{e.code==='KeyL'&&d.on&&!Fe&&!d.popOn&&!e.repeat&&EK.fpT()});
const TEL=EK.telX;EK.telX=()=>[...TEL(),["Bakış açısı: "+(EK.fp?"birinci kişi":"üçüncü kişi"),"Dokun: karakterin gözünden / arkadan bakış arasında geç (klavyede L)",()=>{EK.popX();EK.fpT()}],["Altın simitler",`${Object.keys(X11.got).length} bulundu · ${SM.length} tanesi şehirlerde bina köşelerinde saklı (her biri ₺2.500)`,()=>EK.popX()]];
const MM=EK.mm;EK.mm=(s,r)=>{MM(s,r);let P=d.player;if(P)for(let a of SM)Math.abs(a.x-P.pos.x)<60&&Math.abs(a.z-P.pos.z)<60&&s(a,r("#ffc400",3))};
const TK=EK.tick;EK.tick=dt=>{TK(dt);if(!d.on||!d.player)return;if(!sIni){if(!B1.length)return;sIni=1;try{simInit()}catch(e){console.error("ek11",e)}}try{sim(dt)}catch(e){console.error("ek11t",e)}};
EK._s={SM,taxiStart,get TX(){return TX},get X11(){return X11}};
})();
