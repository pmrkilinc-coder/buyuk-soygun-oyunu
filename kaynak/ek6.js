// ek6.js — cam çatlağı, tekne, dalış, havaray, tehdit, kılıftaki silah, aileler
(()=>{
const G=EK._g,ang=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),TL=n=>"₺"+Math.round(n).toLocaleString("tr-TR");
let X={ch:[],deed:[]};try{Object.assign(X,JSON.parse(localStorage.bs_x6||"{}"))}catch(e){}
const sv=()=>{try{localStorage.bs_x6=JSON.stringify(X)}catch(e){}};
document.querySelector("#new")?.addEventListener("click",()=>{X={ch:[],deed:[]};sv()});
// ===== cam: delik + çatlak, üçüncü isabette dağılır =====
let crk=null,crk2=null,hmat=null,hgeo=null;
const crackMat=uv=>{if(!uv)return crk2??=st({color:13298920,transparent:!0,opacity:.72,roughness:.35});if(crk)return crk;let tx=It(Gt(256,256,c=>{c.clearRect(0,0,256,256);c.fillStyle="rgba(150,180,200,.34)";c.fillRect(0,0,256,256);c.strokeStyle="rgba(255,255,255,.85)";for(let k=0;k<5;k++){let cx=t0(256),cy=t0(256);for(let j=0;j<9;j++){let a=t0(6.28),x=cx,y=cy;c.lineWidth=t0(.6,1.6);c.beginPath();c.moveTo(x,y);for(let s=0;s<5;s++){a+=t0(-.5,.5);x+=Math.cos(a)*t0(10,30);y+=Math.sin(a)*t0(10,30);c.lineTo(x,y)}c.stroke()}}}),!0,!0);tx.wrapS=tx.wrapT=1e3;tx.needsUpdate=!0;return crk=st({map:tx,transparent:!0,opacity:.96,roughness:.2})};
const holeAt=(car,z,lp,face)=>{if(!lp||!face)return;hgeo??=new ce(.075,10);hmat??=new Nt({map:It(Gt(64,64,c=>{c.clearRect(0,0,64,64);c.strokeStyle="rgba(255,255,255,.9)";c.lineWidth=1.2;for(let j=0;j<11;j++){let a=j*.571+t0(.3),r=t0(14,31);c.beginPath();c.moveTo(32,32);c.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r);c.stroke()}c.fillStyle="#05070a";c.beginPath();c.arc(32,32,6,0,7);c.fill();c.strokeStyle="rgba(255,255,255,.95)";c.lineWidth=2;c.beginPath();c.arc(32,32,7.5,0,7);c.stroke()}),!0,!1),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8,side:2});
 let m=new L0(hgeo,hmat);m.userData.nodent=1;m.renderOrder=4;let[ax,sg]=face;m.position.set(lp.x,lp.y,lp.z);m.position[ax]+=sg*.02;ax==="x"?m.rotation.y=sg*Math.PI/2:ax==="z"?m.rotation.y=sg>0?0:Math.PI:m.rotation.x=-sg*Math.PI/2;car.body.add(m);(car.gd??=[]).push([z,m])};
EK.gl=(car,z,dir,lp,face)=>{if(!car.glass||car.gb[z])return;let h=car.gh??=[0,0,0,0,0,0];h[z]++;if(h[z]>=3)return _s(car,z,dir);car.gm[z]=crackMat(!!car.glass.geometry.attributes.uv);holeAt(car,z,lp,face);he(t0(2600,4200),.07,.12*Ee(car.pos),"triangle",1800);Se(.06,5200,.2*Ee(car.pos),"highpass")};
EK.gx=(car,z)=>{if(!car.gd)return;car.gd=car.gd.filter(([k,m])=>k!==z||(car.body.remove(m),!1))};
// ===== tekne =====
Df.tekne={n:"Sürat teknesi",L:6.2,W:2.2,H:1.4,r:.3,top:31,acc:9.5,grip:1,mass:1.5,hp:170,price:6e4,sh:"boat",boat:1};
EK.boatGeo=t=>{let a=new ht,l=new ht,u=new ht,p=new ht,w=1.1,z0=-3.1,z1=1.2,z2=3.1,W=[1,1,1],D=[.16,.17,.19],K=[.42,.26,.13];
 a.box(-w,.05,z0,w,.8,z1,W,1,!0);a.quad([-w,.8,z1],[w,.8,z1],[0,.86,z2],[0,.86,z2],void 0,W);a.quad([w,.05,z1],[0,.3,z2],[0,.86,z2],[w,.8,z1],void 0,W);a.quad([0,.3,z2],[-w,.05,z1],[-w,.8,z1],[0,.86,z2],void 0,W);a.quad([-w,.05,z1],[0,.3,z2],[w,.05,z1],[w,.05,z1],void 0,W);
 a.box(-w-.04,.58,z0,w+.04,.66,z1,[.2,.2,.22]);l.box(-.92,.4,-2.5,.92,.82,.5,D,1,!1);l.box(-.92,.4,-2.5,.92,.42,.5,K);l.box(-.8,.42,-.7,-.15,.72,-.2,[.75,.72,.66]);l.box(.15,.42,-.7,.8,.72,-.2,[.75,.72,.66]);l.box(-.8,.42,-2.3,.8,.66,-1.8,[.75,.72,.66]);
 l.box(-.95,.8,.45,.95,1.28,.52,[.1,.16,.22]);l.box(-.95,.8,.2,-.9,1.2,.5,[.1,.16,.22]);l.box(.9,.8,.2,.95,1.2,.5,[.1,.16,.22]);l.box(.3,.75,.28,.62,.95,.4,[.05,.05,.05]);
 l.box(-.3,.25,-3.55,.3,1.05,-3.1,[.08,.08,.09]);l.box(-.22,-.35,-3.5,.22,.25,-3.25,[.3,.3,.32]);u.box(-.12,.7,3.02,.12,.8,3.1,[1,1,1]);p.box(-.15,.6,-3.12,.15,.7,-3.08,[1,.1,.1]);
 return{P:a.geo(),Gl:null,K:l.geo(),C:null,Hd:u.geo(),Tl:p.geo(),wh:[],seat:[.48,.42,-.45],wheelAt:[0,.95,.32]}};
const wet=(x,z)=>c2(x,z)<-.45;
EK.boat=(c,dt)=>{let T=c.T;if(c.fuse&&(c.fuse-=dt,Zt.fire(c.pos.x,c.pos.y+1,c.pos.z),c.fuse<=0)){c.fuse=0;c.explode()}
 if(c.dead){c.deadT-=dt;c.pos.y=At(c.pos.y,-2.6,.35,dt);c.g.position.copy(c.pos);return}
 let s=Math.sin(c.h),k=Math.cos(c.h),f=c.vx*s+c.vz*k,l=c.vx*k-c.vz*s,dr=c.seats[0],thr=dr&&!dr.dead?c.thr:0,stt=dr?c.st:0,inW=wet(c.pos.x,c.pos.z);
 if(inW){if(Math.abs(f)<T.top||thr*f<0)f+=thr*(thr*f<0?T.acc*1.7:thr>0?T.acc:T.acc*.45)*dt;f*=1-.42*dt;l*=1-2.6*dt;c.h+=stt*1.3*w0(f/7,-1,1)*dt}else{f*=1-3.2*dt;l*=1-4*dt}
 c.vx=s*f+k*l;c.vz=k*f-s*l;let nx=c.pos.x+c.vx*dt,nz=c.pos.z+c.vz*dt,bw=T.L*.46*(f<0?-1:1);
 if(c2(nx+s*bw,nz+k*bw)>-.22){if(Math.abs(f)>9){c.damage((Math.abs(f)-8)*3);J0.crash(c.pos,.5);c===d.player.car&&(d.shake=.3)}c.vx*=-.2;c.vz*=-.2}else{c.pos.x=nx;c.pos.z=nz}
 c.speed=Math.abs(f);c.rpm=w0(Math.abs(f)/T.top*.8+Math.abs(thr)*.2,0,1);c.air=!1;c.vy=0;c.slip=0;let sp=w0(Math.abs(f)/T.top,0,1);
 c.pos.y=At(c.pos.y,inW?.03+Math.sin(d.t*1.7+c.pos.x*.13)*.05+sp*.08:Mt(c.pos.x,c.pos.z)+.1,5,dt);c.rl=At(c.rl||0,stt*sp*.3,4,dt);c.pc=At(c.pc||0,-sp*.1+Math.sin(d.t*1.3+c.pos.z*.1)*.014,3,dt);
 c.g.position.copy(c.pos);c.g.rotation.order="YXZ";c.g.rotation.set(c.pc,c.h,c.rl);
 if(inW&&sp>.15&&Math.random()<.6){let q=c.local(t0(-.7,.7),.1,-3.2);Zt.dust(q.x,.25,q.z,.5+sp)}
 c.hp<T.hp*.35&&Math.random()<.3&&Zt.smoke(c.pos.x,c.pos.y+1,c.pos.z,.4,.3)};
let DOCK=null;
const docks=()=>DOCK||(DOCK=ft.map(c=>{let cx=(c.x+c.x1)/2,cz=(c.z+c.z1)/2;for(let r=30;r<520;r+=15)for(let a=0;a<6.28;a+=.15){let ex=(c.x1-c.x)/2+r,ez=(c.z1-c.z)/2+r,x=cx+Math.sin(a)*ex,z=cz+Math.cos(a)*ez;if(c2(x,z)<-2.2&&c2(x+Math.sin(a)*14,z+Math.cos(a)*14)<-2.2)return{x,z,a,c,b:[]}}return null}).filter(Boolean));
const dockTick=()=>{let P=d.player,pp=P.car?P.car.pos:P.pos;for(let D of docks()){if(ut(D,pp)>260)continue;D.b=D.b.filter(b=>!b.gone&&!b.dead&&d.cars.includes(b));if(D.b.length>=2)continue;for(let k=D.b.length;k<2;k++){let x=D.x+Math.cos(D.a)*(k*5-2.5)+Math.sin(D.a)*6,z=D.z-Math.sin(D.a)*(k*5-2.5)+Math.cos(D.a)*6;if(!wet(x,z)||d.cars.some(v=>ut(v.pos,{x,z})<4))continue;let b=new ui("tekne",x,z,D.a+t0(-.3,.3));b.pos.y=.03;b.stolen=1;D.b.push(b)}}};
// ===== dalış =====
const O2=38;let o2=O2,uw=null,CH=null;
EK.dive=(p,dt)=>{if(p!==d.player||p.dead)return-1.1;let bed=c2(p.pos.x,p.pos.z)+.4,y=p.dy??-1.1;y+=(Jt.Space?2.7:Jt.KeyC?-2.5:y<-1.12?.3:0)*dt;p.dy=y=w0(y,Math.min(bed,-1.1),-1.1);return y};
const chests=()=>{if(CH)return CH;CH=[];let id=0;for(let D of docks()){let n=0;for(let r=40;r<260&&n<2;r+=22)for(let a=D.a-1;a<D.a+1&&n<2;a+=.33){let x=D.x+Math.sin(a)*r,z=D.z+Math.cos(a)*r,h=c2(x,z);if(h<-4.5&&h>-22&&!CH.some(o=>ut(o,{x,z})<45)){CH.push({id:id++,x,z,y:h,v:Math.round(4e3-h*900)});n++}}}
 let g=new ht;g.box(-.45,0,-.3,.45,.45,.3,[.36,.2,.08],1,!0);g.box(-.47,.45,-.32,.47,.6,.32,[.3,.16,.06]);g.box(-.06,.2,.3,.06,.42,.33,[1,.8,.2]);for(let x of[-.3,.3])g.box(x-.04,0,-.31,x+.04,.61,.31,[.9,.7,.2]);let geo=g.geo(),mt=st({vertexColors:!0,roughness:.7,emissive:2236962});
 for(let c of CH){if(X.ch.includes(c.id))continue;c.m=new L0(geo,mt);c.m.position.set(c.x,c.y+.05,c.z);c.m.rotation.y=c.id*1.3;N0.add(c.m)}return CH};
const diveTick=dt=>{let P=d.player,under=P.swim&&!P.car&&(P.dy??-1.1)<-1.7;if(!P.swim)P.dy=void 0;
 if(under){uw||(uw=document.createElement("div"),uw.style.cssText="position:fixed;inset:0;z-index:5;pointer-events:none;background:radial-gradient(circle,rgba(20,90,130,.25),rgba(5,40,80,.6));transition:opacity .3s",document.body.appendChild(uw));uw.style.opacity=1;o2-=dt;EK.pbar("Oksijen",o2/O2);if(o2<=0){o2=0;P.hurt(14*dt,null)}Math.random()<.12&&Zt.dust(P.pos.x,P.pos.y+1.4,P.pos.z,.2)}
 else{uw&&(uw.style.opacity=0);if(o2<O2){o2=Math.min(O2,o2+dt*9);o2>=O2?EK.pbar(null):P.swim&&EK.pbar("Oksijen",o2/O2)}}
 if(P.swim)for(let c of chests()){if(!c.m)continue;let D=ut(c,P.pos);if(D<75&&!c.hint){c.hint=1;d.note("Yakında batık bir sandık var. Dalmak için Eğil (C), çıkmak için Zıpla (Boşluk)")}if(D<2.4&&Math.abs(P.pos.y-c.y)<2.6){N0.remove(c.m);c.m=null;X.ch.push(c.id);sv();cn(c.v);J0.ok();d.title&&d.title("BATIK SANDIK",`${TL(c.v)} · ${X.ch.length}/${CH.length}`)}}};
// ===== havaray =====
let RL=null,rail=null;
// ayaklar yolun iki yanına basar; hiçbir yolun üstüne ayak dikilmez
const HW=r=>r.hw==="bridge"?8.2:r.hw?8.2:7.65;
const yolda=(x,z,m=.32)=>{for(let r of B1){let w=HW(r)+m,p=r.pts;for(let k=0;k<p.length-1;k++){let a=p[k],b=p[k+1];if(Math.min(a[0],b[0])-w>x||Math.max(a[0],b[0])+w<x||Math.min(a[2],b[2])-w>z||Math.max(a[2],b[2])+w<z)continue;let X=b[0]-a[0],Z=b[2]-a[2],t=w0(((x-a[0])*X+(z-a[2])*Z)/(X*X+Z*Z||1),0,1);if(Math.hypot(a[0]+X*t-x,a[2]+Z*t-z)<w)return!0}}return!1};
const LG=[];EK._ray={LG,yolda};
const legs=(pts,len,H,g,col)=>{let T=len[len.length-1],at=s=>{let i=1;while(i<len.length-1&&len[i]<s)i++;let a=pts[i-1],b=pts[i],l=len[i]-len[i-1]||1,f=(s-len[i-1])/l;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f,(b[0]-a[0])/l,(b[2]-a[2])/l]},last=-99;
 for(let s=17;s<T-6;s+=34)for(let o of[0,3,-3,6,-6,9,-9,12,-12,15,-15]){let u=s+o;if(u<4||u>T-4||u-last<14)continue;let[x,y,z,dx,dz]=at(u),n=Math.hypot(dx,dz)||1;dx/=n;dz/=n;let P=null;for(let w of[6.35,7.6,8.95]){let q=[[x-dz*w,z+dx*w],[x+dz*w,z-dx*w]];if(q.every(([a,b])=>!yolda(a,b)&&!h2({x:a,z:b},.4,Mt(a,b)+.5))){P=q;P.w=w;break}}if(!P)continue;last=u;
  for(let[a,b]of P){let gy=c2(a,b);g.box(a-.3,gy-1.5,b-.3,a+.3,y+H-.4,b+.3,col);de({x0:a-.3,x1:a+.3,z0:b-.3,z1:b+.3,y0:gy-2,y1:y+H-.4});LG.push([a,b,y+H-.32])}
  let v=l0(P[1][0]-P[0][0],0,P[1][1]-P[0][1]),W=v.length();g.add(new se(.7,.6,W+.7),new _0().compose(l0(x,y+H-.62,z),new Bt().setFromUnitVectors(l0(0,0,1),v.normalize()),l0(1,1,1)),col);break}};
const railBuild=()=>{if(RL)return RL;let st_=[0,1,2].map(i=>ft[i]).filter(Boolean).map(c=>({c,x:c.x+tt*Math.floor(c.nx/2),z:c.z+tt*Math.floor(c.nz/2),n:c.n.split(" —")[0]}));if(st_.length<2)return RL={off:1};st_[1]&&st_[0].n===st_[1].n&&(st_[0].n+=" Avrupa",st_[1].n+=" Anadolu");
 let pts=[];st_.forEach((s,i)=>{if(i){let r=Ga(st_[i-1].x,st_[i-1].z,s.x,s.z).pts;for(let q of r){let l=pts[pts.length-1];(!l||Math.hypot(l[0]-q[0],l[2]-q[2])>1.5)&&pts.push([q[0],q[1],q[2]])}}});if(pts.length<2)return RL={off:1};
 let H=7.4,len=[0],g=new ht,up=l0(0,0,1),B=[.62,.64,.68],Pc=[.5,.5,.52],acc=0;for(let i=1;i<pts.length;i++){let a=pts[i-1],b=pts[i],dv=l0(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=dv.length();len.push(len[i-1]+L);if(L<.1)continue;
  g.add(new se(1,.75,L+.6),new _0().compose(l0((a[0]+b[0])/2,(a[1]+b[1])/2+H,(a[2]+b[2])/2),new Bt().setFromUnitVectors(up,dv.clone().normalize()),l0(1,1,1)),B);
  }
 legs(pts,len,H,g,Pc);
 for(let s of st_){let bd=1e9;pts.forEach((q,i)=>{let D=Math.hypot(q[0]-s.x,q[2]-s.z);D<bd&&(bd=D,s.s=len[i],s.y=q[1])});s.gx=s.x+6.4;s.gz=s.z+6.4;g.box(s.gx-.25,s.y,s.gz-.25,s.gx+.25,s.y+H+1.6,s.gz+.25,[.1,.35,.8]);g.box(s.gx-1.6,s.y+H-.9,s.gz-1.6,s.gx+1.6,s.y+H-.6,s.gz+1.6,[.1,.35,.8]);g.box(s.gx-.9,s.y+3,s.gz-.3,s.gx+.9,s.y+3.6,s.gz+.3,[.95,.95,.95])}
 let m=new L0(g.geo(),st({vertexColors:!0,roughness:.85}));m.frustumCulled=!1;m.castShadow=!1;N0.add(m);
 let tg=new ht;tg.box(-1.35,.4,-5.2,1.35,3.1,5.2,[.93,.93,.95],1,!0);tg.box(-1.37,1.55,-4.9,1.37,2.5,4.9,[.08,.12,.18]);tg.box(-1.37,.75,-5.21,1.37,1.05,5.21,[.82,.1,.1]);tg.box(-.5,0,-4,.5,.4,-2.6,[.2,.2,.22]);tg.box(-.5,0,2.6,.5,.4,4,[.2,.2,.22]);
 let tgeo=tg.geo(),tm=st({vertexColors:!0,roughness:.5,metalness:.2}),cars=[0,1,2].map(()=>{let c=new L0(tgeo,tm);c.castShadow=!0;N0.add(c);return c});
 return RL={pts,len,L:len[len.length-1],H,st:st_,cars,s:0,dir:1,wait:6,at:0,v:0}};
const railAt=s=>{let R=RL,i=1;s=w0(s,0,R.L);while(i<R.len.length-1&&R.len[i]<s)i++;let a=R.pts[i-1],b=R.pts[i],f=(s-R.len[i-1])/Math.max(.01,R.len[i]-R.len[i-1]);return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f+R.H+.38,a[2]+(b[2]-a[2])*f,Math.atan2(b[0]-a[0],b[2]-a[2])]};
const G0=EK.gy;EK.gy=(x,z,e)=>{if(rail&&e>rail.y-2.5&&Math.abs(x-rail.x)<3.5&&Math.abs(z-rail.z)<3.5)return rail.y;return G0(x,z,e)};
const railTick=dt=>{let R=railBuild();if(R.off)return;let P=d.player,S=R.st;
 if(R.wait>0){R.wait-=dt;R.v=0;if(R.wait<=0){if(R.at>=S.length-1)R.dir=-1;else if(R.at<=0)R.dir=1}}
 else{let nx=S[R.at+R.dir],D=Math.abs(nx.s-R.s);R.v=At(R.v,Math.min(30,2+D*.35),1.2,dt);R.s+=Math.sign(nx.s-R.s)*Math.min(D,R.v*dt);if(D<.3){R.at+=R.dir;R.wait=9;R.s=nx.s}}
 R.cars.forEach((c,k)=>{let q=railAt(R.s+(k-1)*11);c.position.set(q[0],q[1],q[2]);c.rotation.y=At(c.rotation.y+Math.round((q[3]-c.rotation.y)/6.2832)*6.2832,q[3],6,dt)});
 let cur=S[R.at],mid=railAt(R.s);
 if(rail){rail.x=mid[0];rail.y=mid[1]+.42;rail.z=mid[2];P.pos.set(mid[0],rail.y,mid[2]);P.vy=0;P.gr=!0;P.sp=0;P.busy=.3;P.a.pose=null;P.h=mid[3]+(R.dir<0?Math.PI:0);
  if(R.wait>0)d.ctx=[`${cur.n} durağında in`,()=>{rail=null;P.a.m&&(P.a.m.visible=!0);P.a.hold&&(P.a.hold.visible=!0);P.pos.set(cur.gx+1.5,Mt(cur.gx+1.5,cur.gz+1.5),cur.gz+1.5);P.busy=0;let m=d.mate;m&&!m.dead&&!m.car&&m.pos.set(cur.gx+2.8,Mt(cur.gx+2.8,cur.gz),cur.gz);d.note(`${cur.n} durağında indin`)}];else if((rail.nT-=dt)<0){rail.nT=9;d.note(`Sonraki durak: ${S[R.at+R.dir].n}`)}}
 else if(!P.car&&!d.wanted)for(let s of S){if(Math.hypot(P.pos.x-s.gx,P.pos.z-s.gz)>5)continue;if(R.wait>.5&&cur===s)d.ctx=["Havaraya bin (₺40)",()=>{if(d.money<40)return d.note("Bilet için ₺40 lazım");cn(-40);rail={x:mid[0],y:mid[1]+.42,z:mid[2],nT:3};P.a.m&&(P.a.m.visible=!1);P.a.hold&&(P.a.hold.visible=!1);J0.ui();d.note("Havaraya bindin. Durakta inmek için E")}];else if((s.nT=(s.nT||0)-dt)<0){s.nT=5;d.note(cur===s?"Tren kalkmak üzere":`Havaray durağı: tren ${Math.max(1,Math.round(Math.abs(s.s-R.s)/26+(R.wait>0?R.wait:0)))} sn sonra burada`)}}};
// ===== tehdit =====
EK.canThreat=()=>{let P=d.player;return!P.car&&!P.dead&&!d.jail&&P.wp===0&&Object.keys(P.guns).some(k=>+k>0)&&d.peds.some(o=>(o.k==="civ"||o.k==="clerk")&&!o.dead&&!o.car&&ut(o.pos,P.pos)<6.5)};
EK.deed=b=>{let id="d"+b.seed;if(X.deed.includes(id))return 0;X.deed.push(id);sv();return 1};
EK.threat=()=>{let P=d.player;if(P.busy>0||!EK.canThreat())return;P.busy=1;P.a.pose="belt";P.sp=0;s4(1,()=>{P.a.pose==="belt"&&(P.a.pose=null)});P.say(Lt(["Paraları sökül, yoksa silah öter!","Cüzdanı ver, kimsenin canı yanmasın!","Sesini çıkarma, ne varsa çıkar!"]));
 s4(.7,()=>{let n=0;for(let o of d.peds){if(o.k!=="civ"&&o.k!=="clerk"||o.dead||o.car||o.thr||ut(o.pos,P.pos)>6.5||Math.abs(Ve(P.h,ang(P.pos,o.pos)))>1.25)continue;o.thr=1;n++;let r=Math.random();
   if(o.res){o.crouch=!0;o.a.pose="up";o.cow=6;Vf(o.pos,Math.round(t0(900,3200)));if(o.hm?.hide&&Math.random()<.3&&EK.deed(o.b)){o.say("Tapu senin olsun, yeter ki git!");d.note("Evin tapusunu aldın: Mülklerim'e eklendi")}else o.say(Lt(["Al, hepsi bu! Ne olur zarar verme!","Kasadaki her şey senin, yeter ki git!"]))}
   else if(r<.62){o.st="idle";o.a.pose="up";o.cow=5;o.crouch=!0;Vf(o.pos,Math.round(t0(60,420)));o.say(Lt(["Al, al hepsini! Vurma!","Tamam tamam, cüzdanım burada!","Ne olur yapma, çocuklarım var!"]))}
   else if(r<.88)o.scare(P.pos);else{o.foe=P;o.st="fight";o.say("Sen kime posta koyuyorsun lan!")}}
  n&&Xe("Silahla tehdit ve gasp",P.pos,1)})};
const T0b=EK.tb;EK.tb=()=>[...T0b(),...(EK.canThreat()?[["Tehdit","tap","KeyV","f"]]:[])];
addEventListener("keydown",e=>{e.code==="KeyV"&&d.on&&!Fe&&!e.repeat&&!d.popOn&&EK.threat()});
// ===== kılıftaki silah =====
const v3=l0(),holster=p=>{let on=!p.car&&!p.dead&&p.a.m?.visible!==!1,side=p.guns[1]?1:p.guns[11]?11:void 0;let LG=[],long=LG[0],long2=LG[1];
 const slot=(key,id,bone,ox,oy,oz,rx,ry,rz)=>{let cur=p[key];if(!on||id===void 0||+id===p.wp){cur&&(cur.visible=!1);return}if(!cur||cur.userData.id!==+id){cur&&p.a.root.remove(cur);cur=p[key]=l3(+id);if(!cur)return;cur.userData.id=+id;p.a.root.add(cur)}cur.visible=!0;let b=p.a.b?.[Ze[bone]];if(!b)return;b.getWorldPosition(v3);p.a.root.worldToLocal(v3);cur.position.set(v3.x+ox,v3.y+oy,v3.z+oz);cur.rotation.set(rx,ry,rz)};
 slot("h1",side,"Pelvis",-.2,-.02,.02,1.45,0,0);slot("h2",long,"Spine2",.02,.05,-.17,-1.2,0,.5);slot("h3",long2,"Spine2",-.02,.05,-.2,-1.2,0,-.5)};
// ===== aileler + kim o =====
const FEM=()=>n4.filter(n=>/Female/.test(n)),MAL=()=>n4.filter(n=>/Male/.test(n)&&!/Female/.test(n));let kimT=0;
const famTick=dt=>{let P=d.player;for(let o of G.RES()){let b=o.b;if(!b||o.fam||!o.hm||o.kid||o.sp2)continue;o.fam=1;let r=r2(b.seed+7),add=(md,sc)=>{let h=o.hm,s=h.sp?.[1+Math.floor(r()*Math.max(1,(h.sp?.length||2)-1))]||o.pos,sq=s.p||s,m=new Ue(md,sq.x,sq.z,{k:"civ",hp:45,st:"idle",y:o.pos.y});m.keep=!0;m.b=b;m.stay=1;m.res=1;m.sp2=1;m.anim=m.a.f?"f_idle_neutral_01":"m_idle_neutral_01";sc&&(m.a.root.scale.setScalar(sc),m.kid=1,m.name="Çocuk");b.pop.push(m);return m};
  r()<.6&&add(Lt(o.a.f?MAL():FEM()));r()<.4&&add(Lt(n4),.62)}
 if((kimT-=dt)<0&&!P.car&&!an(P.pos)){for(let o of G.RES()){let b=o.b;if(!b?.door||o.sp2||o.hm?.seen||ut(b.door,P.pos)>2.3)continue;b.kim=(b.kim||0)+dt+.5;if(b.kim>1.4){b.kim=-20;kimT=4;o.say(Lt(["Kim o?","Kim var orada?","Buyurun, kime bakmıştınız?"]))}break}kimT=Math.max(kimT,.5)}};
const I0=EK.intr;EK.intr=n=>{let first=n.hm&&!n.hm.seen,r=I0(n);if(first&&n.hm&&!n.tough&&Math.random()<.4){n.hm.noPhone=1;s4(.6,()=>{if(n.dead||n.gone)return;n.say("Ah! Telefonum!");Zt.spark(n.pos.x,n.pos.y+.1,n.pos.z,6);he(1900,.05,.2*Ee(n.pos),"square",600);dP(n)<12&&d.note("Ev sahibi korkudan telefonunu düşürüp kırdı: polisi arayamaz")})}return r};
const dP=o=>ut(o.pos,d.player.pos);
// ===== harita + döngü =====
const M6=EK.mm;EK.mm=(s,r)=>{M6(s,r);for(let D of DOCK||[])s(D,r("#4fc3f7",5));if(RL&&!RL.off){for(let q of RL.st)s({x:q.gx,z:q.gz},r("#2f6fe0",6));let m=railAt(RL.s);s({x:m[0],z:m[2]},r("#ffffff",4))}};
const B6=EK.big;EK.big=$=>{B6($);for(let D of DOCK||[])$(D,"#4fc3f7",6);if(RL&&!RL.off)for(let q of RL.st)$({x:q.gx,z:q.gz},"#2f6fe0",8)};
let dkT=1;
const T8=EK.tick;EK.tick=dt=>{T8(dt);if(!d.on||!d.player||d.jail)return;if((dkT-=dt)<0){dkT=2;dockTick()}diveTick(dt);railTick(dt);famTick(dt);holster(d.player);d.mate&&holster(d.mate)};
EK.cwalk=(a,dt)=>{a.cph=(a.cph||0)+dt*(3.2+a.cw*1.7);let s=Math.sin(a.cph),c=Math.cos(a.cph),pole=l0(0,.25,1).transformDirection(a.root.matrixWorld);a.leg("R",a.loc(-.13,.07+Math.max(0,c)*.14,.06+s*.27),1,pole);a.leg("L",a.loc(.13,.07+Math.max(0,-c)*.14,.06-s*.27),1,pole)};
// çökme koruması: yüksek kalite denemesi 25 sn sorunsuz sürerse onaylanır
let qT=0;const T9=EK.tick;EK.tick=dt=>{T9(dt);if(localStorage.bs_qt&&d.on&&(qT+=dt)>25){localStorage.removeItem("bs_qt");qT=0}if(d.qNote&&d.on){d.qNote=0;d.note("Önceki oturum yüksek grafikte kapandı: kalite Orta yapıldı (Ayarlar)")}};
addEventListener("webglcontextlost",e=>{try{localStorage.bs_q=0;localStorage.removeItem("bs_qt")}catch(x){}setTimeout(()=>location.reload(),900)},!0);
EK._y={get X(){return X},docks,chests,get RL(){return RL},railBuild,get rail(){return rail}};
})();
