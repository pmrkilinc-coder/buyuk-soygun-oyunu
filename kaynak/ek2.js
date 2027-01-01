(()=>{
const S=()=>EK.S,alt=o=>o.pos.y-Mt(o.pos.x,o.pos.z,o.pos.y+1);
const rnd=(p,lo,hi)=>{let n=bl(p.x,p.z,lo,hi)||bl(p.x,p.z,lo*.4,hi*2.5);return n?{x:n[2],z:n[4]}:{x:p.x+lo,z:p.z}};
const hold=(s,t)=>s.move(t,0,Math.atan2(Pt().pos.x-s.pos.x,Pt().pos.z-s.pos.z));
const chasers=(i,from,n=2)=>{let out=[];for(let r=0;r<n;r++){let o=EK.park(rnd(from,90,170)),a=Il(i,"suv",o,o.h,1052948),c=new Ue("Business_Male_02",o.x,o.z,{k:"gang",hp:80,wp:1});c.enter(a,0);let l=new Ue("Business_Male_04",o.x,o.z,{k:"gang",hp:80,wp:2});l.enter(a,1);c.name=l.name="Takipçi";c.keep=l.keep=!0;i.ents.push(c,l);a.script=mv;out.push(a)}return out};
const flee=(W,vmax)=>(c,dt)=>{let g=W[c.wi||0];if(Math.hypot(g.x-c.pos.x,g.z-c.pos.z)<45){c.wi=((c.wi||0)+1)%W.length;c.rt=0;g=W[c.wi]}c.rt=(c.rt||0)-dt;if(c.rt<=0||!c.path?.length){c.rt=5;u3(c,g.x,g.z)}let l=c.path;for(;l.length>1&&Math.hypot(l[0][0]-c.pos.x,l[0][2]-c.pos.z)<9;)l.shift();if(!l.length)return;let o=Math.atan2(l[0][0]-c.pos.x,l[0][2]-c.pos.z)-c.h;o=Math.atan2(Math.sin(o),Math.cos(o));c.st=w0(o*2,-1,1);c.brk=0;c.thr=c.fwd<vmax*w0(1.2-Math.abs(o),.35,1)?1:0;Math.abs(c.fwd)<1&&(c.jam=(c.jam||0)+dt,c.jam>1.2&&(c.rev=1.1,c.jam=0));c.rev>0&&(c.rev-=dt,c.thr=-1,c.st*=-1)};
const SIDE=[
{id:"oto",n:"Sipariş Araba",c:"ista",a:[1,2],need:1,rw:4e3,d:"Nuri Usta’nın müşterisi için bir araba çal, çizdirmeden getir.",*run(i){
 let t=Rs("tamir","ista"),at=EK.park(rnd(this.p,260,480)),car=Il(i,"sedan",at,at.h,7999520);
 yield Tt(o4,`Bir müşterim bordo bir ${Df.sedan.n} istiyor. Şehirde tam ondan bir tane duruyor.`);
 yield Tt(o4,"Çizik istemem. Kaportası yarıdan fazla giderse iş yatar.");
 yield Xn("Bordo arabayı bul",at,22,{fail:()=>car.dead&&"Araba yok oldu"});
 yield xe("Arabayı çal",()=>Pt().car===car,()=>car.pos,{fail:()=>car.dead&&"Araba yok oldu"});
 d.wanted<2&&zn(2,Pt().pos);
 let o={bar:()=>["Kaporta",(car.hp/car.T.hp-.5)*2],fail:()=>car.dead?"Araba yok oldu":car.hp<car.T.hp*.5&&"Araba fazla hasar aldı"};
 yield Tt(we,"Alarm öttü! Önce polisi ek, sonra ustaya.");
 yield xe("Polisi atlat, arabayı koru",()=>!d.wanted,null,o);
 yield xe("Arabayı Nuri Usta’ya götür",()=>Pt().car===car&&Pl(t.door,13),t.door,o);
 yield Tt(o4,"Tertemiz. Müşteri memnun, sen de paranı al.")}},
{id:"kurye",n:"Ekspres Kurye",c:"istb",a:[2,1],need:2,rw:6e3,d:"Beş zarfı süre dolmadan adreslere bırak.",*run(i){
 let at=EK.park(this.p),m=Il(i,"moto",at,at.h,14232363),pts=[],p=this.p;for(let k=0;k<5;k++)p=rnd(p,170,330),pts.push(p);
 yield Tt(we,"Beş zarf, beş adres. Motor hazır; süre dolmadan hepsini bırak.");
 for(let k=0;k<5;k++){let q=pts[k];i.end=(k?i.end:d.t)+ut(Fl(),q)/7+(k?8:24);i.span=i.end-d.t;
  yield xe(`Zarf ${k+1}/5: işaretli adrese git`,()=>Pl(q,7),q,{bar:()=>[`Zarf ${k+1}/5`,(i.end-d.t)/i.span],fail:()=>d.t>i.end&&"Süre doldu"});
  J0.cash();k<4&&d.note("Zarf teslim edildi, süre eklendi")}
 yield Tt(we,"Hepsi yerinde. Bu şehirde senden hızlısı yok.")}},
{id:"tanik",n:"Korkak Muhasebeci",c:"ank",a:[3,1],need:4,rw:9e3,d:"Sadri’nin muhasebecisini takipçilerden kaçırıp güvenli yere götür.",*run(i){
 let at=EK.park(rnd(this.p,240,420)),w=new Ue("Business_Male_02",at.x-at.uz*2.8,at.z+at.ux*2.8,{k:"npc",hp:110});w.keep=!0;w.name="Muhasebeci";w.task=hold;i.ents.push(w);
 let b=Rs("ev","ank")||Rs("hastane","ank"),dead=()=>w.dead&&"Muhasebeci öldü";
 yield Tt(we,"Sadri’nin muhasebecisi konuşmaya hazır ama adamları peşinde. Arabayla al, güvenli yere götür.");
 const ride=()=>{let c=Pt().car;if(!c||w.car===c||ut(w.pos,c.pos)>8||c.speed>1.6)return;let s=[1,2,3].find(k=>k<c.seats.length&&!c.seats[k]);if(s===void 0){d.t-(i.nt||0)>4&&(i.nt=d.t,d.note("Araçta boş koltuk yok"));return}w.car&&w.exit(!0);w.task=null;w.enter(c,s)};
 yield xe("Muhasebeciyi arabayla al: yanında dur",()=>(ride(),!!w.car),()=>w.pos,{fail:dead});
 chasers(i,Fl());
 yield Tt("Muhasebeci","Bas gaza! Şu siyah cipler onlar!");
 yield xe("Muhasebeciyi güvenli yere götür",()=>(ride(),w.car&&w.car===Pt().car&&Pl(b.door,12)&&w.car.speed<3),b.door,{fail:()=>dead()||w.car?.dead&&"Araba yok oldu"});
 w.exit(!0);w.keep=!1;w.k="civ";w.st="walk";
 yield Tt("Muhasebeci","Defterlerin hepsi kafamda. Sadri bitti, haberiniz olsun.")}},
{id:"atlayis",n:"Serbest Düşüş",c:"kap",a:[2,1],need:6,rw:1e4,d:"Helikopterle yüksel, paraşütle parka in ve kuryeyi bastır.",*run(i){
 let T=m3("kap",0),at=this.p,h=Il(i,"heli",at,0),e=a4(i,T,3,{r:5,see:14}),P=Pt,dead=()=>h.dead&&!i.j&&"Helikopter yok oldu";
 yield Tt(we,"Sadri’nin kuryesi parkta çanta bekliyor. Yoldan gidersek kaçar; sen gökten in.");
 d.mate.task=hold;
 yield xe("Helikoptere bin",()=>P().car===h,()=>h.pos,{fail:dead});
 yield xe("Parkın üstünde 200 metreye çık",()=>alt(h)>200&&ut(h.pos,T)<110,T,{bar:()=>["İrtifa",alt(h)/200],fail:dead});
 yield Tt(we,"Paraşüt kendisi açılır ve seni ileri süzdürür. Parkın üstünde daire çizerek in.");
 yield xe("Helikopterden atla ve parka in",()=>{let p=P();if(!p.car&&alt(p)>50)i.j=1;return i.j&&!p.car&&alt(p)<.7&&ut(p.pos,T)<45},T,{bar:()=>["Parka uzaklık",1-ut(Fl(),T)/200],fail:()=>dead()||i.j&&!P().car&&alt(P())<.7&&ut(P().pos,T)>=45&&"Parkı ıskaladın"});
 for(let n of e)n.st="fight",n.foe=P();
 yield xe("Kuryeyi ve korumalarını etkisiz hale getir",()=>kl(e),T,{list:e});
 yield Tt(qn,"Çanta bizde. İnişi beğendin mi Baran?")}},
{id:"depo",n:"Liman Hesabı",c:"tra",a:[1,2],need:7,rw:12e3,d:"Kaçak mal teslimatını bas, takviye ciplerini durdur.",*run(i){
 let T=m3("tra",0),e=a4(i,T,6,{r:8,acc:.36,see:30});
 yield Tt(qn,"Sadri’nin kaçak malı bu parkta el değiştiriyor. Mal da para da bizim olacak.");
 yield Xn("Teslimat noktasına git",T,34);
 for(let n of e)n.st="fight",n.foe=Pt();
 yield xe("Tahsilatçıları etkisiz hale getir",()=>kl(e),T,{list:e});
 let cs=chasers(i,T),out=c=>c.dead||c.seats.every(s=>!s||s.dead);Pt().give(6,4);
 yield Tt(we,"Takviye geliyor! Bombaları al, cipleri durdur!");
 yield xe("Takviye ciplerini saf dışı bırak (7: el bombası)",()=>cs.every(out),()=>(cs.find(c=>!out(c))||cs[0]).pos);
 d.wanted<2&&zn(2,Pt().pos);
 yield Cl()}},
{id:"takip",n:"Kaçan Tahsilatçı",c:"ant",a:[1,1],need:8,rw:15e3,d:"Haftalık parayla kaçan cipi şehirden çıkmadan durdur.",*run(i){
 let c=ft.find(o=>o.id==="ant"),at=EK.park(rnd(this.p,130,220)),car=Il(i,"suv",at,at.h,1052948),dr=new Ue("Business_Male_04",at.x,at.z,{k:"gang",hp:90,wp:1});
 dr.enter(car,0);dr.keep=!0;dr.name="Tahsilatçı";i.ents.push(dr);car.T={...car.T,hp:car.T.hp*1.6};car.hp=car.T.hp;
 let W=[{x:c.x,z:c.z},{x:c.x1,z:c.z1},{x:c.x1,z:c.z},{x:c.x,z:c.z1}].sort((a,b)=>ut(b,at)-ut(a,at)),F=flee(W,20);
 car.script=(k,dt)=>i.go?F(k,dt):(k.thr=0,k.brk=1);
 yield Tt(we,"Sadri’nin tahsilatçısı haftalık parayla kaçmak üzere. Cipi durdur, çanta bizim.");
 yield Xn("Siyah cipi bul",at,40,{fail:()=>car.dead&&0});
 i.go=1;
 yield xe("Cipi durdur: çarp ya da ateş et",()=>car.dead||dr.dead||car.hp<car.T.hp*.3,()=>car.pos,{bar:()=>["Cip",(car.hp/car.T.hp-.3)/.7],fail:()=>ut(car.pos,Fl())>650&&"İzini kaybettin"});
 car.script=(k)=>{k.thr=0;k.brk=1};
 if(!dr.dead&&!car.dead){dr.exit(!0);dr.k="npc";dr.task=(s,t)=>{s.a.pose="up";hold(s,t)};yield Tt("Tahsilatçı","Tamam, tamam! Çanta arka koltukta, al git!")}
 else yield Tt(we,"Çanta sağlam. Sadri bu hafta maaş dağıtamayacak.");
 d.wanted<2&&zn(2,Pt().pos);
 yield Cl()}}];
for(let M of SIDE){let c=ft.find(o=>o.id===M.c);M.p=qi(M.c,Math.min(M.a[0],c.nx-1),Math.min(M.a[1],c.nz-2),.5,1);M.city=c.n.split(" —")[0]}
const done=M=>!!S().side?.[M.id],pay=M=>done(M)?Math.round(M.rw*.25):M.rw;
// tek hikâye zinciri: eski yan görevler, malikane, bölgeler ve Gölge ana göreve bağlı sırayla gelir
const SR="m0 oto m1 kurye m2 m3 tanik m4 m5 atlayis m6 depo m7 takip m8 m9 malikane b_ista tac g1 b_istb g2 b_ank g3 b_izm g4 b_kap b_ant g5 b_mar b_tra".split(" ");
let ZN=null;
const zin=()=>{if(!ZN||ZN.say!==SIDE.length){let g6=SIDE.find(M=>M.id==="g6"),L=SR.map(k=>/^m\d/.test(k)?{k,i:+k.slice(1),m:v9[+k.slice(1)]}:{k,M:SIDE.find(M=>M.id===k)}).filter(o=>o.m||o.M);
  for(let M of SIDE)M!==g6&&!L.some(o=>o.M===M)&&L.push({k:M.id,M});g6&&L.push({k:"g6",M:g6});
  L.forEach((o,j)=>{let m=o.m||o.M;o.no=j+1;o.n=m.n;o.rw=m.rw;o.city=o.M?o.M.city:"";o.at=o.m?()=>o.m.at():()=>o.M.p;
   o.sor=o.k==="tac";Object.defineProperty(o,"ok",{get:()=>{let X=EK._b?.X;return o.m?d.prog>o.i:!!EK.S?.side?.[o.k]||o.k==="malikane"&&!!X?.own||o.k.startsWith("b_")&&!!X?.terr?.[o.k.slice(2)]}})});
  for(let o of L)if(o.m){let p=o.at(),c=ft.slice().sort((a,b)=>Math.hypot(a.cx-p.x,a.cz-p.z)-Math.hypot(b.cx-p.x,b.cz-p.z))[0];o.city=c.n.split(" —")[0]}
  L.say=SIDE.length;ZN=L}return ZN};
const sira=()=>{let o=zin().find(o=>!o.ok);return o&&(!o.M||!o.M.ok||o.M.ok())?o:null};
const gno=k=>zin().find(o=>o.k===k)?.no||"";
const gbas=o=>{if(o.m)$v(o.i);else start(o.M,pay(o.M))};
Object.assign(EK,{zin,sira,gno,gbas});
const start=(M,rw)=>{if(d.mis)return;let e={i:-1,m:{...M,rw},ents:[],t0:d.t,tt:0,side:M.id};e.it=e.m.run(e);d.mis=e;d.way=null;d.title(M.n,`Görev ${gno(M.id)}`);J0.ok();Ul(e)};
let retry=null;
EK._sd={SIDE,flee,start:M=>start(M,pay(M)),add:L=>{for(let M of L){let c=ft.find(o=>o.id===M.c);M.p=qi(M.c,Math.min(M.a[0],c.nx-1),Math.min(M.a[1],c.nz-2),.5,1);M.city=c.n.split(" —")[0];SIDE.push(M)}}};
EK.done=e=>{let s=S(),T=d.t-e.t0,key=e.side||"m"+e.i;s4(5,()=>{let o=sira();o&&!d.mis&&d.note(`Sıradaki görev ${o.no}/${zin().length}: ${o.n} (${o.city})`)});s.mt??={};let b=s.mt[key];(!b||T<b)&&(s.mt[key]=Math.round(T));e.side&&((s.side??={})[e.side]=1);retry=null;d.title("Görev tamamlandı",`+${ks(e.m.rw)}  ·  ${EK.fmt(T)}${b&&T<b?"  ·  yeni rekor":""}`)};
EK.fail=e=>{retry={e,until:d.t+35}};
EK.dist=()=>{let q=d.dest;if(!q||!d.mis)return"";let D=ut(Fl(),q);return D<15?"":D<1e3?`  ·  ${Math.round(D/10)*10} m`:`  ·  ${(D/1e3).toFixed(1)} km`};
const T0=EK.tick;EK.tick=dt=>{T0(dt);if(!d.on||!d.player)return;let P=Pt(),pos=Fl(),free=!d.mis&&!EK.busy();
 if(retry){if(d.mis||d.t>retry.until)retry=null;else if(free&&!d.over&&!P.dead&&!d.wanted){let e=retry.e;d.ctx=["Görevi yeniden dene: "+e.m.n,()=>{retry=null;if(e.side)start(SIDE.find(M=>M.id===e.side),e.m.rw);else{$v(e.i);d.mis&&(d.mis.m=e.m)}}]}}
 let o=free&&d.mk&&sira();
 if(o){if(!S().zn){S().zn=1;if(d.prog>0)d.note(`Artık yan görev yok, hepsi ana hikâyede. Sıradaki: ${o.no}/${zin().length} ${o.n} (${o.city})`)}
  if(o.sor&&!retry&&!d.wanted&&!d.over&&!P.dead&&ut(d.mk.p,pos)<4&&(!P.car||P.car.speed<3))d.ctx=[`Görevi başlat: ${o.n} (${ks(o.rw)})`,()=>gbas(o)]}};
const K0_=_9.kariyer;_9.kariyer=(i,root)=>{K0_(i,root);let s=S(),t=k=>s.mt?.[k]?EK.fmt(s.mt[k]):"—";
 let L=zin(),cur=L.find(o=>!o.ok),can=o=>o.ok&&(!o.M||!o.M.ok||o.M.ok());
 i.insertAdjacentHTML("beforeend",`<h3>Görevler</h3><p>${cur?`Sıradaki görev sarı halkada: <b>${cur.no}. ${cur.n}</b> (${cur.city}), ödül ${ks(cur.rw)}.`:"Bütün hikâye tamamlandı."} Biten görevlere dokunarak %25 ödülle yeniden oynayabilirsin.</p><div class="rows" id="gzin">${L.map(o=>`<button class="row" data-g="${o.k}"${can(o)||o===cur?"":" disabled"}${o===cur?' style="outline:2px solid #ffb400"':""}><span>${o.no}. ${o.ok||o===cur?o.n:"Kilitli"}<br><small>${o.city}${s.mt?.[o.k]?` · en iyi ${t(o.k)}`:""}</small></span><b>${o===cur?"Sıradaki":o.ok?"✓ "+ks(o.rw*.25):""}</b></button>`).join("")}</div>`);
 i.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{let o=L.find(o=>o.k===b.dataset.g);if(!o.ok){let p=o.at();d.way={x:p.x,z:p.z};hn();return d.note(`${o.n} haritada işaretlendi`)}
  if(d.mis||EK.busy()||d.wanted||d.over||d.player.dead)return d.note("Şu an başlatılamaz");let at=o.at();hn();gbas(o);if(d.mis){o.m&&(d.mis.m={...d.mis.m,rw:Math.round(o.rw*.25)});d.way={x:at.x,z:at.z}}})};
const sv=l0(),fw=l0();
EK.gfx=o=>{let P=Pt(),c=P?.car,sp=c&&c.seats[0]===P&&!c.T.fly?w0((c.speed-24)/36,0,1):0;o.spd.value+=(sp-o.spd.value)*.06;o.fx.value=d.quality>(v1?1:0)&&!d.safe?1:0;
 let el=Kt.domElement;o.px.value[0]=1/el.width;o.px.value[1]=1/el.height;
 vt.getWorldDirection(fw);let k=0;if(fw.dot(ps)>.15&&ps.y>0){sv.copy(vt.position).addScaledVector(ps,900).project(vt);Math.abs(sv.x)<1.2&&Math.abs(sv.y)<1.2&&(k=(1-ue)*(1-d.rain)*w0(ps.y*8,0,1)*(1-(d.inK||0)))}
 o.sun.value[0]=sv.x*.5+.5;o.sun.value[1]=sv.y*.5+.5;o.sun.value[2]=k};
_9.aktar=i=>{i.innerHTML=`<h2>Kayıt aktar</h2><p>Kaydını başka bir cihaza ya da oyunun başka bir adresine yazıyla taşı. Para, görevler, silahlar, araç, yarış ve paket ilerlemesi metnin içindedir.</p><h3>1. Bu cihazda</h3><p>“Kayıt metni oluştur”a bas, sonra “Kopyala”. Metni kendine mesajla ya da notlara yapıştır.</p><h3>2. Öbür cihazda</h3><p>Oyunu aç. Açılış ekranında “Kayıt metniyle yükle”ye bas ya da bu sayfada metni kutuya yapıştırıp “Metinden yükle”ye bas.</p><textarea id="akt" rows="5" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="Kayıt metni"></textarea><div class="seg"><button id="akx">Kayıt metni oluştur</button><button id="akc">Kopyala</button><button id="akp">Panodan yapıştır</button><button id="akl">Metinden yükle</button></div><p id="akm"></p>`;
 let e=_t("#akt"),n=s=>_t("#akm").textContent=s;
 _t("#akx").onclick=()=>{!d.over&&!d.player.dead&&!d.mis&&d.save();e.value=d.saveText();e.focus();e.select();n(`Metin hazır (${e.value.length} karakter). Kopyala ve öbür cihazda yapıştır.`)};
 _t("#akc").onclick=async()=>{e.value||(e.value=d.saveText());e.focus();e.select();let s=!1;try{await navigator.clipboard.writeText(e.value);s=!0}catch{try{s=document.execCommand("copy")}catch{}}n(s?"Kopyalandı.":"Kopyalanamadı. Metni elle seçip kopyala.")};
 _t("#akp").onclick=async()=>{try{e.value=await navigator.clipboard.readText();n("Yapıştırıldı. Şimdi “Metinden yükle”ye bas.")}catch{n("Pano okunamadı. Kutuya uzun basıp yapıştır.")}};
 _t("#akl").onclick=()=>{let s=d.loadText(e.value);n(s===1?"Kayıt yüklendi.":s===2?"Önce görevi bitir, sonra yükle.":"Bu metin geçerli bir kayıt değil.");s===1&&J0.ok()}};
{let w=Pi("#impw"),t=Pi("#impt"),m=s=>Pi("#impm").textContent=s;Pi("#imp").onclick=()=>{w.hidden=!w.hidden;w.hidden||t.focus()};
 Pi("#impp").onclick=async()=>{try{t.value=await navigator.clipboard.readText();m("Yapıştırıldı.")}catch{m("Pano okunamadı. Kutuya uzun basıp yapıştır.")}};
 Pi("#impo").onclick=()=>{let o=null;try{let x=t.value.replace(/\s+/g,"");x.startsWith("BS1.")&&(o=JSON.parse(decodeURIComponent(escape(atob(x.slice(4))))))}catch{}if(!o||!Array.isArray(o.g)||typeof o.m!="number"||typeof o.x!="number")return m("Bu metin geçerli bir kayıt değil.");if(!document.body.classList.contains("ready")&&!d.booted)return m("Oyun hâlâ yükleniyor, birazdan tekrar dene.");o.ts=Date.now();try{localStorage.bs_save=JSON.stringify(o)}catch{}w.hidden=!0;$d(!0);d.note("Kayıt metni yüklendi")}}
let DM=null,hole=null,dw=null;
const mkDrill=()=>{let g=new ie,M=(geo,mat,x,y,z,rx=0,rz=0)=>{let m=new L0(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,0,rz);m.castShadow=!0;g.add(m);return m},H=Math.PI/2,
 yel=st({color:15908876,roughness:.42,metalness:.15}),blk=st({color:1315862,roughness:.8}),stl=st({color:11184810,roughness:.25,metalness:1}),drk=st({color:3355443,roughness:.35,metalness:.9}),red=st({color:13113371,roughness:.5});
 M(new Rt(.058,.058,.2,20),yel,0,0,.4,H);M(new Rt(.062,.055,.035,20),blk,0,0,.29,H);M(new Rt(.064,.064,.012,20),blk,0,0,.36,H);M(new Rt(.064,.064,.012,20),blk,0,0,.44,H);
 M(new Rt(.05,.058,.07,20),drk,0,0,.535,H);M(new Rt(.03,.046,.055,16),stl,0,0,.597,H);M(new Rt(.036,.036,.012,16),drk,0,0,.575,H);
 g.bit=M(new Rt(.011,.011,.13,8),stl,0,0,.685,H);let tip=new L0(new G1(.011,.03,8),stl);tip.rotation.x=H;tip.position.z=.762;g.add(tip);g.tip=tip;
 for(let k=0;k<3;k++){let f=new L0(new Qe(.0115,.0035,5,10),drk);f.position.z=.64+k*.035;f.rotation.z=k;g.add(f)}
 M(new Rt(.017,.017,.4,12),drk,0,0,.52,0,H);M(new Rt(.024,.024,.1,12),blk,-.15,0,.52,0,H);M(new Rt(.024,.024,.1,12),blk,.15,0,.52,0,H);
 M(new se(.05,.15,.06),blk,0,-.115,.34,.18);M(new se(.085,.06,.13),yel,0,-.2,.345);M(new se(.089,.02,.134),blk,0,-.165,.345);M(new se(.018,.035,.02),red,0,-.075,.385);
 M(new se(.03,.012,.07),red,0,.062,.4);return g};
const tipW=()=>DM.localToWorld(l0(0,0,.78));
const showDrill=(w,on)=>{DM||(DM=mkDrill());DM.parent!==w.a.root&&w.a.root.add(DM);DM.visible=on&&w.a.m.visible!==!1;if(!on)return;
 DM.position.set(Math.sin(d.t*83)*.0035,1.18+Math.sin(d.t*61)*.003,Math.sin(d.t*11)*.012);DM.bit.rotation.y=DM.tip.rotation.y=d.t*38;
 let p=tipW();Math.random()<.45&&Zt.spark(p.x,p.y,p.z,2);Math.random()<.06&&Zt.smoke(p.x,p.y,p.z,.5,.18);Math.random()<.22&&J0.beep();Vi.position.copy(p);Vi.intensity=Math.max(Vi.intensity,5+Math.random()*9);Vi.distance=9};
const glow=(w,k)=>{hole||(hole=new L0(new ce(.05,24),new Nt({color:new b0(4,1.3,.25),side:ge})),hole.renderOrder=3);hole.parent||N0.add(hole);let p=DM.localToWorld(l0(0,0,.725));hole.position.copy(p);hole.rotation.y=w.h;hole.scale.setScalar(.35+k*1.5)};
const hideDrill=()=>{DM?.parent&&DM.parent.remove(DM);hole?.parent&&N0.remove(hole)};
const HOLD=(s,t)=>{let c=d.drill;if(!c)return;let v=c.b.poi.vault;ut(s.pos,v)>.3?s.move(t,1.6,Math.atan2(v.x-s.pos.x,v.z-s.pos.z)):s.move(t,0,c.b.rot+Math.PI);s.a.pose="work"};HOLD.dr=1;
const drillOff=msg=>{let c=d.drill;d.drill=null;d.bar=null;if(!c)return;let w=c.w;w.a.pose=null;for(let p of d.people)p.task===HOLD&&(p.task=null);hideDrill();!w.wp&&c.wp&&w.guns[c.wp]&&w.equip(c.wp);msg&&d.note(msg)};
EK.drillOn=c=>{let w=c.w,v=c.b.poi.vault;c.wp=w.wp;w.wp&&w.equip(0);w.aiming=!1;w.pos.x=v.x;w.pos.z=v.z;w.h=c.b.rot+Math.PI;d.note(`${w.name} matkabı kasaya dayadı. ${d.touch?"Karakter düğmesiyle":"X ile"} öbür karaktere geçip kapıyı tutabilirsin`)};
EK.drill=dt=>{let c=d.drill,w=c.w,v=c.b.poi.vault||c.b.door;
 if(w.dead||w.gone||d.over)return drillOff();if(ut(w.pos,v)>4)return drillOff("Matkap durdu: kasadan uzaklaştın");if(w!==d.player&&ut(d.player.pos,v)>90)return drillOff(`${w.name} delmeyi bıraktı: çok uzaklaştın`);
 if(w===d.mate)w.task!==HOLD&&(w.task=HOLD);else w.task===HOLD&&(w.task=null);
 let on=w===d.mate?ut(w.pos,v)<.5:!w.aiming&&!w.wp;
 w===d.player&&(on?w.a.pose="work":w.a.pose==="work"&&(w.a.pose=null));
 showDrill(w,on);if(on){c.t+=dt;glow(w,c.t/25)}
 d.bar=[w===d.player?on?"Matkap":"Matkap bekliyor (silahı indir)":`${w.name} deliyor`,c.t/25];
 if(c.t>25){let b=c.b;drillOff();d.openVault(b);J0.ok();d.note("Kasa açıldı")}};
const T1=EK.tick;EK.tick=dt=>{T1(dt);if(!d.on||d.drill)return;let m=d.mate,st2=!!(d.mis&&m&&m.vt&&m.a.pose==="work");
 if(st2){dw=m;m.a.gun&&(m.a.gun.visible=!1);showDrill(m,!0);glow(m,Math.min(1,(d.mis.t||0)/45))}else if(dw){dw.a.gun&&(dw.a.gun.visible=!0);dw=null;hideDrill()}};
EK._t={hi,ja,Z1,p3};EK.SIDE=SIDE;EK.startSide=id=>{let M=SIDE.find(o=>o.id===id);start(M,pay(M))};
})();
