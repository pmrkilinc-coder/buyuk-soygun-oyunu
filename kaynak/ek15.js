// ek15.js — bilgisayarda akıcılık: önden derleme, araç modellerini önden üretme, gölge seyreltme, ekran kartı denetimi
(()=>{
const LS=(k,v)=>{try{if(v===void 0)return localStorage[k];localStorage[k]=v}catch(e){}};
// eski takılmalar yüzünden kendiliğinden düşürülmüş ayarları bilgisayarda bir kez sıfırla
if(!v1&&!LS("bs_pc1")){LS("bs_pc1",1);try{for(let k of["bs_q","bs_u","bs_safe"])localStorage.removeItem(k)}catch(e){}d.quality=2;d.ultra=0;d.lite=!1;d.safe=0}
let gpu="",soft=0,igp=0;
const probe=()=>{try{let g=Kt.getContext(),x=g.getExtension("WEBGL_debug_renderer_info");gpu=String(g.getParameter(x?x.UNMASKED_RENDERER_WEBGL:g.RENDERER)||"")}catch(e){}
 soft=/swiftshader|basic render|llvmpipe|softpipe|software/i.test(gpu);igp=!soft&&/intel|radeon(\(tm\))? (graphics|vega|\d{3}m)|microsoft/i.test(gpu)&&!/nvidia|geforce|rtx|gtx|arc|radeon(\(tm\))? (rx|pro)/i.test(gpu)};
const short=()=>{let m=gpu.match(/ANGLE \([^,]*, ?([^,]*?)(?: ?\(0x[^)]*\))?(?: Direct3D.*| OpenGL.*)?,/);return(m?m[1]:gpu).slice(0,60)||"bilinmiyor"};
const warn=()=>{if(v1||!soft&&!igp||navigator.webdriver&&!EK.gpuT)return;let e=document.createElement("div");e.id="ekgpu";e.style.cssText="position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:90;width:min(620px,92vw);box-sizing:border-box;padding:16px 20px;border-radius:14px;background:#2a1212f5;border:2px solid #ff6b4a;color:#fff;font:500 15px/1.5 system-ui,sans-serif";
 e.innerHTML=`<b>${soft?"Tarayıcı ekran kartını hiç kullanmıyor":"Oyun güçlü ekran kartında çalışmıyor"}</b><br>Kullanılan: <span></span><br>${soft?"Tarayıcı ayarlarında “Donanım hızlandırmayı kullan” seçeneğini aç ve tarayıcıyı yeniden başlat.":"Bilgisayarında ayrı bir ekran kartı varsa: Windows Ayarlar → Sistem → Ekran → Grafik → tarayıcını seç → Yüksek performans. Sonra tarayıcıyı tamamen kapatıp aç."}<br><button style="margin-top:10px;padding:8px 18px;border:0;border-radius:8px;background:#ffb400;color:#111;font:700 14px system-ui;cursor:pointer">Anladım</button>`;
 e.querySelector("span").textContent=short();for(let t of["mousedown","pointerdown"])e.addEventListener(t,x=>x.stopPropagation());e.querySelector("button").onclick=()=>e.remove();document.body.append(e)};
// gezerken ilk kez görülen malzemeler oyunu dondurmasın: hepsini açılışta arka planda derle
const keep=[];
const warm=async()=>{let g=new ie,G=new se(.01,.01,.01),n=G.attributes.position.count;G.setAttribute("color",new et(new Float32Array(n*3).fill(1),3));let tx=new qe(new Uint8Array([255,255,255,255]),1,1);tx.colorSpace=ae;tx.needsUpdate=!0;
 let put=(m,rs,inst)=>{let o=inst?new ri(G,m,1):new L0(G,m);o.receiveShadow=!!rs;g.add(o);keep.push(m)};
 for(let map of[0,1])for(let vc of[0,1])for(let side of[0,2])for(let rs of[0,1])for(let fl of[0,1]){if(fl&&map)continue;let m=new En({vertexColors:!!vc,side,flatShading:!!fl});map&&(m.map=tx);put(m,rs)}
 for(let rs of[0,1]){try{put(Bf().clone&&Bf(),rs);put(Ox(0xffffff),rs)}catch(e){}put(new En({map:tx,transparent:!0}),rs,1);put(new En({map:tx}),rs,1)}
 let old=Kt.getRenderTarget();try{Kt.setRenderTarget(ji.renderTarget1);let p=Kt.compileAsync(g,vt,N0);Kt.setRenderTarget(old);await p}catch(e){Kt.setRenderTarget(old);console.warn("derleme",e)}};
// araç modelleri: boşta kaldıkça birer birer
const cars=()=>{let L=Object.keys(Df).filter(k=>!b1[k]);const step=()=>{let k=L.shift();if(!k)return;try{Yx(k)}catch(e){}setTimeout(step,40)};step()};
let ini=0,sh=0;
const F0=EK.frame;EK.frame=()=>{F0&&F0();if(!ini&&d.booted){ini=1;probe();EK.weak=soft||igp;warn();warm();v1||cars()}
 if(!v1&&!d.manual){let half=d.on&&d.fps>40;Kt.shadowMap.autoUpdate=!half;half&&(sh^=1)&&(Kt.shadowMap.needsUpdate=!0)}else Kt.shadowMap.autoUpdate=!0};
EK._o={get gpu(){return gpu},get soft(){return soft},get igp(){return igp},keep,set fake(v){gpu=v;soft=/swift|basic render/i.test(v);igp=!soft&&/intel|radeon(\(tm\))? (graphics|vega|\d{3}m)|microsoft/i.test(v)&&!/nvidia|geforce|rtx|gtx|arc|radeon(\(tm\))? (rx|pro)/i.test(v);document.querySelector("#ekgpu")?.remove();EK.gpuT=1;warn()}};
EK.gpuName=()=>short();
// susturucu: tabancaya U ile tak / çıkar
const pist=()=>{let P=d.player;return P&&!P.dead&&(P.wp===1||P.wp===11)};
EK.supT=()=>{let P=d.player;if(!P||P.dead||d.jail)return;if(!pist())return d.note(P.W?.sup?"Bu silahın susturucusu silahçıda satılır":"Susturucu takmak için eline tabanca al");
 let on=P.sup[P.wp]=P.sup[P.wp]?0:1;P.equip(P.wp);J0.reload();d.note(on?"Susturucu takıldı: ateş sesin ihbar edilmez":"Susturucu çıkarıldı")};
addEventListener("keydown",e=>{e.code==="KeyU"&&d.on&&!Fe&&!d.popOn&&!e.repeat&&EK.supT()});
const TB=EK.tb;EK.tb=()=>{let r=TB();!d.touch&&pist()&&!d.player.car&&r.push([d.player.sup[d.player.wp]?"Sustur. ✓":"Susturucu","tap","KeyU","h"]);return r};
const TX=EK.telX;EK.telX=()=>[...TX(),["Susturucu tak / çıkar","Elindeki tabancaya (klavyede U)",()=>{EK.popX();EK.supT()}]];
})();
