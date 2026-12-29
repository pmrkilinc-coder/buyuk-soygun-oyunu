(()=>{
const THUG=["Male_Adult_10","Male_Adult_05","Male_Adult_14","Business_Male_04"],IDLE=["m_gestic_talk_relaxed_01","m_idle_breathe_01","m_cell_phone_talk_01","m_gestic_talk_angry_01","m_gestic_talk_excited_01","m_dancing_cool"];
const BEG=["Ateş etme! Ne olur!","Yalvarırım vurma, çocuklarım var!","Tamam tamam! Ne istersen al!","Lütfen… bir şey yapmadım ben!","Vurma abi, gözünü seveyim!"],RUN=["İmdat! Silah var!","Kaçın! Adam silahlı!","Polis! Polis çağırın!"];
const ang=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),near=(p,r,f)=>d.peds.filter(o=>!o.dead&&!o.gone&&!o.car&&f(o)&&ut(o.pos,p)<r);
const footCop=o=>o.k==="cop"&&!o.mil&&!o.stay;
const aimedAt=(P,o,r=16,a=.16)=>{if(!P.aiming||!P.wp||P.car)return!1;let D=ut(P.pos,o.pos);if(D>r||D<.3)return!1;let q=ang(P.pos,o.pos)-K0.yaw;return Math.abs(Math.atan2(Math.sin(q),Math.cos(q)))<a+.5/D&&Gi(P.eye(),o.eye())};
// --- korku tepkileri ---
EK.fear=(e,t)=>{if(e.k!=="civ"||e.hostage||e.res||e.stay)return e.say(Lt(BEG));let r=Math.random();if(r<.3){e.fled=d.t+9;e.st="flee";e.from=t.pos.clone();e.a.pose=null;e.say(Lt(RUN))}else{r<.8&&(e.cow=1,e.crouch=!0);e.bgT=d.t+2.6;e.say(Lt(BEG))}};
// --- teslim olma ---
let copN=0,hint=0;
EK.canSurr=()=>!!d.wanted&&!d.over&&!d.player.car&&!d.player.dead&&copN>0;
EK.surr=()=>{let P=d.player;if(d.surr){d.surr=0;P.a.pose=null;P.busy=0;return d.note("Teslim olmaktan vazgeçtin")}if(!d.wanted)return;if(P.car)return d.note("Teslim olmak için araçtan in");if(!copN)return d.note("Yakında polis yok");d.surr=1;P.aiming=!1;P.crouch=!1;J0.ui();d.note("Ellerini kaldırdın. Polis ateş etmeyecek; ellerin havada yavaşça yürüyebilirsin")};
// --- tutuklama ve polis müdahalesi ---
const arrest=tg=>{if(tg.busted>1)return;tg.busted=2;tg.surr=1;let P=d.player,D=ut(P.pos,tg.pos);D<90&&d.note(`Polis ${tg.label||"şüpheliyi"} tutukladı`);if(tg.byP&&D<40){cn(750);d.note("Yakalanmasına yardım ettin: ₺750 ödül")}s4(2.6,()=>{tg.gone||tg.remove()})};
const engage=tg=>(c,dt)=>{if(!tg||tg.dead||tg.gone||tg.busted>1||c.dead){c.task=null;c.a.pose=null;c.aiming=!1;return}
 let s=ut(c.pos,tg.pos),r=ang(c.pos,tg.pos);
 if(tg.surr){c.aiming=!1;if(s>1.7){c.a.pose=null;c.move(dt,4.8,r)}else{c.move(dt,0,r);c.a.pose="give";c.a.dir.set(Math.sin(r),0,Math.cos(r));tg.cuffT=(tg.cuffT||0)+dt;tg.cuffT>2.4&&arrest(tg)}return}
 c.see2=(c.see2||0)-dt;if(c.see2<0){c.see2=.35;c.can2=s<55&&Gi(c.eye(),tg.eye())}
 let hostile=tg.k==="gang"&&tg.st==="fight";
 if(c.can2&&s<(hostile?40:9)){c.aiming=!0;c.a.pose=c.W.two?"aim2":"aim";c.a.dir.copy(tg.eye()).sub(c.eye()).normalize();c.h+=w0(Ve(c.h,r),-dt*8,dt*8);c.sp=At(c.sp,s>16?2.2:0,6,dt);c.pos.x+=Math.sin(r)*c.sp*dt;c.pos.z+=Math.cos(r)*c.sp*dt;
  if(hostile){c.bt=(c.bt??t0(1))-dt;if(c.bt<0){let l=(1-c.acc)*.08;c.fire(c.a.dir.clone().add(l0(t0(-l,l),t0(-l,l)*.7,t0(-l,l))).normalize(),c.eye());c.bn=(c.bn||0)+1;c.bt=c.bn%3?c.W.rate*1.4:t0(.8,1.6)}}
  else if(!tg.warned){tg.warned=1;c.name||="Polis";c.say("Polis! Kıpırdama, ellerini kaldır!")}}
 else{c.aiming=!1;c.a.pose=null;c.move(dt,5.6,r+(c.blk2||0));c.ck2=(c.ck2||0)+dt;if(c.ck2>.7){c.blk2=Math.hypot(c.pos.x-(c.ox2||0),c.pos.z-(c.oz2||0))<.7?Lt([1.2,-1.2]):0;c.ck2=0;c.ox2=c.pos.x;c.oz2=c.pos.z}}};
const callCops=(tg,n=2,spawn=!0)=>{let cs=near(tg.pos,90,o=>footCop(o)&&!o.task).sort((a,b)=>ut(a.pos,tg.pos)-ut(b.pos,tg.pos)).slice(0,n);
 if(spawn)for(let k=cs.length;k<n;k++){let q=bl(tg.pos.x,tg.pos.z,38,75);if(!q)break;let c=new Ue(k?"Police_Male_02":"Police_Male_01",q[2]+t0(-2,2),q[4]+t0(-2,2),{k:"cop",hp:90,wp:1,acc:.34});c.name="Polis";cs.push(c)}
 for(let c of cs)c.task=engage(tg);return cs};
const giveUp=(m,line)=>{m.surr=1;m.k="npc";m.st="stay";m.foe=null;m.aiming=!1;m.a.hold=null;m.anim=null;m.sT=0;m.task=(s,dt)=>{s.sp=0;s.a.pose="up";s.crouch=!0;s.sT+=dt;s.sT>45&&!(s.busted>1)&&(s.keep=!1,s.remove())};line&&m.say(line)};
// --- çete mahalleleri ---
const TURF=ft.map(c=>{let I=Math.max(1,c.nx-1),J=Math.max(1,c.nz-1),far=(i,j)=>Math.hypot(c.x+i*tt+1224,c.z+j*tt+546);if(far(I,J)<330)[I,J]=[[1,1],[I,1],[1,J],[I,J]].sort((a,b)=>far(...b)-far(...a))[0];let I2=I>1?I-1:Math.min(Math.max(1,c.nx-1),I+1),spots=[];for(let a of[...new Set([I,I2])])for(let[ox,oz]of[[6.9,6.9],[-6.9,6.9],[6.9,-6.9],[-6.9,-6.9]])spots.push({x:c.x+a*tt+ox,z:c.z+J*tt+oz});return{c,n:c.n.split(" —")[0],x:c.x+(I+I2)/2*tt,z:c.z+J*tt,spots,men:[],cool:0,hot:0,in:0,aim:0}});
const loiter=(s,dt)=>{s.sp=0;s.anim&&s.a.play(s.anim)};
const spawnTurf=T=>{for(let k=0;k<7;k++){let sp=T.spots[k%T.spots.length],q={x:sp.x+t0(-1.3,1.3),z:sp.z+t0(-1.3,1.3)};if(h2({...q},.4,Mt(q.x,q.z),1.7))continue;let m=new Ue(Lt(THUG),q.x,q.z,{k:"npc",hp:85,acc:.3});m.keep=!0;m.name="Sokak serserisi";m.label="serseriyi";m.give(Lt([1,1,1,2]),240);m.a.hold=null;m.anim=Lt(IDLE);m.h=ang(q,sp)+t0(-.6,.6);m.task=loiter;m.tf=T;T.men.push(m)}};
const provoke=(T,by,line)=>{if(T.hot)return;T.hot=1;let first=1;for(let m of T.men){if(m.dead||m.gone||m.surr)continue;m.k="gang";m.st="fight";m.foe=by;m.task=null;m.anim=null;m.equip(m.wp);m.see=0;m.bt=t0(.3,.9);m.acc=Math.max(m.acc||0,.45);first&&(first=0,m.say(line||"Mahallemizde silah mı sıkıyorsun lan?!"))}by===d.player&&d.note("Serseriler sana düşman oldu");J0.bad()};
const clearTurf=(T,cool)=>{for(let m of T.men){m.keep=!1;m.dead||m.gone||m.remove()}T.men=[];T.hot=0;T.aim=0;T.cool=d.t+cool};
// --- kapkaç olayı ---
let mug=null,mugT=45;
const endMug=()=>{if(!mug)return;let{m,v}=mug;if(v&&!v.gone&&!v.dead&&v.k==="npc"){v.k="civ";v.task=null;v.crouch=!1;v.a.pose=null;v.st="walk"}m&&(m.keep=!1);mug=null;mugT=t0(70,130)};
const startMug=()=>{let P=d.player,v=d.peds.find(o=>o.k==="civ"&&!o.car&&!o.dead&&!o.keep&&!o.stay&&o.st==="walk"&&ut(o.pos,P.pos)>22&&ut(o.pos,P.pos)<60);if(!v)return;
 let q=null;for(let k=0;k<8&&!q;k++){let a=t0(6.28),c={x:v.pos.x+Math.sin(a)*9,z:v.pos.z+Math.cos(a)*9};h2({...c},.4,Mt(c.x,c.z),1.7)||(q=c)}if(!q)return;
 let m=new Ue(Lt(THUG),q.x,q.z,{k:"npc",hp:70,acc:.25});m.keep=!0;m.name="Kapkaççı";m.label="kapkaççıyı";m.give(1,60);m.a.hold=null;
 mug={m,v,ph:0,t:0,loot:Math.round(t0(300,900))};
 m.task=(s,dt)=>{let g=mug;if(!g||g.m!==s)return void(s.task=null);g.t+=dt;let P=d.player;
  
  if(g.ph===0){if(v.dead||v.gone||v.car||g.t>14)return endMug();let D=ut(s.pos,v.pos);if(D>2.2)return s.move(dt,4.6,ang(s.pos,v.pos));
   g.ph=1;g.t=0;s.equip(1);v.k="npc";v.anim=null;v.task=(o,t)=>{o.sp=0;o.a.pose="up";o.crouch=!0;o.h+=w0(Ve(o.h,ang(o.pos,s.pos)),-t*7,t*7)};J0.scream(v.pos,v.a.f);s.say("Çantayı ver, çabuk!");ut(P.pos,s.pos)<75&&d.note("Yakında biri soyuluyor! Polis yolda");callCops(s);return}
  if(g.ph===1){s.move(dt,0,ang(s.pos,v.pos));s.a.pose="aim";s.a.dir.copy(v.eye()).sub(s.eye()).normalize();if(g.t<2.4)return;
   g.ph=2;g.t=0;let e=s.eye();J0.gun(s.pos,.8);Zt.muzzle(e.add(l0(0,.5,0)),l0(0,1,0));d.noise={x:s.pos.x,z:s.pos.z,t:1.5,r:26,npc:1};v.k="civ";v.task=null;v.crouch=!1;v.a.pose=null;v.scare(s.pos);v.say("İmdat! Hırsız var!");
   let away=ang(v.pos,s.pos),c=near(s.pos,60,footCop)[0];c&&(away=ang(c.pos,s.pos));g.dir=away;s.a.pose=null;return}
  if(g.t>50||ut(s.pos,P.pos)>150)return endMug(),void s.remove();
  let c=near(s.pos,14,footCop)[0];
  if(aimedAt(P,s,13)){s.byP=1;return giveUp(s,"Tamam abi, vurma! Teslimim!"),void callCops(s)}
  if(c&&Gi(c.eye(),s.eye())){if(Math.random()<.55)return giveUp(s,"Tamam, teslim oluyorum!");s.k="gang";s.st="fight";s.foe=c;s.task=null;s.o.see=30;return}
  s.ck=(s.ck||0)+dt;if(s.ck>.6){s.blk=Math.hypot(s.pos.x-(s.ox||0),s.pos.z-(s.oz||0))<.8?Lt([1.4,-1.4]):0;s.ck=0;s.ox=s.pos.x;s.oz=s.pos.z}s.move(dt,g.t>10?3.7:4.5,g.dir+(s.blk||0))};
 m.onDie=()=>{mug&&mug.m===m&&(Vf(m.pos,mug.loot),ut(d.player.pos,m.pos)<60&&d.note("Kapkaççı durduruldu, çaldığı para yerde"),endMug())}};
let q3=0,q5=0;
const T2=EK.tick;EK.tick=dt=>{T2(dt);if(!d.on||!d.player)return;let P=d.player,pos=P.car?P.car.pos:P.pos;
 // teslim
 if(d.over){if(d.over==="TUTUKLANDIN"&&d.surr)d.surrD=1}else if(d.surrD&&!d.surr)d.surrD=0;
 if(d.surr){if(d.over)d.over==="TUTUKLANDIN"||(d.surr=0);else if(P.car||!d.wanted||P.dead){d.surr=0;P.a.pose=null}else{P.a.pose="up";P.aiming=!1;P.cd=.3;P.crouch=!1;P.sp=Math.min(P.sp,1.7);it.l=0}}
 if(!d.over&&d.surrD&&d.surr)d.surr=0;
 q3-=dt;if(q3<0){q3=.3;copN=d.wanted?d.peds.filter(o=>o.k==="cop"&&!o.dead&&ut(o.car?o.car.pos:o.pos,P.pos)<48).length:0;
  if(EK.canSurr()&&!d.surr&&!d.touch&&d.t>hint){hint=d.t+40;d.note("G: ellerini kaldır ve teslim ol (ceza azalır, silahların kalır)")}
  // silah görünce paniğe kapılan halk
  if(d.armed&&!P.car)for(let o of d.peds)o.k==="civ"&&!o.car&&!o.dead&&!o.stay&&!o.res&&(o.st==="walk"||o.st==="idle")&&ut(o.pos,P.pos)<11&&Math.random()<.3&&(o.anim=null,o.scare(P.pos),Math.random()<.4&&o.say(Lt(RUN)));
  for(let o of d.peds)if(o.cow){if(o.st!=="hands"&&o.st!=="give"||o.dead){o.cow=0;o.crouch=!1}else if(o.held>0&&d.t>o.bgT){o.bgT=d.t+t0(2.4,3.6);o.say(Lt(BEG))}}}
 // çete mahalleleri
 for(let T of TURF){let D=Math.hypot(T.x-pos.x,T.z-pos.z);
  if(!T.men.length){D<115&&D>45&&d.t>T.cool&&!d.mis&&!d.over&&spawnTurf(T);continue}
  if(D>175||d.over&&T.hot){clearTurf(T,T.hot?150:8);continue}
  let inn=D<52;if(inn&&!T.in&&!T.hot)d.note(`${T.n}: serserilerin mahallesi. Burada silah gösterme`);T.in=inn;
  T.men=T.men.filter(m=>!m.gone);let alive=T.men.filter(m=>!m.dead&&!m.surr);
  if(!alive.length){if(T.hot||T.men.some(m=>m.dead)){for(let m of T.men)m.keep=!1;T.men=[];T.cool=d.t+240;T.hot&&d.note("Mahalle sessizleşti");T.hot=0}continue}
  if(!T.hot){let n=d.noise;
   if(n&&!n.soft&&!n.npc&&!(n.r<20)&&Math.hypot(n.x-T.x,n.z-T.z)<75&&Math.hypot(n.x-pos.x,n.z-pos.z)<6)provoke(T,P);
   else if(T.men.some(m=>(m.dead||m.hp<m.mh)&&m.lastBy?.k==="hero"))provoke(T,P,"Adamımıza dokundun, bittin sen!");
   else{let a=alive.find(m=>aimedAt(P,m));if(a){T.aim+=dt;if(T.aim>.25&&!T.warn){T.warn=1;a.say("Silahı indir lan, burası bizim mahalle!")}T.aim>1.4&&provoke(T,P,"Uyardık seni!")}else{T.aim=Math.max(0,T.aim-dt*.5);T.aim||(T.warn=0)}}}
  else{q5-=dt;if(q5<0){q5=.6;if(!d.wanted){let f=alive.find(m=>m.k==="gang");f&&near(f.pos,55,o=>footCop(o)&&!o.task).slice(0,2).forEach(c=>{c.task=engage(f);c.name||="Polis";T.copN||(T.copN=1,ut(pos,c.pos)<70&&d.note("Polis çatışmaya karıştı"))})}
    for(let m of alive)m.k==="gang"&&m.hp<m.mh*.3&&!m.q&&(m.q=1,Math.random()<.5&&near(m.pos,16,footCop).length&&giveUp(m,"Vurma! Teslim oluyorum!"),m.surr&&callCops(m,1,!1))}}}
 // silahlı ev sahibi: polis onu da alır
 q5<=.3&&d.wanted&&d.peds.forEach(o=>{if((o.k==="civ"||o.k==="clerk")&&o.st==="fight"&&o.wp&&!o.dead&&!o.car&&!o.surr){let c=near(o.pos,13,footCop)[0];if(c&&Gi(c.eye(),o.eye())){o.label=o.res?"ev sahibini de":"silahlı kişiyi de";giveUp(o,"Tamam memur bey, silahı bıraktım!");c.name||="Polis";d.note(`Polis ${o.res?"silahlı ev sahibine":"silah çeken kişiye"} de müdahale etti`);s4(9,()=>arrest(o))}}});
 // kapkaç
 if(mug){let{m}=mug;(m.gone||m.dead&&mug)&&endMug();mug&&mug.m.surr&&mug.m.busted>1&&endMug()}
 else if(!d.mis&&!EK.busy()&&!d.wanted&&!d.over&&!d.inside&&!P.car?.T.fly){mugT-=dt;if(mugT<0){mugT=12;_i(pos.x,pos.z,30)&&startMug()}}
};
const M3=EK.mm;EK.mm=(s,r)=>{M3(s,r);for(let T of TURF)if(!T.hot)for(let m of T.men)m.dead||m.gone||s(m.pos,r("#b5651d",4));mug&&mug.ph>0&&!mug.m.dead&&s(mug.m.pos,r("#ff7a1a",6),1)};
const B3=EK.big;EK.big=$=>{B3($);for(let T of TURF)$(T,"#b5651d",6)};
EK._g={goTo:(...a)=>goTo(...a),RES:()=>RES,TURF,get mug(){return mug},startMug,provoke,callCops,giveUp,engage,set mugT(v){mugT=v}};

// --- ev halkı: evin içinde yaşayan, hırsıza gerçekçi tepki veren ev sahibi ---
const CH=[2,0,1,3],WALK=o=>o.a.f?"f_walk_neutral":"m_walk_neutral",RUNA=o=>o.a.f?"f_run_neutral":"m_run_neutral";
const homeInit=o=>{let b=o.b;if(!b?.poi?.res)return o.hm=0;let A=b.hw-.12,m=b.hd-.12,[rx,rz]=vs(b,-2.2,2.6),s=Math.hypot(rx-b.poi.res.x,rz-b.poi.res.z)<.6?1:-1,y=b.poi.res.y,
 W=(x,z)=>{let[wx,wz]=vs(b,s*x,z);return{x:wx,z:wz}},
 sp=[[0,-2.2,2.6,1,0,"tv"],[0,-.5,1.3,-1,.5,"tel"],[1,A-1.25,.9,1,0,"is"],[1,2.4,2.95,1,0,"dur"],[2,-1.3,-m+1.4,0,-1,"is"],[2,-2.8,-m+2.9,-1,-.3,"dur"],[3,2.4,-m+1.45,0,-1,"is"]].map(([r,x,z,dx,dz,a])=>{let p=W(x,z),c=W(x+dx,z+dz);return{r,p,a,h:Math.atan2(c.x-p.x,c.z-p.z)}}).filter(q=>!h2({x:q.p.x,z:q.p.z},.28,y,1.7));
 if(sp.length<2)return o.hm=0;
 let H=o.hm={b,sp,dr:{"01":[W(.9,1.25),W(2.2,1.25)],"02":[W(-2.1,.4),W(-2.1,-1.3)],"13":[W(2.5,.4),W(2.5,-1.3)]},path:[],t:t0(5,14),stk:0,v:0},q=sp[Math.abs((b.seed|0)+((d.time|0)>>1)*5+(d.day||0)*3)%sp.length];H.cur=q;o.pos.x=q.p.x;o.pos.z=q.p.z;o.h=q.h};
const goTo=(o,q,run)=>{let H=o.hm,from=H.sp.slice().sort((a,b)=>ut(a.p,o.pos)-ut(b.p,o.pos))[0].r,i=CH.indexOf(from),j=CH.indexOf(q.r),st=Math.sign(j-i),path=[];
 for(;i!==j;i+=st){let u=CH[i],v=CH[i+st],pt=H.dr[""+Math.min(u,v)+Math.max(u,v)];u<v?path.push(pt[0],pt[1]):path.push(pt[1],pt[0])}
 path.push(q.p);H.path=path;H.cur=q;H.run=run;H.stk=0};
const handsUp=o=>{o.anim=null;o.st="hands";o.t=4;o.held=1.6;o.hu=.2;o.rep=null;o.say(Lt(["Ne istiyorsun? Lütfen zarar verme!","Al ne varsa, yeter ki dokunma bana!"]))};
EK.intr=n=>{let H=n.hm,P=d.player;if(!H||n.dead)return!1;if(H.seen)return!0;H.seen=1;H.out=0;n.name="Ev sahibi";n.anim=null;n.a.pose=null;
 if(n.tough&&n.guns[3]){n.equip(3);H.warn=3.4;H.wo=0;H.in=0;H.path=[];n.say("Evimden çık! Üçe kadar sayıyorum, yoksa vururum!");return!0}
 if(ut(n.pos,P.pos)<2.6)return!1;
 goTo(n,H.sp.slice().sort((a,b)=>ut(b.p,P.pos)-ut(a.p,P.pos))[0],1);H.hide=1;H.call=7;J0.scream(n.pos,n.a.f);n.say(Lt(["Hırsız var! İmdat!","Evde biri var! Polisi arıyorum!"]));return!0};
const homeTick=(o,dt)=>{let H=o.hm,P=d.player,b=H.b;if(o.dead)return;
 if(o.st==="walk"){o.st="idle";o.a.pose=null;o.anim=null}
 if(o.st!=="idle")return;
 let ins=!P.car&&an(P.pos)?.b===b;
 if(ins)H.out=0;else if(H.seen&&!H.warn&&(H.out=(H.out||0)+dt)>14){H.seen=0;H.hide=0;H.nt=0;o.crouch=!1}
 if(H.warn>0){o.sp=0;o.anim=null;o.crouch=!1;o.h+=w0(Ve(o.h,ang(o.pos,P.pos)),-dt*7,dt*7);o.a.pose=o.W.two?"aim2":"aim";o.a.dir.copy(P.eye()).sub(o.eye()).normalize();
  if(ins){H.in=1;H.wo=0;H.warn-=dt;if(H.warn<=0||P.aiming&&P.wp){H.warn=0;o.foe=P;o.st="fight";o.say("Seni uyardım!")}}
  else if((H.wo+=dt)>(H.in?1.3:9)){H.warn=0;H.seen=0;H.nt=0;o.a.pose=null;o.a.hold=null;H.in&&o.say("Bir daha buraya gelme!")}
  return}
 if(ins&&!H.seen&&(H.nt=(H.nt||0)+dt)>.7&&(ut(o.pos,P.pos)<4||Gi(o.eye(),P.eye()))){H.path=[];EK.intr(o)||handsUp(o);return}
 if(H.path.length){let w=H.path[0],D=Math.hypot(w.x-o.pos.x,w.z-o.pos.z);
  if(D<.3){H.path.shift();H.stk=0}else{o.a.pose=null;o.crouch=!1;o.anim=H.run?RUNA(o):WALK(o);o.a.play(o.anim,H.run?1.35:.9);o.sp=H.v;o.move(dt,H.run?4.3:1.25,Math.atan2(w.x-o.pos.x,w.z-o.pos.z));H.v=o.sp;if((H.stk+=dt)>(H.run?4:9)){o.pos.x=w.x;o.pos.z=w.z;H.stk=0}}
  return}
 H.v=0;o.sp=0;
 if(H.hide){o.anim=null;o.a.pose=null;o.crouch=!0;
  if(H.call>0&&(H.call-=dt)<=0){o.say("Alo polis mi? Evimde hırsız var!");if(ins&&!H.noPhone){f2("Haneye tecavüz",2,o.pos,"Ev sahibi ihbarı");d.note("Evde saklanan biri polisi aradı!")}}
  if(ins&&ut(o.pos,P.pos)<2.3){H.hide=0;handsUp(o);o.cow=1;o.bgT=d.t+2.2}
  return}
 let q=H.cur;o.crouch=!1;o.h+=w0(Ve(o.h,q.h),-dt*5,dt*5);o.a.pose=q.a==="is"?"work":null;
 o.anim=q.a==="tel"?"m_cell_phone_talk_01":q.a==="tv"&&b.seed%4===0?"m_dancing_cool":o.a.f?"f_idle_neutral_01":"m_idle_breathe_01";o.a.play(o.anim);
 if((H.t-=dt)<0&&!ins){H.t=t0(9,22);goTo(o,Lt(H.sp.filter(x=>x!==q)))}};
let RES=[];
// --- havada, darbede ve yumrukta beden hareketi ---
EK.air=(p,dt)=>{if(p.car||!p.a)return;let A=p.a,L=null;if(p.dead||p.swim){p.af=0;return}
 let air=!p.gr?p.chute?1:p.vy<-7&&p.alt>2.2?2:0:0;
 if(air){if(!A.pose||A.pose==="hang"||A.pose==="ff")A.pose=air===1?"hang":"ff";p.af=air;
  if(air===2){L=.45+Math.sin(d.t*9)*.08;A.roll=Math.sin(d.t*7)*.18;if(!p.scr&&p.vy<-13){p.scr=1;J0.scream(p.pos,A.f)}}
  else{L=-.06+Math.sin(d.t*1.7)*.05;A.roll=Math.sin(d.t*1.3)*.06}}
 else if(p.af){p.af=0;p.scr=0;A.roll=0;(A.pose==="hang"||A.pose==="ff")&&(A.pose=null)}
 if(p.fl>0){p.fl-=dt;let k=Math.sin(Math.max(0,p.fl)/.32*Math.PI);L=(L||0)+p.flL*k;A.roll=p.flR*k;p.fl<=0&&(A.roll=0)}
 if(A.pose==="punch"){let k=Math.sin(Math.pow(w0(A.pp||0,0,1),.6)*Math.PI);A.h=p.h+(A.side?-1:1)*.38*k;L=(L||0)+.13*k;A.root.position.x+=Math.sin(p.h)*(p.lng||.14)*k;A.root.position.z+=Math.cos(p.h)*(p.lng||.14)*k}
 L!==null&&(A.lean=L)};
EK.hit=(p,dmg,by)=>{by&&(p.lastBy=by);if(p.car||!(dmg>=3))return;let f=by?.pos?Math.cos(ang(p.pos,by.pos)-p.h):1,s=f>=0?1:-1;p.fl=.32;p.flL=-s*w0(.12+dmg*.006,.12,.38);p.flR=t0(-.16,.16);p.fdd=s;
 if(p.hp>0){p.k!=="hero"&&(p.stg=Math.max(p.stg||0,.3));if(by){let e=p.eye();Zt.blood(e.x,e.y-.3,e.z)}p===d.player&&(d.shake=Math.max(d.shake||0,.1+dmg*.004));
  by&&p.k!=="hero"&&!(p.down>0)&&dmg>=30&&Math.random()<.35&&(p.down=1.2,p.a.fd2=s,p.a.fz=t0(-.4,.4))}};
EK.punch=(a,c)=>{let P=d.player;(a===P||c===P)&&(d.shake=Math.max(d.shake||0,.14));let e=c.eye();for(let k=0;k<4;k++)Zt.dust(e.x,e.y-.1,e.z,.12);c.pos.x+=Math.sin(a.h)*.08;c.pos.z+=Math.cos(a.h)*.08;
 if(!c.dead&&c.k!=="hero"&&!(c.down>0)&&c.hp<c.mh*.35){c.down=1.7;c.a.fd2=c.fdd||1;c.a.fz=t0(-.4,.4)}};
const T4=EK.tick;let q7=0,LA=null;EK.tick=dt=>{T4(dt);if(!d.on||!d.player)return;{let P=d.player;if(P.car?.T.fly)LA=P.car;else if(LA){if(LA.dead||LA.gone||LA.seats[0]||LA.pos.y<Math.max(.2,Mt(LA.pos.x,LA.pos.z,LA.pos.y+1))+1.5){LA.fk&&(LA.keep=LA.fk=0);LA.dead&&(LA=null)}else LA.keep||(LA.keep=LA.fk=1)}}q7-=dt;if(q7<0){q7=.4;RES=d.peds.filter(o=>o.res&&!o.gone&&!o.dead);for(let o of RES)o.hm===void 0&&homeInit(o)}
 for(let o of RES)o.hm&&!o.gone&&homeTick(o,dt)};
EK._g.RES=()=>RES;

// --- akıcılık: uyuyan araçlar, seyrek fizik ve seyrek animasyon ---
let fwx=0,fwz=1,fwv=null;EK.L0=14;EK.L1=38;EK.low=!1;
EK.cu=(n,dt)=>{if(!n.seats[0]&&!n.seats[1]&&!n.dead&&!n.T.fly&&!n.fuse&&!n.air&&Math.abs(n.vx)+Math.abs(n.vz)+Math.abs(n.vy||0)<.06){if((n.slp=(n.slp||0)+1)>30&&n.slp%10)return}else n.slp=0;n.update(dt)};
EK.ph=(p,dt)=>{if(p.k!=="hero"&&p.gr&&!(p.down>0)&&!p.kx&&!p.kz&&!p.dead){let C=vt.position,f=(p.pf=(p.pf||0)+1);if(Math.abs(p.sp)<.05?f%6:Math.abs(p.pos.x-C.x)+Math.abs(p.pos.z-C.z)>60&&f%3)return}p.phys(dt)};
EK.ar=(a,e)=>{if(e<7||a.fall>0&&a.fall<1)return 0;let P=a.root.position,C=vt.position,low=EK.low;if((P.x-C.x)*fwx+(P.z-C.z)*fwz<-.2*e)return .2;return e>45?low?.13:.07:e>20?low?.066:.03:low&&e>11?.03:0};
let ha=1,hm=1,nF=0,fT=0,rf=0,fx=null;const fpsBox=()=>{if(!d.fpsOn){fx&&(fx.style.display="none");return}if(!fx){fx=document.createElement("div");fx.style.cssText="position:fixed;left:50%;top:2px;transform:translateX(-50%);z-index:60;font:600 11px/1.3 system-ui,sans-serif;color:#fff;background:rgba(0,0,0,.55);padding:2px 8px;border-radius:6px;pointer-events:none;white-space:nowrap";document.body.appendChild(fx)}fx.style.display="block";let c=Kt.domElement;fx.textContent=`${EK.gpuName?EK.gpuName().replace(/NVIDIA |GeForce |\(R\)|\(TM\)/g,'')+' · ':''}${Math.round(rf)} FPS · oyun ${(d.simMs||0).toFixed(1)} ms · çizim ${(d.drwMs||0).toFixed(1)} ms · ${c.width}×${c.height} · ${d.ultra?"en hafif":["düşük","orta","yüksek","ultra"][d.quality]}`};
EK.hud=dt=>{ha+=dt;hm+=dt;{nF++;let now=performance.now();if(now-fT>600){rf=fT?nF*1e3/(now-fT):0;nF=0;fT=now;fpsBox()}}if(hm>(EK.low?.08:.05)){hm=0;gv()}if(ha<.07)return;ed=9;ad(ha);ha=0};
const T5=EK.tick;EK.tick=dt=>{T5(dt);if(d.t3&&d.on){d.t3=0;d.note("Akıcılık için grafik Düşük ayarlandı. Ayarlar'dan yükseltebilirsin")}fwv||(fwv=l0());vt.getWorldDirection(fwv);let h=Math.hypot(fwv.x,fwv.z)||1;fwx=fwv.x/h;fwz=fwv.z/h;let low=EK.low=!!(d.lite||d.quality<1);{let on=!low&&!d.ultra&&(!v1&&!EK.weak||ue>.1||!!d.inside||d.inK>.05);if(on!==EK.lon){EK.lon=on;for(let L of[...D8,...C8,Vi,x1])L.visible=on}if(d.ultra){if(N0.environment){EK.env=N0.environment;N0.environment=null}}else if(!N0.environment&&EK.env){N0.environment=EK.env;EK.env=null;Pu=-99}}EK.L0=d.ultra?5:low?8:14;EK.L1=d.ultra?14:low?22:38};
})();
