// ek33.js — tam ekran: düğme, oyun başlayınca kendiliğinden geçiş, iPhone için ana ekran uygulaması, çentik payları
(()=>{
const D=document,R=D.documentElement,ios=/iP(hone|od|ad)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,
 uyg=()=>navigator.standalone===!0||matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches&&!D.fullscreenElement,
 fe=()=>D.fullscreenElement||D.webkitFullscreenElement,rq=R.requestFullscreen||R.webkitRequestFullscreen,ic=(()=>{try{return self!==top}catch(e){return!0}})(),
 var_=()=>!!rq&&D.fullscreenEnabled!==!1&&D.webkitFullscreenEnabled!==!1;
let ist=1,kut=null,b=null;try{ist=localStorage.bs_fs==="0"?0:1}catch(e){}
const sakla=v=>{ist=v;try{localStorage.bs_fs=v?"1":"0"}catch(e){}};
const css=D.createElement("style");css.textContent=`:root{--st:env(safe-area-inset-top,0px);--sr:env(safe-area-inset-right,0px);--sb:env(safe-area-inset-bottom,0px);--sl:env(safe-area-inset-left,0px)}
#hud,#tb{inset:var(--st) var(--sr) var(--sb) var(--sl)}#hud #cross,#hud #hit{left:calc(50vw - var(--sl));top:calc(50vh - var(--st))}#hud #scope,#hud #over{inset:calc(0px - var(--st)) calc(0px - var(--sr)) calc(0px - var(--sb)) calc(0px - var(--sl))}
#ektel,#ekfp,#ekfs{margin-top:var(--st)}#boot,.pz,#menu{box-sizing:border-box}.pz{padding:var(--st) var(--sr) var(--sb) var(--sl)}#nis,#gkam{inset:var(--st) var(--sr) var(--sb) var(--sl)!important}
#game{position:fixed;inset:0}html.uyg,html.uyg body,html.uyg #game{height:100vh}
#ekfs{position:fixed;top:8px;z-index:7;width:44px;height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.35);background:rgba(20,28,34,.72);color:#fff;font-size:22px;line-height:1;padding:0;touch-action:manipulation;left:calc(50% - 118px);display:none}
@media(orientation:portrait){#ekfs{left:auto;right:138px}.touch #tr{top:58px}.touch #veh{top:150px}}body.nis #ekfs{display:none!important}
#ekfk{position:fixed;inset:0;z-index:100;background:#0b1418f2;display:none;align-items:center;justify-content:center;padding:calc(20px + var(--st)) 20px calc(20px + var(--sb));color:#f4efe4;font-family:var(--f);overflow:auto}
#ekfk>div{width:min(430px,100%);margin:auto}#ekfk h2{font-size:28px;font-weight:900;margin-bottom:10px}#ekfk p{line-height:1.45;margin-bottom:12px;font-size:16px}#ekfk li{line-height:1.45;margin:0 0 10px 22px;font-size:17px}#ekfk b{color:var(--y)}#ekfk button{display:block;width:100%;min-height:48px;margin-top:10px;font-weight:800;background:#1a313c;font-size:16px}#ekfk button.y{background:var(--y);color:#16110a}#ekfk svg{width:20px;height:20px;vertical-align:-4px}
#btn #fsb{background:#22343b;color:#e8f1f2}`;D.head.append(css);uyg()&&R.classList.add("uyg");
const kutu=()=>{if(!kut){kut=D.createElement("div");kut.id="ekfk";let pay='<svg viewBox="0 0 24 24" fill="none" stroke="#4da3ff" stroke-width="2"><path d="M12 15V3M8 7l4-4 4 4M7 10H5v11h14V10h-2"/></svg>',gh=/github\.io$/.test(location.hostname);
  kut.innerHTML=`<div><h2>Tam ekran oyna</h2>${ios&&gh?`<p>iPhone, web sayfalarına tam ekran izni vermiyor. Oyunu ana ekrana ekleyince uygulama gibi, adres çubuğu olmadan açılır.</p><ol><li>Kaydını taşımak için önce aşağıdan <b>kaydı kopyala</b>. Ana ekrandaki oyun boş kayıtla başlar.</li><li>Safari’de <b>Paylaş</b> ${pay} düğmesine bas.</li><li>Listeden <b>Ana Ekrana Ekle</b>’yi seç, sonra <b>Ekle</b>.</li><li>Oyunu yeni simgesinden aç, <b>Kayıt metniyle yükle</b>’ye bas ve yapıştır.</li></ol><button class="y" id="fkk">Kaydı kopyala</button><p id="fkm" style="margin:8px 0 0;min-height:1.3em"></p>`:`<p>${ic||!gh?"Bu sayfa tam ekrana izin vermiyor. Oyunu GitHub bağlantısından açarsan tam ekran olur.":"Tarayıcı tam ekrana izin vermedi. Bilgisayarda F11’e basabilirsin."}</p>`}<button id="fkx">Kapat</button></div>`;D.body.append(kut);
  kut.querySelector("#fkx").onclick=()=>{kut.style.display="none"};let k=kut.querySelector("#fkk");k&&(k.onclick=async()=>{let m=kut.querySelector("#fkm"),t="";try{d.on&&!d.over&&!d.player.dead&&!d.mis&&d.save();t=localStorage.bs_save?d.saveText():""}catch(e){}if(!t)return m.textContent="Henüz kayıt yok, doğrudan ekleyebilirsin.";try{await navigator.clipboard.writeText(t);m.textContent="Kopyalandı. Şimdi 2. adıma geç."}catch(e){m.textContent="Kopyalanamadı. Menü > Kayıt aktar’dan elle kopyala."}})}
 D.exitPointerLock?.();kut.style.display="flex"};
const ac=sor=>{if(fe()||uyg())return;if(!var_())return sor&&kutu();try{let p=rq.call(R,{navigationUI:"hide"});p?.catch?.(()=>sor&&kutu())}catch(e){sor&&kutu()}};
const cik=()=>{try{(D.exitFullscreen||D.webkitExitFullscreen).call(D)}catch(e){}};
EK.tamEkran=()=>{if(fe()){sakla(0);cik()}else{sakla(1);ac(1)}};
// menüdeki düğme, başlangıç ve oyuna dönüş
addEventListener("click",e=>{let t=e.target;if(!t?.closest)return;if(t.closest("[data-fs],#fsb"))return EK.tamEkran();if(ist&&t.closest("#new,#cont,#impo,[data-x]"))ac(0)},!0);
const gor=()=>{if(!b){b=D.createElement("button");b.id="ekfs";b.textContent="⛶";b.setAttribute("aria-label","Tam ekran");b.addEventListener("click",e=>{e.stopPropagation();EK.tamEkran()});D.body.append(b);let q=D.querySelector("#btn");if(q&&!uyg()){let f=D.createElement("button");f.id="fsb";f.textContent="⛶ Tam ekran";q.append(f)}}
 b.style.display=d.on&&d.touch&&!Fe&&!fe()&&!uyg()?"block":"none";let f=D.querySelector("#fsb");f&&(f.hidden=!!fe()||uyg())};
setInterval(gor,400);setTimeout(gor,0);
// Android: kurulabilir uygulama tanımı (yalnız kendi sitemizde)
if(/github\.io$/.test(location.hostname)){let l=D.createElement("link");l.rel="manifest";l.href="manifest.json";D.head.append(l)}
})();
