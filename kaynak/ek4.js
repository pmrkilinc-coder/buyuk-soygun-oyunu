// ek4.js — telefon, kelepçeli tutuklama + koğuş, karakol, konuşma sesi, siper
(()=>{
const ang=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),G=EK._g,dP=o=>ut(o.car?o.car.pos:o.pos,d.player.car?d.player.car.pos:d.player.pos);
// ===== ortak arayüz =====
const css=document.createElement("style");css.textContent=`#ekp{position:fixed;inset:0;z-index:70;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.4);font-family:system-ui,sans-serif}
#ekp .ph{width:min(310px,86vw);max-height:92vh;overflow:auto;background:#10161c;border:3px solid #2b3540;border-radius:26px;padding:14px 12px 12px;color:#f4efe4;box-shadow:0 12px 40px #000a}
#ekp h3{margin:0 0 2px;font-size:17px;text-align:center}#ekp p{margin:0 0 10px;font-size:12px;opacity:.75;text-align:center}
#ekp button{display:block;width:100%;margin:6px 0;padding:9px 12px;border-radius:12px;border:1px solid #33414e;background:#1b2530;color:#f4efe4;font-size:15px;font-weight:700;text-align:left;cursor:pointer}
#ekp button small{display:block;font-weight:500;font-size:11.5px;opacity:.7;margin-top:2px}#ekp button.x{text-align:center;background:#3a1d1d;border-color:#5a2a2a}
#ekf{position:fixed;inset:0;z-index:65;background:#000;opacity:0;pointer-events:none;transition:opacity .6s}
#ekb{position:fixed;left:50%;bottom:24%;transform:translateX(-50%);z-index:40;width:220px;display:none;font:700 12px system-ui,sans-serif;color:#fff;text-align:center;text-shadow:0 1px 2px #000}
#ekb i{display:block;height:8px;margin-top:4px;background:#0008;border-radius:5px;overflow:hidden}#ekb b{display:block;height:100%;background:#ffd23c;width:0}`;
document.head.appendChild(css);
const mk=id=>{let e=document.createElement("div");e.id=id;document.body.appendChild(e);return e};
const popE=mk("ekp"),fdv=mk("ekf"),bar=mk("ekb");bar.innerHTML="<span></span><i><b></b></i>";
let rows_=null;
const pick=i=>{let r=rows_;EK.popX();i>=0&&r&&r[i]&&r[i][2]&&r[i][2]()};
EK.pop=(title,sub,rows)=>{rows_=rows;popE.innerHTML=`<div class="ph"><h3>${title}</h3><p>${sub||""}</p>${rows.map((r,i)=>`<button data-i="${i}">${i+1}. ${r[0]}${r[1]?`<small>${r[1]}</small>`:""}</button>`).join("")}<button class="x" data-i="-1">Kapat</button></div>`;
 popE.style.display="flex";d.popOn=1;try{document.exitPointerLock?.()}catch(e){}it.l=it.r=0;popE.querySelectorAll("button").forEach(b=>b.onclick=e=>{e.stopPropagation();pick(+b.dataset.i)})};
EK.popX=()=>{popE.style.display="none";d.popOn=0;rows_=null;it.l=it.r=0};
for(let ev of["mousedown","mouseup","pointerdown","pointerup","touchstart","touchend","touchmove","click"])popE.addEventListener(ev,e=>e.stopPropagation());
EK.fade=on=>fdv.style.opacity=on?1:0;
EK.pbar=(label,v)=>{if(v==null){bar.style.display="none";return}bar.style.display="block";bar.firstChild.textContent=label;bar.querySelector("b").style.width=w0(v,0,1)*100+"%"};
const JKEYS=["KeyW","KeyA","KeyS","KeyD","KeyE","ShiftLeft","KeyP","Escape","KeyM","KeyN","KeyC","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];
addEventListener("keydown",e=>{if(d.popOn){e.stopImmediatePropagation();if(e.code==="Escape"||e.code==="KeyY")EK.popX();else if(/^Digit[1-9]$/.test(e.code))pick(+e.code[5]-1);return}
 if(d.jail){if(d.jail.ph<3?!["KeyP","Escape"].includes(e.code):!JKEYS.includes(e.code))e.stopImmediatePropagation();return}
 if(e.code==="KeyY"&&d.on&&!Fe&&!e.repeat){e.stopImmediatePropagation();EK.phone()}},!0);
// ===== konuşma sesi =====
d.voice=localStorage.bs_v===void 0?1:+localStorage.bs_v;
const SS=window.speechSynthesis;let VV=null,lastS=0;
const loadV=()=>{try{VV=SS.getVoices().filter(v=>/^tr/i.test(v.lang))}catch(e){VV=[]}};
if(SS){loadV();try{SS.addEventListener("voiceschanged",loadV)}catch(e){}}
EK.say=(p,t)=>{if(!d.voice||!SS||!d.on||!t||Fe)return;let now=performance.now(),D=p.pos&&d.player&&p!==d.player?dP(p):0;if(D>24||now-lastS<650)return;if(!VV||!VV.length){loadV();if(!VV.length)return}
 try{if(SS.speaking||SS.pending){if(D>7)return;SS.cancel()}let u=new SpeechSynthesisUtterance(String(t).replace(/<[^>]+>/g," ").replace(/[^\p{L}\p{N}\s.,!?'’:-]/gu," "));u.lang="tr-TR";
  p.vp??=Math.random();let f=!!p.a?.f,pk=VV.find(x=>f?/emel|yelda|seda|filiz|female|kad/i.test(x.name):/ahmet|cem|tolga|erkek|(^|[^e])male/i.test(x.name))||VV[0];{let G=VV.filter(x=>(f?/emel|yelda|seda|filiz|female|kad/i:/ahmet|cem|tolga|erkek|(^|[^e])male/i).test(x.name)),B=(G.length?G:VV).find(x=>/premium|enhanced|natural|neural|geli[sş]mi[sş]|online/i.test(x.name));B&&(pk=B)}u.voice=pk;u.pitch=f?1.05+p.vp*.18:.82+p.vp*.2;u.rate=.98+p.vp*.1;u.volume=w0(1.05-D/24,.15,1);SS.speak(u);lastS=now}catch(e){}};
const LINE={vp:.45,a:{}},tell=(n,t,s=3.2)=>{d.sub&&d.sub(n,t,s);EK.say(LINE,t)};
const CH=["Bugün hava ne güzel.","Kiralar yine uçmuş, duydun mu?","Akşam maç var, kaçırma.","Otobüs yine gecikti.","Şu trafiğe bak ya.","Alo? Evet, yoldayım, geliyorum.","Bir çay içsek mi?","Geçen gün burada soygun olmuş diyorlar.","Dikkat et, buralar tekin değil.","Ekmek on lira olmuş, inanılır gibi değil.","Hafta sonu denize gidelim.","Polisler yine her yerde.","Kolay gelsin.","Pardon, geçebilir miyim?"];
// ===== telefon =====
let fake=0;
const tgt=()=>{let ps=d.player.pos,m=G.mug,c=d.peds.filter(o=>!o.dead&&!o.gone&&!o.car&&!o.surr&&o.k!=="hero"&&o.k!=="cop"&&ut(o.pos,ps)<80&&(o.k==="gang"&&o.st==="fight"||o.tf||m&&m.m===o||(o.k==="civ"||o.k==="clerk")&&o.st==="fight"));return c.sort((a,b)=>ut(a.pos,ps)-ut(b.pos,ps))[0]};
const flee=(s,dt)=>{s.fT=(s.fT||0)+dt;let c=d.peds.find(o=>o.k==="cop"&&!o.dead&&!o.car&&ut(o.pos,s.pos)<40)||d.player;s.move(dt,5,ang(c.pos,s.pos)+(s.blk3||0));s.ck3=(s.ck3||0)+dt;if(s.ck3>.7){s.blk3=Math.hypot(s.pos.x-(s.ox3||0),s.pos.z-(s.oz3||0))<.7?Lt([1.3,-1.3]):0;s.ck3=0;s.ox3=s.pos.x;s.oz3=s.pos.z}if(s.fT>13&&dP(s)>30){s.keep=!1;s.remove()}};
EK.raid=T=>{if(T.raid||T.hot)return 0;let men=T.men.filter(m=>!m.dead&&!m.gone&&!m.surr);if(!men.length)return 0;T.raid=1;T.rt=0;let cs=[];
 men.forEach((m,i)=>{let r=Math.random();if(i<3){let c=G.callCops(m,1,!0)[0];c&&cs.push(c)}
  if(r<.45||!cs.length&&r<.6)G.giveUp(m,i?null:"Tamam abi, tamam! Teslimim!");
  else if(r<.75||!cs.length){m.task=flee;m.fT=0;m.anim=null;m.a.pose=null;i||m.say("Aynasızlar! Dağılın!")}
  else{m.k="gang";m.st="fight";m.foe=cs[cs.length-1];m.task=null;m.anim=null;m.equip(m.wp);m.say("Yaklaşmayın lan!")}});
 dP({pos:T})<120&&d.note("Polis serserilere baskın yapıyor");return 1};
const call155=()=>{let P=d.player;if(d.wanted)return tell("155 Polis","Sizi zaten arıyoruz. Olduğunuz yerde kalın!");tell("155 Polis","İhbarınız alındı. Ekip yönlendiriliyor.");J0.ui();
 s4(4.5,()=>{if(d.wanted||d.jail||d.over)return;let tg=tgt();if(tg){fake=0;if(tg.tf&&!tg.tf.hot)EK.raid(tg.tf)||G.callCops(tg,2,!0);else G.callCops(tg,3,!0);return}
  let at={x:P.pos.x,z:P.pos.z},q=bl(at.x,at.z,30,60);if(!q)return d.note("Ekip ulaşamadı");fake++;
  for(let k=0;k<2;k++){let c=new Ue(k?"Police_Male_02":"Police_Male_01",q[2]+k*1.5,q[4]+k,{k:"cop",hp:90,wp:1,acc:.34});c.name="Polis";c.kT=0;c.task=(s,dt)=>{let D=ut(s.pos,at);s.kT+=dt;if(D>4&&s.kT<25)s.move(dt,4.6,ang(s.pos,at));else{s.sp=0;if(!s.kS){s.kS=1;k||s.say(fake>1?"Asılsız ihbar! Cezası yazıldı.":"İhbar için geldik. Şüpheli yok gibi.");if(!k&&fake>1){cn(-Math.min(d.money,250));d.note("Asılsız ihbar cezası: ₺250")}}if(s.kT>D+14)s.task=null}}}})};
const call112=()=>{let P=d.player;if(P.hp>=P.mh)return tell("112 Acil","Durumunuz iyi görünüyor. Hattı meşgul etmeyin.");if(d.wanted>1)return tell("112 Acil","Bölge güvenli değil, ekip gönderemiyoruz.");tell("112 Acil","Sağlık ekibi yola çıktı, yerinizde kalın.");
 s4(3,()=>{if(d.jail||d.over)return;let a=t0(6.28),q=null;for(let k=0;k<12&&!q;k++){a+=.6;let c={x:P.pos.x+Math.sin(a)*13,z:P.pos.z+Math.cos(a)*13};h2({...c},.4,Mt(c.x,c.z,P.pos.y+1),1.7)||(q=c)}q||(q={x:P.pos.x+2,z:P.pos.z+2});
  let m=new Ue("Female_Adult_15",q.x,q.z,{k:"npc",hp:80});m.keep=!0;m.name="Sağlık görevlisi";m.hT=0;m.wT=0;m.task=(s,dt)=>{let P=d.player,D=ut(s.pos,P.pos);if(s.done){s.dT+=dt;s.move(dt,2.6,ang(P.pos,s.pos));if(s.dT>9){s.keep=!1;s.remove()}return}s.wT+=dt;
   if(D>1.8&&!P.car&&s.wT<40)s.move(dt,5.2,ang(s.pos,P.pos));else{s.sp=0;s.a.pose="work";s.hT+=dt;if(s.hT>2.2){let c=Math.min(d.money,350);D<4&&(cn(-c),P.hp=P.mh,d.note(`İyileştirildin · ₺${c}`),J0.ok(),s.say("Geçmiş olsun. Kendine dikkat et."));s.a.pose=null;s.done=1;s.dT=0}}}})};
const callMate=()=>{let P=d.player,m=d.mate;if(!m||m.dead)return d.note("Ortağına ulaşılamıyor");if(m.car&&m.car===P.car||!m.car&&ut(m.pos,P.pos)<8)return tell(m.name,"Yanındayım zaten.");tell(m.name,"Tamam, geliyorum!");
 s4(3,()=>{if(m.dead||d.jail||d.over)return;m.car&&m.exit(!0);let b=P.car?P.car.pos:P.pos,q=null;for(let k=0;k<10&&!q;k++){let a=K0.yaw+Math.PI+t0(-1,1),c={x:b.x+Math.sin(a)*(4+k*.4),z:b.z+Math.cos(a)*(4+k*.4)};h2({...c},.4,Mt(c.x,c.z,b.y+1),1.7)||(q=c)}q||(q={x:b.x+1,z:b.z+1});m.pos.set(q.x,Mt(q.x,q.z,b.y+1),q.z);m.vy=0;d.note(`${m.name} yanına geldi`)})};
const callLaw=()=>{if(!d.wanted)return tell("Avukat","Şu an temizsin. Başını belaya sokma.");if(d.wanted>3)return tell("Avukat","Bu kadarını ben bile kapatamam. Önce ortadan kaybol.");let c=d.wanted*2500;if(d.money<c)return tell("Avukat",`Ücretim ₺${c.toLocaleString("tr-TR")}. Paran çıkışmıyor.`);cn(-c);f3();tell("Avukat","Hallettim, dosyan kapandı.");J0.ok()};
EK.phone=()=>{let P=d.player;if(!d.on||d.over||!P||P.dead||d.jail)return;if(d.popOn)return EK.popX();let hh=String(Math.floor(d.time)).padStart(2,"0"),mm=String(Math.floor(d.time%1*60)).padStart(2,"0");
 EK.pop("📱 Telefon",`${hh}:${mm} · ${d.day}. gün`,[["155 Polis","Serseri, kapkaççı ya da silahlı saldırganı ihbar et",call155],["112 Acil","Sağlık görevlisi gelip iyileştirir · ₺350",call112],["Taksi","Bulunduğun yere taksi çağır",()=>{P.car?d.note("Araçtayken taksi çağıramazsın"):Jf()}],[d.mate?.name||"Ortağın","Ortağını yanına çağır",callMate],["Avukat",d.wanted?`Aranmanı kapattır · ₺${(d.wanted*2500).toLocaleString("tr-TR")}`:"Aranınca dosyanı kapattırır",callLaw],...(EK.telX?EK.telX():[])])};
// ===== siper =====
EK.dmg=(p,t,by)=>p.cvr>0&&by&&by!==p?t*(p===d.player?.35:.5):t;
let cvT=0,cvN=0;
const cover=dt=>{let P=d.player;if((cvT-=dt)<0){cvT=.2;let c=0;if(P.crouch&&!P.car&&!P.dead&&!P.aiming){for(let k=0;k<8&&!c;k++){let a=k*.785;h2({x:P.pos.x+Math.sin(a)*.8,z:P.pos.z+Math.cos(a)*.8},.22,P.pos.y,1)&&(c=1)}c||d.cars.some(v=>!v.dead&&ut(v.pos,P.pos)<v.T.L/2+1)&&(c=1)}
  if(c&&!P.cvr&&d.t-cvN>25){cvN=d.t;d.note("Siperdesin: aldığın hasar azalır")}P.cvr=c;
  for(let o of d.peds){if(o.k!=="gang"||o.car||o.dead)continue;if(o.st!=="fight"){if(o.cvr){o.cvr=0;o.crouch=!1}continue}o.cvC=(o.cvC??t0(1,4))-.2;if(o.cvC<0){if(o.cvr){o.cvr=0;o.crouch=!1;o.cvC=t0(2.5,5)}else if(o.hp<o.mh*.85||Math.random()<.4){o.cvr=1;o.crouch=!0;o.cvC=t0(1,2.2)}else o.cvC=t0(1,3)}}}};
// ===== araçta bacak =====
EK.legs=(p,f)=>{let c=p.car,h=!f&&!!(c&&!c.T.bike&&!c.T.fly&&c.T.sh!=="tank");if(p.lh===h)return;p.lh=h;for(let n of["L_Thigh","R_Thigh"]){let b=p.a.b?.[Ze[n]];b&&b.scale.setScalar(h?.001:1)}};
// ===== koğuş =====
const JY=700;let JX=0,JZ=0,JG=null,jdoor=null,jds=null,jhole=null;
const jbuild=()=>{if(JG)return;let best=null;for(let x=-1900;x<=1500&&!best;x+=60)for(let z=-1100;z<=1000;z+=60)if([[0,0],[40,0],[-40,0],[0,40],[0,-40]].every(([a,b])=>c2(x+a,z+b)<-3)){best=[x,z];break}
 best||(best=[-1900,-1100]);[JX,JZ]=best;let g=new ht,dg=new ht,hg=new ht,W=[.3,.29,.26],F=[.13,.13,.14],S=[.1,.105,.12];
 const B=(x0,y0,z0,x1,y1,z1,c,sol,gg=g)=>{gg.box(JX+x0,JY+y0,JZ+z0,JX+x1,JY+y1,JZ+z1,c,1,!0);return sol?de({x0:JX+x0,x1:JX+x1,z0:JZ+z0,z1:JZ+z1,y0:JY+y0-.5,y1:JY+y1}):null};
 B(-5.2,-.3,-3.7,8.2,0,6.7,F);B(-5.2,3,-3.7,8.2,3.2,6.7,[.34,.34,.33]);
 B(-5.2,0,-3.7,8.2,3,-3.5,W,1);B(-5.2,0,-3.5,-5,3,6.5,W,1);B(-5.2,0,6.5,8.2,3,6.7,W,1);B(8,0,-3.5,8.2,3,6.5,W,1);B(5,0,-3.5,8,3,3.5,[.24,.235,.22],1);
 for(let x=-4.92;x<5;x+=.17)(x<2.6||x>3.8)&&g.box(JX+x-.018,JY,JZ+3.48,JX+x+.018,JY+3,JZ+3.52,S);
 B(-5,2.05,3.46,5,2.13,3.54,S);B(-5,.0,3.46,2.6,.07,3.54,S);B(-5,0,3.4,2.6,3,3.6,S,1,{box(){}});B(3.8,0,3.4,5,3,3.6,S,1,{box(){}});
 for(let x=2.66;x<3.8;x+=.17)dg.box(JX+x-.018,JY,JZ+3.48,JX+x+.018,JY+2.05,JZ+3.52,S);dg.box(JX+2.6,JY+.9,JZ+3.47,JX+3.8,JY+1,JZ+3.53,S);
 for(let x0 of[-4.7,-1,2.7]){B(x0,.32,-3.42,x0+2,.5,-2.5,[.28,.34,.25],1);B(x0,1.5,-3.42,x0+2,1.66,-2.5,[.28,.34,.25]);for(let a of[0,1.92])for(let b of[-3.42,-2.58])B(x0+a,0,b,x0+a+.08,1.9,b+.08,S);B(x0+.05,.5,-3.38,x0+.55,.6,-2.9,[.5,.5,.47]);B(x0+.05,1.66,-3.38,x0+.55,1.76,-2.9,[.5,.5,.47])}
 B(-.6,.7,.5,.6,.76,1.5,[.4,.28,.16]);B(-.5,0,.6,.5,.7,1.4,[.3,.2,.12],1);for(let z of[.1,1.9])B(-.2,0,z-.2,.2,.45,z+.2,[.3,.2,.12],1);
 B(4.3,0,2.5,4.9,.42,3.1,[.55,.55,.54],1);B(4.5,.8,-.3,4.98,.95,.3,[.55,.55,.54]);B(-.9,2.05,-3.5,.9,2.7,-3.47,[.55,.75,.95]);for(let x=-.8;x<.9;x+=.27)B(x,2.05,-3.47,x+.03,2.7,-3.45,S);
 B(7.97,0,4.4,8,2.2,5.6,[.3,.2,.13]);B(-4.99,.05,-1.7,-4.97,1,-.7,[.45,.42,.38]);B(-1.2,2.94,-.2,1.2,3,.2,[1,1,.92]);B(.5,2.94,4.8,3,3,5.2,[1,1,.92]);
 hg.box(JX-4.985,JY+.05,JZ-1.6,JX-4.96,JY+.85,JZ-.8,[.02,.02,.02]);
 let mat=st({vertexColors:!0,roughness:.92});JG=new ie;let m=new L0(g.geo(),mat);m.receiveShadow=!1;JG.add(m);jdoor=new L0(dg.geo(),mat);JG.add(jdoor);jhole=new L0(hg.geo(),new Nt({color:0}));jhole.visible=!1;JG.add(jhole);
 for(let[x,z]of[[0,0],[1.8,5]]){let l=new p1(16773580,7,12,1.7);l.position.set(JX+x,JY+2.7,JZ+z);JG.add(l)}
 jds=de({x0:JX+2.6,x1:JX+3.8,z0:JZ+3.4,z1:JZ+3.6,y0:JY-.5,y1:JY+3});JG.visible=!1;N0.add(JG)};
EK.gy=(x,z,e)=>{if(d.jail&&d.jail.ph>=3&&e>JY-3&&Math.abs(x-JX-1.5)<7&&Math.abs(z-JZ-1.5)<5.5)return JY};
const INM=[["Kaşık Selim","Male_Adult_10",-3.7,-1.6,"m_idle_breathe_01"],["Deli Cemal","Male_Adult_05",1.6,2.2,"m_gestic_talk_angry_01"],["Hoca Rıza","Male_Adult_14",-2.6,1.4,"m_gestic_talk_relaxed_01"]];
const jl=(x,z)=>({x:JX+x,z:JZ+z});
const kDoor=b=>{let o=[[0,1],[1,0],[0,-1],[-1,0]][b.f];return{x:b.door.x+o[0]*3.4,z:b.door.z+o[1]*3.4,h:Math.atan2(o[0],o[1])}};
const plan=()=>{let J=d.jail;d.note(`Kaçış planı — kaşık ${J.spoon?"✓":"✗"} · güzergâh ${J.map?"✓":"✗"} · oyalama ${J.cem?"✓":"✗"}`)};
const talk=k=>()=>{let J=d.jail,m=J.men[k],n=INM[k][0],sy=t=>{d.sub(n,t,4.5);EK.say(m,t)};
 if(k===0){if(!J.spoon){J.spoon=1;sy("Yeni misin? Al şu kaşığı. Sol duvarın sıvası çürük. Gardiyan bakmazken kaz, görürse yanarsın.");plan()}else sy("Gardiyan koridorun öbür ucundayken kaz. Adım sesini dinle.")}
 else if(k===1){if(!J.cem){J.cem=1;sy("Kaçacak mısın? Ben kavga çıkarırım, gardiyan bana bakar. İşaret ver yeter.");plan()}else if(J.disCd>0)sy("Biraz bekle, gardiyan daha yeni sakinleşti.");else{J.dis=16;J.disCd=45;sy("Hey gardiyan! Bu adam ekmeğimi çaldı! Gel buraya!");d.note("Cemal gardiyanı oyalıyor: 16 saniyen var")}}
 else{if(!J.map){J.map=1;sy("Tünel eski kanala çıkar oğlum. Duvarın dibinden sola doğru kaz, yarı yolda borulara rastlarsın.");plan()}else sy("Dışarı çıkınca koşma, yürü. Koşan adam dikkat çeker.")}};
const jend=()=>{let J=d.jail;if(!J)return;for(let m of[...(J.men||[]),J.grd])m&&!m.gone&&(m.keep=!1,m.remove());JG&&(JG.visible=!1);EK.pbar(null);d.cheats.nocop=J.nc;d.hold=J.hd;d.jail=null};
const out=(q,h)=>{let P=d.player,m=d.mate;P.pos.set(q.x,Mt(q.x,q.z),q.z);P.vy=0;P.h=h??0;K0.yaw=P.h;P.a.pose=null;P.busy=0;P.crouch=!1;if(m&&!m.dead){m.car&&m.exit(!0);m.pos.set(q.x+1.4,Mt(q.x+1.4,q.z+.6),q.z+.6);m.vy=0}};
const book=(n,src)=>d.sicil.unshift({n,c:(d.jail.kb.c?.n||"").split(" —")[0],t:`${d.day}. gün`,src,lv:3});
const release=br=>{let J=d.jail,P=d.player;if(J.lock)return;J.lock=1;EK.fade(1);setTimeout(()=>{let c=br?J.bribe:Math.min(d.money,J.fine);cn(-c);if(br||J.soft){for(let k in J.guns)P.guns[k]=J.guns[k]}else d.emanet=J.guns;
  if(!br){d.day+=J.days;d.time=9;book("Tutuklama ve hapis","Karakol kaydı")}let q=kDoor(J.kb);jend();out(q,q.h);d.inv=3;EK.fade(0);d.note(br?"Rüşvet işe yaradı: kayıt tutulmadı, silahların geri verildi":J.soft?`${J.days} gün yattın, ₺${c} ceza ödedin. Teslim olduğun için silahların sende`:`${J.days} gün yattın, ₺${c} ceza ödedin. Silahların emanette (karakol)`)},750)};
const escape=()=>{let J=d.jail,P=d.player;if(J.lock)return;J.lock=1;EK.fade(1);setTimeout(()=>{d.emanet=J.guns;book("Firar","Cezaevi kaydı");let kb=J.kb,q=bl(kb.door.x,kb.door.z,70,130),at=q?{x:q[2]+3.6,z:q[4]+3.6}:kDoor(kb);jend();out(at,t0(6.28));d.inv=2;EK.fade(0);
  d.title&&d.title("FİRAR","Polis peşinde — izini kaybettir");zn(2,P.pos);d.wSeen=!1;d.wT=0;d.note("Tünelden çıktın! Silahların karakol emanetinde kaldı")},750)};
const cell=()=>{let J=d.jail,P=d.player;jbuild();JG.visible=!0;jhole.visible=!1;P.car&&P.exit(!0);if(J.car){J.car.script=null;if(J.car.jn){for(let s of J.car.seats)s&&s.k!=="hero"&&(s.keep=!1,s.remove());J.car.keep=!1;J.car.remove()}else J.car.keep=!1}if(J.cop&&!J.cop.gone){J.cop.task=null;J.cop.keep=!1;J.cop.a.pose=null;J.cop.jw&&J.cop.equip(J.cop.jw)}
 J.guns={};for(let k in P.guns)+k&&(J.guns[k]=P.guns[k],delete P.guns[k]);P.equip(0);J.ph=3;J.t=0;P.pos.set(JX+.2,JY,JZ-1.2);P.vy=0;P.h=0;K0.yaw=0;P.a.pose=null;P.busy=0;P.hp=Math.max(P.hp,P.mh*.6);
 J.men=INM.map(([n,md,x,z,an],i)=>{let m=new Ue(md,JX+x,JZ+z,{k:"npc",y:JY,hp:999});m.keep=!0;m.name=n;m.h=ang(m.pos,jl(0,.5));m.anim=an;m.task=(s,dt)=>{s.sp=0;if(i===1&&J.dis>0){let q=jl(1.5,2.9);ut(s.pos,q)>.4?s.move(dt,2.6,ang(s.pos,q)):(s.h=0,s.a.play("m_gestic_talk_angry_01"))}else s.a.play(s.anim)};return m});
 let g=J.grd=new Ue("Police_Male_02",JX-3,JZ+5,{k:"npc",y:JY,hp:999});g.keep=!0;g.name="Gardiyan";g.dir=1;g.task=(s,dt)=>{if(J.dis>0){let q=jl(1.6,4.3);ut(s.pos,q)>.5?s.move(dt,3,ang(s.pos,q)):(s.sp=0,s.h=Math.PI,s.a.play("m_gestic_talk_angry_01"));return}let tx=s.dir>0?7:-4.2;if(Math.abs(s.pos.x-JX-tx)<.4){s.wait=(s.wait||0)+dt;s.sp=0;s.a.play("m_idle_neutral_01");if(s.wait>2.2){s.wait=0;s.dir*=-1}}else s.move(dt,1.25,ang(s.pos,jl(tx,5)))};
 EK.fade(0);d.title&&d.title("KOĞUŞ",`${(J.kb.c?.n||"").split(" —")[0]} Karakolu · ${J.days} gün`);d.note("Ranzada cezanı yatabilir, gardiyana rüşvet verebilir ya da koğuştakilerle kaçış planı yapabilirsin")};
EK.bust=()=>{let P=d.player;if(d.jail)return!0;if(d.over||P.dead||P.swim||P.car?.T.fly||!P.car&&!P.gr||!hi.karakol?.length)return!1;
 let cop=d.peds.filter(o=>o.k==="cop"&&!o.dead&&!o.car&&!o.gone&&!o.stay).sort((a,b)=>dP(a)-dP(b))[0];if(!cop||dP(cop)>14)return!1;
 d.mis&&l4(!1,"Yakalandın");P.car&&P.exit(!0);let lv=Math.max(1,d.wanted),soft=!!d.surr,kb=hi.karakol.slice().sort((a,b)=>ut(a.door,P.pos)-ut(b.door,P.pos))[0];
 d.jail={ph:0,t:0,cop,lv,soft,kb,days:lv,fine:Math.round(soft?d.money*.05+250:d.money*.12+500),bribe:3e3+lv*1500,pr:0,dis:0,disCd:0,nc:d.cheats.nocop,hd:d.hold};
 d.surr=0;d.surrD=0;d.wanted=0;d.lost=0;d.cuff=0;d.cheats.nocop=!0;d.hold=!0;d.heli&&(d.heli.pilot?.remove(),d.heli.remove(),d.heli=null);
 for(let o of d.peds)o.k==="cop"&&o!==cop&&!o.stay&&!o.car&&(o.aiming=!1,o.a.pose=null);
 cop.keep=!0;cop.aiming=!1;cop.jw=cop.wp;cop.equip(0);cop.task=(s,dt)=>{let J=d.jail;if(!J||s.car)return;let P=d.player,q={x:P.pos.x-Math.sin(P.h)*.75,z:P.pos.z-Math.cos(P.h)*.75},D=ut(s.pos,q);if(D>.3)s.move(dt,Math.min(3.4,1+D*2),ang(s.pos,q));else s.sp=0;s.h+=w0(Ve(s.h,ang(s.pos,P.pos)),-dt*8,dt*8);s.a.pose="give";s.a.dir.set(Math.sin(s.h),-.35,Math.cos(s.h))};
 cop.name||="Polis";cop.say(soft?"Akıllıca. Ellerini arkana koy, kelepçeliyorum.":"Polis! Tutuklusun. Ellerini arkana koy!");P.aiming=!1;P.equip(0);P.crouch=!1;for(let k in Jt)Jt[k]=0;it.l=it.r=0;J0.ui();d.title&&d.title("TUTUKLANDIN","Karakola götürülüyorsun");return!0};
const jtick=dt=>{let J=d.jail,P=d.player;J.t+=dt;
 if(J.ph<3){P.busy=.3;P.a.pose="cuff";P.aiming=!1;d.wanted=0}
 if(J.ph===0){P.sp=0;if(J.t>2.6){let car=d.cars.filter(c=>!c.dead&&c.type==="polis"&&ut(c.pos,P.pos)<45&&Math.abs(c.speed)<3&&(!c.seats[0]||c.seats[0].k==="cop")&&!c.seats[2]).sort((a,b)=>ut(a.pos,P.pos)-ut(b.pos,P.pos))[0];
   if(!car){let r=r4({x:P.pos.x,z:P.pos.z});if(r&&r[0]){let a=r[0].pts[r[1]],b=r[0].pts[r[1]+1]||r[0].pts[r[1]-1],L=Math.hypot(b[0]-a[0],b[2]-a[2])||1,ux=(b[0]-a[0])/L,uz=(b[2]-a[2])/L;if(r[1]+1>=r[0].pts.length){ux=-ux;uz=-uz}let cx=a[0]-uz*3.6,cz=a[2]+ux*3.6;if(Math.hypot(cx-P.pos.x,cz-P.pos.z)<60){car=new ui("polis",cx,cz,Math.atan2(ux,uz));car.jn=1}}}
   if(car){car.keep=!0;car.siren=!1;car.path=[];J.car=car;J.ph=1;J.t=0;J.cop.say("Yürü bakalım, araca.")}else{EK.fade(1);J.ph=2.5;J.t=0}}}
 else if(J.ph===1){let c=J.car,sd=c.q.seat,q=c.local(sd[0]+c.T.W/2+.45,0,sd[2]-.9),D=ut(P.pos,q);c.brk=1;c.thr=0;if(D>.9&&J.t<11&&!c.dead)P.move(dt,3.1,ang(P.pos,q));
  else{P.enter(c,2)||P.enter(c,3);let dr=c.seats[0];if(!dr){J.cop.a.pose=null;J.cop.enter(c,0);J.cop.st="drive"}u3(c,J.kb.door.x,J.kb.door.z);c.script=(v,t)=>h3(v,t,15,{end:1,rush:1});J.ph=2;J.t=0;d.note("Karakola götürülüyorsun")}}
 else if(J.ph===2){let c=J.car;if(!P.car||c.dead||J.t>12||ut(c.pos,J.kb.door)<18||J.t>2&&c.path.length<1){EK.fade(1);J.ph=2.5;J.t=0}}
 else if(J.ph===2.5){J.t>.8&&cell()}
 else{let L={x:P.pos.x-JX,z:P.pos.z-JZ},nr=(x,z,r=1.5)=>Math.hypot(L.x-x,L.z-z)<r,g=J.grd,gx=g.pos.x-JX;J.dis=Math.max(0,J.dis-dt);J.disCd=Math.max(0,J.disCd-dt);J.cd=Math.max(0,(J.cd||0)-dt);
  if(P.pos.y<JY-4||Math.abs(L.x-1.5)>7.5||Math.abs(L.z-1.5)>6){P.pos.set(JX,JY,JZ);P.vy=0}
  let m=d.mate;if(m&&!m.dead){let q=kDoor(J.kb);m.car&&m.exit(!0);m.pos.set(q.x+1.5,Mt(q.x+1.5,q.z),q.z);m.sp=0;m.vy=0}
  if((J.ct=(J.ct??6)-dt)<0){J.ct=t0(9,16);let k=Math.floor(t0(4));k<3?J.men[k].say(Lt(["Bu yemekle adam mı doyar?","Avukatım yarın geliyor, çıkıyorum.","Dışarıda bir işim vardı, yarım kaldı.","Gardiyan bugün ters tarafından kalkmış.","Sen ne yaptın da düştün buraya?"])):J.dis>0||g.say(Lt(["Sessiz olun!","Herkes yerine!","Yatma saati yaklaşıyor."]))}
  if(J.dig){let seen=J.dis<=0&&gx<.6;P.a.pose="work";P.busy=.25;P.sp=0;P.h=-Math.PI/2;J.pr+=dt/(J.map?15:30);EK.pbar("Tünel kazılıyor",J.pr);d.ctx=["Kazmayı bırak",()=>{J.dig=0}];
   if(J.dis<=0&&gx<2.2&&g.dir<0&&!J.wn){J.wn=1;d.note("Gardiyan yaklaşıyor!")}gx>2.2&&(J.wn=0);
   if(seen){J.dig=0;J.pr=Math.max(0,J.pr-.3);J.days++;J.fine+=400;J.cd=4;g.say("Ne yapıyorsun orada?! Cezana bir gün eklendi!");d.note("Gardiyan gördü: tünelin bir kısmı kapatıldı");J0.bad();P.a.pose=null;EK.pbar(null)}
   else if(J.pr>=1){J.pr=1;J.dig=0;jhole.visible=!0;P.a.pose=null;EK.pbar(null);d.note("Tünel hazır!");J0.ok()}}
  else{J.pr>0&&J.pr<1?EK.pbar("Tünel",J.pr):EK.pbar(null);P.a.pose==="work"&&(P.a.pose=null);
   if(nr(-4.4,-1.2,1.5)){if(J.pr>=1)d.ctx=["Tünelden kaç",escape];else if(!J.spoon)d.ctx=["Duvarı yokla",()=>tell("","Sıva çürük ama çıplak elle kazılmaz. Bir alet lazım.")];else if(J.cd<=0)d.ctx=[J.map?"Kaşıkla kaz":"Kaşıkla kaz (yolu bilmeden yavaş)",()=>{J.dig=1}]}
   else{let k=-1,kd=1.7;J.men.forEach((o,i)=>{let D=ut(o.pos,P.pos);D<kd&&(kd=D,k=i)});if(k>=0)d.ctx=[k===1&&J.cem?"Cemal'e işaret ver":`${INM[k][0]} ile konuş`,talk(k)];
    else if(nr(0,-2.2,1.3))d.ctx=[`Cezanı yat (${J.days} gün · ₺${Math.min(d.money,J.fine).toLocaleString("tr-TR")})`,()=>release(0)];
    else if(L.z>2.3&&ut(g.pos,P.pos)<3.2&&J.dis<=0)d.ctx=[`Gardiyana rüşvet teklif et (₺${J.bribe.toLocaleString("tr-TR")})`,()=>{if(d.money<J.bribe)return g.say("Bu parayla mı? Geç yerine otur.");g.say("Hiçbir şey görmedim. Hadi çık.");release(1)}]}}}};
// ===== karakol =====
let kIn=null,kW=0;
const desk=(b,clerk)=>()=>{let c=b.c||_i(b.door.x,b.door.z,200),T=G.TURF.find(t=>t.c===c)||G.TURF.slice().sort((x,y)=>ut(x,b.door)-ut(y,b.door))[0],sc=d.sicil.length*800,sy=t=>clerk.say(t);
 EK.pop("Nöbetçi memur","“Kimsin? Ne istiyorsun?”",[["Şikâyetim var: sokak serserileri","Çete mahallesine baskın yapılır",()=>{if(!T||T.hot||T.raid||!T.men.some(m=>!m.dead&&!m.gone&&!m.surr))return sy("O mahalle şu an sakin. Başka?");sy("Not aldım. Ekip gönderiyoruz.");s4(2,()=>{EK.raid(T)&&(cn(300),d.note("İhbar ödülü: ₺300"))})}],
  ["Emanetteki silahlarımı istiyorum",d.emanet&&Object.keys(d.emanet).length?"Harç: ₺1.500":"Emanette silahın yok",()=>{let e=d.emanet;if(!e||!Object.keys(e).length)return sy("Emanette adına kayıtlı bir şey yok.");if(d.money<1500)return sy("Harç bin beş yüz lira. Paran yok.");cn(-1500);for(let k in e)d.player.guns[k]=e[k];d.emanet=null;sy("Al bakalım. Bir daha görmeyeyim.");J0.ok()}],
  ["Sicil kaydımı sildir",d.sicil.length?`${d.sicil.length} kayıt · ₺${sc.toLocaleString("tr-TR")}`:"Sicilin temiz",()=>{if(!d.sicil.length)return sy("Sicilin temiz görünüyor.");if(d.money<sc)return sy("O iş o kadar ucuz değil.");cn(-sc);d.sicil.length=0;sy("Dosyalar... kayboldu diyelim.");J0.ok()}],
  ...(EK.rusRows?EK.rusRows():[]),["Sadece bakıyordum","",()=>sy("O zaman oyalanma, işimiz var.")]])};
const ktick=dt=>{let P=d.player,n=P.car?null:an(P.pos);if(!n||n.b.type!=="karakol"){kIn=null;kW=0;return}let b=n.b,cl=b.pop?.find(o=>o.name==="Nöbetçi memur"&&!o.dead&&!o.gone);if(!cl||d.wanted)return;
 if(kIn!==b){kIn=b;kW=0;cl.h=ang(cl.pos,P.pos);cl.say(Lt(["Dur bakalım. Kimsin, ne işin var burada?","Kimsin? Kime baktın?","Buyur, kimsin? Derdin ne?"]));let o=b.pop.find(x=>x!==cl&&!x.dead);o&&s4(3.2,()=>{kIn===b&&!d.wanted&&(o.name||="Polis",o.say("Silahın varsa kılıfında kalsın."))})}
 if(P.wp>0&&P.aiming){kW+=dt;kW>.15&&!cl.wr&&(cl.wr=1,cl.say("Silahını indir! Hemen!"));if(kW>2.2){kW=0;cl.wr=0;Xe("Karakolda silah çekme",P.pos,2)}}else{kW=Math.max(0,kW-dt);kW||(cl.wr=0)}
 if(ut(P.pos,cl.pos)<3&&!n.loot?.some(l=>Math.hypot(l.x-P.pos.x,l.z-P.pos.z)<1.7))d.ctx=["Nöbetçi memurla konuş",desk(b,cl)]};
// ===== döngü =====
let chT=8,rdT=140;
const T6=EK.tick;EK.tick=dt=>{T6(dt);if(!d.on||!d.player)return;let P=d.player;
 if(d.jail){jtick(dt);return}
 if(P.pos.y>JY-60&&JG&&Math.abs(P.pos.x-JX)<12&&Math.abs(P.pos.z-JZ)<12&&!P.car){let q=kDoor(hi.karakol[0]);out(q,q.h)}
 cover(dt);ktick(dt);
 if((chT-=dt)<0){chT=t0(7,13);if(!d.wanted&&!P.car){let c=d.peds.filter(o=>o.k==="civ"&&!o.car&&!o.dead&&!o.cow&&!o.fled&&(o.st==="walk"||o.st==="idle")&&ut(o.pos,P.pos)<8);c.length&&Lt(c).say(Lt(CH))}}
 for(let T of G.TURF){if(T.raid){T.rt+=dt;if(T.rt>55||!T.men.some(m=>!m.dead&&!m.gone)){for(let m of T.men)m.keep=!1;T.men=[];T.raid=0;T.hot=0;T.cool=d.t+200}}}
 if((rdT-=dt)<0){rdT=t0(120,220);if(!d.wanted&&!d.mis){let T=G.TURF.find(t=>!t.hot&&!t.raid&&t.men.length>2&&ut(t,P.pos)<75);T&&EK.raid(T)}}};
EK.tb=()=>[];
EK._j={get J(){return d.jail},jbuild,get JX(){return JX},get JZ(){return JZ},JY,release,escape,talk};
})();
