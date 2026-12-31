// ek17.js — baron konvoyu: koruma cipleri, polis eskortu, şoförlü zırhlı makam aracı
(()=>{
const H2=(a,b,c,e)=>Math.hypot(a-c,b-e),ang=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),GAP=9.5,B=()=>EK._b;
let C=[],TR=[],lead=null,rt=null,wT=0,slow=0,err=0;// C: konvoy araçları; TR: öndeki aracın bıraktığı iz
// boy: [ad, koruma cipi, polis aracı, helikopter]
const SZ=[["Küçük",2,2,0],["Büyük",4,4,1],["Dev",6,6,1]];let sz=1;try{let v=localStorage.bs_x17;v!==void 0&&SZ[+v]&&(sz=+v)}catch(e){}
const tot=z=>z[1]+z[2]+z[3]+1,NN=r=>r==="lim"?1:SZ[sz][r==="koruma"?1:r==="pol"?2:3];
const by=r=>C.filter(c=>c.cv===r&&!c.dead),lim=()=>by("lim")[0],ORD={pol:1,koruma:2,lim:3};
const man=(m,c,seat,wp,o={})=>{let p=new Ue(m,c.pos.x,c.pos.z,{k:"npc",hp:200,acc:.6});p.keep=!0;p.give(wp,9999);p.name=o.n||"Koruman";p.label=o.l||"korumanı";p.fol=1;p.cvc=c;p.cvs=seat;p.enter(c,seat);c.crew.push(p);return p};
const mk=(role,at)=>{let c=new ui(role==="pol"?"polis":role==="heli"?"heli":role==="lim"?"sedan":"suv",at.x,at.z,at.h,1052948);c.keep=!0;c.own=1;c.stolen=1;c.cv=role;c.crew=[];c.T={...c.T,top:64,acc:15,grip:1.35,hp:role==="lim"?900:450,n:role==="lim"?"Zırhlı makam aracı":c.T.n};c.hp=c.T.hp;c.script=drive;c.damage=function(t,e){e&&!e.cvc&&ui.prototype.damage.call(this,t,e)};
 if(role==="pol")for(let k=0;k<2;k++)man(k?"Police_Male_02":"Police_Male_01",c,k,k?2:1,{n:"Eskort polisi",l:"eskort polisini"});
 else if(role==="heli"){c.script=null;c.pw=1;c.pos.y=at.y;c.pilot=null;man("Business_Male_02",c,0,2,{n:"Pilotun",l:"pilotunu"});man("Business_Male_04",c,1,4)}
 else if(role==="lim")man("Business_Male_02",c,0,1,{n:"Şoförün",l:"şoförünü"});
 else for(let k=0;k<3;k++)man(k%2?"Business_Male_04":"Business_Male_02",c,k,k===1?4:2);
 C.push(c);return c};
const drop=c=>{let i=C.indexOf(c);i>=0&&C.splice(i,1);for(let p of c.crew||[]){if(p.gone)continue;p.car&&p.exit(!0);p.keep=!1;p.task=null;p.dead||p.remove()}for(let s of c.seats)s&&s.k==="hero"&&s.exit(!0);c.cv=null;c.keep=!1;c.dead||c.remove()};
const sweep=(x,z,r=5.5)=>{for(let v of d.cars.slice())if(!v.cv&&!v.keep&&!v.own&&v!==d.player.car&&H2(v.pos.x,v.pos.z,x,z)<r&&!v.seats.some(s=>s&&s.keep)){for(let s of v.seats)s&&s.remove();v.remove()}};
const put=(c,x,z,h,y,sp=0)=>{sweep(x,z);c.pos.set(x,Mt(x,z,(y??1e3)+(y===void 0?0:2)),z);c.h=h;c.vx=Math.sin(h)*sp;c.vz=Math.cos(h)*sp;c.vy=0;c.yaw=0;c.path=[];c.jam=c.rev=0;c.sync(0)};
// --- iz: takipçiler öndeki aracın geçtiği yoldan gider ---
const setLead=c=>{lead=c;TR=c?[[c.pos.x,c.pos.y,c.pos.z,0]]:[]};
const track=()=>{let P=d.player,n=P.car&&P.seat===0&&!P.car.T.fly&&!P.car.T.boat?P.car:rt?rt.c:null;if(n!==lead)setLead(n);if(!lead)return;let q=TR[TR.length-1],p=lead.pos,s=H2(p.x,p.z,q[0],q[2]);if(s>60)return setLead(lead);if(s>2.5){TR.push([p.x,p.y,p.z,0]);TR.length>130&&TR.shift()}};
const order=m=>{let L=C.filter(c=>!c.dead&&c!==lead);if(rt||m){let k=by("koruma"),p=by("pol").filter(c=>c!==lead),f=p.length>1?1:0,o=[...p.slice(0,f),...k.slice(0,1),...by("lim")];for(let i=0;i<Math.max(k.length-1,p.length-f);i++)k[i+1]&&o.push(k[i+1]),p[i+f]&&o.push(p[i+f]);return o.filter(c=>c!==lead)};let k=by("koruma"),p=by("pol"),o=[];for(let i=0;i<Math.max(k.length,p.length);i++)k[i]&&o.push(k[i]),p[i]&&o.push(p[i]);return[...o,...by("lim")].filter(c=>L.includes(c))};
const stop=c=>{c.thr=0;c.brk=1;c.st=0};
const block=c=>{let g=Math.sin(c.h),A=Math.cos(c.h),v=99,E=(x,z,w)=>{let bx=x-c.pos.x,bz=z-c.pos.z,m=bx*g+bz*A-c.T.L/2,s=Math.abs(bx*A-bz*g);m>-.5&&m<8+c.speed*1.1&&s<c.T.W/2+w&&(v=Math.min(v,m-w))};for(let x of d.cars)x!==c&&!x.cv&&x!==lead&&Math.abs(x.pos.y-c.pos.y)<3&&E(x.pos.x,x.pos.z,x.T.W/2+.1);for(let x of d.peds)!x.car&&!x.dead&&Math.abs(x.pos.y-c.pos.y)<2&&E(x.pos.x,x.pos.z,.6);return v};
// çizgi üzerinde sürüş: R=[[x,y,z],...]; araç çizgiden sapmaz, köşede yavaşlar
const cum=R=>{let L=[0];for(let k=1;k<R.length;k++)L[k]=L[k-1]+H2(R[k][0],R[k][2],R[k-1][0],R[k-1][2]);return L};
const proj=(R,L,p,a=0,b=R.length-1)=>{let bd=1e9,s=0,rd=1e9;for(let k=b-1;k>=a;k--){let u=R[k],v=R[k+1],x=v[0]-u[0],z=v[2]-u[2],q=x*x+z*z;if(q<1e-4)continue;let t=w0(((p.x-u[0])*x+(p.z-u[2])*z)/q,0,1),e=H2(u[0]+x*t,u[2]+z*t,p.x,p.z),f=e+Math.max(0,Math.abs(u[1]-p.y)-1.5)*3;f<bd-.05&&(bd=f,rd=e,s=L[k]+t*Math.sqrt(q))}return{s,d:bd}};
const at_=(R,L,s)=>{let k=0;while(k<R.length-2&&L[k+1]<s)k++;let u=R[k],v=R[k+1],l=L[k+1]-L[k]||1,t=w0((s-L[k])/l,0,1);return[u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t,u[2]+(v[2]-u[2])*t,Math.atan2(v[0]-u[0],v[2]-u[2])]};
const rail=(c,dt,R,L,s,v)=>{let a=at_(R,L,s+1.5)[3],b=at_(R,L,s+4+c.speed*.7)[3];v=Math.min(v,Math.max(6.5,32-Math.abs(Ve(a,b))*24));let r=Math.min(c.rs||0,c.speed+2);r+=w0(v-r,-15*dt,9*dt);c.rs=r=Math.max(0,r);if(r<.15)return stop(c);
 let q=at_(R,L,s+Math.max(1.6,r*.28)),x=q[0]-c.pos.x,z=q[2]-c.pos.z,D=Math.hypot(x,z)||1;c.vx=x/D*r;c.vz=z/D*r;let h=Math.atan2(x,z),e=Ve(c.h,h);if(Math.abs(e)>2.2)e=0;c.h+=w0(e,-(1+r*.32)*dt,(1+r*.32)*dt);c.yaw=0;c.st=w0(e*2.5,-1,1);c.thr=.05;c.brk=0};
const freeAt=(c,x,z)=>!C.some(o=>o!==c&&o.cv!=="heli"&&H2(o.pos.x,o.pos.z,x,z)<6.5);
const tele=(c,R,L,s)=>{for(let k=0;k<14;k++)for(let g of k?[-1,1]:[1]){let u=s+g*k*2.5;if(u<0||u>L[L.length-1]-6)continue;let q=at_(R,L,u);if(freeAt(c,q[0],q[2])){let v=Math.min(12,lead?lead.speed:0);put(c,q[0],q[2],q[3],q[1],v);c.rs=v;c.lost=0;return 1}}return 0};
let FR=-1,RL=null,RR=null,SO=[];// SO: izdeki gerçek sıra, kimse kimseyi sollamak zorunda kalmaz
const drive=(c,dt)=>{if(c.cv==="pol")c.siren=!!lead&&lead.speed>2;
 if(rt&&rt.c===c)return front(c,dt);if(!lead||TR.length<2)return stop(c);
 if(FR!==d.t){FR=d.t;let e=TR[TR.length-1];RR=H2(e[0],e[2],lead.pos.x,lead.pos.z)>.3?[...TR,[lead.pos.x,lead.pos.y,lead.pos.z]]:TR;RL=cum(RR);let O=order();for(let c of O){let o=proj(RR,RL,c.pos);c.ps=o.s;c.pd=o.d}SO=O.slice().sort((a,b)=>(a.pd>9)-(b.pd>9)||(a.pd>9?0:b.ps-a.ps))}
 let R=RR,L=RL,T=L[L.length-1],i=SO.indexOf(c)+1,want=T-i*GAP,o={s:c.ps,d:c.pd},D=ut(c.pos,lead.pos),gap=want-o.s,see=Tl(c.pos.x,c.pos.y,c.pos.z);
 c.lost=o.d>9||gap>70||gap>6&&c.speed<.8?(c.lost||0)+dt:Math.max(0,(c.lost||0)-dt*2);
 if(c.lost>2&&!c.sw){c.sw=1;sweep(c.pos.x+Math.sin(c.h)*6,c.pos.z+Math.cos(c.h)*6,6)}if(c.lost<.5)c.sw=0;
 if(c.lost>(o.d>9||gap>70?see&&D<70?5:1.2:4.5)&&want>0&&tele(c,R,L,gap>40||o.d>9?want:o.s+9))return;
 if(o.d>9||want<0)return stop(c);
 let v=w0(lead.speed+gap*.8,0,42),b=block(c);if(gap<1&&lead.speed<1)v=0;b<40&&(v=Math.min(v,Math.max(0,(b-2)*.9)));
 let g=Math.sin(c.h),A=Math.cos(c.h);for(let q of[...C,lead]){if(q===c||q.cv==="heli")continue;let bx=q.pos.x-c.pos.x,bz=q.pos.z-c.pos.z,m=bx*g+bz*A-(c.T.L+q.T.L)/2;m>-1&&m<10&&Math.abs(bx*A-bz*g)<2&&(v=Math.min(v,Math.max(0,q.speed+(m-2)*1.3)))}
 rail(c,dt,R,L,o.s,v)};
const front=(c,dt)=>{let L=lim(),R=rt.R,U=rt.L;if(!d.player.car){rt=null;return stop(c)}let v=d.quick?31:20,b=block(c),k=0,far=L&&L!==c?ut(L.pos,c.pos)-SO.indexOf(L)*GAP:0;while(k<U.length-2&&U[k+1]<(rt.s||0)-6)k++;let o=proj(R,U,c.pos,k,Math.min(R.length-1,k+16));rt.s=o.s;let left=U[U.length-1]-o.s;
 v=Math.min(v,Math.max(2.5,left*.6));far>40&&(v=7);far>62&&(v=0);
 if(b<40&&!(c.fz>0)){v=Math.min(v,Math.max(0,(b-2)*.9));if(v<1){c.wt=(c.wt||0)+dt;if(c.wt>5){c.fz=3;c.wt=0}}else c.wt=0}c.fz>0&&(c.fz-=dt);
 if(left<7){stop(c);if(c.speed<1&&(!L||L.speed<1.5)){rt=null;d.note("Geldik efendim. İnmek için F")}return}
 // tıkanınca: önce sıradan trafiği kenara al, yine olmazsa yolun biraz ilerisinden devam et
 if(far>62||H2(c.pos.x,c.pos.z,c.lx??1e9,c.lz??1e9)>4){c.lx=c.pos.x;c.lz=c.pos.z;c.nm=0}else c.nm=(c.nm||0)+dt;
 if(c.nm>3&&!c.sw){c.sw=1;sweep(c.pos.x+Math.sin(c.h)*7,c.pos.z+Math.cos(c.h)*7,7)}if(c.nm<1)c.sw=0;
 if(c.nm>6||o.d>12){let q=at_(R,U,o.s+10);put(c,q[0],q[2],q[3],q[1]);rt.s=o.s+10;c.nm=0;c.lx=1e9;return}
 v<.3?(c.rs=0,stop(c)):rail(c,dt,R,U,o.s,v)};
// --- arabadan ateş, inip koruma, geri binme ---
const shoot=(p,dt)=>{if((p.sc=(p.sc||0)-dt)<0){p.sc=.5;let b=null,bd=p.car.cv==="heli"?75:48;if(!d.hold)for(let o of d.peds){if(o.dead||o===p||!(o.k==="gang"&&o.st==="fight"||o.k==="cop"&&d.wanted>=2&&!d.surr&&!d.cop))continue;let q=o.car?o.car.pos:o.pos,s=ut(q,p.car.pos);s<bd&&Gi(p.eye(),o.eye())&&(bd=s,b=o)}p.tg=b}let t=p.tg;if(!t||t.dead||t.gone){p.aiming=!1;p.a.pose=null;p.a.one=!1;return}
 let e=p.eye();p.aiming=!0;p.a.pose="aim";p.a.one=!0;p.a.dir.copy(t.eye()).add(l0(0,-.25,0)).sub(e).normalize();if((p.bt=(p.bt||.3)-dt)<0){let f=.03;p.fire(p.a.dir.clone().add(l0(t0(-f,f),t0(-f,f),t0(-f,f))).normalize(),e);p.bn=(p.bn||0)+1;p.bt=p.bn%5?p.W.rate*1.4:t0(.5,1)}};
const board=(p,dt)=>{let c=p.cvc;if(c.dead||p.dead)return;p.rn=(p.rn||0)+dt;let D=ut(p.pos,c.pos);if(D<3.2||D>40||p.rn>4){p.a.pose=null;p.aiming=!1;c.seats[p.cvs]||p.enter(c,p.cvs)}else p.move(dt,6.2,ang(p.pos,c.pos))};
const crew=dt=>{let P=d.player,ride=!!P.car,n=0,m=0;for(let c of C)for(let p of c.crew)p.car||p.dead||n++;for(let c of C){for(let i=c.crew.length;i--;){let p=c.crew[i];if(p.dead||p.gone){c.crew.splice(i,1);continue}
   if(p.car){p.rn=p.fw=0;p.task=null;if(p.seat!==0)shoot(p,dt);let foot=c.cv==="koruma"&&n<8&&!ride&&p.cvs!==0&&!P.dead&&!d.jail&&c.speed<2&&ut(c.pos,P.pos)<45;foot&&(p.exit(!0),n++);if(p.seat!==0&&!c.seats[0]&&!foot){p.exit(!0);p.cvs=0;p.enter(c,0)}}
   else{let k=m++;p.ix=[-1,1,-1.9,1.9,-2.7,2.7,-3.5,3.5][k%8];p.task=ride||P.dead?board:B().follow;if(ride){p.fw=(p.fw||0)+dt;if(p.fw>5&&!c.seats[p.cvs]&&!c.dead){p.a.pose=null;p.aiming=!1;p.down=p.fall=p.busy=0;p.enter(c,p.cvs)}}else p.fw=0}}}};
// --- çağırma / gönderme ---
const lay=(c,x,z)=>{u3(c,x,z);let p=c.path.slice(),R=[];for(let i=p.length-3;i>0;i--){let a=p[i-1],b=p[i],e=p[i+1],f=p[i+2],x1=b[0]-a[0],z1=b[2]-a[2],x2=f[0]-e[0],z2=f[2]-e[2],cr=x1*z2-z1*x2,l=Math.hypot(x1,z1)*Math.hypot(x2,z2);if(l<1||Math.abs(cr)/l<.45)continue;let t=((e[0]-b[0])*z2-(e[2]-b[2])*x2)/cr,X=b[0]+x1*t,Z=b[2]+z1*t;t>0&&H2(X,Z,b[0],b[2])<16&&H2(X,Z,e[0],e[2])<16&&p.splice(i+1,0,[X,b[1],Z,0])}let a=p[0];if(!a)return R;let off=0;for(let i=1;i<p.length;i++){let b=p[i],l=H2(a[0],a[2],b[0],b[2]);if(l<.3)continue;let h=Math.atan2(b[0]-a[0],b[2]-a[2]);for(let q=off;q<l;q+=2.5)R.push([a[0]+(b[0]-a[0])*q/l,a[1]+((b[1]||a[1])-a[1])*q/l,a[2]+(b[2]-a[2])*q/l,h,i]),off=q+2.5-l;a=b}for(let t=0;t<2;t++){let Q=R.map(q=>q.slice());for(let i=1;i<R.length-1;i++)for(let m of[0,1,2])R[i][m]=(Q[i-1][m]+Q[i][m]*2+Q[i+1][m])/4}for(let i=0;i<R.length-1;i++)R[i][3]=Math.atan2(R[i+1][0]-R[i][0],R[i+1][2]-R[i][2]);return R};
const spread=(L,at)=>{let P=d.player,used=new Set(L),n=C.length*GAP,g=bl(at.x,at.z,n+40,n+260);if(!g)return line(L,at);let R=lay({pos:at,h:at.h},g[2],g[4]),i=0;for(let c of L){for(;i<R.length;i++){let q=R[i];if(!C.some(o=>o!==c&&!used.has(o)&&o.cv!=="heli"&&H2(o.pos.x,o.pos.z,q[0],q[2])<8)&&H2(q[0],q[2],P.pos.x,P.pos.z)>3)break}let q=R[i];if(q){put(c,q[0],q[2],q[3],q[1]);used.delete(c);i+=4}else{line([c],{...at,x:at.x-at.ux*GAP*(L.indexOf(c)+1),z:at.z-at.uz*GAP*(L.indexOf(c)+1)});used.delete(c)}}};
const line=(L,at)=>L.forEach((c,k)=>put(c,at.x-at.ux*GAP*k,at.z-at.uz*GAP*k,at.h));
const call=(role,n)=>{if(!B().X.own)return d.note("Konvoy için önce baron olmalısın");let P=d.player;if(P.dead||d.jail)return;if(by(role).length){let L=C.filter(c=>c.cv===role);if(L.some(c=>P.car===c))return d.note("Önce araçtan in");for(let c of L)drop(c);rt=null;return d.note(role==="pol"?"Polis konvoyu ayrıldı":role==="heli"?"Helikopter ayrıldı":role==="lim"?"Makam aracı gönderildi":"Koruma konvoyu ayrıldı")}
 if(role==="pol"&&d.wanted>2)return d.note("Bu kadar aranırken polis sana eskort veremez");
 let p=P.car?P.car.pos:P.pos,at=EK.park(p);if(H2(at.x,at.z,p.x,p.z)>90)return d.note("Yakında yol yok, konvoy gelemiyor");
 if(P.car&&lead&&TR.length>4){let q=TR[0],n1=TR[1],h=Math.atan2(n1[0]-q[0],n1[2]-q[2]);at={x:q[0],z:q[2],h,ux:Math.sin(h),uz:Math.cos(h)}}
 if(role==="heli"){mk(role,{x:p.x-60,z:p.z-60,h:.8,y:Mt(p.x,p.z)+45})}
 else{let used=C.filter(c=>c.cv!=="heli").length,L=[];for(let k=0;k<n;k++)L.push(mk(role,{x:at.x,z:at.z,h:at.h}));P.car?line(L,{...at,x:at.x-at.ux*GAP*used,z:at.z-at.uz*GAP*used}):spread(L,at)}J0.ok();
 d.note(role==="pol"?"🚓 Polis konvoyu emrinde: siren açık, küçük suçları kapatırlar":role==="heli"?"🚁 Koruma helikopterin tepende":role==="lim"?"Makam aracın geldi: F ile arkaya bin":"Koruma konvoyu geldi: arabana bin, seni takip ederler")};
const all=()=>{for(let q of ["koruma","pol"])if(by(q).length&&by(q).length<NN(q)){for(let c of by(q))d.player.car===c||drop(c)}let h=by("heli").length||!NN("heli"),k=by("koruma").length,p=by("pol").length,l=by("lim").length;if(k&&p&&l&&h){for(let c of C.slice())d.player.car===c||drop(c);return d.note("Konvoy dağıldı")}k||call("koruma",NN("koruma"));p||call("pol",NN("pol"));l||call("lim",1);h||call("heli",1)};
const go=(q,n)=>{EK.popX();let P=d.player,L=lim();if(!L||!q)return;let r=r4({x:q.x,z:q.z});if(!r)return;let o=r[0].pts[r[1]];if(H2(o[0],o[2],L.pos.x,L.pos.z)<30)return d.note("Zaten oradayız");EK.fade(1);setTimeout(()=>{try{
  if(L.dead||P.dead||d.jail)return;if(P.car!==L){P.car&&P.exit(!0);P.enter(L,2)}let m=d.mate;m&&!m.dead&&!m.task&&m.car!==L&&ut(m.car?m.car.pos:m.pos,L.pos)<60&&(m.car&&m.exit(!0),m.enter(L,3));
  for(let c of C)for(let p of c.crew)p.car||(p.a.pose=null,c.seats[p.cvs]||p.enter(c,p.cvs));
  let f=by("pol")[0]||by("koruma")[0]||L;let g=EK.park(L.pos);lead=f;rt=null;let Q=order(1),need=Math.ceil(Q.length*GAP/2.5),R=lay({pos:g,h:g.h},o[0],o[2]);
  if(R.length<8)return d.note("Oraya giden yol bulunamadı");let e=Math.min(need,R.length-6),at=R[e],hx=Math.sin(R[0][3]),hz=Math.cos(R[0][3]);TR=[];for(let k=need-e;k>0;k--)TR.push([R[0][0]-hx*k*2.5,R[0][1],R[0][2]-hz*k*2.5,0]);for(let k=0;k<=e;k++)TR.push([R[k][0],R[k][1],R[k][2],0]);
  sweep(at[0]+Math.sin(at[3])*8,at[2]+Math.cos(at[3])*8,7);put(f,at[0],at[2],at[3],at[1]);Q.forEach((c,k)=>{let q=TR[Math.max(0,TR.length-1-Math.round((k+1)*GAP/2.5))],m=TR[TR.indexOf(q)+1];put(c,q[0],q[2],Math.atan2(m[0]-q[0],m[2]-q[2]),q[1])});
  {let F=R.slice(e);rt={c:f,x:o[0],z:o[2],R:F,L:cum(F),s:0}}d.note(`${n} yolundayız. Hızlanmak için H, inmek için F`)}finally{EK.fade(0)}},500)};
const dest=()=>{let S=B().S,L=[];(d.way||d.dest)&&L.push(["Haritada işaretli yer","",()=>go(d.way||d.dest,"Hedef")]);S&&L.push(["Malikane","",()=>go(S.gate,"Malikane")]);d.mk?.p&&L.push(["Sıradaki hikâye görevi","",()=>go(d.mk.p,"Görev")]);for(let c of ft)L.push([c.id==="istb"?"İstanbul Anadolu":c.n.split(" —")[0],"Şehir merkezi",()=>go({x:c.cx,z:c.cz},"Şehir")]);EK.pop("Nereye gidelim efendim?","Şoförün sürer, konvoy eşlik eder",L)};
EK.cvIn=c=>{let P=d.player;if(c.cv!=="lim"){d.note(c.cv==="pol"?"Bu eskort aracın; kendi arabana ya da makam aracına bin":"Bu korumalarının aracı");return 1}if(P.enter(c,2)){d.way||d.dest?0:0;dest()}return 1};
EK.cvRows=()=>B().X.own?[[C.length?"Konvoy menüsü":"👑 Konvoy çağır",`Koruma: ${by("koruma").length?"yanında":"yok"} · Polis: ${by("pol").length?"yanında":"yok"} · Makam aracı: ${lim()?"yanında":"yok"}`,menu]]:[];
const menu=()=>{if(!B()?.X.own)return d.note("Konvoy için önce baron olmalısın: Telefon → Baronluk");let X_=f=>()=>{EK.popX();f()},l=lim(),P=d.player,near=l&&(P.car===l||ut(l.pos,Fl())<40);EK.pop("👑 Baron konvoyu","Kendi arabanı sürersen konvoy arkandan gelir",[...(near?[["Şoför beni götürsün","Arkaya otur, hedefi seç",dest]]:[]),[by("koruma").length&&by("pol").length&&l&&(by("heli").length||!NN("heli"))?"Bütün konvoyu gönder":"Bütün konvoyu çağır",`${NN("koruma")} koruma cipi, ${NN("pol")} polis aracı, makam aracı${NN("heli")?", helikopter":""}`,X_(all)],[`Konvoy boyu: ${SZ[sz][0]} (${tot(SZ[sz])} araç)`,`Değiştir: ${SZ[(sz+1)%3][0]} (${tot(SZ[(sz+1)%3])} araç)`,()=>{sz=(sz+1)%3;try{localStorage.bs_x17=sz}catch(e){}EK.popX();if(C.length&&!d.player.car){for(let c of C.slice())drop(c);all()}else C.length&&d.note("Yeni boy, konvoyu tekrar çağırınca geçerli");menu()}],[by("koruma").length?"Koruma konvoyunu gönder":"Koruma konvoyu",`${NN("koruma")} siyah cip, ${NN("koruma")*3} silahlı koruma`,X_(()=>call("koruma",NN("koruma")))],[by("pol").length?"Polis konvoyunu gönder":"Polis konvoyu",`${NN("pol")} sirenli ekip aracı; 2 yıldıza kadar aranmanı kapatır`,X_(()=>call("pol",NN("pol")))],[l?"Makam aracını gönder":"Zırhlı makam aracı","Şoförlü siyah araç",X_(()=>call("lim",1))],[by("heli").length?"Helikopteri gönder":"Koruma helikopteri","Tepende uçar, saldırana ateş eder",X_(()=>call("heli",1))]])};
addEventListener("keydown",e=>{e.code==="KeyO"&&d.on&&!Fe&&!d.popOn&&!e.repeat&&!d.player?.dead&&!d.jail&&menu()});
document.querySelector("#new")?.addEventListener("click",()=>{for(let c of C.slice())drop(c);rt=null;setLead(null)});
const TB=EK.tb;EK.tb=()=>{let r=TB();!d.touch&&B()?.X.own&&r.push(["Konvoy","tap","KeyO","h"]);return r};
const M0=EK.mm;EK.mm=(s,r)=>{M0(s,r);for(let c of C)c.dead||s(c.pos,r(c.cv==="pol"?"#4aa3ff":c.cv==="heli"?"#7dffb0":c.cv==="lim"?"#ffd23c":"#e8e8e8",4))};
const fly=dt=>{for(let c of by("heli")){let P=d.player,q=P.car?P.car.pos:P.pos,a=d.t*.3,mv=P.car&&P.car.speed>5,x=q.x+(mv?-Math.sin(P.car.h)*14:Math.cos(a)*24),z=q.z+(mv?-Math.cos(P.car.h)*14:Math.sin(a)*24),y=Mt(q.x,q.z,q.y+1)+40;if(H2(c.pos.x,c.pos.z,q.x,q.z)>190){c.pos.set(q.x-90,y,q.z-90);c.vx=c.vz=c.vy=0}
 let X=x-c.pos.x,Z=z-c.pos.z,D=Math.hypot(X,Z)||1,k=Math.min(1,D/22),g=Math.sin(c.h),A=Math.cos(c.h),u=X/D*k,p=Z/D*k;c.ctl={z:u*g+p*A,x:-(u*A-p*g),y:w0((y-c.pos.y)*.15,-1,1),yaw:w0(Ve(c.h,D>12?Math.atan2(X,Z):P.car?P.car.h:c.h),-1,1)};c.pw=1;for(let m of c.crew)m.pos.copy(c.pos)}};
const T0=EK.tick;EK.tick=dt=>{T0(dt);if(!d.on||!d.player||!C.length)return;try{let P=d.player;for(let c of C.slice()){if(c.dead||!d.cars.includes(c)||!c.crew.length&&c!==P.car){let r=c.cv;if(c===P.car)continue;if(rt&&rt.c===c){let n=SO.find(o=>o!==c&&!o.dead&&o.crew.length);if(n){rt.c=n;rt.s=Math.max(0,(rt.s||0)-40);n.path=[]}else rt=null}d.note(r==="pol"?"Bir polis eskortu saf dışı kaldı":r==="heli"?"Koruma helikopteri düştü":r==="lim"?"Makam aracı kaybedildi":"Bir koruma cipi kaybedildi");c.dead?(C.splice(C.indexOf(c),1),c.cv=null,c.keep=!1,c.crew.forEach(p=>{p.keep=!1})):drop(c)}}
 if(d.jail){for(let c of C.slice())drop(c);rt=null;return}track();crew(dt);fly(dt);
 if(by("pol").length&&d.wanted&&!d.mis){if(d.wanted>2){for(let c of by("pol"))drop(c);rt=null;d.note("🚓 Polis konvoyu ayrıldı: bu kadar suçu örtemezler")}else if((wT+=dt)>4){wT=0;f3();d.note("🚓 Polis konvoyun olayı kapattı")}}else wT=0}catch(e){err++<3&&console.error("ek17",e)}};
EK._k={SZ,get sz(){return sz},set sz(v){sz=v},get C(){return C},get TR(){return TR},get rt(){return rt},get lead(){return lead},call,all,go,menu,order,drop};
})();
