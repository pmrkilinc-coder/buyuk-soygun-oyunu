// ek16.js — baronluk: malikane, korumalar, bölgeler, haraç kasası ve iki görev (Malikane Baskını, Taç)
(()=>{
const TL=n=>"₺"+Math.round(n).toLocaleString("tr-TR"),H2=(a,b,c,e)=>Math.hypot(a-c,b-e),ang=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
const fresh=()=>({own:0,tac:0,terr:{},v:0,last:0,g:4,car:0,heli:0,men:0});
let X=fresh();try{Object.assign(X,JSON.parse(localStorage.bs_x16||"{}"))}catch(e){}
const sv=()=>{try{localStorage.bs_x16=JSON.stringify(X)}catch(e){}};
document.querySelector("#new")?.addEventListener("click",()=>{X=fresh();sv();for(let m of[...GD,...MN])m.dead||m.gone||m.remove();GD.length=MN.length=0});
let S=null,scan=0;const GD=[],MN=[];
// --- unvan ve gelir ---
const RK=[[0,"Sokak çocuğu"],[15,"Mahalle abisi"],[30,"Semt reisi"],[50,"Şehir baronu"],[80,"Bölge baronu"],[110,"Büyük baron"],[130,"Türkiye'nin baronu"]];
const T_=()=>Object.keys(X.terr).length,pts=()=>T_()*10+(X.own?20:0)+(X.tac?30:0),rk=()=>{let p=pts(),i=0;while(i<RK.length-1&&p>=RK[i+1][0])i++;return X.gift?Math.max(3,i):i};
const tInc=i=>2e4+i*6e3,inc=()=>(X.own?15e3:0)+(X.tac?6e4:0)+ft.reduce((s,c,i)=>s+(X.terr[c.id]?tInc(i):0),0);
const nm=c=>c.id==="istb"?"İstanbul Anadolu":c.n.split(" —")[0],now=()=>(d.day||1)*24+(d.time||0);
// --- malikane yeri: İstanbul'a yakın, düz, yola komşu, boş arazi ---
const HX=28,Z0=-26,Z1_=26;
// yalı: Boğaz'ın Anadolu kıyısı, kapısı kuzey caddesine açılır, batı yüzü suya bakar
const yali=()=>{let c=ft.find(c=>c.id==="istb");if(!c)return null;let x=c.x,z=c.z-44,lo=1e9,hi_=-1e9,su=0;for(let u=-28;u<=28;u+=7)for(let w=-28;w<=28;w+=7){let h=c2(x+u,z+w);lo=Math.min(lo,h);hi_=Math.max(hi_,h)}for(let w=-16;w<=16;w+=8)c2(x-44,z+w)<.3&&su++;return su>3&&hi_<9?{x,z,y:hi_+.16,lo:Math.max(lo,-3),ax:0,sg:-1,q:{x,y:c.y,z:c.z},var:0,yl:1}:null};
const find=()=>{let y0_=yali();if(y0_)return y0_;let c0=ft.find(c=>c.id==="ista"),best=null,bs=1e9;for(let R of B1){let p=R.pts;for(let i=1;i<p.length;i+=2){let a=p[i-1],b=p[i],L=H2(a[0],a[2],b[0],b[2]);if(L<.5)continue;let D=H2(b[0],b[2],c0.cx,c0.cz);if(D>2600)continue;let dx=(b[0]-a[0])/L,dz=(b[2]-a[2])/L;
  for(let sd of[1,-1])for(let off of[44,54]){let nx=-dz*sd,nz=dx*sd,x=b[0]+nx*off,z=b[2]+nz*off;if(_i(x,z,42))continue;let ax=Math.abs(nx)>Math.abs(nz)?1:0,sg=ax?Math.sign(nx)||1:Math.sign(nz)||1,lo=1e9,hi_=-1e9,ok=1;
   for(let u=-32;u<=32&&ok;u+=8)for(let w=-28;w<=30;w+=8){let px=ax?x+w*sg:x+u,pz=ax?z+u:z+w*sg,h=c2(px,pz);if(h<1.6||i9(px,pz)<9){ok=0;break}h<lo&&(lo=h);h>hi_&&(hi_=h)}
   if(!ok)continue;let W=EK._w;if(W.GS()?.some(q=>H2(q.x,q.z,x,z)<60)||W.VL()?.some(q=>H2(q.x,q.z,x,z)<85))continue;
   let s=(hi_-lo)*90+D*.35+Math.abs(b[1]-hi_)*30;s<bs&&(bs=s,best={x,z,y:hi_+.16,lo,ax,sg,q:{x:b[0],y:b[1],z:b[2]},var:hi_-lo})}}}return best};
const L2=(x,z)=>S.ax?[z-S.z,(x-S.x)*S.sg]:[x-S.x,(z-S.z)*S.sg],W2=(lx,lz)=>S.ax?[S.x+lz*S.sg,S.z+lx]:[S.x+lx,S.z+lz*S.sg],WP=(lx,lz)=>{let[x,z]=W2(lx,lz);return{x,z}};
const UP=4;
EK.nog=(x,z)=>{if(!S||!S.R||Math.abs(x-S.x)>75||Math.abs(z-S.z)>75)return!1;let[a,b]=L2(x,z);if(a>-HX-.5&&a<HX+.5&&b>Z0-.5&&b<Z1_+.5)return a>-14.5&&a<14.5&&b>-1&&b<22.5||a>15.5&&b>6.5&&b<19.5||Math.abs(a)<12&&b<-4||a<-14&&b>-11&&b<5||a>13&&b<-8;let D=S.dr,k=(x-D.x)*D.ux+(z-D.z)*D.uz;return k>-1&&k<D.L&&Math.abs((x-D.x)*D.uz-(z-D.z)*D.ux)<4.2};
const clear=()=>{for(let[k,l]of Q5)for(let i=l.length;i--;){let o=l[i];if(o.r!==.35||Math.abs(o.x-S.x)>60||Math.abs(o.z-S.z)>60)continue;let[a,b]=L2(o.x,o.z);(Math.abs(a)<HX+2&&b>Z0-3&&b<Z1_+2||EK.nog(o.x,o.z))&&l.splice(i,1)}};
const build=()=>{let g=new ht,G2=new ht,q0,
 B=(a,y0,b,c,y1,e,col,m=g)=>{let[p,q]=W2(a,b),[r,s]=W2(c,e);m.box(Math.min(p,r),S.y+y0,Math.min(q,s),Math.max(p,r),S.y+y1,Math.max(q,s),col)},
 sol=(a,b,c,e,y0,y1)=>{let[p,q]=W2(a,b),[r,s]=W2(c,e);return de({x0:Math.min(p,r),x1:Math.max(p,r),z0:Math.min(q,s),z1:Math.max(q,s),y0:S.y+y0,y1:S.y+y1})},
 wall=(a,b,c,e,y0,y1,col)=>{B(a,y0,b,c,y1,e,col);sol(a,b,c,e,y0,y1)},cyl=(lx,y,lz,r0,r1,h,n,col)=>{let[x,z]=W2(lx,lz);g.cyl(x,S.y+y,z,r0,r1,h,n,col)};
 const ST=[.93,.9,.83],CR=[.98,.97,.93],GL=[.86,.66,.22],GR=[.27,.42,.17],WD=[.33,.19,.1],RD=[.55,.07,.09],MB=[.86,.85,.82],DK=[.2,.2,.22],WN=[.13,.2,.28],TR=[.6,.27,.17],dp=S.y-S.lo+3;
 // zemin, çevre duvarı, kapı
 if(S.yl){B(-HX-.05,-dp,Z0-.05,HX+.05,-.06,Z1_+.05,[.7,.67,.6]);B(-HX,-.06,Z0,HX,0,Z1_,GR)}else B(-HX,-dp,Z0,HX,0,Z1_,GR);B(-4,0,Z0,4,.03,-6,[.72,.68,.6]);B(-12,0,-13,12,.035,-5,[.72,.68,.6]);
 for(let[a,b,c,e]of[[-HX,Z0,-HX+.5,S.yl?-12:Z1_],...(S.yl?[[-HX,22,-HX+.5,Z1_]]:[]),[HX-.5,Z0,HX,Z1_],[-HX,Z1_-.5,HX,Z1_],[-HX,Z0,-4.2,Z0+.5],[4.2,Z0,HX,Z0+.5]]){wall(a,b,c,e,0,2.6,ST);B(a-.08,2.6,b-.08,c+.08,2.78,e+.08,CR)}
 for(let s of[-1,1]){wall(s*4.9-.7,Z0-.3,s*4.9+.7,Z0+.8,0,3.7,CR);let[x,z]=W2(s*4.9,Z0+.25);g.add(new jt(.45,10,8),new _0().makeTranslation(x,S.y+4.1,z),GL);
  }
 // fıskiye
 cyl(0,0,-9,3.1,3.1,.55,20,MB);cyl(0,.5,-9,2.75,2.75,.08,20,[.2,.5,.62]);cyl(0,.5,-9,.35,.25,1.5,10,MB);cyl(0,1.9,-9,1.1,1.2,.18,14,MB);{let p=WP(0,-9);de({x:p.x,z:p.z,r:3.1,y0:S.y-1,y1:S.y+2.1})}
 // havuz ve bahçe
 B(-26,0,-10,-17,.12,4,CR);B(-25.4,.12,-9.4,-17.6,.16,3.4,[.16,.55,.68]);for(let k=0;k<3;k++){B(-16.4,.3,-8+k*4,-14.6,.45,-7.2+k*4,CR);B(-16.4,.45,-8+k*4,-15.9,1,-7.2+k*4,CR)}
 for(let s of[-1,1])for(let k=0;k<2;k++){let lz=-22+k*4;B(s*6.6-.5,0,lz-1.4,s*6.6+.5,.75,lz+1.4,[.2,.36,.14]);cyl(s*9.5,0,lz,.12,.09,2.6,6,WD);let[x,z]=W2(s*9.5,lz);g.add(new jt(.95,9,7),new _0().makeTranslation(x,S.y+3.1,z),[.19,.38,.15])}
 // helikopter pisti
 cyl(19.5,0,-15,6,6,.06,28,DK);B(17.7,.06,-17.2,18.2,.08,-12.8,CR);B(20.8,.06,-17.2,21.3,.08,-12.8,CR);B(18.2,.06,-15.25,20.8,.08,-14.75,CR);
 // garaj
 wall(16,7,16.3,19,0,3.2,ST);wall(26.7,7,27,19,0,3.2,ST);wall(16,18.7,27,19,0,3.2,ST);B(15.7,3.2,6.6,27.3,3.5,19.3,TR);B(16.3,0,7,26.7,.03,18.7,[.45,.45,.47]);
 // ev: dış duvarlar (zemin + üst kat)
 let hx=14,a=3,b=22,AL=S.yl?[.7,.24,.18]:CR;
 for(let[y0,y1]of[[0,3.7],[UP,7.6]]){wall(-hx,b-.3,hx,b,y0,y1,AL);wall(-hx,a,-hx+.3,b,y0,y1,AL);wall(hx-.3,a,hx,b,y0,y1,AL)}
 wall(-hx,a,-1.5,a+.3,0,3.7,AL);wall(1.5,a,hx,a+.3,0,3.7,AL);B(-1.5,2.9,a,1.5,3.7,a+.3,AL);sol(-1.5,a,1.5,a+.3,2.9,3.7);wall(-hx,a,hx,a+.3,UP,7.6,AL);
 // kat döşemesi (merdiven boşluğu açık) ve çatı
 for(let[p,q,r,s]of[[-hx,a,-1.7,b],[1.7,a,hx,b],[-1.7,a,1.7,11],[-1.7,19,1.7,b]]){B(p,3.7,q,r,UP-.01,s,MB);sol(p,q,r,s,3.72,UP-.06)}
 B(-hx-.4,3.72,a-.4,hx+.4,3.98,a,GL);B(-hx-.5,7.6,a-.5,hx+.5,7.95,b+.5,CR);sol(-hx,a,hx,b,7.62,7.9);
 {let yy=S.y+7.95,o=.7,A=W2(-hx-o,a-o),C=W2(hx+o,a-o),D=W2(hx+o,b+o),E=W2(-hx-o,b+o),P=W2(-6,12.5),Q=W2(6,12.5),v=(p,y)=>[p[0],y,p[1]],F=(...l)=>{g.quad(...l,void 0,TR)};F(v(A,yy),v(C,yy),v(Q,yy+3),v(P,yy+3));F(v(D,yy),v(E,yy),v(P,yy+3),v(Q,yy+3));F(v(C,yy),v(D,yy),v(Q,yy+3),v(Q,yy+3));F(v(E,yy),v(A,yy),v(P,yy+3),v(P,yy+3))}
 // sütunlu giriş
 for(let lx of[-5.2,-2.4,2.4,5.2]){cyl(lx,0,.4,.36,.3,7.2,12,CR);B(lx-.5,0,-.1,lx+.5,.3,.9,MB);B(lx-.48,6.9,-.08,lx+.48,7.2,.88,GL);let p=WP(lx,.4);de({x:p.x,z:p.z,r:.42,y0:S.y-1,y1:S.y+7})}
 B(-6.2,7.2,-.6,6.2,7.7,a,CR);B(-3,0,-.6,3,.05,a,MB);B(-1.1,.05,-.6,1.1,.07,11,RD);
if(S.yl){ // rıhtım korkuluğu, merdiven, iskele, cumba
  const su=.95-S.y,AH=[.93,.92,.88],KZ=[.5,.3,.17];
  for(let[p,q]of[[-12,6],[16,22]]){B(-HX,.85,p,-HX+.3,1,q,AH);B(-HX,0,p,-HX+.3,.12,q,AH);sol(-HX,p,-HX+.3,q,-.5,1);for(let k=p+.2;k<q;k+=.6)B(-HX+.08,.1,k,-HX+.22,.86,k+.16,AH)}
  B(-27.7,0,5,-14,.05,22,KZ);for(let k=5;k<22;k+=.5)B(-27.7,.05,k,-14,.056,k+.05,[.3,.17,.09]);
  for(let k=0;k<20;k++){let y=su*(k+1)/20;B(-HX-(k+1)*.4,-dp-1,6,-HX-k*.4,y+.1,16,k%2?MB:AH)}
  B(-43,su-.35,1,-36,su,21,KZ);for(let k=1;k<21;k+=.5)B(-43,su,k,-36,su+.006,k+.05,[.3,.17,.09]);
  for(let a of[-42.7,-39.5,-36.3])for(let b of[1.3,7.5,14,20.7]){cyl(a,su-5,b,.2,.2,a<-42?5.9:5,8,[.3,.19,.12])}
  for(let k of[3,11,19]){cyl(-42.3,su,k,.05,.05,2.6,6,DK);B(-42.5,su+2.6,k-.2,-42.1,su+2.95,k+.2,[1,.9,.6],G2)}
  for(let[c0,c1]of[[6.2,10.4],[13.6,17.8]]){B(-16,UP-.15,c0,-hx,7.4,c1,AL);sol(-16,c0,-hx,c1,UP-.15,7.4);B(-16.2,7.4,c0-.25,-hx,7.6,c1+.25,AH);B(-16.1,UP-.3,c0-.1,-hx,UP-.1,c1+.1,AH);for(let j of[c0+.3,c1-.5])B(-15.2,UP-1.1,j,-hx,UP-.3,j+.2,AH);
   for(let j=0;j<3;j++){let z=c0+.3+j*1.25;B(-16.06,UP+.7,z,-16,UP+2.9,z+1.1,AH);B(-16.09,UP+.82,z+.12,-16.02,UP+2.78,z+.98,WN);B(-16.11,UP+1.9,z+.12,-16.06,UP+1.96,z+.98,AH)}}
  for(let y of[0,UP])for(let k=.45;k<3.5;k+=.45)for(let[p,q,u,v]of[[-hx-.03,a,-hx,b],[hx,a,hx+.03,b],[-hx,b,hx,b+.03]])B(p,y+k,q,u,y+k+.05,v,[.5,.15,.12]);
  for(let y of[3.7,7.3])for(let[p,q,u,v]of[[-hx-.08,a,-hx,b],[hx,a,hx+.08,b],[-hx,b,hx,b+.08]])B(p,y,q,u,y+.28,v,AH);
  for(let p of[-hx-.07,hx-.25])for(let q of[a-.07,b-.25])B(p,0,q,p+.32,7.6,q+.32,AH);
  B(-hx-1.5,7.55,a-1.3,hx+1.5,7.72,b+1.5,AH);
 }
 sol(-6.2,-.6,6.2,a,7.2,7.7);sol(15.7,6.6,27.3,19.3,3.22,3.5);
 // pencereler
 for(let y of[0,UP])for(let lx of[-11.4,-8,-4.6,4.6,8,11.4]){for(let[z0,z1]of[[a-.05,a+.42],[b-.42,b+.05]]){B(lx-.95,y+.8,z0,lx+.95,y+2.9,z1,CR);B(lx-.8,y+.95,z0-.02,lx+.8,y+2.75,z1+.02,WN);B(lx-.04,y+.95,z0-.03,lx+.04,y+2.75,z1+.03,CR)}}
 for(let y of[0,UP])for(let lz of[7,12,17])for(let s of[-1,1])B(s*hx-(s>0?.42:.05),y+.95,lz-1,s*hx+(s>0?.05:.42),y+2.75,lz+1,WN);
 // iç: zemin, merdiven, tırabzan
 B(-hx+.3,0,a+.3,hx-.3,.04,b-.3,MB);for(let i=0;i<9;i++)for(let j=0;j<6;j++)(i+j)%2&&B(-13.5+i*3,.04,3.4+j*3,-10.5+i*3,.05,6.4+j*3,[.32,.3,.29]);
 for(let k=0;k<16;k++){B(-1.5,0,11+k*.5,1.5,(k+1)*.25-.02,11.5+k*.5,MB);B(-.9,(k+1)*.25-.02,11+k*.5,.9,(k+1)*.25+.005,11.5+k*.5,RD)}
 for(let s of[-1,1]){sol(s*1.6-.1,11.4,s*1.6+.1,19,-.5,UP+1);for(let k=0;k<9;k++){let z=11.2+k*.96,y=k*.48;B(s*1.6-.05,0,z-.05,s*1.6+.05,Math.max(y+1,1),z+.05,GL)}B(s*1.6-.06,UP+.9,11,s*1.6+.06,UP+1,19,GL);for(let k=0;k<9;k++)B(s*1.6-.03,UP,11+k*.98,s*1.6+.03,UP+.9,11.06+k*.98,GL)}
 sol(-1.6,10.85,1.6,11,UP-.1,UP+1);B(-1.6,UP+.9,10.9,1.6,UP+1,11,GL);for(let k=0;k<5;k++)B(-1.5+k*.72,UP,10.92,-1.44+k*.72,UP+.9,10.98,GL);
 // salon
 wall(-12.6,8,-11.5,14,0,.5,[.42,.06,.1]);B(-13,.5,8,-12.4,1.05,14,[.42,.06,.1]);wall(-9.4,10,-8,12,0,.45,WD);B(-13.65,.9,9.5,-13.6,1,12.5,GL);B(-10.8,.05,7.6,-6.4,.06,14.4,[.5,.12,.14]);
 wall(-9.5,b-.9,-6.5,b-.3,0,1.3,MB);B(-8.6,.1,b-.95,-7.4,.95,b-.88,[.9,.35,.06]);B(-9,1.6,b-.36,-7,3,b-.3,GL);B(-8.85,1.75,b-.4,-7.15,2.85,b-.34,[.15,.3,.35]);
 // kasa odası
 wall(6,14,6.25,b-.3,0,3.7,[.36,.46,.42]);wall(6.25,14,8.6,14.25,0,3.7,[.36,.46,.42]);wall(11,14,hx-.3,14.25,0,3.7,[.36,.46,.42]);wall(8.2,b-1.5,11.4,b-.3,0,2.5,[.4,.42,.45]);cyl(9.8,1.05,b-1.62,.5,.5,.1,14,GL);
 for(let k=0;k<10;k++){let lx=6.6+(k%5)*.42;B(lx,.04+(k/5|0)*.16,17,lx+.36,.18+(k/5|0)*.16,17.8,GL)}for(let k=0;k<8;k++)B(12.4,.05+(k>>1)*.2,16+(k%2)*1,13.3,.23+(k>>1)*.2,16.8+(k%2)*1,[.3,.55,.33]);
 // üst kat: çalışma odası ve yatak odası
 wall(-10.6,9.2,-9.2,13.2,UP,UP+.85,WD);B(-10.7,UP+.85,9.1,-9.1,UP+.92,13.3,[.24,.13,.07]);B(-12.6,UP+.3,10.6,-11.8,UP+.55,11.8,RD);B(-12.8,UP+.3,10.5,-12.55,UP+2,11.9,RD);B(-12.85,UP+1.95,10.45,-12.5,UP+2.1,11.95,GL);B(-10.2,UP+.92,12.3,-9.6,UP+1.2,12.7,GL);
 for(let k=0;k<4;k++){B(-13.65,UP+.4+k*.7,14.5,-13.2,UP+.46+k*.7,20.5,WD);for(let j=0;j<14;j++)B(-13.6,UP+.46+k*.7,14.7+j*.4,-13.3,UP+.9+k*.7,14.98+j*.4,[[.5,.12,.1],[.12,.25,.4],[.2,.36,.2],[.6,.5,.25]][(j*7+k)%4])}
 wall(9.4,10,13,13.4,UP,UP+.6,[.92,.9,.86]);B(9.4,UP+.6,10,11.9,UP+.66,13.4,RD);B(12,UP+.6,10.4,12.8,UP+.8,13,CR);B(13.1,UP,9.6,13.6,UP+1.9,13.8,WD);B(-13,UP+.0,4,13,UP+.02,10.6,[.4,.1,.12]);
 // ek eşya: avize, koltuk, tablo, vitrin, saksı, lambri
 for(let[y,l]of[[0,3.7],[UP,7.6]]){for(let[p,q,u,v]of[[-13.7,3.3,-13.62,21.7],[13.62,3.3,13.7,21.7],[-13.7,21.62,13.7,21.7],[-13.7,3.3,-1.6,3.38],[1.6,3.3,13.7,3.38]])if(!(y&&0)){B(p,y,q,u,y+.8,v,WD);B(p,y+.8,q,u,y+.86,v,GL);B(p,y+.86,q,u,y?l-.02:l-.04,v,y?[.5,.24,.2]:[.36,.46,.42])}}
 for(let[lx,y,lz]of[[0,3.7,7],[-9,3.7,11],[-9,7.6,11],[10,7.6,11],[0,7.6,7]]){cyl(lx,y-.75,lz,.02,.02,.75,5,GL);cyl(lx,y-.8,lz,.55,.5,.07,14,GL);for(let k=0;k<6;k++)cyl(lx+Math.cos(k*1.047)*.5,y-.74,lz+Math.sin(k*1.047)*.5,.035,.035,.16,5,[1,.95,.8])}
 for(let lz of[8.3,12.6]){wall(-6.9,lz,-5.8,lz+1.1,0,.45,[.42,.06,.1]);B(-5.9,.45,lz,-5.6,1.05,lz+1.1,[.42,.06,.1])}
 for(let[lx,y,lz,c]of[[-13.6,1.5,4.6,[.2,.35,.5]],[-13.6,1.5,18.8,[.55,.4,.2]],[13.56,1.5,9.4,[.3,.4,.25]],[-13.6,UP+1.4,4.6,[.5,.3,.2]],[13.56,UP+1.4,18.8,[.2,.35,.45]]]){B(lx,y,lz-.8,lx+.05,y+1.3,lz+.8,GL);let k=lx<0?.05:-.01;B(lx+k,y+.12,lz-.68,lx+k+.01,y+1.18,lz+.68,c)}
 for(let[lx,y,lz]of[[-2.6,0,4],[2.6,0,4],[-13,0,21],[5.4,0,21],[-13,UP,5.2],[13,UP,21],[2.6,UP,21],[-2.6,UP,21]]){cyl(lx,y,lz,.28,.34,.55,10,GL);let[x,z]=W2(lx,lz);g.add(new jt(.48,8,6),new _0().makeTranslation(x,S.y+y+1,z),[.2,.42,.18])}
 wall(4,5.6,5.6,9.4,0,.8,WD);B(3.9,.8,5.5,5.7,.86,9.5,[.24,.13,.07]);for(let k=0;k<3;k++)for(let s of[3.2,5.9]){B(s,.4,5.9+k*1.2,s+.5,.48,6.4+k*1.2,RD);B(s===3.2?3.2:6.35,.48,5.9+k*1.2,s===3.2?3.26:6.4,1.1,6.4+k*1.2,WD)}
 wall(-6.4,14.6,-3.2,15.6,UP,UP+.45,[.18,.24,.2]);B(-6.4,UP+.45,15.4,-3.2,UP+1.05,15.7,[.18,.24,.2]);wall(5.2,17.5,9.2,19.7,UP,UP+.85,[.12,.36,.2]);B(5.05,UP+.85,17.35,9.35,UP+.95,19.85,WD);
 const lin=G=>{let c=G.attributes.color.array;for(let i=0;i<c.length;i++)c[i]=Math.pow(c[i],1.9)*.92;return G};
 let m=new L0(lin(g.geo()),st({vertexColors:!0,roughness:.75,side:2}));m.castShadow=m.receiveShadow=!0;N0.add(m);S.m=[m];
 for(let[lx,y,lz]of[[0,3.35,7],[-9,3.35,11],[9.8,3.35,17],[-9,7.3,11],[10,7.3,11],[-4.9,4.1,Z0+.25],[4.9,4.1,Z0+.25]])B(lx-.35,y,lz-.35,lx+.35,y+.15,lz+.35,[1,.93,.75],G2);
 let l=new L0(G2.geo(),new Nt({vertexColors:!0}));N0.add(l);S.m.push(l);
 let bn_=It(Gt(512,96,(c,w,h)=>{c.fillStyle="#17130c";c.fillRect(0,0,w,h);c.strokeStyle="#d9a93a";c.lineWidth=6;c.strokeRect(5,5,w-10,h-10);c.fillStyle="#e8c15a";c.font="bold 40px Georgia,serif";c.textAlign="center";c.fillText(S.yl?"KEREM YALISI":"KEREM MALİKANESİ",w/2,66)})),sg=new L0(new oi(6.4,1.2),new Nt({map:bn_}));let sp=WP(0,-.64);sg.position.set(sp.x,S.y+7.45,sp.z);sg.rotation.y=S.ax?(S.sg>0?-Math.PI/2:Math.PI/2):(S.sg>0?Math.PI:0);sg.scale.y=.42;sg.visible=!!X.own;N0.add(sg);S.sign=sg;S.m.push(sg);
 for(let t of EK._w.treesNear(S.x,S.z,42)){let[lx,lz]=L2(t[0],t[2]);Math.abs(lx)<HX+2&&lz>Z0-3&&lz<Z1_+2&&EK._w.treeHide(t)}
 // yoldan kapıya araç yolu
 let e0=WP(0,Z0),dx=S.q.x-e0.x,dz=S.q.z-e0.z,L=Math.hypot(dx,dz),n=10,ux=dx/L,uz=dz/L,dg=new ht,ys=[];S.dr={x:e0.x,z:e0.z,ux,uz,L,ys};
 for(let i=0;i<=n;i++){let f=i/n,x=e0.x+dx*f,z=e0.z+dz*f,h=S.y+(S.q.y-S.y)*f;for(let w of[-3.8,0,3.8])h=Math.max(h,c2(x-uz*w,z+ux*w)+.06);ys.push(i===0?S.y+.02:i===n?Math.max(S.q.y,h):h)}
 for(let i=0;i<n;i++){let P=(k,w,o=0)=>{let f=k/n;return[e0.x+dx*f-uz*w,ys[k]-o,e0.z+dz*f+ux*w]};dg.quad(P(i,-3.8),P(i,3.8),P(i+1,3.8),P(i+1,-3.8),void 0,[.5,.47,.42]);for(let w of[-3.8,3.8])dg.quad(P(i,w,3),P(i,w),P(i+1,w),P(i+1,w,3),void 0,[.4,.36,.3])}
 let dm=new L0(lin(dg.geo()),st({vertexColors:!0,roughness:.95,side:2}));dm.receiveShadow=!0;N0.add(dm);S.m.push(dm);for(let k=0;k<=L;k+=4)for(let t of EK._w.treesNear(e0.x+ux*k,e0.z+uz*k,6))EK._w.treeHide(t);
 S.R=H2(0,0,HX,Z1_)+4;clear();S.gate=WP(0,Z0-5);S.desk=WP(-8.4,11.2);S.safe=WP(9.8,19.4);S.bed=WP(8.7,11.7);S.yard=WP(8,-9);S.pad=WP(19.5,-15);S.cp=[WP(19,12.5),WP(24,12.5)];S.ch=S.ax?(S.sg>0?-Math.PI/2:Math.PI/2):(S.sg>0?Math.PI:0)};
const G0=EK.gy;EK.gy=(x,z,e)=>{if(S&&S.R&&Math.abs(x-S.x)<75&&Math.abs(z-S.z)<75){let[lx,lz]=L2(x,z);if(Math.abs(lx)<HX&&lz>Z0&&lz<Z1_){if(e<S.y-6)return G0(x,z,e);if(Math.abs(lx)<14&&lz>3&&lz<22&&e<900){let h=e-S.y;if(h>7.7)return S.y+7.95;if(Math.abs(lx)<1.6&&lz>=11&&lz<19)return h>-1&&h<UP+4?S.y+Math.min(UP,(lz-11)*.5):S.y;if(h>UP-.7)return S.y+UP}return S.y}
  if(S.yl&&lx<=-HX&&lx>-43&&e>-2){if(lx>-36&&lz>6&&lz<16)return S.y+(.95-S.y)*Math.min(1,(-HX-lx)/8);if(lx<=-36&&lz>1&&lz<21)return .95}
  let D=S.dr,px=x-D.x,pz=z-D.z,k=px*D.ux+pz*D.uz;if(k>=0&&k<D.L&&Math.abs(px*D.uz-pz*D.ux)<3.8){let f=k/D.L*10,i=Math.min(9,f|0);return D.ys[i]+(D.ys[i+1]-D.ys[i])*(f-i)}}return G0(x,z,e)};
const lvl=o=>o.pos.y-S.y,near=(p,r,up)=>{let P=d.player;return!P.car&&H2(P.pos.x,P.pos.z,p.x,p.z)<r&&(up?lvl(P)>UP-1:lvl(P)<UP-1.5)};
// --- adamların: düşmana ateş eder, yoksa nöbet tutar ya da peşinden gelir ---
const fight=(c,dt,R)=>{if(EK.nofire){c.tg=null;c.aiming=!1;c.a.pose=null;return 0}if((c.sc=(c.sc||0)-dt)<0){c.sc=.45;let b=null,bd=R;for(let o of d.peds){if(o.dead||o===c||o.car||!(EK.foe?.(o,c)||o.k==="gang"&&o.st==="fight"||o.k==="cop"&&d.wanted>=2&&!d.surr&&!d.cop&&c.fol))continue;let s=ut(o.pos,c.pos);s<bd&&Gi(c.eye(),o.eye())&&(bd=s,b=o)}c.tg=b}
 let t=c.tg;if(!t||t.dead||t.gone){c.aiming=!1;c.a.pose=null;return 0}c.aiming=!0;c.a.pose=c.W.two?"aim2":"aim";c.a.dir.copy(t.eye()).sub(c.eye()).normalize();c.h=ang(c.pos,t.pos);c.sp=0;c.bt=(c.bt??.4)-dt;if(c.bt<0){let l=.03;c.fire(c.a.dir.clone().add(l0(t0(-l,l),t0(-l,l)*.7,t0(-l,l))).normalize(),c.eye());c.bn=(c.bn||0)+1;c.bt=c.bn%4?c.W.rate*1.3:t0(.6,1.2)}return 1};
const guard=(c,dt)=>{if(fight(c,dt,48)){c.a.gun&&(c.a.gun.visible=!0);return}let D=H2(c.pos.x,c.pos.z,c.hx,c.hz);EK.hazir?.(c,D<=1.2&&c.sp<.3);if(D>1.2&&D<40)c.move(dt,2.2,Math.atan2(c.hx-c.pos.x,c.hz-c.pos.z));else{c.move(dt,0,c.hh);let P=d.player;if(!c.hi&&!P.car&&ut(P.pos,c.pos)<5){c.hi=1;c.h=ang(c.pos,P.pos);c.say(Lt(["Hoş geldiniz efendim.","Her şey kontrol altında reis.","Kapı bizde, içiniz rahat olsun."]))}}};
const follow=(c,dt)=>{let P=d.player;if(c.car||c.dead)return;if(fight(c,dt,38)){c.a.gun&&(c.a.gun.visible=!0);return}if(EK.nobetK?.(c,dt))return;let D=ut(c.pos,P.pos);if(!P.car&&(D>70||Math.abs(c.pos.y-P.pos.y)>2.6&&D<14&&P.gr)){c.pos.set(P.pos.x-Math.sin(P.h)*1.8+c.ix*.8,P.pos.y,P.pos.z-Math.cos(P.h)*1.8);c.vy=0;return}
 let a=P.h+Math.PI+c.ix*.7,x=P.pos.x+Math.sin(a)*3,z=P.pos.z+Math.cos(a)*3,s=H2(x,z,c.pos.x,c.pos.z),r=Math.atan2(x-c.pos.x,z-c.pos.z);if(s>5){c.sT=(c.sT||0)+dt;if(c.sT>2.5){c.sS!==void 0&&c.sS-s<.5&&!P.car&&(c.pos.set(x,P.pos.y,z),c.vy=0);c.sT=0;c.sS=s}}else{c.sT=0;c.sS=void 0}s>.9?c.move(dt,Math.min(10,Math.max(s>7?8.8:s>2.5?5.6:2.4,(P.sp||0)+(s>1.8?1.9:.2))),r):c.move(dt,0,c.h)};
const GM=["Business_Male_02","Business_Male_04"],GP=[[-4.9,-24.4],[4.9,-24.4],[-1.9,1.9],[1.9,1.9],[-20,8],[20,3],[-7.6,-3],[7.6,-3]];
const spawn=(m,x,z,wp,hp,o={})=>{let c=new Ue(m,x,z,{k:"npc",hp,acc:.6,...o});c.keep=!0;c.give(wp,9999);return c};
const guards=()=>{let P=d.player,D=H2(Fl().x,Fl().z,S.x,S.z);if(D>330){for(let m of GD)m.dead||m.gone||m.remove();GD.length=0;S.gT=0;return}if(D>230||GD.length||S.gT>d.t)return;
 for(let i=0;i<X.g;i++){let p=WP(...GP[i]),c=spawn(GM[i%2],p.x,p.z,i%3===2?4:2,190);c.name="Koruman";c.label="korumanı";c.hx=p.x;c.hz=p.z;let o=WP(GP[i][0],GP[i][1]-5);c.hh=Math.atan2(o.x-p.x,o.z-p.z);c.h=c.hh;c.task=guard;GD.push(c)}};
let DN=0;const men=dt=>{let P=d.player,c=P.car;for(let i=MN.length;i--;){let m=MN[i];if(m.dead||m.gone){MN.splice(i,1);continue}if(c&&!c.T.fly&&!m.car&&ut(m.pos,c.pos)<14&&c.speed<5){let k=[2,3,1].find(q=>c.seats&&q<c.seats.length&&!c.seats[q]&&!(q===1&&d.mate&&!d.mate.dead&&!d.mate.car));k!==void 0&&m.enter(c,k)}else if(m.car&&m.car!==c&&!EK.arac?.()){m.exit(!0);c||m.pos.set(P.pos.x+1.5*m.ix,P.pos.y,P.pos.z+1.2)}if(!m.car&&c&&!c.T.fly&&(c.speed>2||ut(m.pos,c.pos)>6)){let b=null;for(let v of EK._k?.C||[]){if(v.T.fly||v.dead||v.mg||v===c)continue;let k=[1,2,3].find(q=>!v.seats[q]&&!v.crew.some(o=>o.cvs===q&&!o.dead));if(k!==void 0){b=[v,k];break}}if(b)m.enter(...b);else{m.keep=!1;m.remove();MN.splice(i,1);DN++}continue}if(!m.car&&m.task!==follow)m.task=follow}if(!c&&DN>0&&!P.dead&&!d.jail&&P.gr){for(let n=DN;n--;){let s=n%2?-1:1,q=spawn(GM[n%2],P.pos.x-Math.sin(P.h)*2.5+s,P.pos.z-Math.cos(P.h)*2.5,n%2?2:4,200,{y:P.pos.y});q.name="Adamın";q.label="adamını";q.ix=s;q.fol=1;q.task=follow;MN.push(q)}DN=0}};
const call=()=>{EK.popX();if(!X.own)return;let P=d.player;if(MN.length){for(let m of MN){m.car&&m.exit(!0);m.keep=!1;m.k="civ";m.task=null;m.st="walk"}MN.length=0;return d.note("Adamların dağıldı")}if(P.car||d.jail)return d.note("Adamlarını çağırmak için araçtan in");
 for(let s of[-1,1]){let c=spawn(GM[s>0?1:0],P.pos.x-Math.sin(P.h)*2.5+s,P.pos.z-Math.cos(P.h)*2.5,s>0?4:2,200,{y:P.pos.y});c.name="Adamın";c.label="adamını";c.ix=s;c.fol=1;c.task=follow;MN.push(c)}MN[0].say("Emrindeyiz reis.");d.note("İki adamın yanında: peşinden gelir, seni korur")};
// --- menüler ---
const buy=(p,fn,msg)=>{if(d.money<p)return d.note(`Bunun için ${TL(p)} lazım`);cn(-p);fn();sv();J0.ok();EK.popX();d.note(msg)};
const free=()=>!d.mis&&!EK.busy()&&!d.wanted&&!d.over&&!d.player.dead&&!d.jail;
const terr=()=>EK.pop("Bölgeler","Bir bölgeyi alınca her gün kasana haraç gelir",ft.map((c,i)=>[`${nm(c)} · ${X.terr[c.id]?"SENİN":"rakip çetede"}`,`Günlük ${TL(tInc(i))}`,()=>{EK.popX();if(X.terr[c.id])return d.note("Bu bölge zaten senin");if(!X.own)return d.note("Önce malikaneyi al: Malikane Baskını görevi");if(!free())return d.note("Şu an başlatılamaz");EK._sd.start(EK._sd.SIDE.find(M=>M.id==="b_"+c.id))}]));
const upg=()=>EK.pop("Malikaneyi büyüt","",[[`Koruma sayısı: ${X.g}/8`,X.g<8?`İki koruma daha · ${TL(6e4)}`:"Kadro tam",()=>{if(X.g>=8)return EK.popX();buy(6e4,()=>{X.g+=2;for(let m of GD)m.dead||m.gone||m.remove();GD.length=0;S.gT=0},"İki yeni koruma işe başladı")}],
 [X.car?"Spor araba: garajında":`Garaja Roma 458 · ${TL(15e4)}`,"Malikane garajında seni bekler",()=>X.car?EK.popX():buy(15e4,()=>{X.car=1},"Roma 458 malikanenin garajında")],[X.heli?"Helikopter: pistte":`Helikopter · ${TL(3e5)}`,"Malikane pistinde hazır bekler",()=>X.heli?EK.popX():buy(3e5,()=>{X.heli=1},"Helikopter pistte seni bekliyor")]]);
const take=()=>{let a=Math.floor(X.v);if(a<1)return d.note("Kasa boş. Haraç zamanla birikir");X.v=0;sv();cn(a);J0.cash?.();d.note(`Kasadan alındı: ${TL(a)}`)};
const home=()=>{EK.popX();let P=d.player;if(!free())return d.note("Şu an malikaneye gidemezsin");EK.fade(1);setTimeout(()=>{P.car&&P.exit(!0);let p=WP(0,-3);P.pos.set(p.x,S.y,p.z);P.vy=0;let m=d.mate;if(m&&!m.dead){m.car&&m.exit(!0);let q=WP(1.6,-3.4);m.pos.set(q.x,S.y,q.z)}EK.fade(0)},700)};
const panel=()=>{let r=rk(),n=RK[r+1];EK.pop(`👑 ${RK[r][1]}`,`${T_()}/${ft.length} bölge · günlük gelir ${TL(inc())} · kasada ${TL(X.v)}${n?` · sıradaki unvan: ${n[1]}`:""}`,X.own?[...(EK.cvRows?EK.cvRows():[]),["Bölge ele geçir","Rakip çeteyi dağıt, haraca bağla",terr],["Malikaneyi büyüt","Koruma, spor araba, helikopter",upg],[MN.length?"Adamlarını gönder":"Adamlarını çağır","İki silahlı adam peşinden gelir",call],["Korumalara emir ver","Takip, nöbet, saldırı, ateş, kapı",()=>EK.emir()],["Malikaneye git","Aranırken ve görevdeyken olmaz",home],["Malikaneyi haritada işaretle","",()=>{EK.popX();d.way={x:S.gate.x,z:S.gate.z};d.note("Malikane işaretlendi")}]]:[["👑 Hemen baron ol","Görevi atla: malikane, korumalar, Roma 458 ve konvoy hemen senin",grant],["Malikane Baskını görevini işaretle","Baronluk bu görevle başlar",()=>{EK.popX();let M=EK._sd.SIDE.find(m=>m.id==="malikane");d.way={x:M.p.x,z:M.p.z};d.note("Görev haritada işaretlendi: mavi halkaya gir")}]])};
const TX=EK.telX;EK.telX=()=>[...(S&&S.R?[["👑 Baronluk",X.own?`${RK[rk()][1]} · kasada ${TL(X.v)}`:"Malikane, bölgeler, haraç",panel]]:[]),...TX()];
// --- görevler ---
const squad=(i,L,o={})=>L.map(([p,y],k)=>{let c=new Ue(["Male_Adult_10","Business_Male_04","Male_Adult_05","Male_Adult_14"][k%4],p.x,p.z,{k:"gang",hp:o.hp||75,wp:[1,2,1,3][k%4],acc:o.acc||.32,st:"guard",see:o.see,...(y===void 0?{}:{y})});c.keep=!0;c.name=o.n||"Cemal’in adamı";i.ents.push(c);return c}),rush=e=>{for(let n of e)n.st="fight",n.foe=Pt()};
const JM="Karun Cemal",inside=()=>{let[lx,lz]=L2(Fl().x,Fl().z);return Math.abs(lx)<HX&&lz>Z0&&lz<Z1_};
const EV=()=>{Pt().hp=Pt().mh;Pt().ar=100;d.mate.dead||(d.mate.hp=d.mate.mh)};
const M1={id:"malikane",n:"Malikane Baskını",c:"ista",a:[3,1],need:0,rw:75e3,ok:()=>!!(S&&S.R)&&!X.gift,d:"Karun Cemal’in malikanesini bas, tapuyu al, yerine geç.",*run(i){
 yield Tt(we,"Kerem, küçük işler bitti. Şehrin dışında Karun Cemal’in malikanesi var: kasa, garaj, koruma, ne ararsan.");
 yield Tt(qn,"Cemal bu şehrin baronu. Koltuğunu kendi eliyle vermez.");
 yield Tt(we,"O yüzden kapıyı çalmayacağız. Al şunu, lazım olacak.");
 Pt().give(2,300);Pt().equip(2);d.mate.give(2,900);d.mate.equip(2);EV();
 let e=squad(i,[[-6.5,-21],[6.5,-20],[-10,-11],[11,-10],[-5,-3],[5.5,-3]].map(q=>[WP(...q)]),{see:30});
 yield Xn("Cemal’in malikanesine git",S.gate,24);rush(e);
 yield xe("Bahçedeki korumaları etkisiz hale getir",()=>kl(e),S.yard,{list:e});
 let f=squad(i,[[-6,8],[6.5,9],[-3.8,17]].map(q=>[WP(...q),S.y]),{hp:85}),b=new Ue("Business_Male_02",WP(-11.2,11.2).x,WP(-11.2,11.2).z,{k:"npc",hp:170,y:S.y+UP});b.keep=!0;b.name=JM;i.ents.push(b);b.task=(s,t)=>s.move(t,0,ang(s.pos,Pt().pos));
 yield Tt(we,"Bahçe temiz. İçeride hâlâ ses var, dikkatli gir.");rush(f);
 yield xe("Malikaneye gir, içeridekileri temizle",()=>kl(f),WP(0,8),{list:f});
 yield xe("Merdivenden üst kata çık, Cemal’i bul",()=>b.dead||ut(Pt().pos,b.pos)<5&&lvl(Pt())>UP-1,S.desk);
 if(!b.dead){b.task=(s,t)=>{s.a.pose="up";s.move(t,0,ang(s.pos,Pt().pos))};yield Tt(JM,"Tamam, tamam! Vurma! Malikane de senin olsun, kasa da!");
  yield xe("Karar ver: yanına git ve sürgüne gönder (E) ya da vur",()=>{if(b.dead)return i.end=2;if(ut(Pt().pos,b.pos)<3.2&&lvl(Pt())>UP-1)d.ctx=["Cemal’i sürgüne gönder",()=>i.end=1];return i.end===1},()=>b.pos)}
 if(i.end===1){yield Tt(qn,"Bu gece şehri terk et. Seni bir daha burada görmeyeceğim.");b.k="civ";b.task=null;b.a.pose=null;b.keep=!1;b.remove()}
 yield xe("Masadaki tapuyu al (E)",()=>{if(near(S.desk,2.2,1))d.ctx=["Tapuyu al",()=>i.tp=1];return i.tp},S.desk);
 yield Tt(we,"Tapu bizde! Ama aşağıdan araba sesi geliyor. Cemal’in son adamları!");EV();
 let w=squad(i,[[-2.5,Z0-14],[2.5,Z0-16],[-2,Z0-19],[2,Z0-21],[0,Z0-24]].map(q=>[WP(...q)]));rush(w);
 yield xe("Malikaneni savun",()=>kl(w),S.gate,{list:w});
 yield Tt(we,"Bitti. Artık bu evin sahibi sensin… Reis.");
 yield Tt(qn,"Reis değil Baran. Baron.")}};
const M2={id:"tac",n:"Taç",c:"ista",a:[3,1],need:0,rw:25e4,ok:()=>!!X.own&&!!S?.R,d:"Konsey’in altın kamyonunu kaçır, malikaneni son saldırıya karşı koru.",*run(i){
 yield Tt(we,"Baronlar birleşmiş, kendilerine Konsey diyorlar. Seni bu akşam indirmeyi konuşuyorlar.");
 yield Tt(qn,"Konuşmak için paraları olmalı. Para nerede?");
 yield Tt(we,"Altın olarak bir kamyonda. Yakından geçecek. Kamyon bizim olursa Konsey biter.");
 let q=bl(S.q.x,S.q.z,420,760)||bl(S.q.x,S.q.z,200,1200),at=EK.park(q?{x:q[2],z:q[4]}:S.gate),T=Il(i,"truck",at,at.h,13213738),dr=new Ue("Business_Male_04",at.x,at.z,{k:"gang",hp:110,wp:1});dr.enter(T,0);dr.keep=!0;dr.name="Kamyoncu";i.ents.push(dr);T.T={...T.T,hp:520};T.hp=520;
 let E=[];for(let s of[-1,1]){let p=EK.park({x:at.x-Math.sin(at.h)*13*s,z:at.z-Math.cos(at.h)*13*s}),a=Il(i,"suv",p,p.h,1052948);for(let k=0;k<2;k++){let c=new Ue(k?"Male_Adult_10":"Business_Male_02",p.x,p.z,{k:"gang",hp:80,wp:k+1});c.enter(a,k);c.keep=!0;c.name="Konsey koruması";i.ents.push(c)}a.script=c=>{c.thr=0;c.brk=1};E.push(a)}
 let F=EK._sd.flee([[900,0],[0,900],[-900,0],[0,-900]].map(([x,z])=>{let r=bl(at.x+x,at.z+z,0,500);return r?{x:r[2],z:r[4]}:{x:at.x+x,z:at.z+z}}),15),lost=()=>T.dead&&"Altın kamyonu yok oldu";
 T.script=(k,t)=>i.go?F(k,t):(k.thr=0,k.brk=1);
 yield Xn("Altın kamyonunu bul",at,48,{fail:lost});i.go=1;for(let a of E)a.script=mv;
 yield xe("Kamyonu durdur: şoförü vur ya da kamyona çarp",()=>dr.dead||T.hp<300,()=>T.pos,{bar:()=>["Kamyon",(T.hp-300)/220],fail:()=>lost()||ut(T.pos,Fl())>800&&"Kamyonu kaçırdın"});
 T.script=k=>{k.thr=0;k.brk=1};if(!dr.dead){dr.exit(!0);dr.k="civ";dr.keep=!1;dr.scare(Pt().pos)}else T.seats[0]===dr&&dr.exit(!0);T.hp=520;T.fuse=0;
 yield xe("Kamyona bin",()=>Pt().car===T,()=>T.pos,{fail:lost});T.script=null;
 yield xe("Altınları malikaneye getir",()=>Pt().car===T&&inside()&&T.speed<6,S.gate,{fail:lost,bar:()=>["Kamyon",T.hp/520]});
 yield Tt(we,"Altınlar içeride! Ama Konsey peşimizden geldi. Hepsi kapıda!");EV();Pt().give(4,240);d.note("AK-47 ve zırh verildi");
 let O=[[-2.5,Z0-14],[2.5,Z0-15],[-1.5,Z0-18],[1.5,Z0-20],[-2.5,Z0-23],[2.5,Z0-24]],a=squad(i,O.map(q=>[WP(...q)]),{n:"Konsey’in adamı"});rush(a);
 yield xe("Birinci dalgayı durdur",()=>kl(a),S.gate,{list:a});EV();
 yield Tt(we,"Bir grup daha geliyor! Başlarında Konsey’in kendisi var!");
 let b=squad(i,O.map(q=>[WP(...q)]),{n:"Konsey’in adamı",hp:90,acc:.38}),k=squad(i,[[WP(0,Z0-27)]],{n:"Konsey başkanı",hp:300,acc:.45});k[0].give(4,900);k[0].equip(4);b.push(k[0]);rush(b);
 yield xe("Konsey’i bitir",()=>kl(b),S.gate,{list:b});
 yield Tt(we,"Konsey diye bir şey kalmadı. Bütün masalar artık senin adını konuşuyor.");
 yield Tt(qn,"Bir çanta ve bir borçla başladık Baran. Şimdi çayları koy.")}};
const TM=ft.map((c,i)=>({id:"b_"+c.id,hid:1,n:`Bölge: ${nm(c)}`,c:c.id,a:[1,1],need:0,rw:15e3+i*5e3,d:"",*run(j){
 let p=c.parks[c.parks.length>1?1:0],T={x:p.x+12,z:p.z+12},n=5+(i>>1),e=squad(j,Array.from({length:n},(_,k)=>[{x:T.x+Math.cos(k/n*6.283)*6,z:T.z+Math.sin(k/n*6.283)*6}]),{n:"Rakip çete",see:28,acc:.3+i*.015}),R=e[0];R.hp=R.mh=180;R.name="Bölge reisi";
 yield Tt(we,`${nm(c)} hâlâ başkasına haraç veriyor. Çeteyi dağıt, bölge bizim olsun.`);
 yield Xn(`${nm(c)}: çetenin parkına git`,T,32);rush(e);
 yield xe("Çeteyi ve bölge reisini etkisiz hale getir",()=>kl(e),T,{list:e});
 yield Tt(qn,"Bundan sonra bu bölgenin hesabı bana verilecek.");if(d.wanted)yield Cl()}}));
EK._sd.add([M1,M2,...TM]);
const D0=EK.done;EK.done=e=>{D0(e);let o=rk();if(e.side==="malikane"&&!X.own){X.own=1;X.last=now();S.sign.visible=!0;S.gT=d.t+4;d.note("👑 Malikane senin! Üst kattaki masadan imparatorluğunu yönet, kasadan haracı topla")}
 if(e.side==="tac"&&!X.tac){X.tac=1;d.note("👑 Konsey dağıldı: günlük gelirine ₺60.000 eklendi")}if(e.side?.startsWith("b_")){X.terr[e.side.slice(2)]=1;d.note(`Bölge senin: ${T_()}/${ft.length}`)}
 let n=rk();n>o&&s4(4.5,()=>d.title?.(RK[n][1].toLocaleUpperCase("tr"),"Yeni unvan"));sv()};
// --- döngü ---
const M0=EK.mm;EK.mm=(s,r)=>{M0(s,r);S&&S.R&&s(S,r(X.own?"#ffd23c":"#b03a2e",8))};
const B0=EK.big;EK.big=$=>{B0($);S&&S.R&&$(S,X.own?"#ffd23c":"#b03a2e",9)};
const veh=()=>{if(!X.own||d.mis&&d.mis.side==="malikane")return;let D=H2(Fl().x,Fl().z,S.x,S.z);if(D>240)return;let put=(k,t,p,h,col)=>{let c=S[k];if(c&&d.cars.includes(c)&&!c.dead)return;if(S[k+"T"]>d.t||d.cars.some(v=>H2(v.pos.x,v.pos.z,p.x,p.z)<4))return;c=S[k]=new ui(t,p.x,p.z,h,col);c.keep=!0;c.own=1;S[k+"T"]=d.t+240};
 X.car&&put("c1","gt",S.cp[0],S.ch,10225158);put("c2","suv",S.cp[1],S.ch,1052948);X.heli&&put("h1","heli",S.pad,S.ch)};
const HI=["Saygılar baronum.","Buyurun efendim, yol sizin.","Bu o! Malikanenin sahibi!","Bir emriniz olursa buradayız reis."];
let ini=0,slow=0,hiT=0,err=0;const T0=EK.tick;EK.tick=dt=>{T0(dt);if(!d.on||!d.player)return;if(!ini){if(!B1.length||!EK._w.GS())return;ini=1;try{S=find();if(S){build();M2.p={x:WP(4,-18).x,z:WP(4,-18).z}}}catch(e){console.error("ek16",e);S=null}}
 if(!S||!S.R)return;try{let P=d.player;
 if((slow-=dt)<0){slow=.5;let D=H2(Fl().x,Fl().z,S.x,S.z),v=D<1300;for(let m of S.m)m.visible=v&&(m!==S.sign||!!X.own);if(X.own){guards();veh();let t=now(),h=t-X.last;if(!X.last||h<0)X.last=t;else if(h>=1){X.v=Math.min(inc()*3,X.v+inc()/24*Math.floor(h));X.last=t-(h%1);sv()}
   if(rk()>=3&&(hiT-=.5)<0&&!P.car){let c=d.peds.find(o=>o.k==="civ"&&!o.dead&&!o.car&&(o.st==="walk"||o.st==="idle")&&ut(o.pos,P.pos)<4.5);if(c){hiT=22;c.say(Lt(HI))}}}}
 men(dt);
 if(X.own&&!d.mis&&!d.ctx&&!P.dead){if(near(S.desk,2.2,1))d.ctx=["Baron masası",panel];else if(near(S.safe,2.2))d.ctx=[`Kasa: ${TL(X.v)}`,take];else if(near(S.bed,1.8,1)&&!d.wanted)d.ctx=["Dinlen",()=>{EK.fade(1);setTimeout(()=>{P.hp=P.mh;P.ar=100;d.mate.dead||(d.mate.hp=d.mate.mh);d.time=(d.time+6)%24;EK.fade(0);d.save?.();d.note("Dinlendin: can ve zırh dolu")},700)}]}
 }catch(e){err++<3&&console.error("ek16t",e)}};
const grant=()=>{EK.popX();if(!free())return d.note("Şu an olmaz: önce görevi ve aranmayı bitir");X.own=1;X.gift=1;X.car=1;X.last=now();S.sign.visible=!0;S.gT=0;sv();EK.fade(1);setTimeout(()=>{home();s4(2,()=>{d.title?.("BARON","Malikane ve konvoy artık senin");d.note("👑 Konvoyunu çağırmak için O tuşuna bas ya da telefondan Baronluk menüsünü aç")})},300)};
EK._b={follow,guard,fight,inside,grant,get S(){return S},get X(){return X},GD,MN,WP,L2,UP,call,panel,terr,inc,rk,RK,M1,M2,TM};
})();
