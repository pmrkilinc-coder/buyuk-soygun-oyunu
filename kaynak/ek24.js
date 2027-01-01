// ek24.js — emniyete rüşvet: dosya kapattırma ve koruma anlaşması
(()=>{
const TL=n=>"₺"+Math.round(n).toLocaleString("tr-TR"),PR=[0,1e5,25e4,6e5,15e5,3e6],MD="Müdür Rıza",PL=[["1 günlük koruma",24,1e6],["1 haftalık koruma",168,5e6],["Müdür senin adamın",1e9,25e6]];
let X={end:0,top:0},nt=-99,warn=0,cek=0;try{Object.assign(X,JSON.parse(localStorage.bs_x24||"{}"))}catch(e){}
const sv=()=>{try{localStorage.bs_x24=JSON.stringify(X)}catch(e){}},now=()=>(d.day||1)*24+d.time,on=()=>X.end>now(),left=()=>X.end>1e8?"ömür boyu":`${Math.ceil(X.end-now())} saat kaldı`,var_=()=>(d.money||0)+(d.bank||0);
document.querySelector("#new")?.addEventListener("click",()=>{X={end:0,top:0};sv()});
const ode=c=>{if(var_()<c){d.note(`${MD}: “Bu parayla beni oyalama.” ${TL(c)} lazım, sende ${TL(var_())} var`);J0.bad();return 0}let n=Math.min(d.money,c);n>0&&cn(-n);c>n&&(d.bank-=c-n);X.top+=c;sv();return 1};
const tell=t=>d.sub&&d.sub(MD,t,4);
// ekipler geri çekilir: önce telsizden emir gelir, sonra dağılırlar
const kapat=()=>{d.wanted=0;d.lost=0;d.surr=0;d.cuff=0;d.camCall=null;d.caller=null;for(let p of d.peds)p.rep&&(p.rep=null,p.st==="phone"&&(p.st="walk",p.anim=null));let P=d.player,b=null,bd=45;for(let p of d.peds)if(p.k==="cop"&&!p.dead){p.aiming=!1;p.a.pose=null;let s=ut(p.car?p.car.pos:p.pos,P.pos);s<bd&&(bd=s,b=p)}b&&b.say(Lt(["Merkez geri çekilin diyor. Gidiyoruz.","Emir yukarıdan geldi, bırakın adamı.","Yanlış ihbarmış. Dağılın."]));cek=3.5};
const tek=()=>{EK.popX();let w=d.wanted;if(!w)return d.note("Zaten aranmıyorsun");if(d.jail||d.player.dead)return;if(!ode(PR[w]))return;kapat();J0.ok();tell(Lt(["Zarf geldi. Dosya çekmecede kayboldu.","Kameralar o saatte bozuktu, öyle yazdım.","Ekipleri çektim. Bir süre ortalıkta gezme."]));d.title?.("DOSYA KAPANDI",`${TL(PR[w])} el altından ödendi`)};
const anlas=([n,h,c])=>{EK.popX();if(X.end>1e8)return d.note("Müdür zaten senin adamın");if(!ode(c))return;X.end=h>1e8?1e9:Math.max(now(),X.end)+h;warn=0;d.sicil.length=0;sv();kapat();J0.ok();tell(h>1e8?"Bundan sonra bu şehirde senin adını kimse deftere yazamaz.":"Anlaştık. Süre dolana kadar kimse peşine düşmez.");d.title?.("ANLAŞMA TAMAM",h>1e8?"Artık aranmazsın":n)};
const menu=()=>{let w=d.wanted;EK.pop("🤝 "+MD,`${on()?`Koruma açık: ${left()}`:w?`Aranma: ${w} yıldız`:"Koruma yok"} · Paran: ${TL(var_())} (banka dahil)`,[...(w?[[`Bu dosyayı kapat · ${TL(PR[w])}`,"Ekipler hemen geri çekilir",tek]]:[]),...(X.end>1e8?[]:PL.map(p=>[`${p[0]} · ${TL(p[2])}`,p[1]>1e8?"Bir daha hiç aranmazsın, sicilin silinir":"Süre boyunca ne yaparsan yap aranmazsın, sicilin silinir",()=>anlas(p)])),...(on()?[["Anlaşmayı boz","Polis yine peşine düşebilir, para geri gelmez",()=>{EK.popX();X.end=0;sv();d.note("Koruma bitti: artık aranabilirsin")}]]:[])])};
// aranma artışını kapıda durdurur
EK.temiz=()=>{if(!on())return!1;if(d.t-nt>25){nt=d.t;d.note("🤝 Müdür olayı kapattı, aranmıyorsun")}return!0};
const TX=EK.telX;EK.telX=()=>[["🤝 Müdüre rüşvet",on()?`Koruma açık: ${left()}`:d.wanted?`Aranmanı bitir: ${TL(PR[d.wanted])}`:"El altından koruma anlaşması",menu],...TX()];
EK.rusRows=()=>[["Müdür beyle görüşeceğim","El altından bir zarf bırak",menu]];
const T0=EK.tick;EK.tick=dt=>{T0(dt);if(!d.on)return;if(cek>0&&(cek-=dt)<=0&&!d.wanted&&!d.jail)f3();if(X.end>0&&X.end<1e8){let l=X.end-now();if(l<=0){X.end=0;sv();d.note("🤝 Koruma süresi doldu. Yenilemek için telefondan müdürü ara")}else if(l<3&&!warn){warn=1;d.note("🤝 Korumanın bitmesine 3 saat kaldı")}}};
EK._r={menu,tek,PL,PR,anlas,get X(){return X}};
})();
