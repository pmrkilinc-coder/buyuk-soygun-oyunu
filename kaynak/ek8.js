// ek8.js — bıçak, benzin bidonu, çakmak, yangın, benzinlik, tanker, yol kenarı köyleri, yük gemisi soygunu, ekran boyutu
(()=>{
let rnd=Math.random;const TL=n=>"₺"+Math.round(n).toLocaleString("tr-TR"),H2=(ax,az,bx,bz)=>Math.hypot(ax-bx,az-bz),pk=a=>a[rnd()*a.length|0],rr=(a,b)=>a+(b-a)*rnd();
let X8={ship:0};try{Object.assign(X8,JSON.parse(localStorage.bs_x8||"{}"))}catch(e){}const sv=()=>{try{localStorage.bs_x8=JSON.stringify(X8)}catch(e){}};
document.querySelector("#new")?.addEventListener("click",()=>{X8={ship:0};sv()});
// ===== ekran: tuval her zaman pencereyi doldursun (telefon çevrilince yarım kalmasın) =====
{let s=document.createElement("style");s.textContent="#game{width:100vw;height:100vh;height:100dvh;overflow:hidden}#game canvas{width:100%!important;height:100%!important}";document.head.appendChild(s);
 let vw=0,vh=0;setInterval(()=>{let w=innerWidth,h=innerHeight;if(w&&h&&(w!==vw||h!==vh))try{Hu();vw=w;vh=h;EK.rotChk?.()}catch(e){}},400);
 addEventListener("orientationchange",()=>setTimeout(()=>{vw=0},300));window.visualViewport?.addEventListener("resize",()=>{vw=0});document.addEventListener("fullscreenchange",()=>{vw=0})}
// ===== yeni eşyalar =====
Xi[13]={id:13,n:"Bıçak",m:"ek",ek:"knife",dmg:75,rate:.4,range:1.8,melee:1,price:350,ap:0,am:0};
Xi[14]={id:14,n:"Benzin bidonu",m:"ek",ek:"can",dmg:0,rate:.11,range:2,melee:1,auto:1,price:180,ap:120,am:60};
Xi[15]={id:15,n:"Çakmak",m:"ek",ek:"lit",dmg:0,rate:.7,range:2,melee:1,price:25,ap:0,am:0};
EK.wm=W=>{let g=new ie,bx=(w,h,l,x,y,z,c,m=.2,r=.6,e)=>{let q=new L0(new se(w,h,l),st({color:c,metalness:m,roughness:r,emissive:e||0,emissiveIntensity:e?2:0}));q.position.set(x,y,z);q.castShadow=!0;g.add(q)};
 if(W.ek==="knife"){bx(.028,.034,.11,0,0,.02,0x2a1c12);bx(.05,.012,.012,0,0,.08,0x777777,.8,.3);bx(.006,.03,.19,0,.002,.18,0xd8dde2,.9,.22)}
 else if(W.ek==="can"){bx(.13,.26,.2,0,-.12,.05,0xc62828,.3,.5);bx(.03,.05,.03,0,.03,.12,0x222222);bx(.09,.02,.02,0,.05,.02,0x222222)}
 else{bx(.022,.055,.014,0,.01,.03,0x1565c0,.6,.3);bx(.012,.02,.012,0,.05,.03,0xffa000,0,1,0xff7a00)}
 g.userData.thr=!1;g.userData.mz=[0,0,.2];return g};
// ===== benzin birikintileri =====
const PUD=[],PMAX=240;let pim=null;
const pimUp=()=>{if(!pim){let g=new ce(.62,10);g.rotateX(-Math.PI/2);pim=new ri(g,new Nt({color:0x1c160c,transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),PMAX);pim.frustumCulled=!1;pim.renderOrder=2;N0.add(pim)}
 pim.count=PUD.length;PUD.forEach((q,i)=>{Re.makeTranslation(q.x,q.y+.04,q.z);pim.setMatrixAt(i,Re)});pim.instanceMatrix.needsUpdate=!0};
const pud=(x,y,z)=>{let l=PUD[PUD.length-1];if(l&&H2(l.x,l.z,x,z)<.4)return!1;let gy=Mt(x,z,y+1);if(gy<-.3)return!1;PUD.length>=PMAX&&PUD.shift();PUD.push({x,y:gy,z,t:d.t});pimUp();return!0};
// ===== ağaçlar =====
let TG=null;const tgrid=()=>{if(TG)return TG;TG=new Map;for(let L of EK.trees||[])for(let a of L){let k=Math.floor(a[0]/10)+","+Math.floor(a[2]/10),l=TG.get(k);l||TG.set(k,l=[]);l.push(a)}return TG};
const treesNear=(x,z,r)=>{let G=tgrid(),o=[],c=Math.ceil(r/10),cx=Math.floor(x/10),cz=Math.floor(z/10);for(let i=-c;i<=c;i++)for(let j=-c;j<=c;j++){let l=G.get(cx+i+","+(cz+j));if(l)for(let a of l)!a.bz&&H2(a[0],a[2],x,z)<r&&o.push(a)}return o};
const treeHide=a=>{a.bz=2;if(a.im){Re.makeScale(0,0,0);a.im.setMatrixAt(a.ii,Re);a.im.instanceMatrix.needsUpdate=!0}};
let stm=null,stN=0;const stump=a=>{if(!stm){let g=new Rt(.1,.17,1,6);g.translate(0,.5,0);stm=new ri(g,st({color:0x14100c,roughness:1}),400);stm.count=0;stm.frustumCulled=!1;stm.castShadow=!0;N0.add(stm)}if(stN>=400)return;let s=a[4]||1;Tn.set(0,0,0,1);Re.compose(l0(a[0],a[1],a[2]),Tn,l0(s*1.3,2.6*s,s*1.3));stm.setMatrixAt(stN++,Re);stm.count=stN;stm.instanceMatrix.needsUpdate=!0};
// ===== ateş =====
const FR=[],FMAX=64;let arson=0,burnt=0,ffT=0,noT=0;
const fire=(x,y,z,r,life,tree)=>{if(FR.length>=FMAX){let i=FR.findIndex(f=>!f.tree);if(i<0)return null;FR.splice(i,1)}let f={x,y,z,r,t:0,life,tree};FR.push(f);return f};
const burnTree=a=>{if(a.bz)return!1;let s=a[4]||1;if(!fire(a[0],a[1],a[2],1.5*s+.6,t0(16,26),a))return!1;a.bz=1;for(let k=0;k<2;k++){let q=t0(6.28),x=a[0]+Math.sin(q)*2.2,z=a[2]+Math.cos(q)*2.2,c=fire(x,Mt(x,z,a[1]+2),z,1,t0(6,9));c&&(c.g=5)}return!0};
const heat=(p,r,pl)=>{let n=0;for(let i=PUD.length-1;i>=0;i--){let q=PUD[i];if(H2(q.x,q.z,p.x,p.z)<r&&Math.abs(q.y-p.y)<3.5){PUD.splice(i,1);fire(q.x,q.y,q.z,.9,t0(7,10));n++}}n&&pimUp();
 if(!(d.rain>.5))for(let a of treesNear(p.x,p.z,r+.5))Math.abs(a[1]-p.y)<7&&burnTree(a)&&n++;
 for(let v of d.cars)if(!v.dead&&v.soak&&!v.fuse&&H2(v.pos.x,v.pos.z,p.x,p.z)<r+1.6){v.fuse=v.T.tank?1.2:3;n++}
 if(n&&pl&&d.t>arson){arson=d.t+25;Xe("Kundaklama",l0(p.x,p.y,p.z),2)}return n};
EK.use=(p,W)=>{if(p!==d.player)return!1;let g=p.guns[p.wp],s=Math.sin(p.h),c=Math.cos(p.h),x=p.pos.x+s*1.25,z=p.pos.z+c*1.25;p.cd=W.rate;p.a.pose="give";p.a.dir.set(s,0,c);p.pt=.25;
 if(W.ek==="can"){if(g.r<=0){d.t>noT&&(noT=d.t+2,d.note("Bidon boş — benzinlikten doldur"));return!1}if(pud(x+t0(-.25,.25),p.pos.y,z+t0(-.25,.25))){g.r--;g.r===15&&d.note("Bidonda az benzin kaldı")}for(let v of d.cars)!v.dead&&H2(v.pos.x,v.pos.z,x,z)<2.6&&(v.soak=1);Math.random()<.3&&Zt.dust(x,p.pos.y+.5,z,.15);return!0}
 Zt.spark(x-s*.6,p.pos.y+1.15,z-c*.6,3);heat({x,y:p.pos.y,z},2.3,1)||d.t>noT&&(noT=d.t+2.5,d.note("Yakacak bir şey yok — önce benzin dök ya da bir ağaca yaklaş"));return!0};
const leak=(v,msg)=>{if(v.leak||v.dead)return;v.leak=420;v.lx=1e9;v.lz=0;v.soak=1;d.note(`${msg} — benzin akıyor. Çakmakla ya da ateşle tutuştur!`);J0.crack(v.pos)};
EK.stab=p=>{if(p.W.ek!=="knife"||p!==d.player)return;let s=Math.sin(p.h),c=Math.cos(p.h);for(let v of d.cars)if(!v.dead&&v.T.tank&&H2(v.pos.x,v.pos.z,p.pos.x+s*1.6,p.pos.z+c*1.6)<3.7){leak(v,"Tankeri deştin");break}};
const treeDone=a=>{treeHide(a);stump(a);burnt++;if(burnt===8)d.note("🔥 Orman yangını yayılıyor!");if(burnt>=20&&d.t>ffT){ffT=d.t+300;f2("Orman yangını çıkarma",3,l0(a[0],a[1],a[2]),"Orman yangını ihbarı")}};
let fT=0;const fireTick=dt=>{let P=d.player,pp=P.car?P.car.pos:P.pos,rain=d.rain>.5,ch=0;
 if(PUD.length&&d.t-PUD[0].t>170){PUD.shift();ch=1}
 if(FR.length){fT-=dt;let chk=fT<0;chk&&(fT=.3);let den=Math.min(1,12/FR.length+.2);
  for(let i=FR.length-1;i>=0;i--){let f=FR[i];f.t+=dt*(rain?3:1);if(f.t>f.life){FR.splice(i,1);f.tree&&treeDone(f.tree);continue}
   let D=H2(f.x,f.z,pp.x,pp.z);
   if(D<280&&Math.random()<(D<60?.9:D<150?.5:.25)*den){let s=f.tree?f.tree[4]||1:1,h=f.tree?t0(.3,4.4*s):t0(0,.5),big=f.tree?2.4:1;Yi(f.x+t0(-f.r,f.r)*.6,f.y+h,f.z+t0(-f.r,f.r)*.6,{vy:t0(1.6,3.4),l:t0(.35,.8),s:.9*big,gs:-.5,r:3.5,gg:1.3,b:.25,a:.85});
    Math.random()<.14&&Yi(f.x,f.y+h+1.5,f.z,{vx:t0(-.5,.5),vy:t0(1.5,3),vz:t0(-.5,.5),l:t0(2,3.5),s:1.2*big,gs:1.8,r:.13,gg:.13,b:.13,a:.4,dr:.4})}
   if(!chk)continue;
   for(let o of d.peds){if(o.dead||o.car)continue;if(Math.abs(o.pos.x-f.x)<f.r+.5&&Math.abs(o.pos.z-f.z)<f.r+.5&&Math.abs(o.pos.y-f.y)<3){o.hurt(o===P?5:9,P);o.k==="civ"&&o.st!=="flee"&&o.scare(f)}}
   for(let v of d.cars){if(v.dead)continue;let R=f.r+1.6;if(Math.abs(v.pos.x-f.x)<R&&Math.abs(v.pos.z-f.z)<R&&Math.abs(v.pos.y-f.y)<4){if(v.T.tank){v.fuse||(v.fuse=1.5)}else v.damage(7,P)}}
   if(f.t>.3){for(let j=PUD.length-1;j>=0;j--){let q=PUD[j];if(H2(q.x,q.z,f.x,f.z)<f.r+.9&&Math.abs(q.y-f.y)<3.5){PUD.splice(j,1);fire(q.x,q.y,q.z,.9,t0(7,10));ch=1}}
    if(!rain&&f.t>(f.tree?4:1.2)&&Math.random()<(f.tree?.14:.12))for(let a of treesNear(f.x,f.z,f.tree?15:2.6))if(Math.random()<(f.tree?.35:.6)){burnTree(a);break}
    if(f.g>0&&!f.sp&&f.t>1.6&&!rain){f.sp=1;let q=t0(6.28),r=t0(2.4,4),x=f.x+Math.sin(q)*r,z=f.z+Math.cos(q)*r,y=Mt(x,z,f.y+2);if(y>.2&&Math.abs(y-f.y)<2.5&&!_i(x,z,4)){let c=fire(x,y,z,1,t0(6,9));c&&(c.g=f.g-1)}}
    if(GS)for(let S of GS)if(!S.bm&&S.pm.some(q=>H2(q[0],q[1],f.x,f.z)<3.2))gsBoom(S)}}}
 ch&&pimUp()};
const hookEx=()=>{if(d.onExplode&&!d.onExplode.ek8){let o=d.onExplode,n=(p,r,dm,opt)=>{o(p,r,dm,opt);heat(p,r*.6);if(GS)for(let S of GS)!S.bm&&S.pm.some(q=>H2(q[0],q[1],p.x,p.z)<r*.7)&&gsBoom(S)};n.ek8=1;d.onExplode=n}};
// ===== tanker =====
Df.tanker={n:"Akaryakıt tankeri",L:7.4,W:2.3,H:3,r:.48,top:30,acc:4.4,grip:.8,mass:6,hp:240,price:3e4,sh:"truck",tank:1};
EK.tankGeo=(l,f,$,s)=>{let r=1.08,len=2*$-2.5,zc=-$+len/2+.05,W=[.86,.88,.9],cy=1.3+r;l.add(new Rt(r,r,len,16),new _0().compose(l0(0,cy,zc),new Bt().setFromAxisAngle(l0(1,0,0),Math.PI/2),l0(1,1,1)),W);
 l.box(-f*.8,1.12,-$+.1,f*.8,1.34,$-2.3,[.2,.2,.22]);l.box(-r-.012,cy-.16,zc-len*.32,r+.012,cy+.16,zc+len*.32,[.8,.1,.1]);for(let k of[-1,0,1])l.add(new Rt(.26,.26,.16,10),new _0().makeTranslation(0,cy+r+.04,zc+k*len*.3),[.3,.3,.32]);l.box(-.5,1.34,-$-.04,.5,1.84,-$+.06,[.9,.75,.1])};
let tkT=0;const tankTick=dt=>{if((tkT-=dt)>0)return;tkT=.18;let P=d.player;
 for(let v of d.cars){if(!v.T.tank)continue;
  if(v.dead){if(!v.bm){v.bm=1;let p=v.pos.clone();d.onExplode&&d.onExplode(p,15,300,{by:P});Zt.boom(p.x,p.y+1.5,p.z);for(let k=0;k<9;k++){let a=k*.7,r=t0(2,7),x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r;fire(x,Mt(x,z,p.y+1),z,1.1,t0(9,15))}let n=0;for(let a of treesNear(p.x,p.z,15))if(n++<10)burnTree(a);d.note("Tanker havaya uçtu!")}continue}
  if(v.hp0!==void 0&&v.hp<v.hp0-1&&v.hitBy&&v.hp<v.T.hp-8)leak(v,"Tanker delindi");v.hp0=v.hp;
  if(v.leak>0){let q=v.local(1,0,-2.3),mv=H2(q.x,q.z,v.lx,v.lz);if(mv>.45||(v.lp=(v.lp||0)+1)<14&&v.lp%2===0){mv>.45&&(v.lp=0);v.lx=q.x;v.lz=q.z;pud(q.x+t0(-.6,.6),v.pos.y,q.z+t0(-.6,.6));v.leak--;Math.random()<.4&&Zt.dust(q.x,v.pos.y+.6,q.z,.12)}}}};
// ===== yerleşim yardımcıları =====
const flat=(x,z,r)=>{let y=c2(x,z);if(y<1.2)return null;for(let[a,b]of[[r,0],[-r,0],[0,r],[0,-r]])if(Math.abs(c2(x+a,z+b)-y)>1.4)return null;return y};
const roadAt=(R,s)=>{let p=R.pts;for(let i=1;i<p.length;i++){let a=p[i-1],b=p[i],L=H2(a[0],a[2],b[0],b[2]);if(s<=L||i===p.length-1){let f=L>0?Math.min(1,Math.max(0,s/L)):0;return{x:a[0]+(b[0]-a[0])*f,z:a[2]+(b[2]-a[2])*f,dx:L?(b[0]-a[0])/L:1,dz:L?(b[2]-a[2])/L:0}}s-=L}};
const mkL=S=>{let W=(lx,lz)=>S.ax?[S.x+lz*S.sg,S.z+lx]:[S.x+lx,S.z+lz*S.sg];return{W,box:(g,a,y0,b,c,y1,e,col)=>{let[p,q]=W(a,b),[r,s]=W(c,e);g.box(Math.min(p,r),S.y+y0,Math.min(q,s),Math.max(p,r),S.y+y1,Math.max(q,s),col)},sol:(a,b,c,e,y0,y1)=>{let[p,q]=W(a,b),[r,s]=W(c,e);return de({x0:Math.min(p,r),x1:Math.max(p,r),z0:Math.min(q,s),z1:Math.max(q,s),y0:S.y+y0,y1:S.y+y1})}}};
let VM=null,signT=null;const vm=()=>VM||(VM=st({vertexColors:!0,roughness:.85,side:2}));
const addM=g=>{let m=new L0(g.geo(),vm());m.castShadow=!0;m.receiveShadow=!0;N0.add(m);return m};
// ===== benzinlik =====
let GS=null;
const gsBuild=S=>{let g=new ht,L=mkL(S),B=(...a)=>L.box(g,...a),C=[.44,.44,.46],Wt=[.93,.93,.9],Rd=[.8,.12,.1];
 B(-8,-1.8,-5.5,12.5,0,5.5,C);
 for(let lx of[-5,5]){B(lx-.18,0,-1.7,lx+.18,4.5,-1.3,Wt);L.sol(lx-.2,-1.75,lx+.2,-1.25,0,4.5)}
 B(-7,4.5,-4.2,7,4.95,1.2,Wt);B(-7.06,4.58,-4.26,7.06,4.8,1.26,Rd);
 for(let lx of[-2.4,2.4]){B(lx-.38,0,-1.75,lx+.38,.14,-1.25,[.6,.6,.6]);B(lx-.3,.14,-1.68,lx+.3,1.55,-1.32,Rd);B(lx-.31,1,-1.69,lx+.31,1.4,-1.31,[.95,.95,.95]);L.sol(lx-.35,-1.75,lx+.35,-1.25,0,1.6)}
 B(-4.5,0,2.8,4.5,3,5.2,Wt);B(-4.7,3,2.6,4.7,3.2,5.4,Rd);B(-.6,0,2.74,.6,2.1,2.8,[.16,.2,.26]);for(let lx of[-2.9,2.9])B(lx-1,.9,2.74,lx+1,2.1,2.8,[.2,.34,.46]);L.sol(-4.5,2.8,4.5,5.2,0,3.2);
 B(-7.7,0,-5,-7.4,5.6,-4.7,[.3,.3,.32]);addM(g);for(let t of treesNear(S.x,S.z,15))treeHide(t);
 signT||(signT=It(Gt(256,128,(c,w,h)=>{c.fillStyle="#c62828";c.fillRect(0,0,w,h);c.fillStyle="#fff";c.font="bold 54px Arial";c.textAlign="center";c.fillText("BENZİN",w/2,62);c.font="bold 26px Arial";c.fillText("24 SAAT AÇIK",w/2,104)})));
 let[sx,sz]=L.W(-7.55,-4.85),sg=new L0(new se(S.ax?.2:2.6,1.3,S.ax?2.6:.2),new Nt({map:signT}));sg.position.set(sx,S.y+5.2,sz);N0.add(sg);
 let[p0,q0]=L.W(-8,-5.5),[p1,q1]=L.W(12.5,5.5);S.x0=Math.min(p0,p1);S.x1=Math.max(p0,p1);S.z0=Math.min(q0,q1);S.z1=Math.max(q0,q1);
 [S.kx,S.kz]=L.W(0,2.1);[S.tx,S.tz]=L.W(10.2,0);S.th=S.ax?(S.sg>0?Math.PI/2:-Math.PI/2):(S.sg>0?0:Math.PI);S.pm=[L.W(-2.4,-1.5),L.W(2.4,-1.5)];S.tkT=-999;return S};
const gsInit=()=>{GS=[];for(let R of B1){if(R.hw!=="hwy"||R.len<320)continue;for(let fr of R.len>1100?[.3,.7]:[.5]){let done=0;for(let k=0;k<16&&!done;k++){let q=roadAt(R,R.len*fr+(k%2?1:-1)*Math.ceil(k/2)*22);if(!q)continue;
   for(let sd of[1,-1]){let x=q.x-q.dz*sd*17,z=q.z+q.dx*sd*17,y=flat(x,z,9);if(y===null||_i(x,z,70)||GS.some(S=>H2(S.x,S.z,x,z)<320))continue;let ax=Math.abs(q.dz)>Math.abs(q.dx)?1:0,sg=ax?Math.sign(-q.dz*sd)||1:Math.sign(q.dx*sd)||1;GS.push(gsBuild({x,z,y:y+.14,ax,sg}));done=1;break}}}}};
const gsBoom=S=>{if(S.bm)return;S.bm=1;S.day=d.day||1;let P=d.player;S.pm.forEach((q,i)=>s4(.2+i*.6,()=>{let p=l0(q[0],S.y+1,q[1]);wl(p,P);for(let k=0;k<5;k++){let a=k*1.3+i,r=t0(1.5,5),x=q[0]+Math.sin(a)*r,z=q[1]+Math.cos(a)*r;fire(x,S.y,z,1.1,t0(10,18))}}));d.note("⛽ Benzinlik havaya uçtu!");f2("Kundaklama",3,l0(S.x,S.y,S.z),"Benzinlik patlaması")};
const shop=S=>{let P=d.player,buy=(id,am,pr,nm)=>[nm,TL(pr),()=>{if(d.money<pr)return d.note("Paran yetmiyor");cn(-pr);P.give(id,am);P.equip(id);J0.reload();EK.popX();d.note(`${Xi[id].n} alındı · silah değiştirme tuşuyla seç, ateş tuşuyla kullan`)}];
 EK.pop("⛽ Benzinlik","Benzini dök, çakmakla tutuştur. Tankeri bıçakla deşersen benzin yola akar.",[buy(14,60,P.guns[14]?120:180,P.guns[14]?"Bidonu doldur (60 L)":"Benzin bidonu (60 L)"),...(P.guns[15]?[]:[buy(15,0,25,"Çakmak")]),...(P.guns[13]?[]:[buy(13,0,350,"Bıçak")])])};
const gsCtx=()=>{let P=d.player;if(P.car||!GS)return;for(let S of GS)if(H2(P.pos.x,P.pos.z,S.kx,S.kz)<2.5){d.ctx=S.bm?["Benzinlik yandı",()=>d.note("Burası yandı; yarın yeniden açılır")]:["Benzinlik",()=>shop(S)];break}};
const gsSlow=()=>{let P=d.player,pp=P.car?P.car.pos:P.pos;for(let S of GS){S.bm&&(d.day||1)>S.day&&(S.bm=0);let D=H2(pp.x,pp.z,S.x,S.z);if(D>260||D<45||S.bm)continue;if(S.tk&&d.cars.includes(S.tk)&&(!S.tk.dead||d.t-S.tkT<240))continue;if(d.t-S.tkT<90)continue;if(d.cars.some(v=>H2(v.pos.x,v.pos.z,S.tx,S.tz)<7))continue;S.tk=new ui("tanker",S.tx,S.tz,S.th,0xdfe3e6);S.tkT=d.t}};
// ===== yol kenarı köyleri =====
let VL=null;const HC=[[.93,.9,.83],[.88,.84,.74],[.95,.95,.92],[.84,.78,.66],[.9,.86,.8]],RC=[[.62,.27,.18],[.52,.22,.15],[.45,.3,.24]];
const house=(g,x,z,y,w,dp,rx)=>{let h=2.9,o=.35,c=pk(HC),r=pk(RC),py=y+h+1.7,hw=w/2,hd=dp/2,Pt_=(u,yy,v)=>rx?[x+u,yy,z+v]:[x+v,yy,z+u],bx=(u0,y0,v0,u1,y1,v1,col)=>{let a=Pt_(u0,0,v0),b=Pt_(u1,0,v1);g.box(Math.min(a[0],b[0]),y0,Math.min(a[2],b[2]),Math.max(a[0],b[0]),y1,Math.max(a[2],b[2]),col)};
 bx(-hw,y-1.7,-hd,hw,y+h,hd,c);
 g.quad(Pt_(-hw-o,y+h,-hd-o),Pt_(hw+o,y+h,-hd-o),Pt_(hw+o,py,0),Pt_(-hw-o,py,0),void 0,r);g.quad(Pt_(hw+o,y+h,hd+o),Pt_(-hw-o,y+h,hd+o),Pt_(-hw-o,py,0),Pt_(hw+o,py,0),void 0,r);
 g.quad(Pt_(-hw,y+h,-hd),Pt_(-hw,y+h,hd),Pt_(-hw,py,0),Pt_(-hw,py,0),void 0,c);g.quad(Pt_(hw,y+h,hd),Pt_(hw,y+h,-hd),Pt_(hw,py,0),Pt_(hw,py,0),void 0,c);
 bx(-.5,y,-hd-.05,.5,y+2,-hd,[.3,.18,.1]);for(let k of[-1,1]){bx(k*w*.3-.55,y+1,-hd-.05,k*w*.3+.55,y+2,-hd,[.2,.32,.42]);bx(k*w*.3-.55,y+1,hd,k*w*.3+.55,y+2,hd+.05,[.2,.32,.42])}bx(-hw-.05,y+1,-.6,-hw,y+2,.6,[.2,.32,.42]);bx(hw-1.3,py-1,-.3,hw-.8,py+.5,.3,[.5,.3,.25]);
 let a=Pt_(-hw,0,-hd),b=Pt_(hw,0,hd);de({x0:Math.min(a[0],b[0]),x1:Math.max(a[0],b[0]),z0:Math.min(a[2],b[2]),z1:Math.max(a[2],b[2]),y0:y-2,y1:y+h+1.6});
 for(let t of treesNear(x,z,Math.max(hw,hd)+2))treeHide(t)};
const mosque=(g,x,z,y)=>{g.box(x-3.5,y-1.7,z-3.5,x+3.5,y+4,z+3.5,[.92,.9,.84]);g.add(new jt(2.9,14,10),new _0().makeTranslation(x,y+4,z),[.36,.55,.5]);g.cyl(x+4.4,y-1.5,z+3,.6,.48,12,10,[.94,.93,.88]);g.cyl(x+4.4,y+10.5,z+3,.75,.02,2.2,10,[.36,.55,.5]);g.box(x-.6,y,z-3.56,x+.6,y+2.3,z-3.5,[.3,.2,.12]);
 de({x0:x-3.5,x1:x+3.5,z0:z-3.5,z1:z+3.5,y0:y-2,y1:y+6});de({x:x+4.4,z:z+3,r:.6,y1:y+12});for(let t of treesNear(x,z,7))treeHide(t)};
const vBuild=()=>{VL=[];let side=1;for(let R of B1){if(R.hw!=="hwy")continue;for(let s=rr(140,200);s<R.len-140;s+=rr(150,230)){let q=roadAt(R,s);if(!q)continue;side=-side;let off=rr(27,34),cx=q.x-q.dz*side*off,cz=q.z+q.dx*side*off;if(_i(cx,cz,55)||GS&&GS.some(S=>H2(S.x,S.z,cx,cz)<45))continue;
   let n=3+(rnd()*3|0),g=new ht,pts=[],rx=Math.abs(q.dx)>Math.abs(q.dz);
   for(let k=0;k<n;k++){let u=(k-(n-1)/2)*13.5,v=rr(0,9),x=cx+q.dx*u-q.dz*side*v,z=cz+q.dz*u+q.dx*side*v,y=flat(x,z,4.5);if(y===null||_i(x,z,50))continue;house(g,x,z,y,rr(6.5,9),rr(5.5,7.2),rx);pts.push([x,y,z])}
   if(pts.length>=3&&rnd()<.6){let u=(n+1)/2*13.5+4,x=cx+q.dx*u-q.dz*side*5,z=cz+q.dz*u+q.dx*side*5,y=flat(x,z,5);y!==null&&!_i(x,z,50)&&mosque(g,x,z,y)}
   if(!pts.length)continue;addM(g);VL.push({x:cx,z:cz,pts,side,q,peds:null})}}};
const VSAY=["Hoş geldin evladım, hayırdır?","Buralarda yabancı pek olmaz.","Şehirden mi geliyorsun?","Çay koyayım mı yeğenim?"];
const vTick=()=>{let P=d.player,pp=P.car?P.car.pos:P.pos;for(let V of VL){let D=H2(pp.x,pp.z,V.x,V.z);
  if(D<170&&!V.peds){V.peds=[];for(let k=0;k<Math.min(3,V.pts.length);k++){let h=V.pts[k],x=h[0]+V.q.dz*V.side*5.5+t0(-1.5,1.5),z=h[2]-V.q.dx*V.side*5.5+t0(-1.5,1.5),o=new Ue(Lt(n4),x,z,{k:"civ",hp:55,st:"idle"});o.stay=1;o.keep=!0;o.name="Köylü";o.anim=o.a.f?"f_idle_neutral_01":"m_idle_breathe_01";o.a.play(o.anim);V.peds.push(o)}}
  else if(D>290&&V.peds){for(let o of V.peds)o.dead||o.gone||o.remove();V.peds=null}
  else if(V.peds&&!V.hi&&!P.car)for(let o of V.peds)if(!o.dead&&o.st==="idle"&&ut(o.pos,P.pos)<5){V.hi=1;o.h=Math.atan2(P.pos.x-o.pos.x,P.pos.z-o.pos.z);o.say(Lt(VSAY));break}}};
// ===== yük gemisi =====
let SH=null;const GM=["Male_Adult_05","Male_Adult_10","Business_Male_04","Male_Adult_14"];
const shipBuild=S=>{let g=new ht,L=mkL(S),B=(...a)=>L.box(g,...a),DK=3.06,H=[.1,.11,.14];S.dk=S.y+DK;
 B(-34,-3,-6.5,34,3,6.5,H);B(-34.05,-3,-6.55,34.05,.5,6.55,[.5,.1,.08]);B(34,-3,-4.5,37.5,3,4.5,H);B(37.5,-3,-2.2,40,3,2.2,H);B(-34,3,-6.4,40,DK,6.4,[.4,.3,.25]);
 for(let s of[-1,1])B(-34,DK,s*6.5-.08,34,DK+.95,s*6.5+.08,[.75,.75,.76]);
 B(-33.5,DK,-5.6,-24.5,DK+8,5.6,[.93,.93,.9]);B(-24.5,DK+5.4,-5,-24.4,DK+6.8,5,[.1,.16,.22]);B(-33.8,DK+8,-6.2,-24.2,DK+8.3,6.2,[.85,.85,.85]);let[fx,fz]=L.W(-29.5,0);g.cyl(fx,S.y+DK+8.3,fz,1.3,1.1,3.2,10,[.75,.12,.1]);L.sol(-33.5,-5.6,-24.5,5.6,DK,DK+8.3);
 let cols=[[.75,.2,.15],[.15,.35,.6],[.85,.6,.1],[.2,.5,.3],[.5,.5,.52]];for(let k=0;k<5;k++)for(let s of[-1,1]){let lx=-17+k*10.5,n=(k+(s>0?1:0))%2?2:1;for(let j=0;j<n;j++)B(lx-3,DK+j*2.62,s*4.1-1.25,lx+3,DK+j*2.62+2.6,s*4.1+1.25,cols[(k*2+j+(s>0?1:0))%5]);L.sol(lx-3,s*4.1-1.25,lx+3,s*4.1+1.25,DK,DK+n*2.62)}
 L.sol(-34,-6.5,40,6.5,-9,2.3);addM(g);
 let[p0,q0]=L.W(-34,-6.5),[p1,q1]=L.W(40,6.5);S.x0=Math.min(p0,p1);S.x1=Math.max(p0,p1);S.z0=Math.min(q0,q1);S.z1=Math.max(q0,q1);
 S.cs=[-12,9,30].map(lx=>L.W(lx,0));S.gs=[[-21,0],[-6,.5],[3,-.6],[14,.4],[25,0],[35,0]].map(q=>L.W(q[0],q[1]));S.off=0;return S};
const shipInit=()=>{SH={off:1};let Ds=(EK._y?.docks?.()||[]).slice().sort((a,b)=>(b.c.id==="izm")-(a.c.id==="izm"));
 for(let D of Ds)for(let r of[125,165,100,205]){let x=D.x+Math.sin(D.a)*r,z=D.z+Math.cos(D.a)*r,ax=Math.abs(Math.sin(D.a))>Math.abs(Math.cos(D.a))?1:0,ok=1;
  for(let u=-42;u<=46&&ok;u+=8)for(let w of[-10,0,10]){let px=ax?x+w:x+u,pz=ax?z+u:z+w;c2(px,pz)>-3&&(ok=0)}
  if(ok){SH=shipBuild({x,z,y:0,ax,sg:1,D});return}}};
const guardIdle=(s,dt)=>{s.move(dt,0,s.h)};
const shipAlarm=S=>{if(S.al||!S.gd)return;S.al=1;let P=d.player,f=1;for(let m of S.gd){if(m.dead||m.gone)continue;m.k="gang";m.st="fight";m.foe=P;m.task=null;m.anim=null;m.equip(m.wp);m.see=0;m.bt=t0(.4,1.2);f&&(f=0,m.say("Güverteye biri çıktı! Vurun!"))}d.note("Gemi muhafızları seni fark etti!")};
const shipCtx=()=>{let P=d.player,S=SH;if(!S||S.off)return;let pp=P.car?P.car.pos:P.pos,ins=pp.x>S.x0&&pp.x<S.x1&&pp.z>S.z0&&pp.z<S.z1,D=Math.hypot(Math.max(S.x0-pp.x,0,pp.x-S.x1),Math.max(S.z0-pp.z,0,pp.z-S.z1));
 if(D<7&&pp.y<1.6&&(!P.car||P.car.T.boat)&&!(ins&&pp.y>1)){d.ctx=["Gemiye tırman",()=>{let bx=w0(pp.x,S.x0+1.3,S.x1-1.3),bz=w0(pp.z,S.z0+1.3,S.z1-1.3);P.car&&(S.boat=P.car,P.car.thr=0,P.exit(!0));P.pos.set(bx,S.dk+.1,bz);P.vy=0;let m=d.mate;if(m&&!m.dead&&!m.task&&ut(m.car?m.car.pos:m.pos,P.pos)<30){m.car&&m.exit(!0);m.pos.set(bx+.7,S.dk+.1,bz+.5)}J0.ui()}];return}
 if(!ins||P.car||Math.abs(P.pos.y-S.dk)>1.2)return;
 if(S.cr)for(let c of S.cr)if(!c.done&&H2(c.x,c.z,P.pos.x,P.pos.z)<1.8){d.ctx=["Kasayı aç",()=>{c.done=1;N0.remove(c.m);let a=Math.round(t0(32e3,68e3)/100)*100;cn(a);S.tot=(S.tot||0)+a;J0.ok();d.note(`Kasa açıldı: ${TL(a)}`);if(!S.hot){S.hot=1;f2("Gemi soygunu",3,P.pos,"Gemi telsizinden ihbar");shipAlarm(S)}if(S.cr.every(q=>q.done)){X8.ship=d.day||1;sv();d.note(`Gemi soyuldu: toplam ${TL(S.tot)}. Tekneyle uzaklaş!`)}}];return}
 if(Math.min(P.pos.x-S.x0,S.x1-P.pos.x,P.pos.z-S.z0,S.z1-P.pos.z)<1.5)d.ctx=["Gemiden in",()=>{let b=S.boat&&d.cars.includes(S.boat)&&!S.boat.dead&&H2(S.boat.pos.x,S.boat.pos.z,P.pos.x,P.pos.z)<70?S.boat:d.cars.find(v=>v.T.boat&&!v.dead&&H2(v.pos.x,v.pos.z,P.pos.x,P.pos.z)<60),x,z;
   if(b){x=b.pos.x+1.7;z=b.pos.z+.4}else{let ex=[P.pos.x-S.x0,S.x1-P.pos.x,P.pos.z-S.z0,S.z1-P.pos.z],i=ex.indexOf(Math.min(...ex));x=i===0?S.x0-2.5:i===1?S.x1+2.5:P.pos.x;z=i===2?S.z0-2.5:i===3?S.z1+2.5:P.pos.z}
   P.pos.set(x,.2,z);P.vy=0;let m=d.mate;m&&!m.dead&&!m.car&&!m.task&&ut(m.pos,P.pos)<40&&m.pos.set(x+.8,.2,z+.8);J0.ui();b&&d.note("Teknenin yanındasın: E ile bin")}]};
const shipSlow=()=>{let S=SH;if(!S||S.off)return;let P=d.player,pp=P.car?P.car.pos:P.pos,D=H2(pp.x,pp.z,S.x,S.z),av=!X8.ship||(d.day||1)>=X8.ship+2;
 if(D<270&&av&&!S.cr){S.tot=0;S.hot=0;S.al=0;S.cr=S.cs.map(q=>{let m=new L0(new se(.95,.7,.7),st({color:0xb8860b,metalness:.7,roughness:.35,emissive:0xffa000,emissiveIntensity:.35}));m.position.set(q[0],S.dk+.36,q[1]);m.castShadow=!0;N0.add(m);return{x:q[0],z:q[1],m,done:0}});
  S.gd=S.gs.map((q,i)=>{let m=new Ue(GM[i%4],q[0],q[1],{k:"npc",hp:115,acc:.42,y:S.dk});m.keep=!0;m.name="Gemi muhafızı";m.label="muhafızı";m.give(i%3===2?4:2,300);m.a.hold=null;m.h=t0(6.28);m.task=guardIdle;return m})}
 if(S.gd&&D>430){for(let m of S.gd)m.dead||m.gone||m.remove();for(let c of S.cr)c.done||N0.remove(c.m);S.gd=null;S.cr=null}
 if(S.gd&&!S.al){let on=!P.car&&P.pos.x>S.x0&&P.pos.x<S.x1&&P.pos.z>S.z0&&P.pos.z<S.z1&&P.pos.y>2;(on||D<55&&S.gd.some(m=>!m.dead&&Gi(m.eye(),P.eye())&&ut(m.pos,P.pos)<32))&&shipAlarm(S)}};
// ===== bağlantılar =====
const G8=EK.gy;EK.gy=(x,z,e)=>{if(SH&&!SH.off&&x>SH.x0&&x<SH.x1&&z>SH.z0&&z<SH.z1&&e>1.6&&e<900)return SH.dk;if(GS)for(let S of GS)if(x>S.x0&&x<S.x1&&z>S.z0&&z<S.z1&&e>S.y-2)return S.y;return G8(x,z,e)};
const M8=EK.mm;EK.mm=(s,r)=>{M8(s,r);for(let S of GS||[])s(S,r(S.bm?"#555555":"#ffb300",5));SH&&!SH.off&&s(SH,r("#ff5252",6))};
const TX8=EK.telX;EK.telX=()=>[...TX8(),...(SH&&!SH.off?[["Yük gemisi soygunu",!X8.ship||(d.day||1)>=X8.ship+2?"Açıkta demirli gemi: tekneyle yanaş, muhafızları geç, 3 kasayı boşalt":"Gemi yeni soyuldu; iki gün sonra yeni yük gelir",()=>{EK.popX();d.note("Gemi haritada kırmızı, limanlar mavi, benzinlikler sarı işaretli")}]]:[])];
const T8=EK.tick;let ini=0,slow=0;EK.tick=dt=>{T8(dt);if(!d.on||!d.player)return;if(!ini){if(!B1.length)return;ini=1;try{rnd=r2(8128);gsInit();vBuild();shipInit()}catch(e){console.error("ek8",e)}}
 hookEx();fireTick(dt);tankTick(dt);gsCtx();shipCtx();if((slow-=dt)<0){slow=.5;gsSlow();vTick();shipSlow()}};
EK._w={treeHide,GS:()=>GS,VL:()=>VL,SH:()=>SH,PUD,FR,pud,heat,leak,fire,burnTree,treesNear,gsBoom,shipAlarm,get X8(){return X8}};
})();
