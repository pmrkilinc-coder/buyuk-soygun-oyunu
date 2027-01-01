(()=>{
// ===== ek12: vuruş işareti, hasar efekti, zırhlı para aracı, kuyumcu tezgâhı =====
const H2=(a,b,c,e)=>Math.hypot(a-c,b-e),TL=n=>"₺"+Math.round(n).toLocaleString("tr-TR");
let X12={arm:{},kuy:{}};try{X12=Object.assign(X12,JSON.parse(localStorage.bs_x12||"{}"))}catch(e){}
const sv=()=>{try{localStorage.bs_x12=JSON.stringify(X12)}catch(e){}};
// --- vuruş işareti + hasar efekti ---
let hm=null,vg=null,hmT=0,vgT=0;
const mkUi=()=>{if(hm)return;let s=document.createElement("style");s.textContent="#ekhm{position:fixed;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;pointer-events:none;opacity:0;z-index:6}#ekhm:before,#ekhm:after{content:'';position:absolute;left:16px;top:0;width:2px;height:34px;background:#fff;box-shadow:0 0 3px #000}#ekhm:before{transform:rotate(45deg)}#ekhm:after{transform:rotate(-45deg)}#ekhm.k:before,#ekhm.k:after{background:#ff3b30}#ekvg{position:fixed;inset:0;pointer-events:none;opacity:0;z-index:5;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 45%,rgba(190,0,0,.75) 100%)}";document.head.append(s);hm=document.createElement("div");hm.id="ekhm";vg=document.createElement("div");vg.id="ekvg";document.body.append(vg,hm)};
const D0=EK.dmg;EK.dmg=(p,t,by)=>{let r=D0(p,t,by);try{let P=d.player;if(r>0&&P){if(p===P){vgT=Math.min(1,vgT+.25+r/60)}else if(by===P||by&&by===P.car){hmT=.22;hm&&hm.classList.toggle("k",p.hp-r<=0)}}}catch(e){}return r};
const fx=dt=>{mkUi();let P=d.player;hmT=Math.max(0,hmT-dt);vgT=Math.max(0,vgT-dt*.9);hm.style.opacity=hmT>0?Math.min(1,hmT*8):0;let low=P.hp<35&&!P.dead?.28+.18*Math.sin(d.t*6):0;vg.style.opacity=Math.max(vgT,low).toFixed(2)};
// --- zırhlı para aracı ---
const AR=[];let ini=0;
const arInit=()=>{for(let c of ft){let b=c.list.find(q=>q.type==="banka");if(!b)continue;let[n,s]=xs[b.f],x=b.door.x+n*6.5+s*6,z=b.door.z+s*6.5-n*6;AR.push({id:c.id,b,x,z,y:b.y,car:null,men:[],al:0,n:0})}};
const idle=(s,dt)=>{s.move(dt,0,s.h)};
const arAlarm=a=>{if(a.al)return;a.al=1;let P=d.player;for(let m of a.men)if(!m.dead){m.k="gang";m.st="fight";m.foe=P;m.task=null}a.men[0]&&!a.men[0].dead&&a.men[0].say("Soygun! Aracı koruyun!");Xe("Zırhlı araç soygunu",P.pos,3)};
const arTick=()=>{let P=d.player,day=d.day||1;for(let a of AR){let D=H2(a.x,a.z,P.pos.x,P.pos.z);if(!a.car){if(D<170&&D>35&&!(X12.arm[a.id]>day-2)){let c=new ui("truck",a.x,a.z);c.keep=!0;c.h=a.b.rot+Math.PI/2;c.paintTo(0x2b3138);c.arm=1;c.hp=900;a.car=c;a.hp=c.hp;a.al=0;a.n=0;a.men=[];let[n,s]=xs[a.b.f];for(let k of[-1,1]){let m=new Ue(Lt(n4.filter(t=>t[0]!=="F")),a.x+n*2.2+s*k*3,a.z+s*2.2-n*k*3,{k:"npc",hp:150,acc:.55});m.keep=!0;m.name="Para nakil görevlisi";m.label="görevliyi";m.give(k>0?3:1,200);m.a.hold=null;m.task=idle;m.hp0=m.hp;a.men.push(m)}}continue}
  let c=a.car;if(D>260||c.dead&&D>80){for(let m of a.men)m.dead||m.remove();c.dead||c.remove();a.car=null;continue}
  if(!a.al&&(c.hp<a.hp-5||a.men.some(m=>m.dead||m.hp<m.hp0)||P.aiming&&P.wp>0&&D<13))arAlarm(a)}};
const arCtx=()=>{let P=d.player;if(P.car||d.ctx)return;for(let a of AR){let c=a.car;if(!c||c.dead||a.done)continue;let r=c.local(0,0,-(c.T?.L||6)/2-.6);if(H2(r.x,r.z,P.pos.x,P.pos.z)>1.7)continue;if(a.men.some(m=>!m.dead)){d.ctx=["Görevliler ayaktayken kasa açılmaz",()=>arAlarm(a)];return}
  d.ctx=[`Kasa kapısını zorla (${a.n}/5)`,()=>{if(P.pt>0)return;P.a.pose="kick";P.a.pp=0;P.pt=.5;s4(.25,()=>{a.n++;J0.kick(P.pos);d.shake=.2;if(a.n>=5){a.done=1;X12.arm[a.id]=d.day||1;sv();let m=Math.round(t0(45e3,95e3));cn(m);J0.crack(P.pos);J0.cash&&J0.cash();d.note("💰 Zırhlı araçtan "+TL(m)+" çıktı! Polis yolda, kaç!");Xe("Zırhlı araç soygunu",P.pos,3);s4(1,()=>{a.done=0;a.car&&(a.car.arm=0)})}})}];return}};
// --- kuyumcu tezgâhı ---
const KY=[];
const kyInit=()=>{let g=new ht,gl=new ht;for(let c of ft){let L=c.list.filter(q=>q.type==="market").slice(0,2);for(let b of L){let[n,s]=xs[b.f],x=b.door.x-s*2.6+n*.5,z=b.door.z+n*2.6+s*.5,y=Mt(x,z,b.y+2);if(Math.abs(y-b.y)>.6)continue;g.box(x-.6,y,z-.6,x+.6,y+.85,z+.6,[.12,.1,.2]);g.box(x-.62,y+1.45,z-.62,x+.62,y+1.52,z+.62,[.85,.7,.2]);for(let[u,v]of[[-.3,-.2],[.2,.25],[0,-.3],[.3,0],[-.25,.3]])g.box(x+u-.07,y+.85,z+v-.07,x+u+.07,y+.95,z+v+.07,[1,.82,.2]);gl.box(x-.58,y+.85,z-.58,x+.58,y+1.45,z+.58,[.7,.9,1]);de({x0:x-.6,x1:x+.6,z0:z-.6,z1:z+.6,y0:y,y1:y+1.5,b});KY.push({x,y,z,id:b.id,n:0})}}
 if(KY.length){let m=new L0(g.geo(),st({vertexColors:!0,roughness:.4,metalness:.3}));m.castShadow=!0;N0.add(m);N0.add(new L0(gl.geo(),st({vertexColors:!0,transparent:!0,opacity:.28,roughness:.05})))}};
const kyCtx=()=>{let P=d.player;if(P.car||d.ctx)return;for(let a of KY){if(Math.abs(a.x-P.pos.x)>1.9||Math.abs(a.z-P.pos.z)>1.9||Math.abs(a.y-P.pos.y)>2)continue;let day=d.day||1;if(X12.kuy[a.id]>=day){d.ctx=["Kuyumcu tezgâhı boş (yarın dolar)",()=>{}];return}
  d.ctx=[`Kuyumcu camını kır (${a.n}/2)`,()=>{if(P.pt>0)return;P.a.pose="kick";P.a.pp=0;P.pt=.5;s4(.25,()=>{a.n++;J0.glass&&J0.glass(P.pos);d.shake=.2;a.n===1&&Xe("Kuyumcu soygunu",P.pos,2);if(a.n>=2){a.n=0;X12.kuy[a.id]=day;sv();let m=Math.round(t0(9e3,22e3));cn(m);d.note("💎 Altın ve bilezikler: "+TL(m))}})}];return}};
const MM=EK.mm;EK.mm=(s,r)=>{MM(s,r);let P=d.player;if(!P)return;for(let a of AR)a.car&&!a.car.dead&&s(a.car.pos,r("#00e676",6));for(let a of KY)Math.abs(a.x-P.pos.x)<220&&Math.abs(a.z-P.pos.z)<220&&s(a,r("#ffd54f",3))};
const TEL=EK.telX;EK.telX=()=>[...TEL(),["Zırhlı para aracı","Bankaların önünde bekler (yaklaşınca haritada yeşil). İki silahlı görevliyi geç, arka kapıyı zorla: ₺45.000–95.000",()=>EK.popX()]];
let tb=null,fb=null;const telBtn=()=>{if(!tb){let c=document.createElement('style');c.textContent='#ektel{position:fixed;top:8px;left:calc(50% - 64px);z-index:7;width:54px;height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.35);background:rgba(20,28,34,.72);color:#fff;font-size:24px;line-height:1;padding:0;touch-action:manipulation}#ektel:active{background:rgba(255,180,0,.8)}@media(orientation:portrait){#ektel{left:auto!important;right:76px!important}#ekfp{left:auto!important;right:12px!important}}';document.head.append(c);tb=document.createElement('button');tb.id='ektel';tb.textContent='📱';tb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{EK.phone()}catch(x){}});document.body.append(tb);fb=document.createElement('button');fb.id='ekfp';fb.style.cssText='position:fixed;top:8px;left:calc(50% + 36px);z-index:7;width:54px;height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.35);background:rgba(20,28,34,.72);color:#fff;font-size:22px;line-height:1;padding:0;touch-action:manipulation';fb.textContent='👁';fb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{EK.fpT()}catch(x){}});document.body.append(fb)}tb.hidden=fb.hidden=!(d.touch&&d.on&&!d.over&&!d.jail&&!Fe&&!d.popOn&&!d.paused&&!document.body.classList.contains('ui'));fb.style.borderColor=EK.fp?'#ffb400':'rgba(255,255,255,.35)'};
setInterval(()=>{try{(tb||d.on)&&telBtn()}catch(e){}},200);const TK=EK.tick;let sl=0;EK.tick=dt=>{TK(dt);if(!d.on||!d.player)return;if(!ini){if(!B1.length)return;ini=1;try{arInit();kyInit()}catch(e){console.error("ek12",e)}}try{telBtn();fx(dt);arCtx();kyCtx();if((sl-=dt)<0){sl=.4;arTick()}}catch(e){console.error("ek12t",e)}};
EK._r={AR,KY,get X12(){return X12}};

 // --- darbe tepkisi: kalas gibi yatmak yerine bel/boyun/baş kemikleri bükülür ---
 EK._Ze=()=>Ze;
 EK.flx=A=>{if(A.fdbg){for(const[n,x,y,z]of A.fdbg){const i=Ze[n];i!==undefined&&(Bi.setFromEuler(new We(x,y,z)),A.b[i].quaternion.multiply(Bi))}return}
  if(!(A.f0>=0))return;const t=d.t-A.f0;if(t<0||t>.5){A.f0=-1;return}
  const k=(t<.05?t/.05:Math.pow(1-(t-.05)/.45,1.7))*(A.fm||.6),s=A.fs||1,tw=A.ftw||0,
   q=(n,x,y,z)=>{const i=Ze[n];i!==undefined&&A.b[i]&&(Bi.setFromEuler(new We(x*k,y*k,z*k)),A.b[i].quaternion.multiply(Bi))};
  if(A.fk===1){q("Head",tw*.45,tw*.2,-s*.75);q("Neck",tw*.15,0,-s*.3);q("Spine2",tw*.3,0,-s*.22);q("Spine",0,0,-s*.1)}
  else if(s>0){q("Spine1",tw*.5,tw*.12,.38);q("Spine2",tw*.25,0,.2);q("Head",-tw*.2,0,.3);q("L_UpperArm",0,0,tw>0?.5:0);q("R_UpperArm",0,0,tw<0?.5:0)}
  else{q("Spine1",tw*.3,0,-.34);q("Spine2",0,0,-.2);q("Head",0,0,-.4)}
  q("L_Thigh",0,0,-.22);q("R_Thigh",0,0,-.22);q("L_Calf",0,0,.4);q("R_Calf",0,0,.4);A.root.position.y-=.07*k};
 const H12=EK.hit;EK.hit=(p,dmg,by)=>{H12(p,dmg,by);if(p.car||!(dmg>=3)||!p.a)return;p.flL*=.3;p.flR*=.4;const A=p.a;
  if(A.fk===1&&d.t-A.f0<.12)return;A.f0=d.t;A.fk=0;A.fs=p.fdd||1;A.fm=w0(.55+dmg*.012,.55,1.15)*(p===d.player?.6:1);A.ftw=(Math.random()<.5?-1:1)*(.6+Math.random()*.4);
  if(by&&by.pos&&p.k!=="hero"&&p.hp>0&&!(p.down>0)){const a=Math.atan2(p.pos.x-by.pos.x,p.pos.z-by.pos.z);p.pos.x+=Math.sin(a)*.1;p.pos.z+=Math.cos(a)*.1}};
 const P12=EK.punch;EK.punch=(a,c)=>{P12(a,c);if(!c.a)return;const k=a.a.cmb||0,A=c.a;A.f0=d.t;A.fk=1;A.fs=Math.cos(Math.atan2(a.pos.x-c.pos.x,a.pos.z-c.pos.z)-c.h)>=0?1:-1;A.fm=[.7,.85,1,1.25][k]*(c===d.player?.6:1);A.ftw=(a.a.side?1:-1)*(k===2?1.2:.7)};
 const C12=EK.combo;EK.combo=p=>{C12(p);let bd=2.1;for(const q of d.peds){if(q===p||q.dead||q.car)continue;const D=Math.hypot(q.pos.x-p.pos.x,q.pos.z-p.pos.z);if(D<bd&&Math.cos(Math.atan2(q.pos.x-p.pos.x,q.pos.z-p.pos.z)-p.h)>.3)bd=D}p.lng=bd<2.1?w0(bd-.72,.1,.75):.14};
})();
