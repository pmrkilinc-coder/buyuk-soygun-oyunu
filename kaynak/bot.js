// Görev botu: ana görevleri sırayla başlatır, hedefe gider, E'ye basar, düşmanları indirir; takıldığı adımı ve hataları raporlar.
const {chromium}=require('playwright');const fs=require('fs');
const from=+(process.argv[2]||0),to=+(process.argv[3]||9),OUT=process.argv[4]||'bot.json';
(async()=>{
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:640,height:360}});const p=await c.newPage();let errs=[];
p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' '+(e.stack||'').split('\n').slice(0,3).join(' | ').slice(0,300)));p.on('console',m=>m.type()=='error'&&errs.push(m.text().slice(0,300)));
await p.goto('http://127.0.0.1:8099/index.html',{waitUntil:'commit'});
await p.waitForFunction(()=>window.G?.booted,null,{timeout:100000});
await p.evaluate(()=>document.querySelector('#new').click());await p.waitForTimeout(1500);
await p.evaluate(()=>{const g=G,D=DBG;g.noMenu=1;g.manual=true;g.noCheck=1;D.close();g.time=12;g.cheats.god=1;g.cheats.fist=1;g.cheats.ammo=1;
 window.st=(n,dt=.05)=>{for(let i=0;i<n;i++)STEP(1,dt)};
 window.B={i:-1,last:'',lastT:0,log:[]};const T0=g.title;g.title=(a,b)=>{B.title=a+(b?': '+b:'');return T0&&T0(a,b)};
 window.botStart=i=>{g.prog=i;g.wanted=0;g.over=null;const P=g.player;P.hp=120;if(P.car)P.exit(true);const a=D.MIS[i].at();P.pos.x=a.x+1;P.pos.z=a.z+1;P.pos.y=-999;st(5);if(!g.mis)D.startM(i);B.i=i;B.last='';B.n=0;B.title='';B.nudge=[];B.tg=null;B.path=[];B.steps=[];B.t0=g.t;return !!g.mis};
 window.botTick=()=>{const D_=DBG,P=g.player,M=g.mis;if(!M)return{done:1,ok:g.prog>B.i,title:(B.title||'')+' ['+['over:'+g.over,'jail:'+!!g.jail,'dead:'+P.dead,'mate:'+g.mate.dead,'surr:'+g.surr,'notes:'+[...document.querySelectorAll('#notes>*,.note')].map(e=>e.innerText).slice(-3).join(' / ')].join(' ')+']'};
  const s=M.s;if(s.say){M.tt=1e9;st(2);return{say:1}}
  const o=String(s.o||'');if(o!==B.last){B.steps.push(o);B.last=o;B.n=0}B.n=(B.n||0)+1;
  if(g.wanted)g.wanted=0;if(g.over){return{done:1,ok:0,title:'OYUN BİTTİ: '+g.over}}
  for(const q of g.peds)if(!q.dead&&q!==P&&q!==g.mate&&(q.k==='gang'||q.k==='guard'||q.foe===P)&&Math.hypot(q.pos.x-P.pos.x,q.pos.z-P.pos.z)<90)try{q.hurt(999,P)}catch(e){}
  let d=g.dest;try{
   if(/çal|bin\b|arabay|araca|araç/i.test(o)&&!P.car){let best=null,bd=1e9;const ref=d&&d.x!==undefined?d:P.pos;for(const c of g.cars){if(c.dead||c.air||c.bt)continue;const D=Math.hypot(c.pos.x-ref.x,c.pos.z-ref.z);if(D<bd){bd=D;best=c}}if(best){d={x:best.pos.x,z:best.pos.z};if(Math.hypot(best.pos.x-P.pos.x,best.pos.z-P.pos.z)<4.5){D_.enterCar(best);st(70)}}}
   if(s.cams){const cm=s.cams.find(q=>!q.dead);if(cm)d={x:cm.x+2,z:cm.z+2}}
   if(/silah doğrult|veznedar/i.test(o)){const cl=g.peds.filter(q=>q.bank&&!q.dead).sort((a,b)=>a.pos.distanceTo(P.pos)-b.pos.distanceTo(P.pos))[0];if(cl&&cl.pos.distanceTo(P.pos)<40)d={x:cl.pos.x,z:cl.pos.z,y:cl.pos.y}}
   if(/topla|bul ve al|\(E\)/i.test(o)&&EK._z){let L=null,bd=60;for(const I of EK._z.bn()){if(I.b.apt)continue;for(const l of I.loot||[]){const D=Math.hypot(l.x-P.pos.x,l.z-P.pos.z);if(D<bd){bd=D;L={x:l.x,z:l.z,y:I.b.y}}}}if(L&&(!d||d.x===undefined||Math.hypot(d.x-P.pos.x,d.z-P.pos.z)<30))d=L}
  }catch(e){B.log.push('HEDEF '+e.message)}
  let dd=null;const K=D_.K;K.KeyW=K.KeyA=K.KeyD=K.KeyS=K.Space=0;K.ShiftLeft=1;
  if(d&&d.x!==undefined){dd=Math.hypot(d.x-P.pos.x,d.z-P.pos.z);const c=P.car&&P.seat===0?P.car:null,me=c?c.pos:P.pos;
   if(!B.tg||Math.hypot(B.tg.x-d.x,B.tg.z-d.z)>8){B.tg={x:d.x,z:d.z};B.path=[];B.stk=0;if(dd>45)try{B.path=D_.route(me.x,me.z,d.x,d.z).pts.map(q=>({x:q[0],z:q[2]}))}catch(e){B.log.push('ROTA '+e.message)}}
   while(B.path.length&&Math.hypot(B.path[0].x-me.x,B.path[0].z-me.z)<(c?9:4))B.path.shift();
   const w=B.path[0]||d,inw=/içine gir|içeri/i.test(o)&&dd<=2.2&&!c;let yaw=Math.atan2(w.x-me.x,w.z-me.z);if(inw&&B.yw!==undefined)yaw=B.yw+(B.n%40>30?.6:B.n%40>20?-.6:0);else if(dd>2.2)B.yw=yaw;
   if(dd>1.3||inw){if(c){let er=yaw-c.h;er=Math.atan2(Math.sin(er),Math.cos(er));B.sg=B.sg||1;if(B.pe!==undefined&&Math.abs(er)>Math.abs(B.pe)+.05&&Math.abs(er)>.3&&(B.fl=(B.fl||0)+1)>3){B.sg=-B.sg;B.fl=0}B.pe=er;
      const sp=Math.abs(c.fwd||c.speed||0),lim=Math.abs(er)>.5?7:dd<25?6:22;if(B.rev>0){B.rev--;K.KeyS=1}else if(sp<lim)K.KeyW=1;if(Math.abs(er)>.08)K[(er*B.sg>0)?'KeyA':'KeyD']=1}
    else{let y=yaw;if(B.side>0){B.side--;y+=B.sd*1.5;K.Space=B.side%6===0?1:0}D_.cam.yaw=y;K.KeyW=1}}
   B.sc=(B.sc||0)+1;if(B.sc%3===0){const mv=B.lp?Math.hypot(me.x-B.lp.x,me.z-B.lp.z):9;B.lp={x:me.x,z:me.z};if(mv<.6&&dd>1.6){B.stk=(B.stk||0)+1;if(c)B.rev=3;else{B.side=4;B.sd=B.stk%2?1:-1}
      if(B.stk>=7){B.stk=0;B.nudge.push((B.last||'')+' @'+Math.round(dd)+'m');const t=dd<30?d:(B.path[1]||B.path[0]||d);if(c){c.pos.x=t.x+.8;c.pos.z=t.z+.8;c.speed=0;c.fwd=0}else{P.pos.x=t.x+.7;P.pos.z=t.z+.5;P.pos.y=t.y!==undefined&&dd<30?t.y+.2:-999}}}else if(mv>1.5)B.stk=0}
   const m=g.mate;if(m&&!m.dead&&!m.car&&!P.car&&Math.hypot(m.pos.x-P.pos.x,m.pos.z-P.pos.z)>60){m.pos.x=P.pos.x+1.5;m.pos.z=P.pos.z+1;m.pos.y=P.pos.y}}
  try{
   if(/uçur|patlat|imha/i.test(o)){if(!P.guns[7])P.give(7,10);for(const e of M.ents)if(e.seats&&!e.dead){const D=Math.hypot(e.pos.x-P.pos.x,e.pos.z-P.pos.z);if(D<14){e.damage?e.damage(9999,P):e.explode();st(10)}}}
   if(s.cams){if(!P.guns[1])P.give(1,200);P.equip(1);const cm=s.cams.find(q=>!q.dead);if(cm&&Math.hypot(cm.x-P.pos.x,cm.z-P.pos.z)<16){K.KeyW=0;for(let k=0;k<6&&!cm.dead;k++){const e=P.eye(),v=D_.V3(cm.x-e.x,(cm.y??e.y+3)-e.y,cm.z-e.z).normalize();P.cd=0;P.fire(v,e);st(8)}}}
   if(/silah doğrult|veznedar/i.test(o)){if(!P.guns[1])P.give(1,200);P.equip(1);const cl=g.peds.filter(q=>q.bank&&!q.dead).sort((a,b)=>a.pos.distanceTo(P.pos)-b.pos.distanceTo(P.pos))[0];if(cl&&cl.pos.distanceTo(P.pos)<7){D_.cam.yaw=Math.atan2(cl.pos.x-P.pos.x,cl.pos.z-P.pos.z);D_.cam.pitch=-.05;D_.MS.r=1;K.KeyW=cl.pos.distanceTo(P.pos)>1.9&&B.n%8>3?1:0;st(30);D_.MS.r=0}}
  }catch(e){B.log.push('BOT HATA '+o+': '+e.message)}
  st(6);let ctx=null;ctx=g.ctx?g.ctx[0]:g.pr?String(g.pr).replace(/<[^>]+>/g,''):null;
  let LD=null,LN=0;try{for(const I of EK._z.bn())for(const l of I.loot||[]){LN++;const D=Math.hypot(l.x-P.pos.x,l.z-P.pos.z);if(LD===null||D<LD)LD=+D.toFixed(1)}}catch(e){}return{o,ln:LN,ld:LD,py:+P.pos.y.toFixed(1),inb:!!EK._z.an(P.pos),stuck:B.n,dd:dd===null?null:+dd.toFixed(1),ctx,car:P.car?.type||null,bar:g.bar?1:0}};
 window.botAbort=()=>{try{D.endM(false,'bot')}catch(e){}st(5)}});
const res=[];
for(let i=from;i<=to;i++){const name=await p.evaluate(i=>DBG.MIS[i]?.n,i);if(!name)break;const e0=errs.length;let r={i,name,ok:false},started=await p.evaluate(i=>botStart(i),i);
 if(!started){r.note='BAŞLAMADI';res.push(r);continue}let last=null,t0=Date.now();
 while(Date.now()-t0<600000){const k=await p.evaluate(()=>botTick());if(!k.done&&!k.say){await p.keyboard.press('KeyE');await p.waitForTimeout(30);await p.evaluate(()=>st(14))}if(k.done){r.ok=!!k.ok;r.title=k.title;break}if(!k.say)last=k;if(k.stuck>900){r.note='TAKILDI';break}}
 if(!r.ok&&!r.note&&!r.title)r.note='SÜRE DOLDU';r.last=last;r.steps=await p.evaluate(()=>B.steps);r.sec=Math.round((Date.now()-t0)/1000);r.errs=errs.slice(e0,e0+4);r.log=await p.evaluate(()=>B.log.splice(0));r.nudge=await p.evaluate(()=>B.nudge);
 if(!r.ok)await p.evaluate(()=>botAbort());res.push(r);console.log(JSON.stringify({i:r.i,name:r.name,ok:r.ok,note:r.note,title:r.title,sec:r.sec,last:r.last,nsteps:r.steps.length,lastStep:r.steps[r.steps.length-1],nudge:r.nudge,errs:r.errs,log:r.log}));fs.writeFileSync(OUT,JSON.stringify(res,null,1))}
await b.close()})().catch(e=>{console.log('BOT ÇÖKTÜ',e.message);process.exit(1)});
