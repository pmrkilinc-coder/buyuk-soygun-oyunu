// ek17.js — baron konvoyu: koruma cipleri, polis eskortu, şoförlü zırhlı makam aracı
(()=>{
const H2=(a,b,c,e)=>Math.hypot(a-c,b-e),ang=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),GAP=9.5,B=()=>EK._b;
let C=[],TR=[],lead=null,rt=null,wT=0,slow=0,err=0;// C: konvoy araçları; TR: öndeki aracın bıraktığı iz
const by=r=>C.filter(c=>c.cv===r&&!c.dead),lim=()=>by("lim")[0],ORD={pol:1,koruma:2,lim:3};
const man=(m,c,seat,wp,o={})=>{let p=new Ue(m,c.pos.x,c.pos.z,{k:"npc",hp:200,acc:.6});p.keep=!0;p.give(wp,9999);p.name=o.n||"Koruman";p.label=o.l||"korumanı";p.fol=1;p.cvc=c;p.cvs=seat;p.enter(c,seat);c.crew.push(p);return p};
const mk=(role,at)=>{let c=new ui(role==="pol"?"polis":role==="lim"?"sedan":"suv",at.x,at.z,at.h,1052948);c.keep=!0;c.own=1;c.stolen=1;c.cv=role;c.crew=[];c.T={...c.T,top:64,acc:15,grip:1.35,hp:role==="lim"?900:450,n:role==="lim"?"Zırhlı makam aracı":c.T.n};c.hp=c.T.hp;c.script=drive;c.damage=function(t,e){e&&ui.prototype.damage.call(this,t,e)};
 if(role==="pol")for(let k=0;k<2;k++)man(k?"Police_Male_02":"Police_Male_01",c,k,k?2:1,{n:"Eskort polisi",l:"eskort polisini"});
 else if(role==="lim")man("Business_Male_02",c,0,1,{n:"Şoförün",l:"şoförünü"});
 else for(let k=0;k<3;k++)man(k%2?"Business_Male_04":"Business_Male_02",c,k,k===1?4:2);
 C.push(c);return c};
const drop=c=>{let i=C.indexOf(c);i>=0&&C.splice(i,1);for(let p of c.crew||[]){if(p.gone)continue;p.car&&p.exit(!0);p.keep=!1;p.task=null;p.dead||p.remove()}for(let s of c.seats)s&&s.k==="hero"&&s.exit(!0);c.cv=null;c.keep=!1;c.dead||c.remove()};
const sweep=(x,z,r=5.5)=>{for(let v of d.cars.slice())if(!v.cv&&!v.keep&&!v.own&&v!==d.player.car&&H2(v.pos.x,v.pos.z,x,z)<r&&!v.seats.some(s=>s&&s.keep)){for(let s of v.seats)s&&s.remove();v.remove()}};
const put=(c,x,z,h,y,sp=0)=>{sweep(x,z);c.pos.set(x,Mt(x,z,(y??1e3)+(y===void 0?0:2)),z);c.h=h;c.vx=Math.sin(h)*sp;c.vz=Math.cos(h)*sp;c.vy=0;c.yaw=0;c.path=[];c.jam=c.rev=0;c.sync(0)};
// --- iz: takipçiler öndeki aracın geçtiği yoldan gider ---
const setLead=c=>{lead=c;TR=c?[[c.pos.x,c.pos.y,c.pos.z,0]]:[]};
const track=()=>{let P=d.player,n=P.car&&P.seat===0&&!P.car.T.fly&&!P.car.T.boat?P.car:rt?rt.c:null;if(n!==lead)setLead(n);if(!lead)return;let q=TR[TR.length-1],p=lead.pos,s=H2(p.x,p.z,q[0],q[2]);if(s>60)return setLead(lead);if(s>2.5){TR.push([p.x,p.y,p.z,0]);TR.length>90&&TR.shift()}};
const order=()=>{let L=C.filter(c=>!c.dead&&c!==lead);if(rt)return[...by("koruma").slice(0,1),...by("lim"),...by("koruma").slice(1),...by("pol")].filter(c=>c!==lead);let k=by("koruma"),p=by("pol"),o=[];for(let i=0;i<Math.max(k.length,p.length);i++)k[i]&&o.push(k[i]),p[i]&&o.push(p[i]);return[...o,...by("lim")].filter(c=>L.includes(c))};
const stop=c=>{c.thr=0;c.brk=1;c.st=0};
const block=c=>{let g=Math.sin(c.h),A=Math.cos(c.h),v=99,E=(x,z,w)=>{let bx=x-c.pos.x,bz=z-c.pos.z,m=bx*g+bz*A-c.T.L/2,s=Math.abs(bx*A-bz*g);m>-.5&&m<8+c.speed*1.1&&s<c.T.W/2+w&&(v=Math.min(v,m-w))};for(let x of d.cars)x!==c&&!x.cv&&x!==lead&&Math.abs(x.pos.y-c.pos.y)<3&&E(x.pos.x,x.pos.z,x.T.W/2+.1);for(let x of d.peds)!x.car&&!x.dead&&Math.abs(x.pos.y-c.pos.y)<2&&E(x.pos.x,x.pos.z,.6);return v};
const drive=(c,dt)=>{if(c.cv==="pol")c.siren=!!lead&&lead.speed>2;
 if(rt&&rt.c===c)return front(c,dt);if(!lead||TR.length<2)return stop(c);
 let i=order().indexOf(c)+1,want=i*GAP,arc=H2(lead.pos.x,lead.pos.z,TR[TR.length-1][0],TR[TR.length-1][2]),A=[],near=1e9,nk=-1;
 for(let k=TR.length-1;k>=0;k--){k<TR.length-1&&(arc+=H2(TR[k][0],TR[k][2],TR[k+1][0],TR[k+1][2]));A[k]=arc;let s=H2(TR[k][0],TR[k][2],c.pos.x,c.pos.z)+Math.abs(TR[k][1]-c.pos.y)*3;s<near-.01&&(near=s,nk=k)}
 let al=A[nk]+(nk===TR.length-1?-near*.5:0),D=ut(c.pos,lead.pos);
 if(near>26||al>want+95){c.lost=(c.lost||0)+dt;let k=TR.length-1;while(k>0&&A[k]<want+14)k--;let q=TR[k],n=TR[k+1];if(n&&A[k]>=want+14&&(D>110||c.lost>2.5&&(!Tl(c.pos.x,c.pos.y,c.pos.z)||D>45||c.lost>7))&&(!Tl(q[0],q[1],q[2])||c.lost>5)&&!C.some(o=>o!==c&&H2(o.pos.x,o.pos.z,q[0],q[2])<7)){put(c,q[0],q[2],Math.atan2(n[0]-q[0],n[2]-q[2]),q[1],lead.speed);c.lost=0;return}if(near>26)return stop(c)}
 else{c.lost=c.speed<.8&&al>want+7?(c.lost||0)+dt:Math.max(0,(c.lost||0)-dt*2);if(c.lost>4){let k=TR.length-1;while(k>0&&A[k]<al-9)k--;let q=TR[k],n=TR[k+1];if(n&&!C.some(o=>o!==c&&H2(o.pos.x,o.pos.z,q[0],q[2])<5)){put(c,q[0],q[2],Math.atan2(n[0]-q[0],n[2]-q[2]),q[1]);c.lost=0;return}}}
 let path=[];for(let k=nk+1;k<TR.length&&A[k]>=want-2;k++)path.push(TR[k]);if(!path.length||al<want+1.5&&lead.speed<2){return stop(c)}
 c.path=path.length>1?path:[path[0],TR[Math.min(TR.length-1,TR.indexOf(path[0])+1)]].map(q=>q.slice());let v=Math.max(0,Math.min(40,lead.speed+(al-want)*.75)),b=block(c);{let g=Math.sin(c.h),A_=Math.cos(c.h);for(let o of[...C,lead]){if(o===c)continue;let bx=o.pos.x-c.pos.x,bz=o.pos.z-c.pos.z,m=bx*g+bz*A_-(c.T.L+o.T.L)/2;m>-1&&m<9&&Math.abs(bx*A_-bz*g)<1.9&&(v=Math.min(v,Math.max(0,o.speed+(m-2)*1.3)))}}b<40&&(v=Math.min(v,Math.max(0,(b-2)*.9)));if(v<.4)return stop(c);h3(c,dt,v,{end:1,rush:1})};
const front=(c,dt)=>{let L=lim(),v=d.quick?31:20,b=block(c);if(!d.player.car){rt=null;return stop(c)}L&&L!==c&&ut(L.pos,c.pos)>48&&(v=7);if(b<40&&!(c.fz>0)){v=Math.min(v,Math.max(0,(b-2)*.9));if(v<1){c.wt=(c.wt||0)+dt;if(c.wt>5){c.fz=3;c.wt=0}}else c.wt=0}c.fz>0&&(c.fz-=dt);
 let D=H2(rt.x,rt.z,c.pos.x,c.pos.z);if(D<12||c.path.length<2&&D<26){stop(c);if(c.speed<1&&(!L||L.speed<1.5)){rt=null;d.note("Geldik efendim. İnmek için F")}return}// tıkanınca: önce sıradan trafiği kenara al, yine olmazsa yolun biraz ilerisinden devam et
 let mv=H2(c.pos.x,c.pos.z,c.lx??1e9,c.lz??1e9);if(mv>4){c.lx=c.pos.x;c.lz=c.pos.z;c.nm=0}else c.nm=(c.nm||0)+dt;
 if(c.nm>3&&!c.sw){c.sw=1;let g=Math.sin(c.h),A=Math.cos(c.h);sweep(c.pos.x+g*7,c.pos.z+A*7,7)}if(c.nm<1)c.sw=0;
 if(c.nm>6.5){let k=0,L=0,p=c.path;while(k<p.length-2&&(L+=H2(p[k][0],p[k][2],k?p[k-1][0]:c.pos.x,k?p[k-1][2]:c.pos.z))<11)k++;let q=p[k],n=p[k+1]||p[k];if(q){let rest=p.slice(k+1);put(c,q[0],q[2],n===q?c.h:Math.atan2(n[0]-q[0],n[2]-q[2]),c.pos.y+1);c.path=rest.length?rest:[q];c.nm=0;c.lx=1e9;return}}
 if(v<.4)return stop(c);h3(c,dt,v,{end:1,rush:1})};
// --- arabadan ateş, inip koruma, geri binme ---
const shoot=(p,dt)=>{if((p.sc=(p.sc||0)-dt)<0){p.sc=.5;let b=null,bd=48;if(!d.hold)for(let o of d.peds){if(o.dead||o===p||!(o.k==="gang"&&o.st==="fight"||o.k==="cop"&&d.wanted>=2&&!d.surr&&!d.cop))continue;let q=o.car?o.car.pos:o.pos,s=ut(q,p.car.pos);s<bd&&Gi(p.eye(),o.eye())&&(bd=s,b=o)}p.tg=b}let t=p.tg;if(!t||t.dead||t.gone){p.aiming=!1;p.a.pose=null;p.a.one=!1;return}
 let e=p.eye();p.aiming=!0;p.a.pose="aim";p.a.one=!0;p.a.dir.copy(t.eye()).add(l0(0,-.25,0)).sub(e).normalize();if((p.bt=(p.bt||.3)-dt)<0){let f=.03;p.fire(p.a.dir.clone().add(l0(t0(-f,f),t0(-f,f),t0(-f,f))).normalize(),e);p.bn=(p.bn||0)+1;p.bt=p.bn%5?p.W.rate*1.4:t0(.5,1)}};
const board=(p,dt)=>{let c=p.cvc;if(c.dead||p.dead)return;p.rn=(p.rn||0)+dt;let D=ut(p.pos,c.pos);if(D<3.2||D>40||p.rn>4){p.a.pose=null;p.aiming=!1;c.seats[p.cvs]||p.enter(c,p.cvs)}else p.move(dt,6.2,ang(p.pos,c.pos))};
const crew=dt=>{let P=d.player,ride=!!P.car,n=0;for(let c of C){for(let i=c.crew.length;i--;){let p=c.crew[i];if(p.dead||p.gone){c.crew.splice(i,1);continue}
   if(p.car){p.rn=p.fw=0;p.task=null;if(p.seat!==0)shoot(p,dt);let foot=c.cv==="koruma"&&!ride&&p.cvs!==0&&!P.dead&&!d.jail&&c.speed<2&&ut(c.pos,P.pos)<45;foot&&p.exit(!0);if(p.seat!==0&&!c.seats[0]&&!foot){p.exit(!0);p.cvs=0;p.enter(c,0)}}
   else{let k=n++;p.ix=[-1,1,-1.9,1.9,-2.6,2.6][k%6];p.task=ride||P.dead?board:B().follow;if(ride){p.fw=(p.fw||0)+dt;if(p.fw>5&&!c.seats[p.cvs]&&!c.dead){p.a.pose=null;p.aiming=!1;p.down=p.fall=p.busy=0;p.enter(c,p.cvs)}}else p.fw=0}}}};
// --- çağırma / gönderme ---
const line=(L,at)=>L.forEach((c,k)=>put(c,at.x-at.ux*GAP*k,at.z-at.uz*GAP*k,at.h));
const call=(role,n)=>{if(!B().X.own)return d.note("Konvoy için önce baron olmalısın");let P=d.player;if(P.dead||d.jail)return;if(by(role).length){let L=C.filter(c=>c.cv===role);if(L.some(c=>P.car===c))return d.note("Önce araçtan in");for(let c of L)drop(c);rt=null;return d.note(role==="pol"?"Polis konvoyu ayrıldı":role==="lim"?"Makam aracı gönderildi":"Koruma konvoyu ayrıldı")}
 if(role==="pol"&&d.wanted>2)return d.note("Bu kadar aranırken polis sana eskort veremez");
 let p=P.car?P.car.pos:P.pos,at=EK.park(p);if(H2(at.x,at.z,p.x,p.z)>90)return d.note("Yakında yol yok, konvoy gelemiyor");
 if(P.car&&lead&&TR.length>4){let q=TR[0],n1=TR[1],h=Math.atan2(n1[0]-q[0],n1[2]-q[2]);at={x:q[0],z:q[2],h,ux:Math.sin(h),uz:Math.cos(h)}}
 let used=C.length,L=[];for(let k=0;k<n;k++)L.push(mk(role,{x:at.x,z:at.z,h:at.h}));line([...Array(used).fill(null),...L].map(c=>c).filter(Boolean),{...at,x:at.x-at.ux*GAP*used,z:at.z-at.uz*GAP*used});J0.ok();
 d.note(role==="pol"?"🚓 Polis konvoyu emrinde: siren açık, küçük suçları kapatırlar":role==="lim"?"Makam aracın geldi: F ile arkaya bin":"Koruma konvoyu geldi: arabana bin, seni takip ederler")};
const all=()=>{let k=by("koruma").length,p=by("pol").length,l=by("lim").length;if(k&&p&&l){for(let c of C.slice())d.player.car===c||drop(c);return d.note("Konvoy dağıldı")}k||call("koruma",2);p||call("pol",2);l||call("lim",1)};
const go=(q,n)=>{EK.popX();let P=d.player,L=lim();if(!L||!q)return;let r=r4({x:q.x,z:q.z});if(!r)return;let o=r[0].pts[r[1]];if(H2(o[0],o[2],L.pos.x,L.pos.z)<30)return d.note("Zaten oradayız");EK.fade(1);setTimeout(()=>{try{
  if(L.dead||P.dead||d.jail)return;if(P.car!==L){P.car&&P.exit(!0);P.enter(L,2)}let m=d.mate;m&&!m.dead&&!m.task&&m.car!==L&&ut(m.car?m.car.pos:m.pos,L.pos)<60&&(m.car&&m.exit(!0),m.enter(L,3));
  for(let c of C)for(let p of c.crew)p.car||(p.a.pose=null,c.seats[p.cvs]||p.enter(c,p.cvs));
  let f=by("pol")[0]||by("koruma")[0]||L;rt={c:f,x:o[0],z:o[2]};let g=EK.park(L.pos);put(f,g.x,g.z,g.h);u3(f,o[0],o[2]);let a=f.path[0],b=f.path.find(e=>H2(e[0],e[2],a[0],a[2])>1)||a,h=Math.atan2(b[0]-a[0],b[2]-a[2]),at={x:a[0],z:a[2],h,ux:Math.sin(h),uz:Math.cos(h)},pt=f.path;lead=f;line([f,...order()],at);f.path=pt;TR=[];for(let k=order().length*GAP+20;k>=0;k-=3)TR.push([at.x-at.ux*k,f.pos.y,at.z-at.uz*k,0]);d.note(`${n} yolundayız. Hızlanmak için H, inmek için F`)}finally{EK.fade(0)}},500)};
const dest=()=>{let S=B().S,L=[];(d.way||d.dest)&&L.push(["Haritada işaretli yer","",()=>go(d.way||d.dest,"Hedef")]);S&&L.push(["Malikane","",()=>go(S.gate,"Malikane")]);d.mk?.p&&L.push(["Sıradaki hikâye görevi","",()=>go(d.mk.p,"Görev")]);for(let c of ft)L.push([c.id==="istb"?"İstanbul Anadolu":c.n.split(" —")[0],"Şehir merkezi",()=>go({x:c.cx,z:c.cz},"Şehir")]);EK.pop("Nereye gidelim efendim?","Şoförün sürer, konvoy eşlik eder",L)};
EK.cvIn=c=>{let P=d.player;if(c.cv!=="lim"){d.note(c.cv==="pol"?"Bu eskort aracın; kendi arabana ya da makam aracına bin":"Bu korumalarının aracı");return 1}if(P.enter(c,2)){d.way||d.dest?0:0;dest()}return 1};
EK.cvRows=()=>B().X.own?[[C.length?"Konvoy menüsü":"👑 Konvoy çağır",`Koruma: ${by("koruma").length?"yanında":"yok"} · Polis: ${by("pol").length?"yanında":"yok"} · Makam aracı: ${lim()?"yanında":"yok"}`,menu]]:[];
const menu=()=>{if(!B()?.X.own)return d.note("Konvoy için önce baron olmalısın: Telefon → Baronluk");let X_=f=>()=>{EK.popX();f()},l=lim(),P=d.player,near=l&&(P.car===l||ut(l.pos,Fl())<40);EK.pop("👑 Baron konvoyu","Kendi arabanı sürersen konvoy arkandan gelir",[...(near?[["Şoför beni götürsün","Arkaya otur, hedefi seç",dest]]:[]),[by("koruma").length&&by("pol").length&&l?"Bütün konvoyu gönder":"Bütün konvoyu çağır","2 koruma cipi, 2 polis aracı, zırhlı makam aracı",X_(all)],[by("koruma").length?"Koruma konvoyunu gönder":"Koruma konvoyu","2 siyah cip, 6 silahlı koruma",X_(()=>call("koruma",2))],[by("pol").length?"Polis konvoyunu gönder":"Polis konvoyu","2 sirenli ekip aracı; 2 yıldıza kadar aranmanı kapatır",X_(()=>call("pol",2))],[l?"Makam aracını gönder":"Zırhlı makam aracı","Şoförlü siyah araç",X_(()=>call("lim",1))]])};
addEventListener("keydown",e=>{e.code==="KeyO"&&d.on&&!Fe&&!d.popOn&&!e.repeat&&!d.player?.dead&&!d.jail&&menu()});
document.querySelector("#new")?.addEventListener("click",()=>{for(let c of C.slice())drop(c);rt=null;setLead(null)});
const TB=EK.tb;EK.tb=()=>{let r=TB();!d.touch&&B()?.X.own&&r.push(["Konvoy","tap","KeyO","h"]);return r};
const M0=EK.mm;EK.mm=(s,r)=>{M0(s,r);for(let c of C)c.dead||s(c.pos,r(c.cv==="pol"?"#4aa3ff":c.cv==="lim"?"#ffd23c":"#e8e8e8",4))};
const T0=EK.tick;EK.tick=dt=>{T0(dt);if(!d.on||!d.player||!C.length)return;try{let P=d.player;for(let c of C.slice()){if(c.dead||!d.cars.includes(c)||!c.crew.length&&c!==P.car){let r=c.cv;if(c===P.car)continue;if(rt)rt=null;d.note(r==="pol"?"Bir polis eskortu saf dışı kaldı":r==="lim"?"Makam aracı kaybedildi":"Bir koruma cipi kaybedildi");c.dead?(C.splice(C.indexOf(c),1),c.cv=null,c.keep=!1,c.crew.forEach(p=>{p.keep=!1})):drop(c)}}
 if(d.jail){for(let c of C.slice())drop(c);rt=null;return}track();crew(dt);
 if(by("pol").length&&d.wanted&&!d.mis){if(d.wanted>2){for(let c of by("pol"))drop(c);rt=null;d.note("🚓 Polis konvoyu ayrıldı: bu kadar suçu örtemezler")}else if((wT+=dt)>4){wT=0;f3();d.note("🚓 Polis konvoyun olayı kapattı")}}else wT=0}catch(e){err++<3&&console.error("ek17",e)}};
EK._k={get C(){return C},get TR(){return TR},get rt(){return rt},get lead(){return lead},call,all,go,menu,order,drop};
})();
