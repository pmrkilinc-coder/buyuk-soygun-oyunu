// ek23.js — hikâye, üçüncü perde: "Gölge" (6 görev)
(()=>{
const H2=(a,b,c,e)=>Math.hypot(a-c,b-e),ang=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),B=()=>EK._b,ok=id=>!!EK.S?.side?.[id],VD="Vedat Sarp",TK="Tilki";
const SK=["Male_Adult_10","Business_Male_04","Male_Adult_05","Male_Adult_14"];
const sq=(i,L,o={})=>L.map((p,k)=>{let c=new Ue(SK[k%4],p.x,p.z,{k:"gang",hp:o.hp||80,wp:(o.w||[1,2,1,3])[k%(o.w||[1,1,1,1]).length],acc:o.acc||.34,st:"guard",see:o.see||28});c.keep=!0;c.name=o.n||"Vedat’ın adamı";i.ents.push(c);return c}),rush=e=>{for(let n of e)n.st="fight",n.foe=Pt()};
const ring=(c,n,r)=>Array.from({length:n},(_,k)=>{let a=k/n*6.283,p={x:c.x+Math.cos(a)*r,z:c.z+Math.sin(a)*r};h2(p,.4,Mt(p.x,p.z)+.1);return p});
const npc=(i,m,p,n,o={})=>{let c=new Ue(m,p.x,p.z,{k:"npc",hp:o.hp||160});c.keep=!0;c.name=n;c.task=(s,t)=>s.move(t,0,ang(s.pos,Pt().pos));i.ents.push(c);return c};
const park=(id,k=0)=>{let c=ft.find(o=>o.id===id),p=c.parks[k%c.parks.length];return{x:p.x+9,z:p.z+9}},road=p=>EK.park(p),EV=()=>{let P=Pt();P.hp=P.mh;P.ar=100;d.mate.dead||(d.mate.hp=d.mate.mh)};
const E=(t,pos,key,i,r=2.8)=>{if(!Pt().car&&ut(Pt().pos,pos)<r)d.ctx=[t,()=>i[key]=1];return i[key]};
const dur=c=>{c.thr=0;c.brk=1};
const S1={id:"g1",n:"Sızıntı",c:"ista",a:[2,2],need:0,rw:9e4,ok:()=>!!B()?.X.own,d:"Konvoyunun yolunu biri satıyor. Kim olduğunu bul.",*run(i){
 yield Tt(we,"Dün gece konvoyun geçeceği yolu bizden başka biri daha biliyormuş. Köşe başında altı silahlı bekliyordu.");
 yield Tt(qn,"Güzergâhı sabah ben seçtim. Yani içeriden biri konuşuyor.");
 let c=park("ista",1),e=sq(i,ring(c,6,5));e[0].hp=e[0].mh=150;e[0].name="Pusu lideri";let q=c;
 yield Xn("Pusu kuranların toplandığı parka git",c,34);rush(e);
 yield xe("Pusu ekibini etkisiz hale getir",()=>{let l=e[0];l.gone||(q={x:l.pos.x,z:l.pos.z,y:l.pos.y});return kl(e)},c,{list:e});
 yield xe("Liderin telefonunu al (E)",()=>E("Telefonu al",q,"tel",i),()=>q);
 yield Tt(we,"Son arama bir saat önce. Rehberde adı yok, sadece bir hayvan: Tilki.");
 yield Tt(qn,"Bir de Vedat Sarp’a giden para. Konsey’in muhasebecisi… Onu öldü biliyorduk.");
 if(d.wanted)yield Cl()}};
const S2={id:"g2",n:"Tilkinin İzi",c:"istb",a:[2,1],need:0,rw:11e4,ok:()=>ok("g1"),d:"Muhbiri fark ettirmeden takip et, nereye gittiğini öğren.",*run(i){
 let g=road(park("istb",0)),C=Il(i,"sedan",g,g.h,7039851),t=npc(i,"Business_Male_02",g,TK,{hp:400});t.task=null;t.enter(C,0);C.script=dur;C.damage=()=>{};
 yield Tt(we,"Tilki’nin arabası gri bir Atmaca. Peşine takıl ama dibine girme, yoksa kaçar.");
 yield Xn("Gri arabayı bul",g,60);
 let W=[[500,0],[0,500],[-500,0],[0,-500]].map(([x,z])=>{let r=bl(g.x+x*.6,g.z+z*.6,0,420);return r?{x:r[2],z:r[4]}:{x:g.x+x,z:g.z+z}});C.script=EK._sd.flee(W,12);i.tk=0;i.yk=0;i.lt=d.t;
 yield xe("Takip et: çok yaklaşma, çok uzaklaşma",()=>{let D=ut(C.pos,Fl()),x=Math.min(.2,d.t-i.lt);i.lt=d.t;i.tt2=(i.tt2||0)+x;D>13&&D<130&&(i.tk+=x);i.yk=D<10&&i.tt2>4?i.yk+x:Math.max(0,i.yk-x*.5);return i.tk>40},()=>C.pos,{bar:()=>i.yk>.4?["Şüpheleniyor!",i.yk/6]:["Takip",i.tk/40],fail:()=>i.yk>6?"Tilki seni fark etti":ut(C.pos,Fl())>330&&"Tilki’yi gözden kaçırdın"});
 C.script=dur;yield Tt(we,"Durdu. Kimseyle buluşmuyor, telefon ediyor. Şimdi!");
 yield xe("Tilki’nin yanına git",()=>ut(C.pos,Fl())<9&&C.speed<1.5,()=>C.pos);t.exit(!0);t.task=(s,x)=>{s.a.pose="up";s.move(x,0,ang(s.pos,Pt().pos))};
 yield Tt(TK,"Yapma baronum! Kızımı tutuyorlar. Ne istedilerse söyledim.");
 yield xe("Karar ver: affet (E) ya da vur",()=>{if(t.dead)return i.end=2;return E("Tilki’yi affet",t.pos,"af",i,3.2)},()=>t.pos);
 if(t.dead)yield Tt(qn,"Kızını kurtarırdık. Artık bize yol gösterecek kimse yok.");
 else{EK.S.tilki=1;yield Tt(TK,"Vedat Ankara’da. Bu sabah dükkânından yaşlı bir adamı aldırdı… Nuri diyorlardı.");t.k="civ";t.task=null;t.a.pose=null;t.keep=!1}
 yield Tt(we,"Nuri Usta’nın dükkânı açık ama içeride kimse yok. Yere anahtarı düşmüş.")}};
const S3={id:"g3",n:"Usta’yı Bırak",c:"ank",a:[2,1],need:0,rw:14e4,ok:()=>ok("g2"),d:"Nuri Usta’yı Ankara’daki adamların elinden al.",*run(i){
 let c=park("ank",0),u=npc(i,"Business_Male_02",c,o4,{hp:260}),e=sq(i,ring(c,8,7),{hp:90});u.task=(s,t)=>{s.a.pose="up";s.move(t,0,s.h)};let F=()=>u.dead&&"Nuri Usta öldü";
 yield Tt(qn,"Bu işe Nuri Usta’nın dükkânında başladım. Ona dokunan herkes karşısında beni bulur.");
 yield Xn("Ankara: Nuri Usta’nın tutulduğu parka git",c,40,{fail:F});rush(e);
 yield xe("Rehin tutanları etkisiz hale getir, Usta’ya ateş etme",()=>kl(e),c,{list:e,fail:F});
 yield xe("Nuri Usta’yı çöz (E)",()=>E("Usta’yı çöz",u.pos,"cz",i),()=>u.pos,{fail:F});u.a.pose=null;
 yield Tt(o4,"Geç kaldın evlat. Çayım soğudu.");
 let h=Rs("hastane","ank"),hq=h?road(h.door):road(c);u.task=(s,t)=>{let P=Pt(),D=ut(s.pos,P.pos),k=P.car;if(k&&!k.T.bike&&D<7){let n=[1,2,3].find(n=>!k.seats[n]);if(n){s.enter(k,n);return}}s.move(t,D>3?D>9?6:3.2:0,ang(s.pos,P.pos));if(D>60&&!P.car){s.pos.set(P.pos.x+1.5,P.pos.y,P.pos.z)}};
 yield xe("Usta’yı bir arabaya bindirip hastaneye götür",()=>{if(u.car&&u.car!==Pt().car)u.exit(!0);return ut(u.car?u.car.pos:u.pos,hq)<14&&Fl()&&ut(Fl(),hq)<16&&(!Pt().car||Pt().car.speed<3)},hq,{fail:F});
 u.car&&u.exit(!0);u.task=(s,t)=>s.move(t,0,ang(s.pos,Pt().pos));
 yield Tt(o4,"Vedat’ın telefonunu duydum. İzmir’e üç kamyon silah indirmiş. Hepsi senin evin için.");if(d.wanted)yield Cl()}};
const S4={id:"g4",n:"Cephanelik",c:"izm",a:[2,1],need:0,rw:17e4,ok:()=>ok("g3"),d:"Üç silah kamyonunu havaya uçur. Jet ateşi tam bu iş için.",*run(i){
 let c=park("izm",0),T=[],g=road(c);for(let k=0;k<3;k++){let p={x:g.x-g.ux*12*k,z:g.z-g.uz*12*k},t=Il(i,"truck",p,g.h,3160622);t.script=dur;t.T={...t.T,hp:420};t.hp=420;T.push(t)}let m=T[1].pos,e=sq(i,ring({x:m.x,z:m.z},8,9),{hp:90,w:[2,4,1,3]}),R=Object.keys(Xi).find(k=>Xi[k].rpg);
 yield Tt(we,"Kamyonlar yol kenarında, başlarında sekiz adam. Yaklaşmak akıl işi değil.");
 yield Tt(qn,"Yaklaşmayacağız. Konvoy menüsünden Jet ateşi’ni açarız, gerisi gürültü.");
 if(R){Pt().give(+R,6);d.note("RPG verildi. Konvoyun varsa Jet ateşi’ni de kullanabilirsin")}
 yield Xn("İzmir: silah kamyonlarını bul",{x:m.x,z:m.z},75);rush(e);
 yield xe("Üç kamyonu da havaya uçur",()=>T.every(t=>t.dead||!d.cars.includes(t)),()=>(T.find(t=>!t.dead)||T[0]).pos,{bar:()=>["Kamyonlar",T.filter(t=>!t.dead).length/3]});
 yield Tt(we,"Üçü de gitti! İzmir’in yarısı uyandı ama kamyonlar gitti.");
 yield Tt(VD,"Kerem Bey… Güzel gösteri. Bu akşam misafirliğe geliyorum. Çay koymana gerek yok.");if(d.wanted)yield Cl()}};
const S5={id:"g5",n:"Kuşatma",c:"ista",a:[3,1],need:0,rw:22e4,ok:()=>ok("g4")&&!!B()?.S?.R,d:"Vedat bütün gücüyle malikaneye geliyor. Evini savun.",*run(i){
 let b=B(),S=b.S,W=b.WP,G=(n,z)=>Array.from({length:n},(_,k)=>W((k%2?1:-1)*(1+(k>>1)*1.5),z-(k%3)*2.4));
 yield Xn("Malikaneye dön",S.gate,22);EV();Pt().give(4,300);
 yield Tt(we,"Kapılar kapalı, herkes yerinde. Yolun sonunda farlar var… Çok far var.");
 let a=sq(i,G(6,-44),{hp:80});rush(a);yield xe("Birinci dalgayı durdur",()=>kl(a),S.gate,{list:a});EV();
 yield Tt(qn,"Bu kadarı için mi rahatsız etti bizi?");
 let e=sq(i,G(8,-46),{hp:95,acc:.37,w:[2,4,3,2]});rush(e);yield xe("İkinci dalgayı durdur",()=>kl(e),S.gate,{list:e});EV();
 yield Tt(we,"Son grup zırhlı geliyor! Başlarındaki adama kurşun işlemiyor!");
 let f=sq(i,G(7,-46),{hp:110,acc:.4,w:[4,2,4,3]}),k=sq(i,[W(0,-52)],{n:"Demir",hp:650,acc:.45,w:[4]});f.push(...k);rush(f);
 yield xe("Demir’i ve adamlarını durdur",()=>kl(f),S.gate,{list:f,bar:()=>["Demir",Math.max(0,k[0].hp)/650]});
 yield Tt(VD,"Evini aldım sanmıştım. Peki. Ben de dağlara çekileyim, orada bulamazsın.");
 yield Tt(o4,"Trabzon’dan bahsediyor evlat. Yaylada eski bir evi var, defterleri orada saklardı.")}};
const S6={id:"g6",n:"Son Masa",c:"tra",a:[1,1],need:0,rw:5e5,ok:()=>ok("g5"),d:"Vedat Sarp’ı Trabzon’da bul. Bu hesap bugün kapanacak.",*run(i){
 let c=park("tra",0),g=road(c),C=Il(i,"gt",g,g.h,1052948),v=npc(i,"Business_Male_04",c,VD,{hp:900}),e=sq(i,ring(c,9,8),{hp:105,acc:.38,w:[4,2,3,2]});C.T={...C.T,hp:700};C.hp=700;v.task=null;v.enter(C,0);C.script=dur;let Z=v.damage;
 yield Tt(qn,"Bir çanta ve bir borçla başladık Baran. Bu adam o borcu icat edenlerden.");
 yield Xn("Trabzon: Vedat’ın sığınağına git",c,42);rush(e);
 yield Tt(VD,"Demek geldin. Kusura bakma, ben hesabı ödemeden kalkarım.");
 let W=[[700,0],[0,700],[-700,0],[0,-700]].map(([x,z])=>{let r=bl(g.x+x,g.z+z,0,600);return r?{x:r[2],z:r[4]}:{x:g.x+x,z:g.z+z}});C.script=EK._sd.flee(W,19);
 yield xe("Vedat kaçıyor! Arabasını durdur",()=>v.dead||C.dead||C.hp<280,()=>C.pos,{bar:()=>["Araç",Math.max(0,(C.hp-280)/420)],fail:()=>ut(C.pos,Fl())>700&&"Vedat kaçtı"});
 C.script=dur;C.fuse=0;C.dead||(C.hp=Math.max(C.hp,300));let q=()=>v.car?v.car.pos:v.pos;
 if(!v.dead){v.car&&v.exit(!0);v.hp=Math.min(v.hp,120);v.task=(s,t)=>{s.a.pose="up";s.move(t,0,ang(s.pos,Pt().pos))};yield Tt(VD,"Dur! Defterler bende. Beni vurursan hiçbirini bulamazsın.");
  yield xe("Karar ver: polise teslim et (E) ya da vur",()=>v.dead||E("Polise teslim et",v.pos,"tes",i,3.4),q)}
 if(v.dead){EK.S.son=2;yield Tt(we,"Bitti. Defterler de onunla gitti. Belki böylesi daha iyi.")}
 else{EK.S.son=1;v.keep=!1;v.task=null;v.a.pose=null;v.remove();yield Tt(VD,"Hapiste bile daha uzun yaşarım senden.");yield Tt(qn,"Uzun yaşa Vedat. Her gün ne kaybettiğini sayarsın.");yield Tt(we,"Defterler elimizde. İçinde babanın kamyonunun adı da var Kerem… Yangının faturası da.")}
 if(d.wanted)yield Cl();
 yield Tt(o4,"Dükkâna gel evlat. Bu sefer çayı ben koydum.");
 yield Tt(qn,"Geliyorum usta. Bu sefer borçsuz.")}};
EK._sd.add([S1,S2,S3,S4,S5,S6]);
const LS=[S1,S2,S3,S4,S5,S6],D0=EK.done;EK.done=e=>{D0(e);let k=LS.findIndex(m=>m.id===e.side);if(k<0)return;let n=LS[k+1];if(n)s4(5,()=>d.note(`Gölge ${k+1}/6 bitti. Sıradaki görev: ${n.n} (${n.city})`));else s4(5,()=>{d.title?.("GÖLGE","Hikâyenin üçüncü perdesi tamamlandı");d.note("👑 Artık karşında kimse kalmadı")})};
let hi_=0;const T0=EK.tick;EK.tick=dt=>{T0(dt);if(hi_||!d.on||d.mis||!B()?.X.own||!EK.S)return;if(ok("g1")){hi_=1;return}if((EK._g1t=(EK._g1t||0)+dt)>25){hi_=1;d.note(`📖 Yeni hikâye: Gölge. İlk görev “${S1.n}” ${S1.city} haritasında`)}};
EK._h={LS};
})();
