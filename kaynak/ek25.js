// ek25.js — koruma cipindeki makineli tüfeği oyuncu kullanır
(()=>{
const K=()=>EK._k,GN={dmg:34,range:220,k:1};let M=null,el=null,err=0;
const cross=v=>{if(!el){if(!v)return;el=document.createElement("div");el.style.cssText="position:fixed;left:50%;top:50%;width:34px;height:34px;margin:-17px;z-index:4;pointer-events:none;border:2px solid #fff;border-radius:50%;box-shadow:0 0 3px #000,inset 0 0 3px #000;background:radial-gradient(circle,#ff4b3a 0 2px,transparent 3px)";document.body.append(el)}el.style.display=v?"block":"none"};
// şoför, oyuncunun yön tuşlarıyla sürer
const surus=(c,dt)=>{let e=d.lock||EK.nisOn,j=e?{}:d.joy||{},x=e?0:(Jt.KeyD?1:0)-(Jt.KeyA?1:0)+(j.x||0),y=e?0:(Jt.KeyW?1:0)-(Jt.KeyS?1:0)+(j.y||0);if(!c.seats[0]||c.seats[0].dead){c.thr=0;c.brk=1;return}c.thr=w0(y,-1,1);c.hb=!e&&!!Jt.Space;c.brk=c.hb&&c.speed<1||Math.abs(y)<.05&&c.speed<2?1:0;c.st=At(c.st,w0(-x,-1,1),x?4.6:8,dt)};
EK.mgBin=c=>{let P=d.player;EK.popX();if(!c||c.dead||P.dead)return 0;if(c.speed>3){d.note("Cip durunca binebilirsin");return 1}let g=c.gn;K().dur();if(g&&!g.dead&&g.car===c&&g.seat===2){g.exit(!0);g.cvs=3;g.a.pose=null;g.enter(c,3)}P.car&&P.exit(!0);if(!P.enter(c,2)){d.note("Tüfeğin başı dolu");return 1}P.a.play("m_idle_neutral_01");P.aiming=!1;c.pk=null;c.script=surus;c.mt=null;M={c,y:c.mg.rotation.y,b:0,n:0};EK.mgC=c;K0.d=6.4;K0.yaw=c.h;K0.pitch=-.18;it.l=it.r=0;cross(1);J0.reload?.();d.note(d.touch?"🔫 Tüfek sende! Sol çubuk: araç, ekranı kaydır: nişan, Ateş: tara":"🔫 Tüfek sende! WASD: araç, fare: nişan, sol tık: tara, F: in");return 1};
const birak=()=>{let c=M.c,g=c.gn;M=null;EK.mgC=null;cross(0);if(c.dead)return;c.script=K().drive;c.thr=0;c.brk=1;if(g&&!g.dead&&g.car===c&&g.seat!==0&&!c.seats[2]){g.exit(!0);g.cvs=2;g.enter(c,2);g.a.play("m_idle_neutral_01")}};
const yak=()=>{let p=Fl(),b=null,bd=45;for(let c of K().C)if(c.mg&&!c.dead&&c.cv){let s=ut(c.pos,p);s<bd&&(bd=s,b=c)}return b};
const R0_=EK.nisRows;EK.nisRows=()=>{let r=R0_(),c=!M&&yak();c&&r.push(["🔫 Makineliye ben geçeyim","Cipin üstündeki tüfeği sen kullan",()=>EK.mgBin(c)]);return r};
const CI=EK.cvIn;EK.cvIn=c=>(c.cv==="lim2"&&EK.limDeg(c),c.cv==="koruma"&&c.mg?EK.mgBin(c):CI(c));
const T0=EK.tick;EK.tick=dt=>{T0(dt);if(!M)return;try{let P=d.player,c=M.c;if(!d.on||P.car!==c||P.dead||c.dead||d.jail||!c.cv)return birak();
 if(P.seat!==2){P.exit(!0);return birak()}c.script!==surus&&(c.script=surus);K0.idle=0;cross(!Fe&&!EK.nisOn);
 let r=Ve(c.h+M.y,K0.yaw);M.y+=w0(r,-5.5*dt,5.5*dt);c.mg.rotation.y=M.y;let R=P.a.root;if(!P.an){R.rotation.set(0,M.y,0);R.position.set(-Math.sin(M.y)*.6,c.T.H-1.12,-.35-Math.cos(M.y)*.6)}
 if((M.b-=dt)<0&&it.l&&!d.lock&&!EK.nisOn&&!Fe&&Math.abs(r)<.3){M.b=.075;M.n++;let s=c.local(Math.sin(M.y)*1.35,c.T.H+.46,-.35+Math.cos(M.y)*1.35),v=A9().p.clone().sub(s).normalize(),f=.009;v.add(l0(t0(-f,f),t0(-f,f),t0(-f,f))).normalize();E9(s,v,P,GN,s);Zt.muzzle(s,v);J0.gun(c.pos,.8);d.shake=Math.max(d.shake||0,.1);M.n%4||(d.noise={x:c.pos.x,z:c.pos.z,t:2})}
 }catch(e){err++<3&&console.error("ek25",e)}};
EK._aim=(y,p)=>{K0.yaw=y;p!==void 0&&(K0.pitch=p)};EK._m={get M(){return M},yak};
})();
