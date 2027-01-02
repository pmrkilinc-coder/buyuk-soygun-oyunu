// ek18.js — malikane: açılır kapanır kapılar, avluya giren konvoy, koruma emirleri, izinsiz giriş
(()=>{
const H2=(a,b,c,e)=>Math.hypot(a-c,b-e),ang=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),B=()=>EK._b;
let O={m:"nobet",f:1,k:"oto"};try{Object.assign(O,JSON.parse(localStorage.bs_x18||"{}"))}catch(e){}
const sv=()=>{try{localStorage.bs_x18=JSON.stringify(O)}catch(e){}};
let D=[],tgt=null,raid=240,err=0;
const inn=p=>{let S=B().S;if(!S||!S.R)return!1;let[a,b]=B().L2(p.x,p.z);return Math.abs(a)<28&&b>-26&&b<26&&Math.abs(p.y-S.y)<12};EK.evde=inn;
// --- kapılar: iki kanat, menteşede döner; kapalıyken geçit vermez ---
const door=(lz,hw,h,iron)=>{let S=B().S,W=B().WP,o={lz,hw,v:0,g:[],s:null};for(let s of[-1,1]){let G=new ht,w=hw-.04,C=iron?[.05,.05,.06]:[.16,.07,.03],Y=[.7,.42,.06];
  let b=(x0,y0,z0,x1,y1,z1,c)=>G.box(Math.min(-s*x0,-s*x1),y0,z0,Math.max(-s*x0,-s*x1),y1,z1,c);
  if(iron){for(let k=0;k<=10;k++)b(k*(w-.08)/10,.08,-.04,k*(w-.08)/10+.08,2.6+Math.sin(k/10*1.57)*.5,.04,C);for(let y of[.2,1.3,2.4])b(0,y,-.05,w,y+.12,.05,y===1.3?Y:C)}
  else{b(0,.05,-.06,w,h,.06,C);for(let y of[.35,1.55])for(let z of[-.08,.06])b(.2,y,z,w-.2,y+1,z+.02,[.26,.12,.05]);b(w-.18,1.15,-.13,w-.08,1.45,.13,Y)}
  let m=new L0(G.geo(),st({vertexColors:!0,roughness:.5,metalness:iron?.4:0})),q=W(s*hw,lz),g=new ie;m.castShadow=!0;g.add(m);g.position.set(q.x,S.y,q.z);
  let A=W(s*hw,lz),E=W(0,lz);g.base=Math.atan2(-(E.z-A.z),E.x-A.x)+(s>0?Math.PI:0);g.sd=s;N0.add(g);o.g.push(g)}
 o.near=()=>W(0,lz);D.push(o);return o};
const solid=(o,on)=>{let S=B().S;if(on&&!o.s){let a=B().WP(-o.hw,o.lz-.12),b=B().WP(o.hw,o.lz+.12);o.s={x0:Math.min(a.x,b.x),x1:Math.max(a.x,b.x),z0:Math.min(a.z,b.z),z1:Math.max(a.z,b.z),y0:S.y-1,y1:S.y+2.8};de(o.s)}else if(!on&&o.s){Va(o.s);o.s=null}};
const doors=dt=>{let S=B().S,P=d.player,own=B().X.own,q=Fl(),C=EK._k?.C||[];D.forEach((o,i)=>{let c=o.near(),r=H2(q.x,q.z,c.x,c.z),R=i?3.6:P.car?26:9,op=!own||!!d.mis;
  if(!op){if(i===0&&O.k!=="oto")op=O.k==="acik";else op=r<R&&Math.abs(q.y-S.y)<3;
   if(!op&&i===0&&O.k!=="kilit")op=C.some(k=>!k.dead&&!k.T.fly&&H2(k.pos.x,k.pos.z,c.x,c.z)<(k.speed>1?20:4.5));
   if(!op)op=[...B().GD,...B().MN,...C.flatMap(k=>k.crew)].some(g=>!g.dead&&!g.car&&(g.sp>.5||i===1)&&H2(g.pos.x,g.pos.z,c.x,c.z)<(i?1.6:2.2))}
  let was=o.v;o.v=w0(o.v+(op?1:-1)*dt*(i?2.6:1.1),0,1);if(was===0&&o.v>0||was===1&&o.v<1)r<40&&J0.door?.(c);solid(o,o.v<.35);let e=o.v*o.v*(3-2*o.v)*1.62;for(let g of o.g){g.rotation.y=g.base+g.sd*e*o.dir;g.visible=H2(q.x,q.z,S.x,S.z)<600}})};
// --- konvoy avluya girer: yoldan kapıya, fıskiyenin çevresinden evin önüne ---
EK.avlu=(F,n)=>{let S=B().S,W=B().WP,g=S.dr,P=F.slice(0,Math.max(1,F.length-3)).map(q=>[q[0],q[2]]),add=(x,z)=>P.push([x,z]);for(let k=g.L-6;k>2;k-=4)add(g.x+g.ux*k,g.z+g.uz*k);
 let o=W(0,0),ox=W(1,0),oz=W(0,1),m=(ox.x-o.x)*(oz.z-o.z)-(ox.z-o.z)*(oz.x-o.x)<0?-1:1;EK.avM=m;// araç +x yönünde giderken sol yanı eve bakıyorsa -1
 for(let[a,b]of[[0,-26],[.6,-20],[2.6,-15.5],[4.9,-12],[5.6,-8.5],[4.6,-5.4],[2.4,-4.1],[0,-4],[-4.2,-4],[-7.2,-5.6],[-9.6,-9.4],[-10.6,-14],[-10.2,-18.5],[-10.6,-23]]){let p=W(a*m,b);add(p.x,p.z)}
 let R=[],off=0,dk=0;for(let i=1;i<P.length;i++){let a=P[i-1],b=P[i],l=H2(a[0],a[1],b[0],b[1]);if(l<.01)continue;for(let t=off;t<l;t+=1.5)R.push([a[0]+(b[0]-a[0])*t/l,0,a[1]+(b[1]-a[1])*t/l]),off=t+1.5-l}
 for(let t=0;t<4;t++){let Q=R.map(q=>q.slice());for(let i=1;i<R.length-1;i++)for(let m of[0,2])R[i][m]=(Q[i-1][m]+Q[i][m]*2+Q[i+1][m])/4}
 let k0=W(0,-4),bd=1e9;R.forEach((q,i)=>{q[1]=Mt(q[0],q[2],S.y+2);let e=H2(q[0],q[2],k0.x,k0.z);e<bd&&(bd=e,dk=i)});return R.slice(0,Math.min(R.length,dk+Math.round((n*6.9+19)/1.5)+1))};
// --- emirler ---
const all=()=>[...B().GD,...B().MN,...(EK._k?.C||[]).flatMap(c=>c.crew),...(EK._t?.T||[])].filter(c=>!c.dead&&!c.gone);
const pal=o=>o.k==="hero"||o.k==="npc"||o.k==="clerk";
EK.foe=(o,c)=>{if(o===tgt)return!0;if(!B().X.own||!O.iz||pal(o)||!inn(o.pos)||d.mis||!B().GD.includes(c)&&!inn(c.pos))return!1;if(o.k==="cop"&&!d.wanted)return!1;if(o.k==="gang")return!0;return(o.izT||0)>5};
if(O.iz===void 0)O.iz=1;
const wait=(c,dt)=>{if(B().fight(c,dt,48))return;c.move(dt,0,c.h)};
const hunt=(c,dt)=>{if(!tgt||tgt.dead||tgt.gone){c.task=null;return}if(B().fight(c,dt,34))return;c.move(dt,6.2,ang(c.pos,tgt.pos))};
// araçlara dönüş: herkes kendi koltuğuna, boştakiler yakındaki cipin boş yerine
if(O.m==="arac")O.m="nobet";let bindi=0,atla=0;EK.arac=()=>O.m==="arac";
const yerBul=p=>{let c=p.cvc;if(c)return c.dead?null:[c,p.cvs];let b=null,bd=90;for(let v of EK._k?.C||[]){if(v.T.fly||v.dead||v.mg||v.cv!=="koruma"&&v.cv!=="pol")continue;let D=ut(v.pos,p.pos);if(D>=bd)continue;let k=[1,2,3].find(q=>q<v.seats.length&&!v.seats[q]&&!v.crew.some(o=>o.cvs===q&&!o.dead));if(k!==void 0){bd=D;b=[v,k]}}return b};
const bin=(p,dt)=>{if(p.car)return;let y=yerBul(p);if(!y)return wait(p,dt);let[c,k]=y,D=ut(p.pos,c.pos);p.aiming=!1;p.a.pose=null;if(c.seats[k])return wait(p,dt);p.bnT=(p.bnT||0)+dt;if(D<3.3||p.bnT>5||D>60){p.bnT=0;p.down=p.fall=p.busy=0;p.enter(c,k)}else p.move(dt,6,ang(p.pos,c.pos))};EK.aracBin=bin;
const aracEmir=()=>{let on=O.m==="arac";if(!on&&!(EK._k?.C||[]).some(c=>!c.T.fly&&!c.dead)){EK.popX();return d.note("Yakında konvoy aracı yok. Önce konvoyu çağır")}set(on?"nobet":"arac",on?"Korumalar araçlardan iniyor":"Korumalar araçlara dönüyor")();atla=!on&&d.player.car?1:0;bindi=0;for(let c of all())c.bnT=0};EK.aracEmir=aracEmir;
const aracRow=()=>[O.m==="arac"?"🚙 Araçlardan inin":"🚙 Araçlara dönün",O.m==="arac"?"Korumalar inip yine yanına gelir":"Herkes konvoy araçlarına biner, sen emir verene kadar inmez",aracEmir];
const say=t=>{let P=d.player,g=all().filter(c=>!c.car).sort((a,b)=>ut(a.pos,P.pos)-ut(b.pos,P.pos))[0];g&&ut(g.pos,P.pos)<60&&g.say(t)};
const set=(m,t)=>()=>{EK.popX();O.m=m;tgt=null;O.f=1;sv();d.note(t);say(Lt(["Emredersiniz.","Başüstüne reis.","Anlaşıldı."]))};
const aimT=()=>{let P=d.player,e=vt.position,v=vt.getWorldDirection(l0()),b=null,bs=.22;for(let o of d.peds){if(o.dead||o.car||pal(o))continue;let x=o.pos.x-e.x,y=o.pos.y+1-e.y,z=o.pos.z-e.z,L=Math.hypot(x,y,z);if(ut(o.pos,P.pos)>70)continue;let a=Math.acos(w0((x*v.x+y*v.y+z*v.z)/L,-1,1));a<bs&&(bs=a,b=o)}return b};
EK.emir=()=>{if(!B().X.own)return d.note("Önce malikaneyi al: Telefon → Baronluk");let t=aimT(),K={oto:"yalnız sana açılır",acik:"açık kalır",kilit:"kilitli"};EK.pop("Korumalara emir",`Şu an: ${{nobet:"nöbetteler",takip:"peşindeler",bekle:"bekliyorlar",arac:"araçlardalar"}[O.m]} · ${O.f?"ateş serbest":"ateş kesildi"}`,[
 aracRow(),["Nöbet tutun","Malikane korumaları yerlerine döner",set("nobet","Korumalar nöbet yerlerine dönüyor")],["Peşimden gelin","Malikane korumaları da seninle gelir",set("takip","Korumalar peşinde")],["Burada bekleyin","Herkes olduğu yerde kalır",set("bekle","Korumalar olduğu yerde bekliyor")],
 [t?"Baktığım kişiye saldırın":"Saldırı: önce birine bak","Ekranın ortasındaki kişi hedef olur",()=>{EK.popX();if(!t)return d.note("Önce hedefe doğru bak, sonra emir ver");tgt=t;O.f=1;d.note("Korumalar hedefe saldırıyor");say("Hedef alındı!")}],
 [O.f?"Ateşi kesin":"Ateş serbest",O.f?"Kimse ateş etmez":"Düşmana yine ateş ederler",()=>{EK.popX();O.f=O.f?0:1;tgt=null;sv();d.note(O.f?"Ateş serbest":"Ateş kesildi")}],
 [`İzinsiz girene: ${O.iz?"ateş edilir":"karışılmaz"}`,"Değiştir",()=>{O.iz=O.iz?0:1;sv();EK.emir()}],[`Bahçe kapısı: ${K[O.k]}`,"Değiştir",()=>{O.k={oto:"acik",acik:"kilit",kilit:"oto"}[O.k];sv();EK.emir()}]])};
addEventListener("keydown",e=>{e.code==="KeyI"&&d.on&&!Fe&&!d.popOn&&!e.repeat&&!d.player?.dead&&!d.jail&&EK.emir()});
document.querySelector("#new")?.addEventListener("click",()=>{Object.assign(O,{m:"nobet",f:1,k:"oto",iz:1});tgt=null;sv()});
const NR=()=>{let R=EK.nisRows;EK.nisRows=()=>{let r=R();(EK._k?.C||[]).some(c=>!c.T.fly)&&r.push(aracRow());return r}};setTimeout(NR);
const TB=EK.tb;EK.tb=()=>{let r=TB();!d.touch&&B()?.X.own&&all().length&&r.push(["Emir ver","tap","KeyI","h"]);return r};
const T0=EK.tick;EK.tick=dt=>{T0(dt);if(!d.on||!d.player||!B()?.S?.R)return;try{let S=B().S,P=d.player;if(!D.length){door(-25.75,4.2,2.6,1).dir=-1;door(3.15,1.5,2.88,0).dir=1}
 doors(dt);EK.nofire=!O.f;if(tgt&&(tgt.dead||tgt.gone||ut(tgt.pos,P.pos)>130)){tgt.dead&&d.note("Hedef etkisiz");tgt=null}if(!B().X.own)return;
 {let R=!!P.car;if(O.m==="arac"&&bindi&&!R){if(atla)atla=0;else O.m="nobet"}bindi=R}let G=B().GD,i=0;for(let c of G){if(c.dead||c.gone)continue;c.ix=[-1.4,1.4,-2.3,2.3,-3.1,3.1,-4,4][i++%8];c.fol=O.m==="takip"?1:0;c.task=tgt?hunt:O.m==="takip"?B().follow:O.m==="bekle"?wait:B().guard}
 for(let c of[...B().MN,...(EK._k?.C||[]).flatMap(k=>k.crew)])if(!c.car&&!c.dead&&!P.car&&c.task===B().follow){if(tgt)c.task=hunt;else if(O.m==="bekle")c.task=wait;else if(O.m==="arac")c.task=bin}
 // izinsiz giren: önce uyarı, çıkmazsa ateş
 if(O.iz&&G.length)for(let o of d.peds){if(o.dead||o.car||pal(o)||!inn(o.pos)){o.izT&&(o.izT=0);continue}if(!o.izT){let g=G.find(c=>!c.dead&&ut(c.pos,o.pos)<45);g&&o.k!=="cop"&&g.say("Dur! Burası özel mülk!")}o.izT=(o.izT||0)+dt}
 // ara sıra duvardan atlayanlar
 if(inn(Fl())&&!d.mis&&!d.wanted&&!d.jail&&(raid-=dt)<0){raid=t0(300,480);baskin()}
 }catch(e){err++<3&&console.error("ek18",e)}};
const baskin=()=>{for(let k=0;k<3;k++){let p=B().WP(-24+k*2.5,22-k),c=new Ue(["Male_Adult_10","Male_Adult_05","Male_Adult_14"][k],p.x,p.z,{k:"gang",hp:70,wp:1,acc:.25});c.name="İzinsiz giren";c.st="fight";c.foe=d.player;c.iz=1}d.note("⚠ Malikaneye izinsiz girenler var!")};
EK._e={hunt,wait,O,D,inn,baskin,set,get tgt(){return tgt},set tgt(v){tgt=v}};
})();
