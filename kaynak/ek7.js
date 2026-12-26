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
 if(RD.on){d.player.say("Bu sokaktaki bütün evleri soyacağız. Kapıları kır, gir!");s4(1.6,()=>m.say(Lt(["Tamam abi. Sen kapıyı kır, içerisi bende.","Anlaştık. Kapıyı sen patlat, gerisini ben hallederim."])));d.note("Ev baskını AÇIK: ortağın yakındaki evlerin kapısını kendi kırar (sen de kırabilirsin), içeridekileri indirir, parayı ve eşyaları sana getirir (J: kapat)")}
 else{m.say("Tamam, bırakıyorum.");if(RD.cur){RD.cur=null;m.task=null;m.a.pose=null;m.aiming=!1}d.note("Ev baskını KAPALI")}};
let rdT=0;const raidTick=dt=>{if(!RD.on)return;let m=d.mate;if(!m||m.dead){RD.cur=null;return}if(RD.cur){m.task!==rtask&&(RD.cur=null);return}if((rdT-=dt)>0||m.car||m.task||d.player.car)return;rdT=.5;
 let h=houses().filter(h=>h.broken&&!h.rd&&ut(h.door,m.pos)<70).sort((a,b)=>ut(a.door,m.pos)-ut(b.door,m.pos))[0];if(!h){let P=d.player,k=houses().filter(h=>!h.broken&&!h.rd&&!h.open&&!h.owned&&!h.mk&&ut(h.door,P.pos)<45).sort((a,b)=>ut(a.door,m.pos)-ut(b.door,m.pos))[0];if(!k)return;
  let e=[[0,1],[1,0],[0,-1],[-1,0]][k.f],g={x:k.door.x+e[0]*1.15,z:k.door.z+e[1]*1.15},c={},kt=0,tt=0;m.say(Lt(["Bu kapı bende abi!","Çekil abi, ben kırarım."]));
  m.task=(s,dt)=>{tt+=dt;if(!RD.on||k.broken||s.dead||tt>25){tt>25&&(k.mk=1);s.task=null;s.a.pose=null;return}if(ut(s.pos,g)>.9){walk(s,c,g,dt,5.5);return}
   s.move(dt,0,Math.atan2(-e[0],-e[1]));s.h=Math.atan2(-e[0],-e[1]);if((kt-=dt)<0){kt=.85;s.a.pose="kick";s.a.pp=0;s.pt=.5;s4(.3,()=>{if(k.broken||s.dead)return;k.kicks=(k.kicks||0)+1;J0.kick(s.pos);for(let n=0;n<5;n++)Zt.dust(k.door.x+e[0]*.1,k.door.y+t0(.5,1.8),k.door.z+e[1]*.1,.2);ut(s.pos,d.player.pos)<25&&(d.shake=.1);
     if(k.kicks>=3){q8(k);p3();Xe("Haneye tecavüz",s.pos,1);s.task=null;s.a.pose=null;s.say("Kapı açıldı, giriyorum!")}})}};return}
 RD.cur={b:h,ph:0,pt:0,take:0,kill:0,guns:[]};m.task=rtask};
addEventListener("keydown",e=>{e.code==="KeyJ"&&d.on&&!Fe&&!e.repeat&&EK.raidCmd()});
const TB7=EK.tb;EK.tb=()=>{let r=TB7(),P=d.player,m=d.mate;if(m&&!m.dead&&!P.car&&!d.jail&&(RD.on||an(P.pos)||houses().some(h=>Math.abs(h.door.x-P.pos.x)<16&&Math.abs(h.door.z-P.pos.z)<16)))r.push([RD.on?"Baskın ✓":"Baskın","tap","KeyJ","g"]);return r};
const TX=EK.telX;EK.telX=()=>[...TX(),[RD.on?"Ortağa: Ev baskınını bırak":"Ortağa: Bu sokaktaki evleri soy",RD.on?`${RD.n} ev · ${TL(RD.tot)}`:"Kapıyı kendi kırar, girer, vurur, parayı getirir",()=>{EK.popX();EK.raidCmd()}]];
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
  },!0)}
// ===== teslim ol düğmesi yalnızca polis sorunca =====
let askT=0,askC=3,hintT=7;const CS=EK.canSurr;EK.canSurr=()=>CS()&&(!!d.surr||askT>0);
let suT=0,suH=0,suHold=!1;const suTask=s=>{s.sp=0;s.a.pose="up";s.aiming=!1;s.crouch=!1};const askTick=dt=>{let P=d.player;if(d.surr&&!P.car&&!d.jail){if(!suH){suH=1;suHold=d.hold;d.hold=!0;let m=d.mate;if(m&&!m.dead&&!m.car&&!m.task&&ut(m.pos,P.pos)<40){RD.cur=null;m.task=suTask;m.say(Lt(["Tamam abi, ben de bırakıyorum.","Eller havada, anlaştık."]))}}suT+=dt;if(suT>2.5&&d.peds.some(c=>c.k==="cop"&&!c.dead&&!c.car&&ut(c.pos,P.pos)<2.8&&Math.abs(c.pos.y-P.pos.y)<2)&&EK.bust())suT=0;else if(suT>3.2){suT=2.6;for(let c of d.peds)if(c.k==='cop'&&!c.dead&&c.car&&c.car.type!=='heli'&&!c.car.T.fly&&Math.abs(c.car.speed)<7&&ut(c.car.pos,P.pos)<38){let v=c.car;c.exit(!0);c.st="chase";v.thr=0;v.brk=1;v.ai=null;v.siren=!1}for(let c of d.peds)c.k==='cop'&&!c.dead&&!c.car&&!c.stay&&!c.task&&c.st!=="chase"&&ut(c.pos,P.pos)<60&&(c.st="chase");let n=null,bd=60;for(let c of d.peds)if(c.k==='cop'&&!c.dead&&!c.car&&!c.stay){let D=ut(c.pos,P.pos);D<bd&&(bd=D,n=c)}}}else{suT=0;if(suH){suH=0;if(!d.jail){d.hold=suHold;let m=d.mate;m&&m.task===suTask&&(m.task=null,m.a.pose=null)}}}if(d.touch&&hintT>0&&(hintT-=dt)<=0)d.note("Ekrana çift dokun: eğil / kalk · Parmağını yukarı kaydır: telefon");askT-=dt;if(!d.wanted||d.surr||P.car||P.dead)return;if((askC-=dt)>0)return;
 let c=null,bd=34;for(let o of d.peds)if(o.k==="cop"&&!o.dead&&!o.car){let D=ut(o.pos,P.pos);D<bd&&(bd=D,c=o)}if(!c)return void(askC=1);askC=t0(12,17);askT=8;c.name||="Polis";c.say(Lt(["Teslim oluyor musun? Ellerini kaldır!","Son uyarı: teslim ol, ateş etmeyelim!","Silahını bırak, teslim ol!"]));d.touch||d.note("Polis teslim olmanı istiyor (G)")};
// ===== yatay ekran: dikeyde çevirme uyarısı =====
{let rot=document.createElement("div"),skip=0;rot.id="ekrot";rot.style.cssText="position:fixed;inset:0;z-index:99;background:#0b1418f2;color:#f4efe4;display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center;padding:24px;font:800 20px system-ui,sans-serif";
 rot.innerHTML='<div style="font-size:64px;transform:rotate(90deg)">📱</div><div>Telefonu yan çevir</div><div style="font-weight:500;font-size:14px;opacity:.8;max-width:280px">Büyük Soygun yatay ekran için tasarlandı.</div><button style="margin-top:10px;padding:10px 18px;border-radius:10px;border:1px solid #f4efe455;background:none;color:#f4efe4;font:600 13px system-ui">Yine de dikey oyna</button>';
 document.body.appendChild(rot);rot.querySelector("button").onclick=()=>{skip=1;chk()};
 const chk=()=>{let on=!skip&&(d.touch||matchMedia("(pointer:coarse)").matches)&&innerHeight>innerWidth*1.1;rot.style.display=on?"flex":"none";on&&d.on&&screen.orientation?.lock?.("landscape")?.catch?.(()=>{})};
 addEventListener("resize",chk);addEventListener("orientationchange",()=>setTimeout(chk,200));setTimeout(chk,500);EK.rotChk=chk}
// ===== küçük düzeltmeler: teslimde polisin gelmesi, silahlı ev sahibi, korkup kaçan ev sahibi, güçlü silahtan korkma =====
let suA=0;const suFix=dt=>{let P=d.player;if(!d.surr||P.car||d.jail){suA=0;return}suA+=dt;if(suA>2.5){let I=an(P.pos),B=I&&(I.b.apt||I.b);if(B&&B.aptF&&B.aptF.length){let k=Math.round((P.pos.y-B.y)/3.2),up=0;for(let c of d.peds)if(c.k==="cop"&&!c.dead&&!c.car&&!c.stay&&Math.abs(c.pos.y-P.pos.y)>1.5&&Math.hypot(c.pos.x-P.pos.x,c.pos.z-P.pos.z)<14&&up<2){let[x,z]=vs(B,up?.45:-.45,B.hd-.14-.5-up*.7);c.pos.set(x,B.y+k*3.2+.02,z);c.vy=0;c.task=null;c.st="chase";up++||c.say("Polis! Kıpırdama, yukarı geldik!")}}}if(suA<6)return;let n=null,bd=55;for(let c of d.peds)if(c.k==="cop"&&!c.dead&&!c.car&&!c.stay&&Math.abs(c.pos.y-P.pos.y)<1.5){let D=ut(c.pos,P.pos);D<bd&&(bd=D,n=c)}if(!n||bd<1.6)return;let a=ang(n.pos,P.pos),s=Math.min(bd-1.3,7*dt);n.task=null;n.st="chase";n.pos.x+=Math.sin(a)*s;n.pos.z+=Math.cos(a)*s;n.h=a;bd<3.5&&Math.abs(n.pos.y-P.pos.y)>1.5&&(n.pos.y=P.pos.y,n.vy=0)};
const DG=[];const dropGun=o=>{let id=o.wp,m=l3(id);if(m){m.position.set(o.pos.x+t0(-.7,.7),o.pos.y+.06,o.pos.z+t0(-.7,.7));m.rotation.set(Math.PI/2,0,t0(6));N0.add(m);DG.push({m,id,t:d.t})}delete o.guns[id];o.wp=0;o.a.hold=null;o.guns[0]&&o.equip(0)};
const pw=W=>W&&!W.melee&&!W.thr?W.dmg*(W.pel||1)/W.rate*(W.auto?1.3:1):0;
let fxT=0;const fearTick=dt=>{let P=d.player;for(let i=DG.length-1;i>=0;i--){let g=DG[i];if(d.t-g.t>70||!P.car&&ut(g.m.position,P.pos)<1.3&&d.t-g.t>1.2){N0.remove(g.m);DG.splice(i,1);if(d.t-g.t<=70){P.give(g.id,24);J0.reload();d.note(`${Xi[g.id].n} aldın`)}}}
 if((fxT-=dt)>0)return;fxT=.5;let mine=P.car?0:pw(P.W),ins=!P.car&&an(P.pos)?.b;
 for(let o of d.peds){if(o.dead||o.car)continue;
  if(o.res&&o.tough&&o.guns[3]&&ins&&o.b===ins&&(o.st==="flee"||o.st==="hands")){o.equip(3);o.foe=P;o.st="fight";o.a.pose=null;o.say("Evimden defol, yoksa vururum!")}
  if(mine&&o.k==="gang"&&o.st==="fight"&&o.foe===P&&o.wp>0&&!o.fearK){let D=ut(o.pos,P.pos);if(D>22||!Gi(o.eye(),P.eye()))continue;let q=pw(o.W);if(mine<q*2.4)continue;o.fearK=1;if(Math.random()<(mine>q*6?.7:.4)){dropGun(o);o.k="civ";o.exG=1;o.out=1;o.keep=!1;o.foe=null;o.a.pose=null;o.aiming=!1;o.crouch=!1;o.st="idle";o.scare(P.pos);o.say(Lt(["Seninki çok güçlü, aaaa!","Abi o ne öyle?! Ben yokum!","Silahı bıraktım, vurma! Kaçın!"]))}}}};
const I7=EK.intr;EK.intr=n=>{let H=n.hm,first=H&&!H.seen,r=I7(n);if(r&&first&&!n.tough&&!n.kid&&H.hide){let b=n.b;if(!b.apt&&!b.aptF&&Math.random()<.45){let[ax,az]=vs(b,0,b.hd-.9),[bx,bz]=vs(b,0,b.hd+7),q=H.sp.slice().sort((u,v)=>Math.hypot(u.p.x-ax,u.p.z-az)-Math.hypot(v.p.x-ax,v.p.z-az))[0];G.goTo(n,q,1);H.path.push({x:ax,z:az},{x:bx,z:bz});H.hide=0;H.call=0;H.fl=1;n.crouch=!1;n.say(Lt(["İmdat! Evde hırsız var!","Kaçın, eve biri girdi!"]))}else H.noPhone||d.note("Ev sahibi içeride saklandı ve polisi arıyor — 7 sn içinde bulup durdur!")}return r};
const fleeTick=()=>{let P=d.player;for(let o of G.RES()){let H=o.hm;if(!H||o.dead)continue;if(H.fl===1&&!H.path.length){H.fl=2;H.fT=d.t+t0(9,14);H.seen=0;o.stay=0;o.scare(P.pos)}else if(H.fl===2&&d.t>H.fT){H.fl=0;o.stay=1;if(!H.noPhone&&!o.car&&ut(o.pos,P.pos)<140&&!d.cop){o.say("Alo polis mi? Evime hırsız girdi!");f2("Haneye tecavüz",2,o.pos,"Kaçan ev sahibinin ihbarı");d.note("Evden kaçan ev sahibi polisi aradı")}}
  if(o.topH&&!H.seen&&!H.hide&&!H.path.length){H.hide=1;o.topH=0}}};
// ===== apartman: giriş holü, gerçek merdiven, her katta kapısı kırılan daire =====
const APT=[],SW=.95,LD=1.1,RUN=3.2;
const aptMk=(b,k)=>{let fy=b.y+k*3.2,s=(b.seed*31+k*7919)&0x3fffffff,so=b.solid;while((s>>3)%10>=6)s+=8;let f={...b,y:fy,apt:b,kat:k,open:!0,broken:!0,seed:s,door:{x:b.door.x,y:fy,z:b.door.z},pop:null,poi:void 0,looted:!1,kicks:0,alarm:0,icam:void 0,empt:0,aptF:void 0,dOpen:0,ds:0};f.solid={x0:so.x0,x1:so.x1,z0:so.z0,z1:so.z1,y0:fy+.1,y1:fy+2.9,b:f};return f};
EK.aptPre=b=>{if(b.apt||b.aptF||b.type!=="ev_"||(b.fl||1)<2)return;let n=Math.min(b.fl-1,3);b.aptF=[];for(let k=1;k<=n;k++)b.aptF.push(aptMk(b,k));APT.push(b)};
EK.aptQ=(i,l,h,P,W,S,I,v,E)=>{let b=i.apt||i;if(!b.aptF||!b.aptF.length)return!1;let k=i.kat||0,N=b.aptF.length,M=b.hd-.14,[ax,az]=vs(b,-SW,M-5.5),[cx,cz]=vs(b,SW,M-LD),hx0=Math.min(ax,cx),hx1=Math.max(ax,cx),hz0=Math.min(az,cz),hz1=Math.max(az,cz);
 const rc=(q,y,up,hole)=>{let R=hole?[[P,S,W,hz0],[P,hz1,W,I],[P,hz0,hx0,hz1],[hx1,hz0,W,hz1]]:[[P,S,W,I]];for(let[x0,z0,x1,z1]of R){if(x1-x0<.01||z1-z0<.01)continue;up?q.quad([x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0],[0,0,(x1-x0)/2,0,(x1-x0)/2,(z1-z0)/2,0,(z1-z0)/2]):q.quad([x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1])}};
 rc(l,v,1,k>0);rc(h,v+E,0,k<N);return!0};
const stairs=(b,t)=>{let g=new ht,N=b.aptF.length,M=b.hd-.14,Wc=[.8,.8,.77],Sc=[.52,.52,.54],fl=k=>k?b.aptF[k-1]:b;t.doors=[];
 const wb=(x0,z0,x1,z1)=>{let[a,q]=vs(b,x0,z0),[c,r]=vs(b,x1,z1);return[Math.min(a,c),Math.min(q,r),Math.max(a,c),Math.max(q,r)]},bx=(x0,y0,z0,x1,y1,z1,c,sol)=>{let[X0,Z0,X1,Z1]=wb(x0,z0,x1,z1);g.box(X0,b.y+y0,Z0,X1,b.y+y1,Z1,c);sol&&t.so.push(de({x0:X0,x1:X1,z0:Z0,z1:Z1,y0:b.y+y0,y1:b.y+y1,b}))};
 bx(-SW-.08,0,M-5.58,SW+.08,N*3.2+2.95,M-5.5,Wc,1);
 for(let k=0;k<=N;k++){let f=fl(k),y0=k*3.2,y1=y0+(k===N?2.95:3.2);
  if(!f.ds){let e=bn.find(q=>q.b===f),[px,pz]=vs(b,1.55,M-2.2),hit=e&&e.so.some(s=>s.r===void 0&&px>s.x0&&px<s.x1&&pz>s.z0&&pz<s.z1&&s.y1>f.y+1&&s.y0<f.y+1);f.ds=hit?-1:1}
  for(let sd of[-1,1]){let x0=sd>0?SW:-SW-.08,x1=sd>0?SW+.08:-SW;if(sd===f.ds){bx(x0,y0,M-5.5,x1,y1,M-1,Wc,1);bx(x0,y0+2.1,M-1,x1,y1,M+.02,Wc,1);
    if(!f.dOpen){let[X0,Z0,X1,Z1]=wb(x0,M-1,x1,M-.1),m=new L0(new se(X1-X0+.02,2.1,Z1-Z0+.02),st({color:0x5a3a22,roughness:.7}));m.position.set((X0+X1)/2,b.y+y0+1.05,(Z0+Z1)/2);m.castShadow=!0;t.g.add(m);let s=de({x0:X0,x1:X1,z0:Z0,z1:Z1,y0:b.y+y0,y1:b.y+y0+2.1,b});t.so.push(s);t.doors.push({f,k,m,s,x:(X0+X1)/2,z:(Z0+Z1)/2,n:0})}}
   else bx(x0,y0,M-5.5,x1,y1,M+.02,Wc,1)}
  if(k<N){bx(-.04,y0,M-LD-RUN,.04,y0+3.2+(k===N-1?1:0),M-LD,Wc,1);for(let j=0;j<8;j++){let za=M-LD-j*.4,ta=y0+(j+1)*.2;bx(-SW,ta-.2,za-.4,-.04,ta,za,Sc);let zb=M-LD-RUN+j*.4,tb=y0+1.6+(j+1)*.2;bx(.04,tb-.2,zb,SW,tb,zb+.4,Sc)}bx(-SW,y0+1.45,M-5.5,SW,y0+1.6,M-LD-RUN,Sc)}
  else bx(-SW,y0,M-LD-.08,-.04,y0+1,M-LD,Wc,1)}
 {let so=b.solid,[hx0,hz0,hx1,hz1]=wb(-SW-.08,M-5.58,SW+.08,M+.3);for(let k=1;k<=N;k++){let y=b.y+k*3.2;for(let[x0,z0,x1,z1]of[[so.x0,so.z0,so.x1,hz0],[so.x0,hz1,so.x1,so.z1],[so.x0,hz0,hx0,hz1],[hx1,hz0,so.x1,hz1]])x1-x0>.05&&z1-z0>.05&&t.so.push(de({x0,x1,z0,z1,y0:y-.14,y1:y-.03,b}))}}
 let m=new L0(g.geo(),st({vertexColors:!0,roughness:.9,side:2}));m.castShadow=!0;m.receiveShadow=!0;t.g.add(m);t.stair=1};
const aptBuild=b=>{EK.aptPre(b);if(!b.aptF||!b.aptF.length)return;let ch=0,t=bn.find(q=>q.b===b);
 for(let f of b.aptF){if(bn.find(q=>q.b===f))continue;let e=ja(f),w=new L0(new se(f.f%2?.06:1.2,2.2,f.f%2?1.2:.06),st({color:0x8fb4c8,roughness:.3,metalness:.4}));w.position.set(f.door.x,f.y+1.1,f.door.z);e.g.add(w);e.so.push(de({x0:f.door.x-.62,x1:f.door.x+.62,z0:f.door.z-.62,z1:f.door.z+.62,y0:f.y,y1:f.y+2.4,b:f}));ch=1}
 if(ch){p3();bn.sort((a,c)=>(a.b.apt?1:0)-(c.b.apt?1:0));cf();let top=b.aptF[b.aptF.length-1];if(top?.pop&&!top.tH){top.tH=1;for(let o of top.pop)o.topH=1}}
 if(t&&!t.stair){stairs(b,t);b.aN||(b.aN=1,d.note(`🏢 Apartman: merdivenden üst katlara çık (${b.aptF.length} kat daha). Her katta bir daire var; kapısını E ile kır`))}};
const loc=(b,x,z)=>{let[n,s]=xs[b.f],dx=x-b.x,dz=z-b.z;return[dx*s-dz*n,dx*n+dz*s]};
const GY7=EK.gy;EK.gy=(x,z,e)=>{if(e<900)for(let b of APT){let so=b.solid;if(x>so.x0&&x<so.x1&&z>so.z0&&z<so.z1){let N=b.aptF.length,[lx,lz]=loc(b,x,z),M=b.hd-.14;
  if(Math.abs(lx)<SW&&lz>M-5.5&&lz<M+.3){let lim=e-.15-b.y,best=-1,h;if(lz>M-LD){for(let k=0;k<=N;k++)(h=k*3.2)<=lim&&h>best&&(best=h)}else if(lz<M-LD-RUN){for(let k=0;k<N;k++)(h=k*3.2+1.6)<=lim&&h>best&&(best=h)}else{let u=(M-LD-lz)/RUN;for(let k=0;k<N;k++)(h=k*3.2+(lx<0?1.6*u:3.2-1.6*u))<=lim&&h>best&&(best=h)}if(best>0)return b.y+best+.01}
  else if(e>=b.y+3.6){let k=Math.min(N,Math.floor((e-.4-b.y)/3.2));if(k>0)return b.y+k*3.2+.01}}}return GY7(x,z,e)};
EK.camFix=(c,P,l)=>{if(P.car)return;for(let b of APT){let so=b.solid;if(P.pos.x>so.x0&&P.pos.x<so.x1&&P.pos.z>so.z0&&P.pos.z<so.z1&&P.pos.y<b.y+b.aptF.length*3.2+3){let top=P.pos.y+2.55,k=Math.round((P.pos.y-b.y)/3.2),on=Math.abs(P.pos.y-b.y-k*3.2)<.25;on&&(top=b.y+k*3.2+2.8);c.y>top&&(c.y=top);let lo=on?b.y+k*3.2+.25:P.pos.y+.3;c.y<lo&&(c.y=lo);c.x=w0(c.x,so.x0+.25,so.x1-.25);c.z=w0(c.z,so.z0+.25,so.z1-.25);return}}};
let apT=0;const aptTick=dt=>{let P=d.player;if((apT-=dt)<0){apT=.5;fleeTick();for(let t of bn.slice()){let b=t.b;if(b.apt||b.type!=="ev_"||!b.broken||(b.fl||1)<2)continue;(!t.stair||b.aptF.some(f=>!bn.find(q=>q.b===f)))&&aptBuild(b)}}
 if(P.car)return;let I=an(P.pos);if(!I)return;let b=I.b.apt||I.b;if(!b.aptF?.length)return;let t=bn.find(q=>q.b===b);if(!t?.doors)return;
 let m=d.mate;if(m&&!m.dead&&!m.car&&!m.task&&Math.abs(m.pos.y-P.pos.y)>2.2&&P.gr&&Math.abs(((P.pos.y-b.y)/3.2)%1-.5)>.42&&Math.hypot(m.pos.x-P.pos.x,m.pos.z-P.pos.z)<16){let[lx]=loc(b,P.pos.x,P.pos.z);Math.abs(lx)>SW+.2&&m.pos.set(P.pos.x+.6,P.pos.y,P.pos.z+.4)}
 for(let D of t.doors)if(D.an&&D.an<1){let q=D.an=Math.min(1,D.an+dt*3.2),A=q*q*Math.PI/2,sn=Math.sin(A),cs=Math.cos(A);D.m.position.set(D.px+D.dx*1.05*sn,D.py+.04+1.05*cs,D.pz+D.dz*1.05*sn);Math.abs(D.dx)>Math.abs(D.dz)?D.m.rotation.z=-Math.sign(D.dx)*A:D.m.rotation.x=Math.sign(D.dz)*A;q>=1&&(d.shake=.12,Zt.dust&&Zt.dust(D.m.position.x,D.py,D.m.position.z))}
 for(let D of t.doors){if(D.open||Math.abs(P.pos.y-b.y-D.k*3.2)>1||Math.hypot(P.pos.x-D.x,P.pos.z-D.z)>1.5)continue;
  d.ctx=[`Daire kapısını kır (${D.n}/3)`,()=>{if(P.pt>0)return;P.h=Math.atan2(D.x-P.pos.x,D.z-P.pos.z);P.a.pose="kick";P.a.pp=0;P.pt=.5;s4(.25,()=>{if(D.open||P.dead)return;D.n+=d.cheats.fist?9:1;J0.kick(P.pos);d.shake=.15;if(D.n>=3){D.open=1;D.f.dOpen=1;{let[ux,uz]=vs(b,D.f.ds,0),[ox,oz]=vs(b,0,0);D.dx=ux-ox;D.dz=uz-oz;D.an=1e-4;D.py=D.m.position.y-1.05;D.px=D.m.position.x;D.pz=D.m.position.z}Va(D.s);let i=t.so.indexOf(D.s);i>=0&&t.so.splice(i,1);J0.crack(P.pos);d.shake=.3;Xe("Haneye tecavüz",P.pos,1)}})}];break}};
// ===== polis kılığı =====
let X7={un:0,deed:0,day:0};try{Object.assign(X7,JSON.parse(localStorage.bs_x7||"{}"))}catch(e){}const sv7=()=>{try{localStorage.bs_x7=JSON.stringify(X7)}catch(e){}};
document.querySelector("#new")?.addEventListener("click",()=>{X7={un:0,deed:0,day:0};sv7()});
const setModel=(p,model)=>{if(p.car||p.a.name===model)return!1;let o=p.a,n=new u9(model);n.root.position.copy(o.root.position);n.root.rotation.copy(o.root.rotation);n.h=o.h;p.a=n;o.hold=null;o.remove();p.h1=p.h2=p.h3=null;p.lh=void 0;p.guns[p.wp]&&p.wp&&p.equip(p.wp);return!0};
const DET=[];
EK.copOn=on=>{let P=d.player;if(P.car)return d.note("Önce araçtan in");if(on){if(!X7.un)return;P.civM=P.civM||P.a.name;setModel(P,"Police_Male_01");d.cop=1;d.note("Polis kılığındasın: yakındaki kişilere E ile kontrol yap. Polisin önünde suç işlersen deşifre olursun")}else{P.civM&&setModel(P,P.civM);P.civM=null;d.cop=0;d.note("Üniformayı çıkardın")}J0.ui()};
const blown=why=>{if(!d.cop)return;d.cop=2;d.note(`Kılığın deşifre oldu: ${why}`);d.wanted<3&&zn(3,d.player.pos);J0.bad()};
const seenBy=()=>d.peds.some(c=>c.k==="cop"&&!c.dead&&ut(c.car?c.car.pos:c.pos,d.player.pos)<30&&(c.car||Gi(c.eye(),d.player.eye())));
const follow=(s,dt)=>{let P=d.player,D=ut(s.pos,P.pos);s.a.pose="cuff";s.aiming=!1;if(P.car||s.car)return;if(D>70){s.task=null;s.det=0;s.keep=!1;s.a.pose=null;s.k="civ";s.st="idle";s.scare(P.pos);return}D>2.2?s.move(dt,Math.min(5,1.5+D),ang(s.pos,P.pos)):s.move(dt,0,ang(s.pos,P.pos))};
const copMenu=o=>{let P=d.player,nm=o.name||(o.a.f?"Hanımefendi":"Beyefendi"),done=()=>{EK.popX()};o.h=ang(o.pos,P.pos);o.sp=0;
 EK.pop("👮 Polis kontrolü",nm,[
  ["Ceza kes",o.pcF?"Zaten ceza kesildi":"Para cezası yaz",()=>{done();if(o.pcF)return;o.pcF=1;if(Math.random()<.8){let f=Math.round(t0(150,900));cn(f);o.say(Lt(["Tamam memur bey, ödüyorum.","Peki, buyurun. Bir daha olmaz."]));d.note(`Ceza tahsil edildi: ${TL(f)}`)}else{o.say("Ne cezası ya, ben bir şey yapmadım!");o.scare(P.pos)}}],
  ["Silah ruhsatı kontrolü",o.pcG?"Zaten bakıldı":"Üst araması ve ruhsat",()=>{done();if(o.pcG)return;o.pcG=1;let gk=Object.keys(o.guns||{}).map(Number).filter(k=>k>0&&Xi[k]&&!Xi[k].melee);if(gk.length){let k=gk[0];o.say(Lt(["Ruhsatım yok memur bey...","Tamam, silah benim değil, yemin ederim!"]));o.equip(0);for(let q of gk)delete o.guns[q];P.give(k,24);cn(600);if(o.k==="gang"){o.st="idle";o.foe=null;o.aiming=!1}d.note(`Ruhsatsız ${Xi[k].n} silahına ve ₺600'e el koydun`);return}if(Math.random()<.22){o.say("Ruhsatım yok memur bey, kendimi korumak için...");P.give(1,16);cn(600);d.note("Ruhsatsız tabancaya ve ₺600'e el koydun")}else o.say(Lt(["Silahım yok memur bey.","Ruhsatım burada, buyurun."]))}],
  ["Tutukla","Kelepçele, peşinden gelsin",()=>{done();if(DET.length>=3)return d.note("En fazla 3 tutuklu götürebilirsin");P.say("Ellerini arkana koy, tutuklusun!");if(o.car){o.exit(!0)}if(o.k==="gang"&&!o.pjS&&Math.random()<.45){o.st="fight";o.foe=P;o.say("Beni alamazsın aynasız!");d.note("Direndi! Etkisiz hale getir");return}o.st="idle";o.foe=null;o.aiming=!1;o.equip&&o.equip(0);o.out=1;o.k="npc";o.keep=!0;o.det=1;o.crouch=!1;o.anim=null;o.task=follow;DET.push(o);s4(1,()=>o.dead||o.say(Lt(["Ben bir şey yapmadım memur bey!","Yanlışlık var, yemin ederim!"])));d.note("Tutukluyu karakola teslim edebilirsin (₺750)")}]])};
let cpT=0,grT=20;const copTick=dt=>{let P=d.player;
 if(X7.day!==d.day){if(X7.day&&X7.deed){let r=X7.deed*1200;cn(r);d.note(`Tapulu evlerden kira: ${TL(r)}`)}X7.day=d.day;sv7()}
 for(let i=DET.length-1;i>=0;i--){let o=DET[i];if(o.gone||!o.det){DET.splice(i,1);continue}if(!o.dead){let c=P.car;if(c&&!o.car&&!c.T.bike&&ut(o.pos,c.pos)<14){let st=[2,3,1].find(k=>k<c.seats.length&&!c.seats[k]);st!==void 0&&o.enter(c,st)&&(o.a.pose="cuff",o.dN||(o.dN=1,d.note("Tutuklu arka koltuğa bindirildi")))}else if(o.car&&(!c||c!==o.car||P.seat!==0&&!c.seats[0])){o.exit(!0);o.a.pose="cuff"}}if(o.dead){DET.splice(i,1);let c=Math.round(t0(2e3,12e3));cn(c);X7.deed++;sv7();d.note(`Tutuklunun parasını (${TL(c)}) ve evinin tapusunu üstüne geçirdin · ${X7.deed} tapu, günlük kira ${TL(X7.deed*1200)}`);seenBy()&&blown("tutukluyu polisin gözü önünde öldürdün")}}
 if(!P.car&&!d.jail){if(!X7.un||!d.cop){let c=d.peds.find(o=>o.k==="cop"&&o.dead&&!o.gone&&!o.strip&&ut(o.pos,P.pos)<2.2);if(c&&!d.cop)d.ctx=["Üniformasını giy",()=>{c.strip=1;X7.un=1;sv7();EK.copOn(1)}]}
  if(d.cop===1){if(d.wanted>1)return void blown("aranıyorsun");let kb=DET.length&&hi.karakol?.find(k=>ut(k.door,P.pos)<12);
   if(kb)d.ctx=[`${DET.length} tutukluyu teslim et`,()=>{let n=DET.length,DET0=DET.filter(o=>o.pjB).length;for(let o of DET){o.car&&o.exit(!0);o.det=0;o.task=null;o.keep=!1;o.remove()}DET.length=0;let pay=n*750+DET0*1750;cn(pay);d.note(`Tutuklular teslim edildi: ${TL(pay)}`);EK.pjDone&&EK.pjDone(DET0);J0.ok()}];
   else{let o=null,bd=3;for(let q of d.peds){if(q===P||q===d.mate||q.st==="fight"&&q.foe===P||q.k==="cop"||q.k==="hero"||q.m3||q.det||q.dead||q.kid||q.bank||q.car&&Math.abs(q.car.speed||0)>3)continue;let D=ut(q.car?q.car.pos:q.pos,P.pos);D<(q.car?bd+1.5:bd)&&(bd=D,o=q)}if(o)d.ctx=["Polis kontrolü",()=>copMenu(o)]}
   if((grT-=dt)<0){grT=t0(25,45);let c=d.peds.find(o=>o.k==="cop"&&!o.dead&&!o.car&&ut(o.pos,P.pos)<8);c&&(c.name||="Polis",c.say(Lt(["Kolay gelsin komiserim.","Hayırlı görevler amirim."])))}
   if(d.noise&&d.noise.t>0&&!d.noise.soft&&(cpT-=dt)<0){cpT=1;seenBy()&&ut(d.noise,P.pos)<3&&d.peds.some(o=>o.k==="civ"&&o.dead&&o.hitBy===P&&d.t-(o.dT7||(o.dT7=d.t))<2)&&blown("polisin önünde sivil vurdun")}}}};
const D7=EK.deed;EK.deed=b=>{let r=D7(b);if(r){X7.deed++;sv7()}return r};
const TX7=EK.telX;EK.telX=()=>[...TX7(),...(X7.un?[[d.cop?"Polis üniformasını çıkar":"Polis üniformasını giy",`${X7.deed} tapu · günlük kira ${TL(X7.deed*1200)}`,()=>{EK.popX();EK.copOn(!d.cop)}]]:[])];
// ===== ortağın kendi iradesi, ortağa ateş, siper; polisin zıplaması =====
const B0=EK.bust;EK.bust=()=>{let was=!!d.jail;if(suH&&!was)d.hold=suHold;let r=B0();if(suH&&!was&&!r)d.hold=!0;if(r&&!was&&d.jail){let m=d.mate,J=d.jail,P=d.player;m&&m.task===suTask&&(m.task=null,m.a.pose=null);if(m&&!m.dead&&!m.car&&ut(m.pos,P.pos)<60){RD.cur=null;RD.on=0;m.crouch=!1;m.cvr=0;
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
const T10=EK.tick;EK.tick=dt=>{T10(dt);if(!d.on||!d.player)return;mateTick(dt);if(d.jail)return;jumpTick(dt);raidTick(dt);roamTick(dt);bgTick(dt);askTick(dt);suFix(dt);fearTick(dt);copTick(dt);aptTick(dt)};
EK._z={walk,APT,aptBuild,an:p=>an(p),bn:()=>bn,DET,get X7(){return X7},get askT(){return askT},set askC(v){askC=v},RD,get RO(){return RO},get BG(){return BG},bgStart,mkThug,houses,set bgT(v){bgT=v},set roT(v){roT=v}};
})();
