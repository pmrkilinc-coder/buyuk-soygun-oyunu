// ek30.js — araç içleri: gösterge paneli, koltuklar, döşeme; makam aracında lüks arka kabin; göz hizası
(()=>{
let mt=null,err=0;const geos={};
// köşe rengi kadar kendiliğinden aydınlanan malzeme: kapalı yerler kapkara kalmaz, 1'den büyük renkler ışık gibi parlar
EK.icMt=(k=.16,o={})=>{let m=st({vertexColors:!0,roughness:.72,metalness:.05,...o}),b=m.onBeforeCompile;m.onBeforeCompile=(t,r)=>{b&&b.call(m,t,r);t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*${k.toFixed(3)};`)};m.customProgramCacheKey=()=>"ic"+k+(b?b.toString().length:0);return m};
const PAL={sedan:[[.045,.045,.05],[.1,.1,.115]],hatch:[[.035,.038,.045],[.06,.09,.16]],suv:[[.05,.036,.024],[.24,.13,.06]],van:[[.06,.065,.07],[.07,.11,.18]],truck:[[.05,.05,.053],[.13,.09,.06]],lux:[[.05,.026,.014],[.42,.25,.13]]};
const WOOD=[.17,.06,.02],GOLD=[.95,.68,.28],LED=[5,3.4,1.6],CY=[.9,3.6,5];
const ext=q=>{let a=q.Gl.attributes.position,y=1e9,z0=1e9,z1=-1e9,x=0;for(let i=0;i<a.count;i++)y=Math.min(y,a.getY(i));for(let i=0;i<a.count;i++)if(a.getY(i)<y+.16){z0=Math.min(z0,a.getZ(i));z1=Math.max(z1,a.getZ(i));x=Math.max(x,Math.abs(a.getX(i)))}return{y,z0,z1,x}};
const seat=(G,x,y,z,c,lux)=>{let w=lux?.3:.25,d=c.map(v=>v*.72);G.box(x-w,y+.24,z-.2,x+w,y+.47,z+.36,c,1,!0);G.box(x-w,y+.4,z-.4,x+w,y+1.04,z-.2,c);for(let s of[-1,1]){G.box(x+s*w-.045,y+.44,z-.2,x+s*w+.045,y+.54,z+.3,d);G.box(x+s*w-.045,y+.5,z-.36,x+s*w+.045,y+.98,z-.12,d)}
 G.box(x-.13,y+1.07,z-.39,x+.13,y+1.25,z-.25,c);G.box(x-w-.03,y+.1,z-.3,x+w+.03,y+.24,z+.3,[.05,.05,.05]);if(lux){for(let k=1;k<4;k++)G.box(x-w+.05,y+.47+k*.13,z-.199,x+w-.05,y+.478+k*.13,z-.188,d);for(let k=-1;k<2;k++)G.box(x+k*.14-.004,y+.47,z-.14,x+k*.14+.004,y+.478,z+.34,d);G.box(x-.05,y+1.14,z-.25,x+.05,y+1.19,z-.245,GOLD)}};
EK._ic={seat};const build=c=>{let T=c.T,q=c.q,e=ext(q),[D,S]=PAL[T.sh],lux=T.sh==="lux",G=new ht,R=new ht,se_=q.seat,y=se_[1],hw=Math.min(e.x-.06,T.W/2-.13),fl=Math.max(.24,y+.06),z1=e.z1-.1,z0=Math.max(e.z0+.12,T.sh==="truck"?se_[2]-.75:-9),B=e.y,dz=Math.min(z1-.2,Math.max(se_[2]+.5,z1-.55,(q.wheelAt?.[2]||0)+.12)),dy=Math.min(B-.01,y+1.02);
 // taban, torpido, arka perde
 G.box(-hw,fl-.04,z0,hw,fl,z1,lux?[.16,.03,.04]:[.07,.07,.075]);G.box(-hw,fl,z1-.05,hw,B-.02,z1,D);G.box(-hw,dy-.24,dz+.06,hw,dy,z1,D);G.box(-hw,dy-.3,dz,hw,dy-.06,dz+.12,D.map(v=>v*1.25));G.box(-hw,dy-.19,dz-.006,hw,dy-.165,dz+.01,lux?GOLD:[.5,.5,.53]);
 if(lux)G.box(-hw,dy-.16,dz-.004,hw,dy-.08,dz+.01,WOOD);
 // gösterge yuvası, ekran, hava çıkışları, orta konsol, vites
 let sx=se_[0];G.box(sx-.2,dy-.04,dz-.05,sx+.2,dy+.055,dz+.16,[.05,.05,.055]);G.box(sx-.17,dy-.03,dz-.055,sx+.17,dy+.04,dz-.05,[.04,.06,.08]);for(let s of[-1,1]){G.add(new Rt(.033,.033,.004,18),new _0().makeRotationX(Math.PI/2).setPosition(sx+s*.1,dy+.005,dz-.057),[.25,1.1,1.7]);G.add(new Rt(.026,.026,.006,18),new _0().makeRotationX(Math.PI/2).setPosition(sx+s*.1,dy+.005,dz-.058),[.03,.03,.04]);G.box(sx+s*.1-.003,dy+.003,dz-.064,sx+s*.1+.003,dy+.028,dz-.06,[5,.8,.5])}
 G.box(-.12,dy-.06,dz-.03,.12,dy+.09,dz,[.03,.03,.035]);G.box(-.11,dy-.05,dz-.034,.11,dy+.08,dz-.03,[.02,.07,.13]);for(let k=0;k<4;k++)G.box(-.1+k*.052,dy-.04,dz-.036,-.06+k*.052,dy-.01,dz-.034,[[.1,.9,.5],[1,.5,.1],[.2,.6,1.4],[1,.15,.25]][k]);G.box(-.1,dy+.05,dz-.036,0,dy+.062,dz-.034,[1.6,1.6,1.7]);G.box(-.1,dy+.02,dz-.036,.1,dy+.028,dz-.034,[.3,1.3,1.7]);
 for(let x of[-hw+.12,hw-.12]){G.box(x-.07,dy-.13,dz-.008,x+.07,dy-.07,dz,[.03,.03,.03]);for(let k=0;k<3;k++)G.box(x-.065,dy-.123+k*.019,dz-.012,x+.065,dy-.118+k*.019,dz-.006,[.45,.45,.47])}
 G.box(-.11,fl,se_[2]-.35,.11,y+.42,dz+.05,D);G.box(-.09,y+.42,se_[2]+.1,.09,y+.43,dz-.02,lux?WOOD:[.1,.1,.11]);G.cyl(0,y+.42,se_[2]+.22,.014,.012,.1,8,[.6,.6,.62]);G.add(new jt(.03,10,8),new _0().makeTranslation(0,y+.53,se_[2]+.22),lux?GOLD:[.06,.06,.06]);G.box(-.1,y+.42,se_[2]-.33,.1,y+.5,se_[2]-.02,S);
 for(let k=0;k<2;k++)G.box(sx-.12+k*.13,fl+.06,dz+.14,sx-.04+k*.13,fl+.2,dz+.17,[.35,.35,.37]);
 // koltuklar
 for(let s of[-1,1])seat(G,s*sx,y,se_[2],S,lux);let rz=se_[2]-(T.sk||.9);
 if(!lux)for(let z=rz,k=0;z-.3>z0-.15&&k<4;z-=.95,k++){seat(G,sx,y,z,S);seat(G,-sx,y,z,S);G.box(-.14,y+.24,z-.2,.14,y+.45,z+.34,S);G.box(-.14,y+.4,z-.38,.14,y+.95,z-.2,S)}
 // direksiyon yoksa ekle
 if(q.wheelAt){let w=q.wheelAt,m=new _0().makeRotationX(-.35).setPosition(sx,w[1]-.02,w[2]-.1);G.add(new Qe(.17,.016,8,26),m,[.035,.03,.028]);G.add(new se(.3,.03,.02),m,[.06,.05,.045]);G.add(new Rt(.045,.045,.03,14),m.clone().multiply(new _0().makeRotationX(Math.PI/2)),lux?GOLD:[.09,.09,.1])}
 if(lux){ // arka kabin: bölme, ekranlar, bar, yıldızlı tavan, ışık şeritleri
  G.box(-hw,fl,-.57,hw,.99,-.5,D);G.box(-hw,.96,-.58,hw,1,-.49,WOOD);G.box(-hw,.5,-.577,hw,.515,-.57,LED);
  for(let s of[-1,1]){seat(G,s*sx,y,rz,S,1);G.box(s*sx-.2,.56,-.585,s*sx+.2,.9,-.57,[.03,.03,.03]);G.box(s*sx-.27,y+.1,rz+.44,s*sx+.27,y+.28,rz+.56,S);G.box(s*(hw-.03)-.012,.92,-1.75,s*(hw-.03)+.012,.935,-.6,LED);G.box(s*(hw-.02)-.03,.72,-1.6,s*(hw-.02)+.03,.78,-.75,S)}
  // orta bar: buz kovası, şişe, iki kadeh
  G.box(-.1,fl,rz-.3,.1,.6,-.58,D);G.box(-.105,.6,rz-.3,.105,.625,-.58,WOOD);G.box(-.107,.585,rz-.3,.107,.592,-.58,GOLD);G.cyl(0,.625,-.72,.07,.055,.13,14,[.4,.4,.43]);G.cyl(.01,.66,-.72,.028,.028,.17,10,[.05,.22,.08]);G.cyl(.01,.83,-.72,.011,.016,.07,8,GOLD);for(let s of[-1,1]){let x=s*.055;G.cyl(x,.625,-.9,.022,.022,.004,10,[.9,.9,.95]);G.cyl(x,.629,-.9,.004,.004,.05,6,[.9,.9,.95]);G.cyl(x,.679,-.9,.021,.012,.07,10,[1.6,1.2,.6])}
  G.box(-.68,1.575,-1.66,.68,1.59,.3,[.035,.04,.1],1,!0);let r=7;for(let i=0;i<70;i++){r=(r*16807)%2147483647;let x=(r%1000/1000-.5)*1.28;r=(r*16807)%2147483647;let z=-1.6+r%1000/1000*1.8;G.box(x-.004,1.57,z-.004,x+.004,1.574,z+.004,i%4?[5,5,5]:CY,1,!0)}for(let s of[-1,1])G.box(s*.68-.01,1.56,-1.66,s*.68+.01,1.575,.3,LED,1,!0);
  G.box(-hw,y+.4,-2.28,hw,B-.02,-1.78,D)}
 // kapı döşemeleri (kapıyla birlikte açılır)
 for(let s of[-1,1]){let x=s*hw,X=(a,b)=>[Math.min(x+s*a,x+s*b),Math.max(x+s*a,x+s*b)],b=(a,b_,y0,y1,za,zb,c)=>{let[p,r]=X(a,b_);R.box(p,y0,za,r,y1,zb,c)};b(0,.03,fl,B-.01,z0,z1-.02,D);b(-.02,0,y+.5,B-.1,z0+.1,dz-.02,S);b(-.07,0,y+.55,y+.62,se_[2]-.3,se_[2]+.4,D);b(-.045,0,B-.15,B-.12,se_[2]+.2,se_[2]+.34,[.75,.75,.78]);if(lux)b(-.025,0,B-.09,B-.05,z0+.1,dz,WOOD)}
 return{g:G.geo(),r:R.geo(),e,hw,z0,z1,fl}};
const scr=()=>{scr.m||(scr.m=new Nt({map:It(Gt(256,216,(c,w,h)=>{let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#1a2c5c");g.addColorStop(1,"#c9742f");c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle="#0c1526";c.beginPath();c.moveTo(0,h);for(let i=0;i<=16;i++){c.lineTo(i*16,h-40-(i*53%47));c.lineTo(i*16+10,h-40-(i*53%47))}c.lineTo(w,h);c.fill();c.fillStyle="#ffe9b0";c.beginPath();c.arc(200,110,18,0,7);c.fill();c.fillStyle="#fff";c.font="bold 30px Arial";c.fillText("SALTANAT",20,40);c.font="16px Arial";c.fillText("♪ Boğaz radyosu   22°",20,66)}))}));return scr.m};
EK.icK=c=>{try{let T=c.T,q=c.q;if(!PAL[T.sh]||!q||!q.P||!q.Gl||!q.seat||!c.pm)return;let I=geos[c.type]??=build(c),e=I.e;mt??=EK.icMt(.16);
 // gövdenin cam altındaki kapağını aç
 let P=[[1,0,0,-I.hw],[-1,0,0,-I.hw],[0,0,1,I.z0],[0,0,-1,-I.z1],[0,1,0,I.fl+.1],[0,-1,0,-(e.y+(T.sh==="lux"?.12:.1))]];let r=EK.cut(c.pm.geometry,"ic"+c.type,P);r&&(c.pm.geometry=r[1]);
 let K=c.body.children.find(m=>m.geometry===q.K),wz=q.seat[2]+.2;if(K&&T.sh!=="lux"){let u=EK.cut(q.K,"ik"+c.type,[[1,0,0,-I.hw+.1],[-1,0,0,-I.hw+.1],[0,0,1,wz],[0,0,-1,-I.z1],[0,1,0,I.fl],[0,-1,0,-(e.y+.3)]]);u&&(K.geometry=u[1])}
 let m=new L0(I.g,mt),k=new L0(I.r,mt);m.userData.nodent=1;m.receiveShadow=k.receiveShadow=!0;c.body.add(m,k);c.ics=[m,k];if(T.sh==="lux")for(let s of[-1,1]){let p=new L0(new oi(.37,.31),scr());p.userData.nodent=1;p.position.set(s*.38,.73,-.588);p.rotation.y=Math.PI;c.body.add(p);c.ics.push(p)}
 }catch(e){err++<3&&console.error("ek30",e)}};
// göz: oturanın başı, tavanın altında
EK.goz=(c,s)=>{let p=c.seatPos(s),b=c.T.bike;if(c.T.sh==="cc")return c.local(p[0]*.95,.9,p[2]+.42);return c.local(p[0],b?p[1]+1.25:Math.min(p[1]+1.17,c.T.H-.24),p[2]+(b?.1:.08))};
let t=0,nt=0;const T0=EK.tick;EK.tick=dt=>{T0(dt);if(!d.on||!d.player)return;if((t-=dt)<0){t=.25;for(let c of d.cars)if(c.ics){let v=c===d.player.car||vt.position.distanceTo(c.pos)<(v1?26:c.icR||42);for(let m of c.ics)m.visible=v}}
 let P=d.player;if(!nt&&P.car&&P.car.T.sh==="lux"&&!EK.fp){nt=1;d.note(d.touch?"Aracın içini görmek için göz düğmesine dokun":"Aracın içini görmek için L")}};
})();
