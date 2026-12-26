// Gerçek kurallı görev botu: ölümsüzlük, ışınlanma, uzaktan öldürme yok. Yürür, araç sürer, nişan alıp ateş eder, hasar alır.
const {chromium}=require('playwright');const fs=require('fs');
const from=+(process.argv[2]||0),to=+(process.argv[3]||9),OUT=process.argv[4]||'bot2.json',CAP=+(process.argv[5]||420)*1000;
(async()=>{
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:640,height:360}});const p=await c.newPage();let errs=[];
p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' '+(e.stack||'').split('\n').slice(0,3).join(' | ').slice(0,300)));p.on('console',m=>m.type()=='error'&&errs.push(m.text().slice(0,300)));
await p.goto('http://127.0.0.1:8099/index.html',{waitUntil:'commit'});
await p.waitForFunction(()=>window.G?.booted,null,{timeout:100000});
await p.evaluate(()=>document.querySelector('#new').click());await p.waitForTimeout(1500);
await p.evaluate((from)=>{const g=G,D=DBG;g.noMenu=1;g.manual=true;g.noCheck=1;D.close();
 window.st=(n,dt=.05)=>{for(let i=0;i<n;i++)STEP(1,dt)};
 window.B={i:-1,last:'',log:[],n:0,path:[],tg:null,stuckLog:[]};const T0=g.title;g.title=(a,b)=>{B.title=a+(b?': '+b:'');return T0&&T0(a,b)};
 g.prog=from; // tek görev denemesinde o görevden başla (ilerleme dışında hile yok)
 window.botBegin=i=>{B.i=i;B.last='';B.n=0;B.title='';B.started=0;B.tg=null;B.path=[];B.stuckLog=[];B.steps=[];B.hp0=g.player.hp;B.minHp=g.player.hp;B.shots=0;B.kills=0};
 const nav=(d,o,P,K)=>{const c=P.car&&P.seat===0?P.car:null,me=c?c.pos:P.pos,dd=Math.hypot(d.x-me.x,d.z-me.z);
   if(!B.tg||Math.hypot(B.tg.x-d.x,B.tg.z-d.z)>8){B.tg={x:d.x,z:d.z};B.path=[];B.stk=0;if(dd>45)try{const R=D.route(me.x,me.z,d.x,d.z).pts,off=c?2.7:7.5;B.path=[];for(let k=1;k<R.length;k++){const a0=R[k-1],b0=R[k],L=Math.hypot(b0[0]-a0[0],b0[2]-a0[2]);if(L<.5)continue;const ux=(b0[0]-a0[0])/L,uz=(b0[2]-a0[2])/L;if(L>24)B.path.push({x:a0[0]+ux*10-uz*off,z:a0[2]+uz*10+ux*off});B.path.push({x:b0[0]-ux*Math.min(10,L/2)-uz*off,z:b0[2]-uz*Math.min(10,L/2)+ux*off})}}catch(e){}}
   while(B.path.length&&Math.hypot(B.path[0].x-me.x,B.path[0].z-me.z)<(c?9:4))B.path.shift();
   const w=B.path[0]||d,inw=/içine gir|içeri/i.test(o)&&dd<=2.2&&!c;let yaw=Math.atan2(w.x-me.x,w.z-me.z);if(inw&&B.yw!==undefined)yaw=B.yw+(B.n%40>30?.6:B.n%40>20?-.6:0);else if(dd>2.2)B.yw=yaw;
   if(dd>1.3||inw){if(c){let er=yaw-c.h;er=Math.atan2(Math.sin(er),Math.cos(er));B.sg=B.sg||1;if(B.pe!==undefined&&Math.abs(er)>Math.abs(B.pe)+.05&&Math.abs(er)>.3&&(B.fl=(B.fl||0)+1)>3){B.sg=-B.sg;B.fl=0}B.pe=er;
      const sp=Math.abs(c.fwd||c.speed||0),lim=Math.abs(er)>.5?7:dd<25?6:20;if(B.rev>0){B.rev--;K.KeyS=1}else if(sp<lim)K.KeyW=1;if(Math.abs(er)>.08)K[(er*B.sg>0)?'KeyA':'KeyD']=1}
    else{let y=yaw;if(B.side>0){B.side--;y+=B.sd*1.5;K.Space=B.side%6===0?1:0}D.cam.yaw=y;K.KeyW=1}}
   B.sc=(B.sc||0)+1;if(B.sc%3===0){const mv=B.lp?Math.hypot(me.x-B.lp.x,me.z-B.lp.z):9;B.lp={x:me.x,z:me.z};if(mv<.6&&dd>1.6){B.stk=(B.stk||0)+1;if(c)B.rev=4;else{B.side=5;B.sd=B.stk%2?1:-1}B.stk===12&&B.stuckLog.push((o||'yol')+' @'+Math.round(dd)+'m')}else if(mv>1.5)B.stk=0}
   return dd};
 const shoot=(P,K,x,y,z)=>{const e=P.eye(),dx=x-e.x,dz=z-e.z;D.cam.yaw=Math.atan2(dx,dz);D.cam.pitch=Math.atan2(y-e.y,Math.hypot(dx,dz));D.MS.r=1;st(4);D.MS.l=1;D.MS.f=0;st(3);D.MS.l=0;B.shots++};
 const arm=P=>{const ids=Object.keys(P.guns).map(Number).filter(k=>k>0&&k!==7&&k<13&&((P.guns[k].m||0)+(P.guns[k].r||0)>0));if(ids.length){const best=ids.sort((a,b)=>b-a)[0];P.wp!==best&&P.equip(best);return 1}P.wp&&P.equip(0);return 0};
 window.botTick=()=>{const P=g.player,M=g.mis,K=D.K;K.KeyW=K.KeyA=K.KeyD=K.KeyS=K.Space=0;K.ShiftLeft=1;D.MS.r=0;D.MS.l=0;
  if(P.hp<B.minHp)B.minHp=P.hp;const info=()=>' [can:'+Math.round(P.hp)+' enaz:'+Math.round(B.minHp)+' atış:'+B.shots+' para:'+g.money+']';
  if(P.dead||g.over)return{done:1,ok:0,title:'ÖLDÜ/BİTTİ: '+(g.over||'öldü')+info()};if(g.jail)return{done:1,ok:0,title:'HAPSE GİRDİ'+info()};
  if(!M){if(g.prog>B.i)return{done:1,ok:1,title:(B.title||'')+info()};if(B.started)return{done:1,ok:0,title:(B.title||'görev düştü')+info()};
   const a=D.MIS[B.i].at();const dd=nav(a,'görev başlangıcına git',P,K);st(20);B.n++;return{o:'(başlangıca yürüyor)',dd:Math.round(dd),stuck:B.n,hp:Math.round(P.hp),w:g.wanted}}
  B.started=1;const s=M.s;if(s.say){M.tt=1e9;st(2);return{say:1}}
  const o=String(s.o||'');if(o!==B.last){B.steps.push(o);B.last=o;B.n=0;B.tg=null}B.n++;
  // çatışma: gerçek nişan + tetik
  let foe=null,fd=42;for(const q of g.peds){if(q.dead||q===P||q===g.mate||q.car)continue;if(!(q.foe===P&&q.k!=='cop'&&(q.st==='fight'||q.k==='gang'||q.k==='guard')||q.mission&&q.k==='gang'))continue;const D2=q.pos.distanceTo(P.pos);if(D2<fd){fd=D2;foe=q}}
  if(foe&&!P.car){const has=arm(P);if(has||fd<2.2){const t=foe.eye();shoot(P,K,t.x,t.y-.25,t.z);st(6);if(foe.dead)B.kills++;return{o,fight:1,fd:+fd.toFixed(0),hp:Math.round(P.hp),stuck:B.n}}else{const dd=nav({x:foe.pos.x,z:foe.pos.z},o,P,K);st(10);if(dd<2){D.cam.yaw=Math.atan2(foe.pos.x-P.pos.x,foe.pos.z-P.pos.z);D.MS.l=1;D.MS.f=0;st(4);D.MS.l=0}return{o,fight:2,hp:Math.round(P.hp),stuck:B.n}}}
  let d=g.dest;try{
   if(/atlat/i.test(o)&&g.wanted){if(!B.flee||B.n%120===1){let cx=0,cz=0,n=0;for(const q of g.peds)if(q.k==='cop'&&!q.dead){cx+=q.pos.x;cz+=q.pos.z;n++}const ax=n?P.pos.x-cx/n:1,az=n?P.pos.z-cz/n:0,L=Math.hypot(ax,az)||1;B.flee={x:P.pos.x+ax/L*350,z:P.pos.z+az/L*350}}d=B.flee}
   if(/çal|bin\b|arabay|araca|araç/i.test(o)&&!P.car){let best=null,bd=1e9;const ref=d&&d.x!==undefined?d:P.pos;for(const c of g.cars){if(c.dead||c.air||c.bt)continue;const D2=Math.hypot(c.pos.x-ref.x,c.pos.z-ref.z);if(D2<bd){bd=D2;best=c}}if(best){d={x:best.pos.x,z:best.pos.z};if(Math.hypot(best.pos.x-P.pos.x,best.pos.z-P.pos.z)<4.5){D.enterCar(best);st(70)}}}
   if(s.cams){const cm=s.cams.find(q=>!q.dead);if(cm){d={x:cm.x+2,z:cm.z+2};if(Math.hypot(cm.x-P.pos.x,cm.z-P.pos.z)<16&&arm(P)){shoot(P,K,cm.x,cm.y??P.pos.y+4.5,cm.z);st(6);return{o,cam:1,stuck:B.n}}}}
   if(/uçur|patlat|imha/i.test(o)){const e=M.ents.filter(e=>e.seats&&!e.dead).sort((a,b)=>a.pos.distanceTo(P.pos)-b.pos.distanceTo(P.pos))[0];if(e){d={x:e.pos.x+9,z:e.pos.z+9};const D2=e.pos.distanceTo(P.pos);if(D2<22&&D2>7){P.guns[7]&&(P.guns[7].m||P.guns[7].r)?P.equip(7):arm(P);shoot(P,K,e.pos.x,e.pos.y+(P.wp===7?3:1),e.pos.z);st(20);return{o,boom:1,stuck:B.n}}}}
   if(/silah doğrult|veznedar/i.test(o)){const cl=g.peds.filter(q=>q.bank&&!q.dead).sort((a,b)=>a.pos.distanceTo(P.pos)-b.pos.distanceTo(P.pos))[0];if(cl&&cl.pos.distanceTo(P.pos)<40){d={x:cl.pos.x,z:cl.pos.z};if(cl.pos.distanceTo(P.pos)<7&&arm(P)){D.cam.yaw=Math.atan2(cl.pos.x-P.pos.x,cl.pos.z-P.pos.z);D.cam.pitch=-.05;D.MS.r=1;K.KeyW=cl.pos.distanceTo(P.pos)>1.9&&B.n%8>3?1:0;st(30);return{o,rob:1,stuck:B.n}}}}
   if(/topla|bul ve al|\(E\)/i.test(o)&&EK._z){let L=null,bd=60;for(const I of EK._z.bn()){if(I.b.apt)continue;for(const l of I.loot||[]){const D2=Math.hypot(l.x-P.pos.x,l.z-P.pos.z);if(D2<bd){bd=D2;L={x:l.x,z:l.z}}}}if(L&&(!d||d.x===undefined||Math.hypot(d.x-P.pos.x,d.z-P.pos.z)<30))d=L}
  }catch(e){B.log.push('BOT '+e.message)}
  let dd=null;if(d&&d.x!==undefined)dd=nav(d,o,P,K);
  st(6);const ctx=g.ctx?g.ctx[0]:g.pr?String(g.pr).replace(/<[^>]+>/g,''):null;
  return{o,stuck:B.n,dd:dd===null?null:+dd.toFixed(1),ctx,car:P.car?.type||null,hp:Math.round(P.hp),w:g.wanted}}},from);
const res=[];
for(let i=from;i<=to;i++){const name=await p.evaluate(i=>DBG.MIS[i]?.n,i);if(!name)break;const e0=errs.length;let r={i,name,ok:false};await p.evaluate(i=>botBegin(i),i);let last=null,t0=Date.now();
 while(Date.now()-t0<CAP){const k=await p.evaluate(()=>botTick());if(k.done){r.ok=!!k.ok;r.title=k.title;break}if(!k.say)last=k;const okE=k.ctx&&!/Araca|Bagaj|ATM|Kuyumcu|Metro|Benzinlik|Tehdit|Taksi|Güvenli/i.test(k.ctx)&&(!/tekmele/i.test(k.ctx)||/kır|tekme|kapı/i.test(k.o||''));if(!k.say&&!k.fight&&okE){await p.keyboard.press('KeyE');await p.waitForTimeout(25);await p.evaluate(()=>st(14))}}
 if(!r.ok&&!r.title)r.note='SÜRE DOLDU';r.last=last;const x=await p.evaluate(()=>({steps:B.steps,log:B.log.splice(0),stuck:B.stuckLog,shots:B.shots,kills:B.kills,minHp:Math.round(B.minHp),hp:Math.round(G.player.hp),money:G.money}));Object.assign(r,x);r.sec=Math.round((Date.now()-t0)/1000);r.errs=errs.slice(e0,e0+4);
 res.push(r);console.log(JSON.stringify(r).slice(0,900));fs.writeFileSync(OUT,JSON.stringify(res,null,1));if(!r.ok)break}
await b.close()})().catch(e=>{console.log('BOT ÇÖKTÜ',e.message);process.exit(1)});
