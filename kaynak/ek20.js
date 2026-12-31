// ek20.js — ordu: 5 helikopter düzeni, halatla inen tim, makineli tüfekli cipler, savaş jetleri
(()=>{
const H2=(a,b,c,e)=>Math.hypot(a-c,b-e),ang=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),K=()=>EK._k,B=()=>EK._b;
let T=[],dq=0,cd=0,chk=0,calm=0,jt_=0,err=0,hpL=0;// T: inen tim
// ---------- düşman seçimi ----------
const foe=o=>!o.dead&&!o.gone&&o.k!=="npc"&&o.k!=="hero"&&(o===EK._e?.tgt||o.k==="gang"&&(o.st==="fight"||o.car)||o.k==="cop"&&d.wanted>=2&&!d.surr&&!d.cop),pos=o=>o.car?o.car.pos:o.pos;
EK.cvFoe=foe;
const near=(p,R,see)=>{let b=null,bd=R;if(EK.nofire||d.hold)return b;for(let o of d.peds){if(!foe(o))continue;let s=ut(pos(o),p);if(s<bd&&(!see||Gi(see,o.eye())))bd=s,b=o}return b};
// ---------- üstü makineli tüfekli cip ----------
EK.mgun=(c,g)=>{let m=new ie,q=new ht,DK=[.07,.07,.08],GR=[.16,.17,.15];q.cyl(0,0,0,.42,.42,.07,18,GR);q.box(-.05,.05,-.05,.05,.42,.05,DK);q.box(-.09,.36,-.3,.09,.54,.32,DK);q.box(-.035,.43,.3,.035,.5,1.25,DK);q.box(-.055,.41,1.05,.055,.52,1.2,GR);q.box(.09,.3,-.12,.3,.5,.16,[.3,.32,.2]);for(let s of[-1,1])q.box(s*.12,.12,.3,s*.52,.72,.34,GR);let o=new L0(q.geo(),st({vertexColors:!0,roughness:.6,metalness:.3}));o.castShadow=!0;m.add(o);m.position.set(0,c.T.H-.02,-.35);c.body.add(m);c.mg=m;c.gn=g;g.a.root.position.set(0,c.T.H-1.12,-.95);g.a.play("m_idle_neutral_01")};
const MGS={dmg:26,range:130,k:1};
const dur=(c,g)=>{let y=c.mg.rotation.y;g.a.root.rotation.y=y;g.a.root.position.set(-Math.sin(y)*.6,c.T.H-1.12,-.35-Math.cos(y)*.6)};
const mgT=(c,dt)=>{let g=c.gn;if(!g||g.dead||g.car!==c){c.mg.rotation.y*=.9;return}let e=c.local(0,c.T.H+.42,-.35);if((c.ms=(c.ms||0)-dt)<0){c.ms=.4;c.mt=near(c.pos,95,e)}let t=c.mt;if(!t||t.dead||t.gone){c.mt=null;c.mg.rotation.y=At(c.mg.rotation.y,0,2,dt);dur(c,g);return}
 let q=pos(t),a=Ve(c.h,Math.atan2(q.x-e.x,q.z-e.z)),r=Ve(c.mg.rotation.y,a);c.mg.rotation.y+=w0(r,-3.4*dt,3.4*dt);let y=c.mg.rotation.y;dur(c,g);
 if(Math.abs(r)<.12&&(c.mb=(c.mb||0)-dt)<0){c.mn=(c.mn||0)+1;c.mb=c.mn%9?.085:.7;let s=c.local(Math.sin(y)*1.3,c.T.H+.45,-.35+Math.cos(y)*1.3),v=t.eye().sub(s).normalize(),f=.018;v.add(l0(t0(-f,f),t0(-f,f),t0(-f,f))).normalize();if(!ally(s,v,H2(q.x,q.z,s.x,s.z))){E9(s,v,g,MGS,s);Zt.muzzle(s,v);c.mn%2&&J0.gun(c.pos,.7)}}};
// ateş hattında dost varsa ateş etme
const ally=(s,v,D)=>{for(let o of[d.player,d.mate,...T,...K().C.flatMap(c=>c.crew)]){if(!o||o.dead||o.car)continue;let x=o.pos.x-s.x,z=o.pos.z-s.z,k=x*v.x+z*v.z;if(k>1.5&&k<D&&Math.abs(x*v.z-z*v.x)<.8)return!0}return!1};
// ---------- helikopter düzeni ----------
EK.heliP=(c,q)=>{let L=K().by("heli"),i=L.indexOf(c),n=L.length,P=d.player,mv=P.car&&P.car.speed>5;if(n<2)return null;if(mv){let h=P.car.h,b=14+16*Math.ceil(i/2),s=i?(i%2?1:-1)*15*Math.ceil(i/2):0;return{x:q.x-Math.sin(h)*b+Math.cos(h)*s,z:q.z-Math.cos(h)*b-Math.sin(h)*s,y:i*4}}let a=d.t*.22+i*6.2832/n;return{x:q.x+Math.cos(a)*38,z:q.z+Math.sin(a)*38,y:i*5}};
// ---------- halatla inen tim ----------
const spotAt=(x,z,y)=>{let r={x,z};return Mt(x,z,1e3)-Mt(x,z,y+1.5)<.8&&Math.abs(Mt(x,z,1e3)-y)<4&&!h2(r,.6,Mt(x,z,y+1.5))};
const spot=k=>{let P=d.player,p=Fl();for(let j=0;j<26;j++){let a=k*2.1+j*.8,r=8+j*.9,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;if(spotAt(x,z,p.y)&&!d.cars.some(c=>H2(c.pos.x,c.pos.z,x,z)<3.4&&Math.abs(c.pos.y-p.y)<4))return{x,z}}return null};
EK.acil=man=>{let P=d.player,L=K().by("heli").filter(c=>!c.dp&&!c.ap&&c.seats[0]);if(!B().X.own||P.dead||d.jail)return 0;if(!L.length)return man&&d.note("Yanında helikopter yok. Önce konvoydan helikopter çağır"),0;let room=10-T.filter(t=>!t.dead).length;if(room<2)return man&&d.note("Tim zaten yanında"),0;let n=0;for(let c of L.slice(0,Math.min(3,Math.ceil(room/3)))){let s=spot(n);if(!s)continue;c.dp={...s,n:Math.min(3,room),t:0,w:0};room-=c.dp.n;n++;if(room<1)break}
 if(!n)return man&&d.note("Burada inecek açık alan yok"),0;cd=70;d.note("🚁 Acil durum! Güvenlik timi helikopterden iniyor");return 1};
const troop=(c,s)=>{let x=s.x+t0(-.5,.5),z=s.z+t0(-.5,.5),p=new Ue(T.length%2?"Business_Male_04":"Business_Male_02",x,z,{k:"npc",hp:240,acc:.72,y:c.pos.y-1.2});p.keep=!0;p.give(T.length%3===2?4:2,9999);p.name="Güvenlik timi";p.label="tim üyesini";p.fol=1;p.rope=c;p.ix=[-1.2,1.2,-2,2,-2.8,2.8,-3.6,3.6,-4.4,4.4][T.length%10];p.task=slide;T.push(p);return p};
const slide=(p,dt)=>{let g=Mt(p.pos.x,p.pos.z,p.pos.y+.6);p.vy=0;p.sp=0;p.pos.y=Math.max(g,p.pos.y-6.5*dt);p.a.pose="up";if(p.pos.y<=g+.05){p.rope=null;p.a.pose=null;p.task=duty;p.say(Lt(["Yerdeyiz!","Alan güvene alınıyor!","Baronu koruyun!"]))}};
const duty=(p,dt)=>{let E=EK._e,t=E?.tgt;if(t&&!t.dead)return E.hunt(p,dt);if(E?.O.m==="bekle")return E.wait(p,dt);if(d.player.car){if(!B().fight(p,dt,45))p.move(dt,0,p.h);return}B().follow(p,dt)};
const HL=EK.hLand;EK.hLand=(c,dt)=>{let s=c.dp;if(!s)return HL(c,dt);s.t+=dt;let g=Mt(s.x,s.z,1e3),y=g+15,X=s.x-c.pos.x,Z=s.z-c.pos.z,D=Math.hypot(X,Z)||1,k=Math.min(1,D/22),a=Math.sin(c.h),b=Math.cos(c.h),u=X/D*k,v=Z/D*k,yy=D>14?y+12:y;c.ctl={z:u*a+v*b,x:-(u*b-v*a),y:w0((yy-c.pos.y)*.25,-1,1),yaw:D>12?w0(Ve(c.h,Math.atan2(X,Z)),-1,1):0};c.pw=1;
 if(!c.rp){let q=new ht;q.cyl(0,-14.5,0,.035,.035,14.5,6,[.12,.1,.07]);c.rp=new L0(q.geo(),st({vertexColors:!0}));c.rp.position.set(1.15,.6,.2);c.g.add(c.rp)}let on=D<3.2&&Math.abs(y-c.pos.y)<3;c.rp.visible=on||s.w>0&&s.n>0;
 if(on&&s.n>0&&(s.w-=dt)<0){s.w=.9;s.n--;let q=c.local(1.15,0,.2);troop(c,{x:q.x,z:q.z})}if(s.n<=0&&!T.some(p=>p.rope===c)&&(s.e=(s.e||0)+dt)>1||s.t>26){c.dp=null;c.rp.visible=!1}return 1};
const troops=dt=>{let P=d.player,q=Fl();if(T.length){let hot=d.wanted>=2||!!near(q,60);calm=hot?0:calm+dt}else calm=0;for(let i=T.length;i--;){let p=T[i];if(p.dead||p.gone){p.dead&&(p.keep=!1);T.splice(i,1);continue}if(p.rope){if(p.rope.dead||!d.cars.includes(p.rope))p.rope=null,p.task=duty,p.a.pose=null;continue}if(p.task!==duty)p.task=duty;let D=ut(p.pos,q),see=Tl(p.pos.x,p.pos.y,p.pos.z);if(D>150||calm>75&&!see&&D>14||calm>110&&D>25){p.keep=!1;p.remove();T.splice(i,1)}}};
// ---------- savaş jetleri: kendi çemberinde uçar, gerekirse füze atar ----------
const jets=dt=>{let L=K().by("jet"),q=Fl();L.forEach((c,i)=>{let s=c.fl??={a:i*.5,x:q.x,z:q.z,y:Math.max(q.y,0)+170+i*22,cd:4+i*3,rl:0};if(H2(s.x,s.z,q.x,q.z)>900)s.x=q.x,s.z=q.z;s.x=At(s.x,q.x,.6,dt);s.z=At(s.z,q.z,.6,dt);s.a+=dt*.33;let R=270+i*26,x=s.x+Math.cos(s.a)*R,z=s.z+Math.sin(s.a)*R,gy=c2(x,z),y=s.y=At(s.y,Math.max(q.y+150,gy+95)+i*22,.5,dt);c.spd=0;c.vx=c.vz=c.vy=0;c.pit=0;c.hp=c.T.hp;c.pos.set(x,y,z);c.h=Math.atan2(-Math.sin(s.a),Math.cos(s.a));c.g.position.copy(c.pos);c.g.rotation.set(0,c.h,.62,"YXZ");c.gear&&(c.gear.visible=!1);c.g.updateMatrixWorld(!0);for(let p of c.crew)p.pos.copy(c.pos);s.cd-=dt})};
const safe=q=>H2(q.x,q.z,Fl().x,Fl().z)>24&&![d.mate,...T,...B().GD,...B().MN,...K().C.flatMap(c=>c.crew)].some(p=>p&&!p.dead&&!(p.car&&p.car.T.fly)&&H2(pos(p).x,pos(p).z,q.x,q.z)<12)&&!d.peds.some(p=>p.k==="civ"&&!p.dead&&H2(p.pos.x,p.pos.z,q.x,q.z)<8);
const strike=(c,q)=>{c.fl.cd=11;let s=c.pos.clone(),v=l0(q.x,Mt(q.x,q.z,(q.y||0)+2)+.4,q.z),D=v.clone().sub(s),N=26;J0.gun(q,1.4);for(let k=0;k<N;k++)s4(k*.03,()=>{let p=s.clone().addScaledVector(D,k/N);Zt.smoke(p.x,p.y,p.z,1.1,.6);k%3||Zt.fire(p.x,p.y,p.z)});s4(N*.03,()=>{if(safe(v))wl(v,c.crew[0])})};
EK.jetVur=()=>{let L=K().by("jet").filter(c=>c.fl&&c.crew[0]&&!c.crew[0].dead);if(!L.length)return d.note("Savaş jetin yok. Konvoy boyunu Ordu yap");let c=L.sort((a,b)=>a.fl.cd-b.fl.cd)[0];if(c.fl.cd>0)return d.note(`Jetler dönüş yapıyor, ${Math.ceil(c.fl.cd)} saniye bekle`);let A=A9().p,q={x:A.x,y:A.y,z:A.z};if(EK._e?.tgt&&!EK._e.tgt.dead)q=pos(EK._e.tgt);if(H2(q.x,q.z,Fl().x,Fl().z)>240)return d.note("Hedef çok uzak");if(!safe(q))return d.note("Oraya vurulamaz: sen, adamların ya da siviller çok yakın");strike(c,{x:q.x,y:q.y,z:q.z});d.note("✈ Jet saldırıyor!")};
// ---------- iç içe geçen konvoy araçlarını ayır ----------
const circ=c=>{let r=c.T.W/2,k=c.T.L/2-r,s=Math.sin(c.h),a=Math.cos(c.h);return[[c.pos.x+s*k,c.pos.z+a*k],[c.pos.x,c.pos.z],[c.pos.x-s*k,c.pos.z-a*k]]};
EK.hitCv=(a,b,x=0,z=0,m=.12)=>{if(Math.abs(a.pos.y-b.pos.y)>2.2)return!1;let D=(a.T.L+b.T.L)/2+1;if(Math.abs(a.pos.x+x-b.pos.x)>D||Math.abs(a.pos.z+z-b.pos.z)>D)return!1;let r=(a.T.W+b.T.W)/2+m,A=circ(a),C=circ(b);for(let p of A)for(let q of C)if(H2(p[0]+x,p[1]+z,q[0],q[1])<r)return!0;return!1};
// ---------- döngü ----------
const T0=EK.tick;EK.tick=dt=>{T0(dt);if(!d.on||!d.player||!B()?.S?.R)return;try{let P=d.player,C=K().C;for(let c of C)c.mg&&mgT(c,dt);jets(dt);troops(dt);cd-=dt;
 if((chk-=dt)<0){chk=.4;let q=Fl(),hurt=P.hp<hpL-2;hpL=P.hp;if(!P.dead&&!d.jail&&!d.surr&&!EK.nofire){let n=0;for(let o of d.peds)foe(o)&&ut(pos(o),q)<50&&n++;let slow=!P.car||P.car.speed<4;if(cd<=0&&slow&&(n>=3||n&&hurt||d.wanted>=3&&n))EK.acil()||(cd=6);
   let J=C.filter(c=>c.cv==="jet"&&c.fl&&c.fl.cd<=0);if(J.length&&n>=2){let b=null;for(let o of d.peds)if(foe(o)&&ut(pos(o),q)<150&&safe(pos(o))){b=o;break}b&&strike(J[0],{...pos(b)})}}}
 if((P.dead||d.jail)&&T.length){for(let p of T){p.keep=!1;p.dead||p.remove()}T.length=0}
 }catch(e){err++<3&&console.error("ek20",e)}};
document.querySelector("#new")?.addEventListener("click",()=>{for(let p of T)p.dead||p.gone||p.remove();T.length=0;cd=0});
EK._yol=()=>B1;EK._uc=()=>[ft[0].x1,ft[1].x,je.bz];EK._engel=(x,z,y)=>{let p={x,z},g=Mt(x,z,y+2);if(Math.abs(g-y)>1)return["zemin",+(g-y).toFixed(1)];return h2(p,.3,y+.6)?["kati"]:0};
EK._t={get T(){return T},near,foe,strike,safe};
})();
