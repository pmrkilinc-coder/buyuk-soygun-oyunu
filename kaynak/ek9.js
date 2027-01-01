(()=>{
// ===== ek9: trafik kazası, bagaj, ATM, lüks villa güvenliği, sokak yarışı =====
const H2=(a,b,c,e)=>Math.hypot(a-c,b-e),TL=n=>"₺"+Math.round(n).toLocaleString("tr-TR");
let X9={atm:{},race:0};try{X9=Object.assign(X9,JSON.parse(localStorage.bs_x9||"{}"))}catch(e){}
const sv=()=>{try{localStorage.bs_x9=JSON.stringify(X9)}catch(e){}};
// --- trafik kazası: polis görürse peşine düşer ---
let pf=0,crT=0,myCar=null;
const crash=dt=>{let P=d.player,c=P.car;crT-=dt;if(!c||c.air||c.bt){pf=0;return}myCar=c;let f=Math.abs(c.fwd||0);if(pf-f>7&&pf>11&&crT<0){let hit=d.cars.some(o=>o!==c&&!o.dead&&ut(o.pos,c.pos)<7)||d.peds.some(o=>!o.dead&&!o.car&&o!==P&&ut(o.pos,c.pos)<4);if(hit){crT=6;let cop=d.peds.find(o=>o.k==="cop"&&!o.dead&&ut(o.pos,c.pos)<45);if(cop&&!d.cop){d.note("🚓 Polis kazayı gördü!");Xe("Trafik kazası",c.pos,d.wanted?2:1)}}}pf=f};
// --- bagaj ---
const trunk=()=>{let P=d.player,c=myCar;if(P.car||!c||c.dead||c.air||c.bt||d.ctx)return;let r=c.local(0,0,-2.6);if(H2(r.x,r.z,P.pos.x,P.pos.z)>1.5||Math.abs(P.pos.y-c.pos.y)>2)return;
 d.ctx=["Bagaj",()=>{c.gtrunk=c.gtrunk||{};let rows=[];for(let id of Object.keys(P.guns).map(Number))id>0&&rows.push([Xi[id].n||Xi[id].name||"Silah","bagaja koy",()=>{c.gtrunk[id]=P.guns[id];delete P.guns[id];P.wp===id&&P.equip(0);EK.popX();d.note("Bagaja kondu")}]);
  for(let id of Object.keys(c.gtrunk).map(Number))rows.push(["▸ "+(Xi[id].n||Xi[id].name||"Silah"),"bagajdan al",()=>{let g=c.gtrunk[id];delete c.gtrunk[id];P.give(id,(g.m||0)+(g.r||0));EK.popX();d.note("Bagajdan alındı")}]);
  rows.length||rows.push(["Bagaj boş","üzerinde silah yok",()=>EK.popX()]);EK.pop("🧰 Bagaj","Yakalanırsan üstündekiler gider; bagajdakiler arabada kalır",rows)}]};
// --- ATM ---
const ATM=[];let aIni=0;
const atmInit=()=>{let g=new ht;for(let c of ft)for(let b of c.list){if(b.type!=="market"&&b.type!=="banka")continue;let[n,s]=xs[b.f],x=b.door.x+s*2.4+n*.35,z=b.door.z-n*2.4+s*.35,y=Mt(x,z,b.y+2);if(Math.abs(y-b.y)>.6)continue;g.box(x-.4,y,z-.4,x+.4,y+1.9,z+.4,[.1,.3,.5]);g.box(x-.3+n*.38,y+1,z-.3+s*.38,x+.3+n*.4,y+1.55,z+.3+s*.4,[.5,.85,1]);g.box(x-.42,y+1.9,z-.42,x+.42,y+2.05,z+.42,[1,.75,0]);de({x0:x-.4,x1:x+.4,z0:z-.4,z1:z+.4,y0:y,y1:y+2,b});ATM.push({x,y,z,id:b.id,n:0})}
 if(ATM.length){let m=new L0(g.geo(),st({vertexColors:!0,roughness:.5}));m.castShadow=!0;N0.add(m)}};
const atm=()=>{let P=d.player;if(P.car||d.ctx)return;for(let a of ATM){if(Math.abs(a.x-P.pos.x)>1.8||Math.abs(a.z-P.pos.z)>1.8||Math.abs(a.y-P.pos.y)>2)continue;let day=d.day||1;if(X9.atm[a.id]>=day){d.ctx=["ATM boş (yarın dolar)",()=>{}];return}
  d.ctx=[`ATM'yi sök (${a.n}/4)`,()=>{if(P.pt>0)return;P.a.pose="kick";P.a.pp=0;P.pt=.5;s4(.25,()=>{a.n++;J0.kick(P.pos);Zt.spark&&Zt.spark(a.x,a.y+1.2,a.z);d.shake=.2;a.n===1&&Xe("ATM soygunu",P.pos,2);if(a.n>=4){a.n=0;X9.atm[a.id]=day;sv();let m=Math.round(t0(3500,9500));cn(m);J0.crack(P.pos);d.note("💸 ATM'den "+TL(m)+" çıktı")}})}];return}};
// --- lüks villa güvenliği ---
const VG=[];
const villa=()=>{let P=d.player;for(let t of EK._z.bn()){let b=t.b;if(b.type!=="ev_"||b.apt||(b.fl||1)>2||b.seed%5||!b.broken||b.vg)continue;if(ut(b.door,P.pos)>14)continue;b.vg=1;let[n,s]=xs[b.f];d.note("🏛️ Lüks villa! İçeriden biri bağırdı: GÜVENLİİİK!");
  for(let k of[-1,1]){let x=b.door.x+n*7+s*k*5,z=b.door.z+s*7-n*k*5,m=new Ue(Lt(n4.filter(t=>t[0]!=="F")),x,z,{k:"gang",hp:140,acc:.55});m.keep=!0;m.name="Güvenlik";m.label="güvenliği";m.give(k>0?2:1,200);m.st="fight";m.foe=P;m.task=null;m.vg=b;m.say&&m.say(k>0?"Dur! Silahını bırak!":"Güvenlik! Kıpırdama!");VG.push(m)}}
 for(let i=VG.length;i--;){let m=VG[i];if(m.dead){VG.splice(i,1);let c=Math.round(t0(2500,6000));cn(c);d.note("Güvenliğin üstünden "+TL(c)+" ve kasa anahtarı çıktı");if(!VG.some(q=>q.vg===m.vg)){let v=Math.round(t0(15e3,4e4));cn(v);d.note("🏛️ Villa kasası boşaltıldı: "+TL(v))}}else if(ut(m.pos,P.pos)>160){m.remove();VG.splice(i,1)}}};
// --- sokak yarışı ---
let RC=null,ring=null;
const raceStart=()=>{let P=d.player;if(!P.car||P.car.air||P.car.bt){d.note("Yarış için bir arabaya bin");return}let cur=null,bd=1e9;for(let n of fe){let D=H2(n.x,n.z,P.pos.x,P.pos.z);D<bd&&(bd=D,cur=n)}let pts=[],prev=null,len=0;
 for(let i=0;i<9&&cur;i++){let es=cur.e.filter(r=>r!==prev);if(!es.length)es=cur.e;let r=Lt(es);if(!r)break;prev=r;cur=fe[r.a===cur.i?r.b:r.a];len+=r.len;pts.push({x:cur.x,y:cur.y,z:cur.z})}
 if(pts.length<4){d.note("Buradan yarış rotası çıkmadı");return}if(!ring){ring=new L0(new Rt(5,5,7,20,1,!0),new Nt({color:0xffd400,transparent:!0,opacity:.35,side:2,depthWrite:!1}));N0.add(ring)}
 RC={pts,i:0,t:0,lim:len/17+12,len};d.note(`🏁 Yarış başladı: ${pts.length} kontrol noktası, süre ${Math.round(RC.lim)} sn. Sarı halkaları takip et!`)};
const race=dt=>{if(!ring)return;if(!RC){ring.visible=!1;return}let P=d.player,p=RC.pts[RC.i];RC.t+=dt;ring.visible=!0;ring.position.set(p.x,Mt(p.x,p.z,p.y+3)+3.5,p.z);ring.rotation.y+=dt;
 if(!P.car||P.dead||d.jail){d.note("Yarış iptal");RC=null;return}if(RC.t>RC.lim){d.note("⏱️ Süre doldu, yarışı kaybettin");RC=null;return}
 if(H2(p.x,p.z,P.pos.x,P.pos.z)<9){RC.i++;J0.cash&&J0.cash();if(RC.i>=RC.pts.length){let left=RC.lim-RC.t,m=Math.round(2500+RC.len*1.5+left*300);cn(m);X9.race++;sv();d.note(`🏆 Yarışı ${RC.t.toFixed(1)} sn'de bitirdin! Ödül ${TL(m)} (toplam ${X9.race} galibiyet)`);RC=null}else d.note(`Kontrol ${RC.i}/${RC.pts.length} · kalan ${Math.max(0,RC.lim-RC.t).toFixed(0)} sn`)}};
const TX9=EK.telX;EK.telX=()=>[...TX9(),["Sokak yarışı",RC?"Yarış sürüyor — iptal et":"Arabadayken başlat: zamana karşı sarı halkalar, para ödülü",()=>{EK.popX();RC?(RC=null,d.note("Yarış iptal")):raceStart()}]];
const M9=EK.mm;EK.mm=(s,r)=>{M9(s,r);RC&&s(RC.pts[RC.i],r("#ffd400",7));let P=d.player;if(P)for(let a of ATM)Math.abs(a.x-P.pos.x)<220&&Math.abs(a.z-P.pos.z)<220&&s(a,r("#3ddc84",3))};
const T9=EK.tick;let sl=0;EK.tick=dt=>{T9(dt);if(!d.on||!d.player)return;if(!aIni){if(!B1.length)return;aIni=1;try{atmInit()}catch(e){console.error("ek9",e)}}
 try{crash(dt);trunk();atm();race(dt);if((sl-=dt)<0){sl=.4;villa()}}catch(e){console.error("ek9t",e)}};
EK._v={ATM,VG,raceStart,get RC(){return RC},get X9(){return X9},set car(c){myCar=c}};
})();
