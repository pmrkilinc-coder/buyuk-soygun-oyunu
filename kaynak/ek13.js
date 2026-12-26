// ek13.js — karakolda polislik işi: başvuru, hırsızlık ihbarları, tutuklama
(()=>{
let PJ={on:0,n:0};try{Object.assign(PJ,JSON.parse(localStorage.bs_pj||"{}"))}catch(e){}const sv=()=>{try{localStorage.bs_pj=JSON.stringify(PJ)}catch(e){}};
document.querySelector("#new")?.addEventListener("click",()=>{PJ={on:0,n:0};sv()});
const ang=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);let CALL=null,nx=20;
const end=(msg)=>{if(CALL){let o=CALL.o;o&&!o.det&&!o.dead&&(o.keep=!1,o.task=null,o.k="civ");CALL=null;d.mis||(d.dest=null)}nx=t0(25,45);msg&&d.note(msg)};
const mk=()=>{let P=d.player,hs=EK._z.houses().filter(h=>{let D=ut(h.door,P.pos);return D>110&&D<420&&!h.owned});if(!hs.length)return;let h=Lt(hs),[n,s]=xs[h.f];
 CALL={h,t:210,o:null,st:0,x:h.door.x+n*2.5,z:h.door.z+s*2.5};J0.ok&&J0.ok();d.note(`📻 Merkez: Hırsızlık ihbarı! ${Math.round(ut(h.door,P.pos))} m ötede bir eve giriliyor. Sarı işarete git`);EK.say&&EK.say("Merkezden tüm ekiplere, hırsızlık ihbarı var.",P)};
const spawn=()=>{let c=CALL,P=d.player,o=new Ue(Lt(n4),c.x,c.z,{k:"npc",hp:90});o.keep=!0;o.name="Hırsız";o.label="hırsızı";o.pjB=1;o.pjS=1;c.o=o;c.st=1;
 let a=ang(P.pos,o.pos)+t0(-.6,.6),g={x:o.pos.x+Math.sin(a)*160,z:o.pos.z+Math.cos(a)*160},w={};o.say("Polis! Kaçın!");
 o.task=(s,dt)=>{if(s.det)return;let D=ut(s.pos,P.pos),aim=P.aiming&&P.wp&&D<16&&Gi(P.eye(),s.eye());
  if(s.pjU||aim||D<2.4&&!P.car){if(!s.pjU){s.pjU=1;s.say(Lt(["Tamam tamam, vurma! Teslimim!","Dur ateş etme, kaçmıyorum!"]));d.note("Hırsız teslim oldu: yanına git, E ile kontrol → Tutukla")}s.sp=0;s.a.pose="up";s.aiming=!1;s.move(dt,0,ang(s.pos,P.pos));return}
  EK._z.walk?EK._z.walk(s,w,g,dt,5.6):s.move(dt,5.6,ang(s.pos,g))}};
const tick=dt=>{let P=d.player;if(d.jail||d.over)return;
 // başvuru
 if(!PJ.on&&!P.car&&!d.ctx&&hi.karakol?.length){let kb=hi.karakol.find(k=>ut(k.door,P.pos)<7);if(kb)d.ctx=["Polisliğe başvur",()=>{if(d.wanted>0)return d.note("Aranırken başvuramazsın");PJ.on=1;sv();EK._z.X7.un=1;try{let x=JSON.parse(localStorage.bs_x7||"{}");x.un=1;localStorage.bs_x7=JSON.stringify(x)}catch(e){}
   d.title&&d.title("POLİS OLDUN","İhbarlar telsizden gelecek");EK.copOn(1);d.note("Göreve başladın. Hırsızı yakala, kelepçele, arabana bindir ve karakola teslim et (₺2.500). Telefondan mesaiyi bitirebilirsin")}]}
 if(!PJ.on||d.cop!==1){CALL&&!CALL.o?.det&&end();return}
 if(d.mis)return;
 if(!CALL){if((nx-=dt)<0)mk();return}
 let c=CALL;c.t-=dt;if(c.o?.det){let kb=hi.karakol.slice().sort((a,b)=>ut(a.door,P.pos)-ut(b.door,P.pos))[0];d.dest={x:kb.door.x,y:P.pos.y,z:kb.door.z};return}
 if(c.o){if(c.o.dead){cn(800);PJ.n++;sv();return end("Hırsız etkisiz hale getirildi: ₺800")}d.dest={x:c.o.pos.x,y:c.o.pos.y,z:c.o.pos.z};if(c.o.gone||ut(c.o.pos,P.pos)>260||c.t<-60)return end("Hırsız izini kaybettirdi")}
 else{d.dest={x:c.x,y:P.pos.y,z:c.z};if(ut(c,P.pos)<38)spawn();else if(c.t<0)end("Geç kaldın: hırsız evi soyup kaçtı")}};
EK.pjDone=n=>{if(n){PJ.n+=n;sv();d.title&&d.title("HIRSIZ TESLİM EDİLDİ",`Toplam ${PJ.n} olay çözüldü`)}CALL=null;d.mis||(d.dest=null);nx=t0(20,40)};
const TX=EK.telX;EK.telX=()=>[...TX(),...(PJ.on?[["Polislik mesaisini bitir",`${PJ.n} olay çözüldü`,()=>{EK.popX();PJ.on=0;sv();end();EK.copOn(0);d.note("Mesai bitti. Karakoldan tekrar başvurabilirsin")}]]:[])];
const MM=EK.mm;EK.mm=(s,r)=>{MM(s,r);CALL&&!CALL.o?.det&&s(CALL.o?CALL.o.pos:CALL,r("#ff3b30",7))};
// uçakla/helikopterle kaçış: yeterince yükselip uzaklaşınca aranma silinir
let flT=0,flP=null;const flee=dt=>{let P=d.player,c=P.car;if(!d.wanted||!c||!c.T.fly||d.jail){flT=0;flP=null;return}let alt=c.pos.y-Mt(c.pos.x,c.pos.z,c.pos.y+1);if(alt<35){flT=0;flP=null;return}
 flP||(flP={x:c.pos.x,z:c.pos.z});flT+=dt;let need=c.type==="heli"?26:14,far=Math.hypot(c.pos.x-flP.x,c.pos.z-flP.z);
 if(flT>need&&far>350){flT=0;flP=null;d.wanted=0;d.lost=0;if(d.heli){try{d.heli.pilot?.remove();d.heli.remove()}catch(e){}d.heli=null}for(let o of d.peds)o.k==="cop"&&!o.dead&&(o.foe=null);d.title&&d.title("İZİNİ KAYBETTİRDİN","Havadan kaçtın, polis seni unuttu");J0.ok&&J0.ok()}
 else if(flT>3&&!flee.n){flee.n=1;d.note("Havadasın: yüksekte kalıp uzaklaşırsan polis izini kaybeder")}};
const T=EK.tick;EK.tick=dt=>{T(dt);if(!d.on||!d.player)return;try{flee(dt)}catch(e){console.error("ek13f",e)}try{tick(dt)}catch(e){console.error("ek13",e)}};
EK._q={get fl(){return[flT,flP,d.player.car&&d.player.car.T.fly,d.player.car&&d.player.car.pos.y]},ks:()=>hi.karakol,get PJ(){return PJ},get CALL(){return CALL},mk,set nx(v){nx=v}};
})();
