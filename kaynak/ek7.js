// ek7.js — ortağa ev baskını emri, kombo yumruk, gezici serseriler, ev soyan serseri + ekip arabası
(()=>{
const G=EK._g,ang=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),TL=n=>"₺"+Math.round(n).toLocaleString("tr-TR"),THUG=["Male_Adult_10","Male_Adult_05","Male_Adult_14","Business_Male_04"];
const walk=(m,c,q,dt,sp)=>{let D=Math.hypot(q.x-m.pos.x,q.z-m.pos.z);m.a.pose=null;m.aiming=!1;m.move(dt,sp,ang(m.pos,q)+(c.blk||0));
 if((c.ck=(c.ck||0)+dt)>.6){let mv=Math.hypot(m.pos.x-(c.ox||0),m.pos.z-(c.oz||0));c.blk=mv<.45?Lt([1.2,-1.2]):0;c.stk=mv<.45?(c.stk||0)+1:0;c.ck=0;c.ox=m.pos.x;c.oz=m.pos.z;if(c.stk>3){m.pos.x=q.x;m.pos.z=q.z;q.y!==void 0&&(m.pos.y=q.y+.05);c.stk=0;c.blk=0}}return D};
const bestGun=m=>Object.keys(m.guns).map(Number).filter(k=>k>0&&Xi[k]&&!Xi[k].thr&&!Xi[k].melee&&m.guns[k].m+m.guns[k].r>0).pop()||0;
// ===== ortağa ev baskını =====
const RD={on:0,cur:null,n:0,tot:0};let HS=null;
const houses=()=>HS||(HS=ft.flatMap(c=>c.list||[]).filter(h=>h.type==="ev_"&&h.door));
const rtask=(m,dt)=>{let c=RD.cur;if(!c||m.dead){m.task=null;RD.cur=null;return}let b=c.b,P=d.player;c.pt+=dt;
 if(c.ph===0){if(walk(m,c,b.door,dt,5.6)<1.2||c.pt>12){c.ph=1;c.pt=0;c.I=ja(b);p3();m.equip(bestGun(m));m.pos.x=b.door.x;m.pos.z=b.door.z;m.say(Lt(["Giriyorum!","İçerisi bende abi!"]))}return}
 if(c.ph===1){let tg=(b.pop||[]).filter(o=>!o.dead&&!o.gone&&!o.car&&o!==m&&o.k!=="hero").sort((x,y)=>ut(x.pos,m.pos)-ut(y.pos,m.pos))[0];
  if(!tg||c.pt>45){c.ph=2;c.pt=0;c.take+=c.kill*Math.round(t0(700,2600));m.a.pose=null;m.aiming=!1;return}
  let D=ut(m.pos,tg.pos);if((c.los=(c.los||0)-dt)<0){c.los=.25;c.can=D<16&&Gi(m.eye(),tg.eye())}
  if(c.can&&(m.wp?D<10:D<1.5)){m.sp=0;m.h+=w0(Ve(m.h,ang(m.pos,tg.pos)),-dt*9,dt*9);m.aiming=!!m.wp;m.a.pose=m.wp?m.W.two?"aim2":"aim":null;m.a.dir.copy(tg.eye()).sub(m.eye()).normalize();
   if((c.bt=(c.bt??.5)-dt)<0){m.cd=0;let hp=tg.hp;m.fire(m.a.dir.clone().add(l0(t0(-.02,.02),t0(-.015,.015),t0(-.02,.02))).normalize(),m.eye());c.bt=m.wp?Math.max(.2,m.W.rate*1.6):.5;
    if(!c.crime){c.crime=1;Xe("Evde silahlı soygun",b.door,2)}s4(.05,()=>{tg.dead&&!tg.rdK&&(tg.rdK=1,c.kill++)})}}
  else walk(m,c,{x:tg.pos.x,z:tg.pos.z,y:tg.pos.y},dt,5);return}
 if(c.ph===2){let L=bn.includes(c.I)?c.I.loot:[];if(!L.length||c.pt>30){c.ph=3;c.pt=0;b.looted=!0;return}let k=L[0];
  c.it=(c.it||0)+dt;if(walk(m,c,k,dt,4.6)<2.1||c.it>3.5){m.sp=0;m.a.pose="pull";if((c.lt=(c.lt||0)+dt)>.55){c.lt=0;c.it=0;c.I.g.remove(k.m);L.shift();c.take+=k.v||0;k.gun&&c.guns.push(k);J0.ui()}}return}
 if(c.ph===3){if(walk(m,c,b.door,dt,5.6)<1.3||c.pt>4.5){c.ph=4;c.pt=0;m.pos.x=b.door.x;m.pos.z=b.door.z}return}
 if(walk(m,c,P.car?P.car.pos:P.pos,dt,6.4)<2.6||c.pt>35){cn(c.take);for(let k of c.guns)P.give(k.gun,k.am||30);m.sp=0;m.a.pose="give";s4(.9,()=>{m.a.pose==="give"&&(m.a.pose=null)});
  m.say(c.take?`Abi bu evden ${TL(c.take)} çıktı.${c.kill?" İçeridekiler sustu.":""}`:"Bu ev boş çıktı abi.");c.take&&d.note(`Ortağın ev baskınından ${TL(c.take)} getirdi`);J0.ok();
  b.rd=1;RD.n++;RD.tot+=c.take;RD.cur=null;m.task=null;s4(2.2,()=>{RD.on&&!RD.cur&&!m.dead&&m.say("Sıradaki kapıyı kır abi.")})}};
EK.raidCmd=()=>{let m=d.mate;if(!m||m.dead||d.jail)return d.note("Ortağın yanında değil");RD.on=!RD.on;J0.ui();
 if(RD.on){d.player.say("Bu sokaktaki bütün evleri soyacağız. Ben kapıyı kırarım, sen gir!");s4(1.6,()=>m.say(Lt(["Tamam abi. Sen kapıyı kır, içerisi bende.","Anlaştık. Kapıyı sen patlat, gerisini ben hallederim."])));d.note("Ev baskını AÇIK: kapısını kırdığın her eve ortağın girer, içeridekileri indirir, parayı ve eşyaları sana getirir (J: kapat)")}
 else{m.say("Tamam, bırakıyorum.");if(RD.cur){RD.cur=null;m.task=null;m.a.pose=null;m.aiming=!1}d.note("Ev baskını KAPALI")}};
let rdT=0;const raidTick=dt=>{if(!RD.on)return;let m=d.mate;if(!m||m.dead){RD.cur=null;return}if(RD.cur){m.task!==rtask&&(RD.cur=null);return}if((rdT-=dt)>0||m.car||m.task||d.player.car)return;rdT=.5;
 let h=houses().filter(h=>h.broken&&!h.rd&&ut(h.door,m.pos)<70).sort((a,b)=>ut(a.door,m.pos)-ut(b.door,m.pos))[0];if(!h)return;RD.cur={b:h,ph:0,pt:0,take:0,kill:0,guns:[]};m.task=rtask};
addEventListener("keydown",e=>{e.code==="KeyJ"&&d.on&&!Fe&&!e.repeat&&EK.raidCmd()});
const TX=EK.telX;EK.telX=()=>[...TX(),[RD.on?"Ortağa: Ev baskınını bırak":"Ortağa: Bu sokaktaki evleri soy",RD.on?`${RD.n} ev · ${TL(RD.tot)}`:"Kapıyı sen kır; o girer, vurur, parayı getirir",()=>{EK.popX();EK.raidCmd()}]];
// ===== kombo yumruk =====
EK.combo=p=>{let now=d.t;p.cb=now-(p.lastP||-9)<1.15?((p.cb||0)+1)%4:0;p.lastP=now;
 let tg=null,bd=2.7;for(let o of d.peds){if(o===p||o.dead||o.car||o===d.mate&&p===d.player||o===d.player&&p===d.mate)continue;let D=ut(o.pos,p.pos);if(D<bd&&Math.abs(Ve(p.h,ang(p.pos,o.pos)))<1.5){bd=D;tg=o}}
 if(tg){p.h=ang(p.pos,tg.pos);if(bd>1.15){let s=Math.min(.75,bd-1);p.pos.x+=Math.sin(p.h)*s*.6;p.pos.z+=Math.cos(p.h)*s*.6}}return p.cb};
EK.punch=(a,c)=>{let P=d.player,k=a.a.cmb||0,s=Math.sin(a.h),z=Math.cos(a.h),e=c.eye(),kb=[.16,.24,.4,.75][k],mine=a===P||c===P;
 mine&&(d.shake=Math.max(d.shake||0,[.12,.16,.22,.3][k]));for(let j=0;j<3+k;j++)Zt.dust(e.x,e.y-.1-(k===3?.5:0),e.z,.12);
 (k>=2||c.hp<c.mh*.5)&&Zt.blood(e.x-s*.1,e.y-.08,e.z-z*.1);
 he(k===3?70:95,.13,.5*Ee(c.pos),"sine",38);Se(.06,k>=2?1500:1100,.5*Ee(c.pos),"lowpass",1,260);k===3&&J0.kick(c.pos);
 c.pos.x+=s*kb;c.pos.z+=z*kb;c.stg=Math.max(c.stg||0,.4+k*.12);c.h=ang(c.pos,a.pos)+(k===2?(a.a.side?-.7:.7):0);
 k>=2&&!c.dead&&c.hurt((a.W?.dmg||22)*(k===3?.7:.3),a);
 if(!c.dead&&c.k!=="hero"&&!(c.down>0)&&(k===3||c.hp<c.mh*.35)){c.down=k===3?2.2:1.7;c.a.fd2=c.fdd||1;c.a.fz=t0(-.5,.5)}
 if(!c.dead&&c.k==="civ"&&mine&&Math.random()<.3)c.say(Lt(["Ah!","Dur, vurma!","Yeter!","İmdat!"]))};
// ===== gezici serseriler =====
let RO=[],roT=18;
const hostile=m=>{if(m.k==="gang")return;m.k="gang";m.st="fight";m.foe=d.player;m.task=null;m.anim=null;m.equip(m.wp);m.see=0;m.bt=t0(.3,.8);m.acc=.45};
const roam=(s,dt)=>{let P=d.player,r=s.ro;r.t+=dt;if(s.hp<s.mh-1||r.mad){for(let o of RO)o.ro&&o.ro.g===r.g&&hostile(o);return}
 let D=ut(s.pos,P.pos);if(D<15&&P.aiming&&P.wp&&!P.car&&(r.ls=(r.ls||0)-dt)<0){r.ls=.3;let q=ang(P.pos,s.pos)-K0.yaw;r.aim=Math.abs(Math.atan2(Math.sin(q),Math.cos(q)))<.2+.5/D&&Gi(P.eye(),s.eye())}
 if(r.aim&&D<15&&P.aiming){r.at=(r.at||0)+dt;if(r.at>.3&&!r.w){r.w=1;s.say(Lt(["Ne bakıyorsun lan, indir o silahı!","Kime doğrultuyorsun sen onu?"]))}if(r.at>1.5){r.mad=1;s.say("Sen bittin oğlum!")}return void s.move(dt,0,ang(s.pos,P.pos))}else r.at=Math.max(0,(r.at||0)-dt*.5);
 if(r.wait>0){r.wait-=dt;return void s.move(dt,0)}
 if(!r.q||r.t>26){let q=bl(s.pos.x,s.pos.z,20,60);r.q=q?{x:q[2],z:q[4]}:{x:s.pos.x+t0(-20,20),z:s.pos.z+t0(-20,20)};r.t=0}
 if(walk(s,r,r.q,dt,1.6)<3){r.q=null;r.wait=t0(2,7);D<14&&Math.random()<.4&&s.say(Lt(["Ne bakıyon birader?","Sigaran var mı?","Bu sokak bizden sorulur.","Yürü git işine."]))}};
const mkThug=(x,z,g)=>{let m=new Ue(Lt(THUG),x,z,{k:"npc",hp:85,acc:.4});m.keep=!0;m.name="Sokak serserisi";m.label="serseriyi";m.give(Lt([1,1,2]),160);m.a.hold=null;m.ro={t:0,g};m.task=roam;RO.push(m);return m};
const roamTick=dt=>{let P=d.player,pp=P.car?P.car.pos:P.pos;RO=RO.filter(m=>{if(m.dead||m.gone)return!1;if(ut(m.pos,pp)>190&&m!==BG?.m){m.keep=!1;m.remove();return!1}return!0});
 if((roT-=dt)>0)return;roT=t0(28,50);if(d.wanted||RO.length>=5||!_i(pp.x,pp.z,40))return;let q=bl(pp.x,pp.z,48,90);if(!q||h2({x:q[2],z:q[4]},.4,q[3],1.7))return;let g=Math.random();mkThug(q[2],q[4],g);Math.random()<.7&&mkThug(q[2]+1.2,q[4]+.8,g)};
// ===== ev soyan serseri + ekip arabası =====
let BG=null,bgT=75;
const bgEnd=()=>{if(!BG)return;let{m,cops,car}=BG;for(let c of cops||[]){c.keep=!1}car&&(car.script=null,car.siren=!1,car.keep=!1);if(m&&!m.dead&&!m.gone&&!(m.busted>1)){m.keep=!1}BG=null;bgT=t0(100,170)};
const bgStart=()=>{let P=d.player,pp=P.car?P.car.pos:P.pos,h=houses().filter(h=>!h.broken&&!h.rd&&!h.open&&ut(h.door,pp)>28&&ut(h.door,pp)<95);h=h[Math.floor(Math.random()*h.length)];if(!h)return;
 let m=RO.filter(o=>o.k==="npc"&&ut(o.pos,h.door)<90)[0];if(!m){let q=bl(h.door.x,h.door.z,18,50);if(!q)return;m=mkThug(q[2],q[4],Math.random())}m.name="Hırsız";m.label="hırsızı";
 BG={m,h,ph:0,t:0,k:0,cops:[],car:null,fight:Math.random()<.55};m.task=bgTask};
const bgTask=(s,dt)=>{let B=BG;if(!B||B.m!==s){s.task=roam;return}let h=B.h,P=d.player;B.t+=dt;
 if(s.hp<s.mh-1&&!B.cops.length){hostile(s);return bgEnd()}
 if(B.ph===0){if(walk(s,B,h.door,dt,3.4)<1.3||B.t>26){B.ph=1;B.t=0;s.pos.x=h.door.x;s.pos.z=h.door.z}return}
 if(B.ph===1){s.sp=0;s.h=ang(h.door,h);if(h.broken){B.ph=2;B.t=0;return}if(B.t>.9){B.t=0;B.k++;s.a.pose="kick";s.a.pp=0;s.pt=.5;J0.kick(s.pos);for(let n=0;n<4;n++)Zt.dust(h.door.x,h.door.y+t0(.5,1.8),h.door.z,.2);
   if(B.k>=3){q8(h);p3();B.ph=2;B.t=0;ut(s.pos,P.pos)<110&&d.note("Yakındaki bir eve hırsız girdi! Polis yolda");let r=h.pop?.find(o=>o.res);r&&s4(.6,()=>{r.dead||r.say(Lt(["İmdat! Hırsız var!","Polis! Evime girdiler!"]))});copCar(B)}}return}
 if(B.ph===2){let L=bn.find(k=>k.b===h)?.loot||[],k=L[0];if(B.t>22||!k){B.ph=3;B.t=0;return}if(walk(s,B,k,dt,4)<1.4){s.sp=0;s.a.pose="pull";if((B.lt=(B.lt||0)+dt)>1.6){B.lt=0;bn.find(q=>q.b===h)?.g.remove(k.m);L.shift()}}return}
 if(B.ph===3){if(walk(s,B,h.door,dt,5)<1.4||B.t>8){B.ph=4;B.t=0;s.pos.x=h.door.x;s.pos.z=h.door.z;B.run=bl(s.pos.x,s.pos.z,60,120)}return}
 if(B.run)walk(s,B,{x:B.run[2],z:B.run[4]},dt,5.4);if(B.t>40){s.keep=!1;bgEnd()}};
const copCar=B=>{let h=B.h,q=bl(h.door.x,h.door.z,70,130);if(!q)return;let n=q[0].pts[Math.min(q[0].pts.length-1,q[1]+1)]||q[0].pts[q[1]-1],v=new ui("polis",q[2],q[4],n?Math.atan2(n[0]-q[2],n[2]-q[4]):0);v.keep=!0;B.car=v;
 let a=Ml(v,"Police_Male_01","cop",{hp:95,wp:1,acc:.5}),b=new Ue("Police_Male_02",q[2],q[4],{k:"cop",hp:95,wp:1,acc:.5});b.enter(v,1);for(let c of[a,b]){c.keep=!0;c.name="Polis";c.task=()=>{};B.cops.push(c)}
 u3(v,h.door.x,h.door.z);v.pk=v.path;v.ct=0;
 v.script=(v,dt)=>{v.ct+=dt;if(!v.path?.length&&v.pk?.length)v.path=v.pk;let D=ut(v.pos,h.door);if(D<17||v.ct>38||!v.path?.length){v.thr=0;v.brk=1;v.siren=!1;if(v.speed<2.5||v.ct>42){v.script=null;v.ai=null;for(let c of B.cops){if(c.dead)continue;c.car&&c.exit(!0);c.st="idle";c.task=G.engage(B.m)}B.out=1;
    let s=B.m;if(s&&!s.dead&&!(s.busted>1)){if(B.fight){s.task=null;s.k="gang";s.st="fight";s.foe=B.cops.find(c=>!c.dead)||null;s.equip(s.wp);s.see=0;s.bt=.5;s.say("Polis! Teslim olmam lan!")}else G.giveUp(s,"Tamam tamam, vurmayın! Teslim!")}}return}
  h3(v,dt,16,{end:1,rush:1});v.pk=v.path;v.siren=!0}};
const bgTick=dt=>{let P=d.player;if(!BG){if((bgT-=dt)<0){bgT=30;!d.wanted&&!d.jail&&_i(P.pos.x,P.pos.z,30)&&bgStart()}return}let B=BG,s=B.m;
 if(B.out){B.ot=(B.ot||0)+dt;if(s.k==="gang"){let f=s.foe;if(!f||f.dead||f.k!=="cop"){let c=B.cops.find(c=>!c.dead);if(c)s.foe=c;else{s.k="npc";s.st="idle";s.task=roam;s.ro.q=null;return bgEnd()}}}
  if(s.dead||s.gone||s.busted>1||B.ot>70){s.dead&&ut(s.pos,P.pos)<90&&d.note("Polis ev hırsızını vurdu");return bgEnd()}}
 else if(s.dead||s.gone)bgEnd()};
// ===== dokunmatik hareketler: çift dokun = eğil/kalk, yukarı kaydır = telefon =====
{let tp=null,lastTap=0,lx=0,ly=0;const okT=e=>e.pointerType==="touch"&&d.on&&!Fe&&!(e.target.closest&&e.target.closest("button,a,input,#pr,#mapw,#ekp"));
 addEventListener("pointerdown",e=>{if(!okT(e))return void(tp=null);tp={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()}},!0);
 addEventListener("pointerup",e=>{if(!tp||tp.id!==e.pointerId)return;let now=performance.now(),dt=now-tp.t,dx=e.clientX-tp.x,dy=e.clientY-tp.y,P=d.player,q=tp;tp=null;if(!d.on||Fe||!P||P.dead)return;
  if(dt<260&&Math.hypot(dx,dy)<16){if(now-lastTap<360&&Math.hypot(e.clientX-lx,e.clientY-ly)<80){lastTap=0;if(!P.car&&!d.jail&&!(P.busy>0)){P.crouch=!P.crouch;J0.ui()}}else{lastTap=now;lx=e.clientX;ly=e.clientY}}
  else if(dt<450&&dy<-Math.max(70,innerHeight*.2)&&Math.abs(dx)<Math.abs(dy)*.7&&!(q.x<innerWidth*.42&&q.y>innerHeight*.35))fd("KeyY")},!0)}
// ===== teslim ol düğmesi yalnızca polis sorunca =====
let askT=0,askC=3,hintT=7;const CS=EK.canSurr;EK.canSurr=()=>CS()&&(!!d.surr||askT>0);
const askTick=dt=>{let P=d.player;if(d.touch&&hintT>0&&(hintT-=dt)<=0)d.note("Ekrana çift dokun: eğil / kalk · Parmağını yukarı kaydır: telefon");askT-=dt;if(!d.wanted||d.surr||P.car||P.dead)return;if((askC-=dt)>0)return;
 let c=null,bd=34;for(let o of d.peds)if(o.k==="cop"&&!o.dead&&!o.car){let D=ut(o.pos,P.pos);D<bd&&(bd=D,c=o)}if(!c)return void(askC=1);askC=t0(12,17);askT=8;c.name||="Polis";c.say(Lt(["Teslim oluyor musun? Ellerini kaldır!","Son uyarı: teslim ol, ateş etmeyelim!","Silahını bırak, teslim ol!"]));d.touch||d.note("Polis teslim olmanı istiyor (G)")};
// ===== yatay ekran: dikeyde çevirme uyarısı =====
{let rot=document.createElement("div"),skip=0;rot.id="ekrot";rot.style.cssText="position:fixed;inset:0;z-index:99;background:#0b1418f2;color:#f4efe4;display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center;padding:24px;font:800 20px system-ui,sans-serif";
 rot.innerHTML='<div style="font-size:64px;transform:rotate(90deg)">📱</div><div>Telefonu yan çevir</div><div style="font-weight:500;font-size:14px;opacity:.8;max-width:280px">Büyük Soygun yatay ekran için tasarlandı.</div><button style="margin-top:10px;padding:10px 18px;border-radius:10px;border:1px solid #f4efe455;background:none;color:#f4efe4;font:600 13px system-ui">Yine de dikey oyna</button>';
 document.body.appendChild(rot);rot.querySelector("button").onclick=()=>{skip=1;chk()};
 const chk=()=>{let on=!skip&&(d.touch||matchMedia("(pointer:coarse)").matches)&&innerHeight>innerWidth*1.1;rot.style.display=on?"flex":"none";on&&d.on&&screen.orientation?.lock?.("landscape")?.catch?.(()=>{})};
 addEventListener("resize",chk);addEventListener("orientationchange",()=>setTimeout(chk,200));setTimeout(chk,500);EK.rotChk=chk}
// ===== ortağın kendi iradesi, ortağa ateş, siper; polisin zıplaması =====
const B0=EK.bust;EK.bust=()=>{let was=!!d.jail,r=B0();if(r&&!was&&d.jail){let m=d.mate,J=d.jail,P=d.player;if(m&&!m.dead&&!m.car&&ut(m.pos,P.pos)<60){RD.cur=null;RD.on=0;m.crouch=!1;m.cvr=0;
   if(Math.random()<.5){m.mw="join";m.task=s=>{s.sp=0;s.a.pose="up";s.aiming=!1};s4(1.3,()=>m.say("Ben de teslimim. Abimi yalnız bırakmam."))}
   else{m.mw="run";let q=bl(m.pos.x,m.pos.z,70,130),g=q?{x:q[2],z:q[4]}:{x:m.pos.x+90,z:m.pos.z},c={};m.task=(s,dt)=>walk(s,c,g,dt,6.6);s4(.5,()=>m.say("Ben yokum abi! Dışarıda görüşürüz!"));
    let cp=d.peds.filter(o=>o.k==="cop"&&!o.dead&&!o.car&&o!==J.cop).sort((a,b)=>ut(a.pos,m.pos)-ut(b.pos,m.pos))[0];if(cp){cp.name||="Polis";s4(1.4,()=>cp.dead||cp.say("Öbürü kaçıyor! Dur, ateş ederim!"));J.mc=cp;J.mcT=4}}}}return r};
const mateTick=dt=>{let m=d.mate,P=d.player,J=d.jail;if(!m||m.dead)return;
 if(J){if(J.mc&&m.mw==="run"&&(J.mcT-=dt)>0&&!J.mc.dead&&(J.mcB=(J.mcB||1.2)-dt)<0){J.mcB=.7;let c=J.mc,dr=m.eye().sub(c.eye()).normalize();c.cd=0;c.equip(c.jw||1);c.a.pose="aim";c.a.dir.copy(dr);c.fire(dr.add(l0(t0(-.09,.09),t0(-.04,.04),t0(-.09,.09))).normalize(),c.eye())}
  if(J.ph>=3&&m.mw==="join"){let j=EK._j;m.pos.set(j.JX+2.6,j.JY,j.JZ-1.7);m.vy=0;m.task=s=>{s.sp=0;s.a.pose=null;s.h=-2.2}}return}
 if(m.mw){let w=m.mw;m.mw=null;m.task=null;m.a.pose=null;m.aiming=!1;s4(1.6,()=>m.dead||m.say(w==="join"?"Beraber yattık, beraber çıktık abi.":"Ben sıvışmıştım abi, kusura bakma. Kapıda bekliyordum."))}
 if((m.gT=(m.gT||0)-dt)<0){m.gT=2;let best=0,bs=0;for(let k of Object.keys(P.guns).map(Number)){let W=Xi[k];if(!k||!W||W.thr||W.melee||k>=7&&k<=9)continue;if(!m.guns[k]){let w=m.wp;m.give(k,300);m.equip(w);m.newG=1}else if(m.guns[k].r<60)m.guns[k].r=300}
  for(let k of Object.keys(m.guns).map(Number)){let W=Xi[k];if(!k||!W||W.thr||W.melee||k>=7&&k<=9)continue;let sc=W.dmg*(W.pel||1)/W.rate*(W.auto?1.3:1);sc>bs&&(bs=sc,best=k)}
  if(best&&m.wp!==best&&!m.task&&!(m.rl>0)){m.equip(best);if(m.newG&&!m.car){m.say(`${Xi[best].n} bende abi!`);d.note(`Ortağın artık ${Xi[best].n} kullanıyor`)}m.newG=0}}
 let hot=d.wanted>1&&!d.surr&&!m.car&&!m.task;
 if(hot&&(m.ckT=(m.ckT||0)-dt)<0){m.ckT=.45;m.thr=0;for(let c of d.peds){if(c.k!=="cop"||c.dead||c.car)continue;let D=ut(c.pos,m.pos);if(D>42)continue;m.thr++;if(D<ut(c.pos,P.pos)*.8||c.mh%3<1){c.mB=(c.mB??t0(.5,1.5))-.45;if(c.mB<0&&Gi(c.eye(),m.eye())){c.mB=t0(.9,1.8);let dr=m.eye().sub(c.eye()).normalize(),a=.07;c.cd=0;c.fire(dr.add(l0(t0(-a,a),t0(-a,a)*.6,t0(-a,a))).normalize(),c.eye())}}}}
 if(hot&&m.thr>0){m.cvC=(m.cvC??1.5)-dt;if(m.cvC<0){m.cvr=m.cvr?0:1;m.crouch=!!m.cvr;m.cvC=m.cvr?t0(1.8,3):t0(1.3,2.2);m.cvr&&Math.random()<.25&&m.say(Lt(["Siper al abi!","Başını eğ!","Sıkıştık, dikkat!"]))}}
 else if(m.cvr){m.cvr=0;m.crouch=!1}};
let jpT=0;const jumpTick=dt=>{if(!d.wanted||(jpT-=dt)>0)return;jpT=.35;let P=d.player;for(let c of d.peds){if(c.k!=="cop"||c.dead||c.car||c.task||!c.gr)continue;let mv=Math.hypot(c.pos.x-(c.jx||0),c.pos.z-(c.jz||0));c.jx=c.pos.x;c.jz=c.pos.z;
  let D=ut(c.pos,P.pos);if(D<4||D>70||c.aiming&&c.can){c.jn=0;continue}if(mv<.3||P.pos.y-c.pos.y>.7&&D<9){if((c.jn=(c.jn||0)+1)>=2){c.jn=0;let a=ang(c.pos,P.pos);c.vy=6.8;c.jmp=!0;c.gr=!1;c.kx=Math.sin(a)*3.2;c.kz=Math.cos(a)*3.2}}else c.jn=0}};
const T10=EK.tick;EK.tick=dt=>{T10(dt);if(!d.on||!d.player)return;mateTick(dt);if(d.jail)return;jumpTick(dt);raidTick(dt);roamTick(dt);bgTick(dt);askTick(dt)};
EK._z={get askT(){return askT},set askC(v){askC=v},RD,get RO(){return RO},get BG(){return BG},bgStart,mkThug,houses,set bgT(v){bgT=v},set roT(v){roT=v}};
})();
