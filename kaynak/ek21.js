// ek21.js — gerçek menteşeli araç kapıları, binme / inme / yuvarlanma hareketleri
(()=>{
const DR=[],AN=[],cache=new WeakMap(),dm=new WeakMap();let inner=null,err=0;
const grd=c=>c&&!c.T.fly&&!c.T.bike&&!c.T.boat&&c.T.sh!=="tank"&&!!c.q?.seat&&!c.dead;
// üçgenleri kapı kutusunun düzlemlerinden keser: [kapı parçası, geri kalan gövde]
const cut=(g,key,P)=>{let m=cache.get(g);m||cache.set(g,m=new Map());if(m.has(key))return m.get(key);
 let N=Object.keys(g.attributes),A=N.map(n=>g.attributes[n]),Z=A.map(a=>a.itemSize),off=[],S=0;for(let z of Z){off.push(S);S+=z}let po=off[N.indexOf("position")],ix=g.index,cnt=ix?ix.count:A[0].count;
 let rd=i=>{let v=new Array(S),k=0;for(let j=0;j<A.length;j++)for(let c=0;c<Z[j];c++)v[k++]=A[j].getComponent(i,c);return v},I=[],O=[],gi=[],go=[],AP=g.attributes.position,DI=(i,p)=>AP.getX(i)*p[0]+AP.getY(i)*p[1]+AP.getZ(i)*p[2]-p[3],D=(v,p)=>v[po]*p[0]+v[po+1]*p[1]+v[po+2]*p[2]-p[3];
 let fan=(Q,T)=>{for(let k=1;k<Q.length-1;k++)T.push(Q[0],Q[k],Q[k+1])},G=g.groups.length?g.groups:[{start:0,count:cnt,materialIndex:0}];
 for(let q of G){let i0=I.length,o0=O.length,e=Math.min(cnt,q.start+q.count);for(let t=q.start;t+2<e;t+=3){let a=ix?ix.getX(t):t,b=ix?ix.getX(t+1):t+1,c=ix?ix.getX(t+2):t+2;
   if(P.some(p=>DI(a,p)<=0&&DI(b,p)<=0&&DI(c,p)<=0)){O.push(a,b,c);continue}let Q=[rd(a),rd(b),rd(c)];
   for(let p of P){let a=[],b=[];for(let k=0;k<Q.length;k++){let u=Q[k],v=Q[(k+1)%Q.length],x=D(u,p),y=D(v,p);(x>=0?a:b).push(u);if(x>0&&y<0||x<0&&y>0){let f=x/(x-y),w=u.map((c,j)=>c+(v[j]-c)*f);a.push(w);b.push(w)}}b.length>2&&fan(b,O);Q=a;if(Q.length<3)break}
   Q.length>2&&fan(Q,I)}
  gi.push([i0,I.length-i0,q.materialIndex]);go.push([o0,O.length-o0,q.materialIndex])}
 let mk=(L,gr)=>{let r=new X0;N.forEach((n,j)=>{let f=new Float32Array(L.length*Z[j]),k=0;let aj=A[j],z=Z[j];for(let v of L)if(typeof v==="number"){f[k++]=aj.getX(v);z>1&&(f[k++]=aj.getY(v));z>2&&(f[k++]=aj.getZ(v));z>3&&(f[k++]=aj.getW(v))}else for(let c=0;c<z;c++)f[k++]=v[off[j]+c];r.setAttribute(n,new et(f,Z[j]))});g.groups.length&&gr.forEach(x=>r.addGroup(...x));r.userData={...g.userData};delete r.userData.own;r.computeBoundingSphere();return r};
 let r=I.length?[mk(I,gi),mk(O,go)]:null;m.set(key,r);return r};
const two=m=>m;EK.cut=cut;
// kapıyı hazırla: seat 0 sürücü, 1 ön yolcu, 2-3 arka
const make=(c,s)=>{let p=c.seatPos(s),f=c.seatPos(0)[2],sg=s%2?-1:1,W=c.T.W/2,H=c.T.H,z1=s>1?f-.44:f+.74,z0=s>1?f-1.36:f-.42,y0=.27+(H>2.1?.3:0),xi=W-.4,P=[[sg,0,0,xi],[0,0,1,z0],[0,0,-1,-z1],[0,1,0,y0],[0,-1,0,-(H-.1)]],g=new ie,ps=[],key=`${s}|${W}`;
 inner??=st({color:1185560,roughness:.9,side:1});g.position.set(sg*(W-.03),0,z1);
 for(let m of c.body.children.slice()){if(!m.isMesh||!m.visible||m.userData.nodent||m.userData.dr||m===c.tur||m===c.rot||m.position.lengthSq()>1e-4||m.material===c.tail||m.material===pt.head)continue;let r=cut(m.geometry,key,P);if(!r)continue;
  let q=new L0(r[0],m.material),gl=m===c.glass;q.castShadow=!gl;q.userData.dr=1;q.userData.glass=m.userData.glass;q.position.set(-g.position.x,0,-g.position.z);g.add(q);let it_={m,a:m.geometry,o:r[1],q,b:null};
  if(!gl&&m===c.pm){let k=new L0(r[0],inner);k.userData.dr=1;k.position.copy(q.position);g.add(k);it_.b=new L0(r[1],inner);it_.b.userData.dr=1;it_.b.userData.nodent=1;c.body.add(it_.b)}
  m.geometry=r[1];ps.push(it_)}
 if(!ps.length)return null;c.body.add(g);return{c,s,sg,g,ps,a:0,h:0}};
const undo=D=>{let ok=D.ps.every(p=>p.m.geometry===p.o);for(let p of D.ps){p.b&&D.c.body.remove(p.b);ok&&(p.m.geometry=p.a)}if(ok)D.c.body.remove(D.g);else D.g.rotation.y=0;
 D.c.drs&&(D.c.drs[D.s]=null)};
// kapıyı aç; hold saniye sonra kendisi kapanır
EK.kapi=(c,s=0,hold=1)=>{try{if(!grd(c)||s>3||vt.position.distanceTo(c.pos)>48)return 0;c.drs??=[];let D=c.drs[s];if(!D){if(DR.length>=10||c.drs.some((x,i)=>x&&i%2===s%2))return 0;D=make(c,s);if(!D)return 0;c.drs[s]=D;DR.push(D);Se(.05,2600,.25*Ee(c.pos),"highpass")}D.h=Math.max(D.h,hold);return 1}catch(e){err++<3&&console.error("ek21k",e);return 0}};
const doors=dt=>{for(let i=DR.length;i--;){let D=DR[i],c=D.c;if(!d.cars.includes(c)){DR.splice(i,1);continue}D.h-=dt;if(c.speed>5)D.h=Math.min(D.h,0);let t=D.h>0?1:0;D.a=w0(D.a+(t?4.2:-4.8)*dt,0,1);let e=D.a*D.a*(3-2*D.a);D.g.rotation.y=-D.sg*e*1.13;if(!t&&D.a<=0||c.dead){undo(D);DR.splice(i,1);c.dead||(Se(.07,420,.5*Ee(c.pos),"lowpass",.8,160),Se(.03,1900,.16*Ee(c.pos),"highpass"))}}};
// ---------- koltuğa girip çıkarken beden kayar, ışınlanmaz ----------
const E0=Ue.prototype.enter,X1=Ue.prototype.exit,near=p=>vt.position.distanceTo(p)<42;
const old=p=>p._s!==void 0&&d.t-p._s>.5;
Ue.prototype.enter=function(c,s=0){let f=this.car?null:this.pos.clone(),h=this.h,ok=old(this)&&f&&grd(c)&&!this.dead&&near(c.pos)&&ut(f,c.pos)<5&&c.speed<4,r=E0.call(this,c,s);if(r!==!1&&ok){let sg=s%2?-1:1,p=c.seatPos(s);EK.kapi(c,s,.5);AN.push(this.an={p:this,c,s,t:0,T:.42,in:1,f:[sg*(c.T.W/2+.5),Math.max(-.2,Mt(c.pos.x,c.pos.z,c.pos.y+1)-c.pos.y),p[2]+.05],y:-sg*Math.PI/2})}return r};
Ue.prototype.exit=function(t){let c=this.car,s=this.seat,ok=c&&old(this)&&grd(c)&&!this.dead&&near(c.pos)&&c.speed<4&&!this.an,w=ok?c.local(...c.seatPos(s)):null,r=X1.call(this,t);if(ok&&!this.car&&ut(w,this.pos)<3.5){EK.kapi(c,s,.55);AN.push(this.an={p:this,c,s,t:0,T:.38,in:0,w,y:c.h+(s%2?-1:1)*1.1})}else this.an=null;return r};
const LG=EK.legs;EK.legs=(p,f)=>LG(p,f||!!p.an);
const anim=dt=>{for(let o of d.peds)o._s===void 0&&(o._s=d.t);for(let i=AN.length;i--;){let a=AN[i],p=a.p,R=p.a.root;a.t+=dt;let k=w0(a.t/a.T,0,1),e=k*k*(3-2*k);if(p.an!==a||p.dead||p.gone||k>=1||a.in!==(p.car?1:0)||a.in&&p.car!==a.c){p.an===a&&(p.an=null);AN.splice(i,1);continue}
  if(a.in){let q=a.c.seatPos(a.s);R.position.set(a.f[0]+(q[0]-a.f[0])*e,a.f[1]+(q[1]-a.f[1])*e-Math.sin(e*Math.PI)*.1,a.f[2]+(q[2]-a.f[2])*e);R.rotation.y=a.y*(1-e);R.rotation.x=Math.sin(e*Math.PI)*.35}
  else{let q=p.pos;R.position.set(a.w.x+(q.x-a.w.x)*e,a.w.y+(q.y-a.w.y)*e,a.w.z+(q.z-a.w.z)*e);R.rotation.x=Math.sin(e*Math.PI)*.4}}
 for(let p of d.peds){let b=p.tb;if(!b)continue;b.t-=dt;if(b.t<=0||p.dead||p.car||!(p.down>0)){p.tb=null;continue}b.r+=b.v*dt*Math.min(1,b.t*1.6);p.a.root.rotateY(b.r);if((b.d=(b.d||0)-dt)<0){b.d=.12;Zt.dust(p.pos.x,p.pos.y+.1,p.pos.z,.18)}}};
// ---------- oyuncu iner; hızlıyken atlayıp yuvarlanır ----------
EK.cik=P=>{let c=P.car;if(!c)return;if(!grd(c)||c.T.sh==="tank")return P.exit();
 if(c.speed>8){let s=P.seat%2?-1:1,v=c.speed,vx=c.vx,vz=c.vz;EK.kapi(c,P.seat,.7);P.exit(!0);P.kx=vx*.75;P.kz=vz*.75;P.vy=1.6;P.jmp=!0;P.gr=!1;P.h=c.h+s*Math.PI/2;P.down=Math.min(2,.7+v*.045);P.tb={t:P.down,r:0,v:11*s};J0.punch(P.pos);P.hurt(Math.min(70,(v-8)*2.1));d.shake=.35;return}
 if(P.seat===0){c.thr=0;c.brk=1}if(!EK.kapi(c,P.seat,.9))return P.exit();if(P.cx)return;P.cx=1;s4(.24,()=>{P.cx=0;P.car===c&&!P.dead&&P.exit();K0.d=3.6})};
const GI=EK.getIn;EK.getIn=c=>{GI(c);let P=d.player;if(!P.car&&P.busy>0&&grd(c)){let l=P.busy>1;s4(l?.72:.08,()=>!P.car&&EK.kapi(c,0,l?.9:.8))}};
// ---------- şoförü yakasından tutup yola atma ----------
const JK=EK.jacked;EK.jacked=(n,by)=>{JK(n,by);if(n.dead)return;n.down=Math.max(n.down||0,1.5);n.tb={t:1,r:0,v:n.h>0?9:-9};n.kx*=1.5;n.kz*=1.5};
const T0=EK.tick;EK.tick=dt=>{T0(dt);if(!d.on)return;try{doors(dt);anim(dt)}catch(e){err++<3&&console.error("ek21",e)}};
EK._d={DR,AN,make,grd};
})();
