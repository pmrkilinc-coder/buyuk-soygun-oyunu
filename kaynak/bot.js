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
 window.botStart=i=>{g.prog=i;g.wanted=0;g.over=null;const P=g.player;P.hp=120;if(P.car)P.exit(true);const a=D.MIS[i].at();P.pos.x=a.x+1;P.pos.z=a.z+1;P.pos.y=-999;st(5);if(!g.mis)D.startM(i);B.i=i;B.last='';B.n=0;B.title='';B.steps=[];B.t0=g.t;return !!g.mis};
 window.botTick=()=>{const D_=DBG,P=g.player,M=g.mis;if(!M)return{done:1,ok:g.prog>B.i,title:(B.title||'')+' ['+['over:'+g.over,'jail:'+!!g.jail,'dead:'+P.dead,'mate:'+g.mate.dead,'surr:'+g.surr,'notes:'+[...document.querySelectorAll('#notes>*,.note')].map(e=>e.innerText).slice(-3).join(' / ')].join(' ')+']'};
  const s=M.s;if(s.say){M.tt=1e9;st(2);return{say:1}}
  const o=String(s.o||'');if(o!==B.last){B.steps.push(o);B.last=o;B.n=0}B.n=(B.n||0)+1;
  if(g.wanted)g.wanted=0;if(g.over){return{done:1,ok:0,title:'OYUN BİTTİ: '+g.over}}
  for(const q of g.peds)if(!q.dead&&q!==P&&q!==g.mate&&(q.k==='gang'||q.k==='guard'||q.foe===P)&&Math.hypot(q.pos.x-P.pos.x,q.pos.z-P.pos.z)<90)try{q.hurt(999,P)}catch(e){}
  const d=g.dest;let dd=null;if(d&&d.x!==undefined){dd=Math.hypot(d.x-P.pos.x,d.z-P.pos.z);const OF=[[.7,.5],[-1,0],[0,-1.2],[1.2,0],[0,1.2],[-2,-2],[2,2],[0,-3],[0,3],[3,0],[-3,0],[0,-5],[0,5],[5,0],[-5,0]],of=OF[Math.floor(B.n/4)%OF.length];if(dd>1.2||B.n>6){const c=P.car;if(c&&P.seat===0){c.pos.x=d.x+of[0];c.pos.z=d.z+of[1];if(d.y!==undefined)c.pos.y=d.y+1;c.speed=0;c.fwd=0}else{if(c)P.exit(true);P.pos.x=d.x+of[0];P.pos.z=d.z+of[1];P.pos.y=d.y!==undefined?d.y+.2:-999}
    const m=g.mate;if(m&&!m.dead&&!m.car&&Math.hypot(m.pos.x-P.pos.x,m.pos.z-P.pos.z)>12){m.pos.x=P.pos.x+1.5;m.pos.z=P.pos.z+1;m.pos.y=P.pos.y}}}
  try{if(/çal|bin\b|arabay|araca/i.test(o)&&!P.car&&d){let best=null,bd=40;for(const c of g.cars){if(c.dead)continue;const D=Math.hypot(c.pos.x-d.x,c.pos.z-d.z);if(D<bd){bd=D;best=c}}if(best){const q=best.local(-1.7,0,0);P.pos.set(q.x,best.pos.y,q.z);st(2);D_.enterCar(best);st(60)}}
   if(/uçur|patlat|imha/i.test(o))for(const e of M.ents)if(e.seats&&!e.dead&&e.explode){e.explode();st(10)}
   if(s.cams){if(!P.guns[1])P.give(1,200);P.equip(1);for(const cm of s.cams)if(!cm.dead){P.pos.x=cm.x+3;P.pos.z=cm.z+3;P.pos.y=-999;st(4);for(let k=0;k<8&&!cm.dead;k++){const e=P.eye(),v=D_.V3(cm.x-e.x,(cm.y??e.y+3)-e.y,cm.z-e.z).normalize();P.cd=0;P.fire(v,e);st(8)}}}
   if(/silah doğrult|veznedar/i.test(o)){if(!P.guns[1])P.give(1,200);P.equip(1);const cl=g.peds.filter(q=>q.bank&&!q.dead).sort((a,b)=>a.pos.distanceTo(P.pos)-b.pos.distanceTo(P.pos))[0];if(cl){const dx=cl.pos.x-P.pos.x,dz=cl.pos.z-P.pos.z;if(Math.hypot(dx,dz)>5){P.pos.x=cl.pos.x;P.pos.z=cl.pos.z+3.5;P.pos.y=cl.pos.y}D_.cam.yaw=Math.atan2(cl.pos.x-P.pos.x,cl.pos.z-P.pos.z);D_.cam.pitch=-.05;D_.MS.r=1;st(40);for(let k=0;k<6&&!g.robbed;k++){P.pos.x=cl.pos.x+(cl.pos.x-P.pos.x>0?-1.6:1.6)*0+Math.sin(k)*1.6;P.pos.z=cl.pos.z+Math.cos(k)*1.6;D_.cam.yaw=Math.atan2(cl.pos.x-P.pos.x,cl.pos.z-P.pos.z);st(25)}D_.MS.r=0}}
   if(/topla|bul ve al|al \(E\)|\(E\)/i.test(o)&&B.n>3&&EK._z)for(const I of EK._z.bn())for(const l of I.loot||[]){if(!l.m||!l.m.parent)continue;const q=l.m.getWorldPosition(D_.V3());if(Math.hypot(q.x-P.pos.x,q.z-P.pos.z)>45)continue;P.pos.set(q.x+.5,I.b.y+.05,q.z+.4);st(4);if(g.ctx){try{g.ctx[1]()}catch(e){}}st(6)}
  }catch(e){B.log.push('BOT HATA '+o+': '+e.message)}
  try{if(/topla|bul ve al|\(E\)/i.test(o)&&B.n>2&&EK._z){let L=null,bd=60,LI=null;for(const I of EK._z.bn()){if(I.b.apt)continue;for(const l of I.loot||[]){const D=Math.hypot(l.x-P.pos.x,l.z-P.pos.z);if(D<bd){bd=D;L=l;LI=I}}}if(L){const OF2=[[.35,.3],[-.5,0],[0,-.6],[.6,0],[0,.6],[-.8,-.8],[.8,.8]],o2=OF2[Math.floor(B.n/3)%OF2.length];P.pos.set(L.x+o2[0],LI.b.y+.05,L.z+o2[1]);st(3);return{o,stuck:B.n,dd:0,ctx:'loot:'+String(g.pr||'').replace(/<[^>]+>/g,''),py:+(P.pos.y-LI.b.y).toFixed(1),inb:!!EK._z.an(P.pos)}}}}catch(e){B.log.push('LOOT '+e.message)}
  st(6);let ctx=null;ctx=g.ctx?g.ctx[0]:g.pr?String(g.pr).replace(/<[^>]+>/g,''):null;
  let LD=null,LN=0;try{for(const I of EK._z.bn())for(const l of I.loot||[]){LN++;const D=Math.hypot(l.x-P.pos.x,l.z-P.pos.z);if(LD===null||D<LD)LD=+D.toFixed(1)}}catch(e){}return{o,ln:LN,ld:LD,py:+P.pos.y.toFixed(1),inb:!!EK._z.an(P.pos),stuck:B.n,dd:dd===null?null:+dd.toFixed(1),ctx,car:P.car?.type||null,bar:g.bar?1:0}};
 window.botAbort=()=>{try{D.endM(false,'bot')}catch(e){}st(5)}});
const res=[];
for(let i=from;i<=to;i++){const name=await p.evaluate(i=>DBG.MIS[i]?.n,i);if(!name)break;const e0=errs.length;let r={i,name,ok:false},started=await p.evaluate(i=>botStart(i),i);
 if(!started){r.note='BAŞLAMADI';res.push(r);continue}let last=null,t0=Date.now();
 while(Date.now()-t0<170000){const k=await p.evaluate(()=>botTick());if(!k.done&&!k.say){await p.keyboard.press('KeyE');await p.waitForTimeout(30);await p.evaluate(()=>st(14))}if(k.done){r.ok=!!k.ok;r.title=k.title;break}if(!k.say)last=k;if(k.stuck>110){r.note='TAKILDI';break}}
 if(!r.ok&&!r.note&&!r.title)r.note='SÜRE DOLDU';r.last=last;r.steps=await p.evaluate(()=>B.steps);r.sec=Math.round((Date.now()-t0)/1000);r.errs=errs.slice(e0,e0+4);r.log=await p.evaluate(()=>B.log.splice(0));
 if(!r.ok)await p.evaluate(()=>botAbort());res.push(r);console.log(JSON.stringify({i:r.i,name:r.name,ok:r.ok,note:r.note,title:r.title,sec:r.sec,last:r.last,nsteps:r.steps.length,lastStep:r.steps[r.steps.length-1],errs:r.errs,log:r.log}));fs.writeFileSync(OUT,JSON.stringify(res,null,1))}
await b.close()})().catch(e=>{console.log('BOT ÇÖKTÜ',e.message);process.exit(1)});
