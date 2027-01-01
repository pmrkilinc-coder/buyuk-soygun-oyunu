// ek14.js — bilgisayar uyarlaması: fare kilidi/serbest fare, tuş ipuçları, tam ekran, oyun kolu, ok tuşları
(()=>{
const pc=()=>d.on&&!d.touch,play=()=>d.on&&!Fe&&!d.popOn&&!d.over;
const css=document.createElement("style");css.textContent=`#ekpc{position:fixed;right:26px;bottom:26px;z-index:6;pointer-events:none;color:#f4efe4;font:600 14px system-ui,sans-serif;text-shadow:0 1px 3px #000;text-align:right;line-height:1.9}
@media(max-height:760px) and (min-width:761px){.pz nav{overflow:auto;padding:14px 0!important}.pz nav button{padding:9px 22px!important}.pz nav strong{padding-bottom:12px!important}}
#ekpc kbd{display:inline-block;color:#fff!important;min-width:20px;text-align:center;padding:0 7px;margin-left:8px;border-radius:5px;background:#0b1418d0;border:1px solid #f4efe455;font:700 12px/20px system-ui,sans-serif}
body.free.play:not(.ui) canvas{cursor:none}
.gpf{outline:3px solid #ffb400!important;outline-offset:-2px}
@media(min-width:1000px) and (min-height:561px){body:not(.touch) #ekp .ph:has(button:nth-of-type(8)){width:min(940px,92vw);max-width:none;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;align-content:start}body:not(.touch) #ekp .ph:has(button:nth-of-type(8)) :is(h3,p,.x){grid-column:1/-1}body:not(.touch) #ekp .ph:has(button:nth-of-type(8)) button{margin:0}}`;document.head.append(css);
// --- fare: menü kapanınca kilidi geri al; tarayıcı kilide izin vermiyorsa serbest fareyle bak ---
let ever=0,mx=.5,my=.5;
const PX=EK.popX;EK.popX=()=>{PX();setTimeout(()=>{pc()&&play()&&!d.noMenu&&!document.pointerLockElement&&d.relock()},60)};
document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement){ever=1;d.freeM=0;document.body.classList.remove("free");d.popOn&&document.exitPointerLock()}});
document.addEventListener("pointerlockerror",()=>{if(!ever&&!d.freeM&&pc()){d.freeM=1;document.body.classList.add("free");d.note("Bu sayfa fare kilidine izin vermiyor: fareyi oynatarak bak, dönmeye devam etmek için kenara götür")}});
addEventListener("mousemove",e=>{mx=e.clientX/innerWidth;my=e.clientY/innerHeight});
document.documentElement.addEventListener("mouseleave",()=>{d.freeM&&(mx=my=.5)});
addEventListener("mousedown",e=>{if(e.button===1&&pc()&&play()){e.preventDefault();EK.fpT()}});
const edge=v=>v<.06?(v-.06)/.06:v>.94?(v-.94)/.06:0;
// --- dokunmatik ekranlı dizüstü: klavyeye basınca bilgisayar düzenine dön, dokununca geri gel ---
const tch=on=>{d.touch=on;document.body.classList.toggle("touch",on);for(let i of["tl","tb"]){let e=document.getElementById(i);e&&(e.style.display=on?"":"none")}if(!on){d.joy.x=d.joy.y=0}};
addEventListener("pointerdown",e=>{e.pointerType==="touch"&&d.on&&!d.touch&&document.getElementById("tb")&&tch(!0)},!0);
// --- ok tuşları = WASD, F1 = ipuçları ---
const AR={ArrowUp:"KeyW",ArrowDown:"KeyS",ArrowLeft:"KeyA",ArrowRight:"KeyD"};
let hint=1;try{hint=+(localStorage.bs_hint??1);d.sens=+localStorage.bs_sens||d.sens}catch(e){}
addEventListener("keydown",e=>{if(e.code==="F1"){e.preventDefault();hint=hint?0:1;try{localStorage.bs_hint=hint}catch(x){}return}
 if(e.isTrusted&&d.touch&&/^(Key[WASD]|Arrow|Space|Shift)/.test(e.code)&&!/TEXTAREA|INPUT/.test(e.target?.tagName||""))tch(!1);
 AR[e.code]&&play()&&(Jt[AR[e.code]]=1)});
addEventListener("keyup",e=>{AR[e.code]&&(Jt[AR[e.code]]=0)});
addEventListener("click",e=>{if(e.target?.closest?.("[data-fs]")){try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()?.catch?.(()=>d.note("Tarayıcı izin vermedi: F11 ile tam ekran yap"))}catch(x){}}});
// --- sağ alttaki bağlama göre tuş ipuçları ---
const box=document.createElement("div");box.id="ekpc";box.hidden=!0;document.body.append(box);let last="";
const rows=()=>{let P=d.player,c=P.car,r=[];if(gpOn)return[["Kol: Y bin/in · X etkileşim · Geri telefon",""]];
 if(c){r.push(["İn","F"]);if(P.seat===0){c.T.fly?r.push(["Yüksel / alçal","Boşluk / Shift"]):r.push(["El freni","Boşluk"]);r.push(["Korna","H"])}else r.push(["Hızlan","H"]);EK.mgC&&r.push(["Ateş","Sol tık"],["Şoföre yer söyle","Z"]);c.cv==="heli"&&P.seat&&r.push(["Pilota yer söyle","Z"]);EK.gazTk(c)&&r.push(["Zehirli gaz","Z"]);r.push(["Radyo","Q"])}
 else{if(P.wp>0)r.push(["Nişan / ateş","Sağ / sol tık"],["Doldur","R"]);r.push(["Koş","Shift"],["Eğil","C"]);for(let b of EK.tb())/^Key/.test(b[2])&&r.push([b[0],b[2].slice(3)]);if(EK.canSurr())r.push([d.surr?"Vazgeç":"Teslim ol","G"])}
 r.push(["Telefon","Y"],["Bakış açısı","L"],["Bütün tuşlar","P"],["İpuçlarını gizle","F1"]);return r};
setInterval(()=>{try{d.sens&&+localStorage.bs_sens!==d.sens&&(localStorage.bs_sens=d.sens);let on=hint&&pc()&&play()&&!d.jail&&!d.paused;box.hidden=!on;if(!on)return;let h=rows().map(r=>`<div>${r[0]}${r[1]?`<kbd>${r[1]}</kbd>`:""}</div>`).join("");h!==last&&(box.innerHTML=last=h);let v=document.getElementById("veh");box.style.bottom=v&&v.offsetHeight&&d.player.car?innerHeight-v.getBoundingClientRect().top+12+"px":""}catch(e){}},250);
// --- oyun kolu ---
let gpOn=0,pb=[],held={},fi0=-1,lt=0,fired=0,aimed=0;
const key=(k,on)=>{if(!!held[k]===!!on)return;held[k]=on;fd(k,!on)},tap=k=>{fd(k);setTimeout(()=>fd(k,1),60)},dz=v=>Math.abs(v)<.16?0:(v-Math.sign(v)*.16)/.84;
const rel=()=>{for(let k in held)held[k]&&key(k,!1);fired&&(it.l=fired=0);aimed&&(it.r=aimed=0);d.joy.x=d.joy.y=0;d.joy.m=0};
const poll=t=>{requestAnimationFrame(poll);let dt=Math.min(.05,(t-lt)/1e3||0);lt=t;
 if(d.freeM&&play()&&document.hasFocus()){it.x+=edge(mx)*900*dt;it.y+=edge(my)*500*dt}
 let g=null;try{g=[...navigator.getGamepads()].find(x=>x&&x.connected&&x.mapping==="standard")}catch(e){}if(!g){gpOn&&(gpOn=0,rel());return}
 let b=g.buttons.map(x=>x.value>.4),A=g.axes,any=b.some(x=>x)||A.some(v=>Math.abs(v)>.35);if(!gpOn){if(!any)return;gpOn=1;d.touch&&tch(!1);d.on&&d.note("🎮 Oyun kolu bağlandı")}
 let hit=i=>b[i]&&!pb[i];
 if(!d.on||Fe||d.popOn){rel();let R=d.popOn?document.getElementById("ekp"):Fe?document.getElementById("menu"):document.body,L=[...R.querySelectorAll("button")].filter(e=>e.offsetParent&&!e.disabled);
  if(hit(12)||hit(14))fi0--;if(hit(13)||hit(15))fi0++;if(L.length){fi0=(fi0+L.length)%L.length;L.forEach((e,i)=>e.classList.toggle("gpf",i===fi0));(hit(12)||hit(13)||hit(14)||hit(15))&&L[fi0].scrollIntoView({block:"nearest"});if(hit(0))L[fi0].click()}
  if(d.on&&(hit(1)||hit(9)))tap("Escape");pb=b;return}
 fi0=0;let P=d.player,c=P.car,fly=c&&c.T.fly;d.joy.x=dz(A[0]);d.joy.y=c&&!fly&&c.T.sh!=="tank"?0:-dz(A[1]);d.joy.m=Math.min(1,Math.hypot(d.joy.x,d.joy.y));
 let rx=dz(A[2]),ry=dz(A[3]);it.x+=rx*Math.abs(rx)*1500*dt;it.y+=ry*Math.abs(ry)*1000*dt;
 let drv=c&&P.seat===0;key("KeyW",drv&&!(fly&&c.T.sh!=="jet")&&b[7]);key("KeyS",drv&&!(fly&&c.T.sh!=="jet")&&b[6]);key("Space",b[0]);key("ShiftLeft",fly?b[1]:b[10]);
 let F=drv?b[5]:b[7],Z=drv?b[4]:b[6];if(F!==!!fired){fired=F?1:0;it.l=fired;F&&(it.f=0)}if(Z!==!!aimed){aimed=Z?1:0;it.r=aimed}
 if(hit(1)&&!c)tap("KeyC");if(hit(2))tap("KeyE");if(hit(3))tap("KeyF");if(hit(4)&&!c)tap("KeyR");if(hit(5)&&!c)dispatchEvent(new WheelEvent("wheel",{deltaY:1}));
 if(hit(8))tap("KeyY");if(hit(9))tap("KeyP");if(hit(11))EK.fpT();if(hit(12))tap("KeyM");if(hit(13))tap("KeyG");if(hit(14))tap("KeyV");if(hit(15))tap(c?"KeyH":"KeyJ");pb=b};
requestAnimationFrame(poll);
EK._p={get gp(){return gpOn},tch};
})();
