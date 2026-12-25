s=open('orig.html',encoding='utf8',newline='').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
# --- upgrades: 3 levels, full set = one old purchase, same total price
r('["Motor yükseltme",9e3,()=>{t.T={...t.T,top:t.T.top*1.15,acc:t.T.acc*1.25}},"",!e]',
  '(t?.mLv||0)<3?[`Motor yükseltme (${t?.mLv||0}/3)`,3e3,()=>{t.mLv=(t.mLv||0)+1,t.T={...t.T,top:t.T.top*1.05,acc:t.T.acc*1.08}},"",!e]:["Motor yükseltme (3/3)",0,()=>{},"Son seviye",!0]')
r('["Zırhlı kaporta",12e3,()=>{t.T={...t.T,hp:t.T.hp*2.2},t.hp=t.T.hp},"",!e]',
  '(t?.zLv||0)<3?[`Zırhlı kaporta (${t?.zLv||0}/3)`,4e3,()=>{t.zLv=(t.zLv||0)+1,t.T={...t.T,hp:t.T.hp*1.3},t.hp=t.T.hp},"",!e]:["Zırhlı kaporta (3/3)",0,()=>{},"Son seviye",!0]')
# --- gear table overflow -> NaN rpm
r('for(;E>x[Z];)Z++;this.gear=Z','for(;Z<6&&E>x[Z];)Z++;this.gear=Z')
# --- world edge
r('function Dl(i){if(d.caller=null','function kenar(n){let p=n.pos,x=w0(p.x,t3-1500,t3+(ze-1)*Ci+1500),z=w0(p.z,e3-1500,e3+(Zn-1)*Ci+1500);(x!==p.x||z!==p.z)&&(p.x=x,p.z=z,n.vx!==void 0&&(n.vx=n.vz=0),n===(d.player.car||d.player)&&!(d.t-d.kenT<4)&&(d.kenT=d.t,d.note("Açık denizin sonu")))}function Dl(i){if(d.caller=null')
r('(n.T.fly||tv(n,i)),n.update(i);','(n.T.fly||tv(n,i)),n.update(i),kenar(n);')
r('if(!n.car&&(!n.dead||n.dt<3)&&n.phys(i),','if(!n.car&&(!n.dead||n.dt<3)&&(n.phys(i),kenar(n)),')
# --- parachute: manual open / cut / steer
r('!this.chute&&this.vy<-9&&this.pos.y-n>9&&this.pos.y>0&&this.chuteOn()',
  '!this.chute&&this.vy<-9&&this.pos.y-n>9&&this.pos.y>0&&(!this.cut||this.pos.y-n<Math.max(40,-this.vy*1.2))&&this.chuteOn(),this.alt=this.pos.y-Math.max(n,0)')
r('this.vy<-4.6&&(this.vy=At(this.vy,-4.6,6*s,t))}','this.vy<-4.6&&(this.vy=At(this.vy,-4.6,6*s,t)),this===d.player&&this.alt>1&&(this.pos.x+=Math.sin(this.h)*6*s*t,this.pos.z+=Math.cos(this.h)*6*s*t)}')
r('this.jmp=!1,this.gr=!0):this.gr=!1,this.chute&&','this.jmp=!1,this.gr=!0,this.cut=0):this.gr=!1,this.chute&&')
r('t.jmp=!0,t.gr=!1,t.sj=1),Jt.Space||(t.sj=0)',
  't.jmp=!0,t.gr=!1,t.sj=1),!e&&Jt.Space&&!t.gr&&!t.sj&&!t.swim&&(t.sj=1,t.chute?(t.chuteOff(),t.cut=1,d.note("Paraşüt bırakıldı")):t.alt>4&&(t.cut=0,t.chuteOn())),Jt.Space||(t.sj=0)')
r('if(!t)return e?[["Ateş","fire","","big a"],["Nişan"','if(!t&&!i.gr&&!i.dead&&(i.chute||i.alt>4))return[[i.chute?"Bırak":"Paraşüt","hold","Space","big a"]];if(!t)return e?[["Ateş","fire","","big a"],["Nişan"')
r('if(i.dead||d.over||Fe)return null;let e=(o,a)=>`<kbd>${o}</kbd> ${a}`;','if(i.dead||d.over||Fe)return null;let e=(o,a)=>`<kbd>${o}</kbd> ${a}`;if(!i.car&&!i.gr&&(i.chute||i.alt>4))return d.touch||(d.pr=e("Boşluk",i.chute?"Paraşütü bırak":"Paraşütü aç")),null;')
r('["Paraşüt","Yüksekten atlayınca kendiliğinden açılır"]','["Paraşüt","Havadayken Paraşüt düğmesiyle aç, Bırak ile kes. Sol çubukla yönlendir. Unutursan yere yaklaşınca kendiliğinden açılır"]')
r('["Paraşüt","Yüksekten düşerken kendiliğinden açılır"]','["Paraşüt","Havada Boşluk ile aç, yine Boşluk ile bırak. W A S D ile yönlendir. Açmazsan kendiliğinden açılır"]')
ek=open('ek.js',encoding='utf8').read().strip()+';'+open('ek2.js',encoding='utf8').read().strip()+';'+open('ek3.js',encoding='utf8').read().strip()
r('document.fonts?.ready;Pi("#new").onclick',ek+';window.EK=EK;document.fonts?.ready;Pi("#new").onclick')
r('var cn=i=>{d.money=Math.max(0,d.money+i),','var cn=i=>{EK?.m(i),d.money=Math.max(0,d.money+i),')
r('g:d.people.map(n=>[n.guns,n.ar,n.sup]),story:d.story})','g:d.people.map(n=>[n.guns,n.ar,n.sup]),story:d.story,ek:EK.dump()})')
r('d.sicil=i.s||[],d.story=i.story,','d.sicil=i.s||[],d.story=i.story,')
r('for(let t of d.people)t.pos.set(i.x+(t===d.mate?1.5:0),Mt(i.x,i.z),i.z)}','for(let t of d.people)t.pos.set(i.x+(t===d.mate?1.5:0),Mt(i.x,i.z),i.z);EK.load(i.ek)}')
r('Qf(i);for(let c of Z1)','Qf(i);EK.tick(i);for(let c of Z1)')
r('let r=d.mk?.p||d.mis&&d.dest;if(f4.visible','let r=EK.pt()||d.mk?.p||d.mis&&d.dest;if(f4.visible')
r('ut(Fl(),d.mk.p)<3.2&&!d.over){','ut(Fl(),d.mk.p)<3.2&&!d.over&&!EK.busy()){')
r('_t("#obj").textContent=d.mis&&!d.mis.s.say?','_t("#obj").textContent=EK.obj()?EK.obj():d.mis&&!d.mis.s.say?')
r('d.mate&&!d.mate.car&&s(d.mate.pos,r("#39c46b",6),1),','EK.mm(s,r),d.mate&&!d.mate.car&&s(d.mate.pos,r("#39c46b",6),1),')
r('d.mk&&$(d.mk.p,"#ffb400",9),u&&$(u,"#2fd0c8",8)','EK.big($),d.mk&&$(d.mk.p,"#ffb400",9),u&&$(u,"#2fd0c8",8)')
r('"harita","sicil","hile","ayar","tuş"],n={hızlı:"Oyun",','"harita","kariyer","sicil","hile","ayar","tuş"],n={kariyer:"Kariyer",hızlı:"Oyun",')
r('[["Tam tamir",800,()=>{t.hp=t.T.hp,t.fuse=0},"",!e],','[["Galeri: araç satın al",0,()=>{setTimeout(()=>fi("galeri"))},"Aç"],EK.sellRow(t,e),["Tam tamir",800,()=>{t.hp=t.T.hp,t.fuse=0},"",!e],')
r('["Hile","Listeden dokun"]','["Hile","Listeden dokun"],["Kariyer","Menü, Kariyer: yarışlar, taksi işi, gizli paketler, istatistikler, görev tekrarı"],["Galeri","Nuri Usta’da araç al, çalıntı aracı sat. Son aracın kayıtla saklanır"]')
r('["P / Esc","Duraklat"]','["P / Esc","Duraklat"],["Kariyer","P, Kariyer: yarışlar, taksi işi, gizli paketler, istatistikler, görev tekrarı"],["Galeri","Nuri Usta’da araç al, çalıntı aracı sat. Son aracın kayıtla saklanır"]')

# --- görev ve grafik iyileştirmeleri ---
r('d.title?.("Görev tamamlandı",`+₺${e.m.rw.toLocaleString("tr")}`),J0.ok(),d.save?.();else{d.title?.("Görev başarısız",t||""),J0.bad();','EK.done(e),J0.ok(),d.save?.();else{d.title?.("Görev başarısız",t||""),J0.bad(),EK.fail(e);')
r('(d.nxT=0,d.mis.s.o):','(d.nxT=0,d.mis.s.o+EK.dist()):')
r('sat:{value:1.06},rain:{value:0},asp:{value:1.7}}','sat:{value:1.06},rain:{value:0},asp:{value:1.7},spd:{value:0},fx:{value:0},px:{value:[.001,.001]},sun:{value:[0,0,0]}}')
r('uniform float t,hurt,sat,rain,asp;','uniform float t,hurt,sat,rain,asp,spd,fx;uniform vec2 px;uniform vec3 sun;vec3 tx(vec2 u){return texture2D(tDiffuse,u).rgb;}')
r('c.b=texture2D(tDiffuse,u-q*r2*.006).b;','c.b=texture2D(tDiffuse,u-q*r2*.006).b;if(fx>.5){vec3 n=tx(u+vec2(px.x,0.))+tx(u-vec2(px.x,0.))+tx(u+vec2(0.,px.y))+tx(u-vec2(0.,px.y));c=max(c+(c-n*.25)*.38,0.);if(spd>.01){float k=spd*r2*.1;vec3 b=c;for(int i=1;i<5;i++)b+=tx(u-q*k*float(i));c=mix(c,b/5.,smoothstep(.03,.3,r2));}if(sun.z>.01){vec2 s=sun.xy;float oc=0.;for(int i=0;i<5;i++){float a=float(i)*1.2566;oc+=smoothstep(.72,.97,dot(tx(clamp(s+vec2(cos(a),sin(a)*asp)*.012,0.,1.)),vec3(.333)));}oc*=.2*sun.z;vec2 dd=(u-s)*vec2(asp,1.);float D=length(dd);c+=vec3(1.,.9,.72)*oc*(exp(-D*D*9.)*.3+exp(-abs(dd.y)*38.)*exp(-abs(dd.x)*2.2)*.1+pow(max(0.,1.-D*.9),6.)*.07);vec2 g=.5-s;for(int i=1;i<4;i++){vec2 gp=s+g*(.55+float(i)*.5);float gd=length((u-gp)*vec2(asp,1.));c+=vec3(.5,.75,1.)*oc*smoothstep(.05+float(i)*.018,0.,gd)*.04;}}}')
r('c=mix(c,c*c*(3.-2.*c),.22);','c=mix(c,c*c*(3.-2.*c),.3);')
r('o.sat.value=d.over?.25:1.06','o.sat.value=d.over?.25:1.12')
r('let o=Fa.uniforms;o.t.value=d.t','let o=Fa.uniforms;EK.gfx(o);o.t.value=d.t')

# --- akıcılık ---
r('d.pxMin=Math.min(d.pxMax,d.lite?1:1.15)','d.pxMin=Math.min(d.pxMax,d.ultra?.5:d.lite?.7:.9)')
r('if(d.safe>=2?(Kt.setRenderTarget(null),Kt.render(N0,vt)):ji.render(i),','if(d.safe>=2||d.ultra?(Kt.setRenderTarget(null),Kt.render(N0,vt)):ji.render(i),')
r('d.lowT>5&&!d.quality&&v1&&!d.lite&&(d.lowT=0,d.lite=!0,gs(0)),d.lowT>5&&d.quality>0&&','d.lowT>2.5&&!d.quality&&v1&&!d.lite&&(d.lowT=0,d.lite=!0,gs(0)),d.lowT>2.5&&!d.quality&&(d.lite||!v1)&&!d.ultra&&(d.lowT=0,d.ultra=1,d.lite=!0,localStorage.bs_u=1,gs(0),d.note("Akıcılık için en hafif çizim açıldı (Ayarlar)")),d.lowT>2.5&&d.quality>0&&')
r('d.safe=+localStorage.bs_safe||0;','d.safe=+localStorage.bs_safe||0;d.ultra=+localStorage.bs_u||0;d.lite=!!d.ultra;d.fpsOn=+localStorage.bs_f||0;')
r('let i=d.player.pos,t=[8,12,16,20][d.quality];','let i=d.player.pos,t=[8,12,16,20][d.quality]*(d.ultra?.55:d.lite||v1&&!d.quality?.8:1);')
r('let i=d.player.pos,t=[10,16,22,30][d.quality],','let i=d.player.pos,t=[10,16,22,30][d.quality]*(d.ultra?.55:d.lite||v1&&!d.quality?.8:1),')
r('</div></label><label>Ses<input type="range" id="vo"','</div></label><label>En hafif çizim (zayıf cihazlar)<div class="seg"><button data-u="1" class="${d.ultra?"on":""}">Açık</button><button data-u="0" class="${d.ultra?"":"on"}">Kapalı</button></div></label><label>Hız göstergesi (FPS)<div class="seg"><button data-f="1" class="${d.fpsOn?"on":""}">Açık</button><button data-f="0" class="${d.fpsOn?"":"on"}">Kapalı</button></div></label><label>Ses<input type="range" id="vo"')
r('i.querySelectorAll("[data-q]").forEach(e=>e.onclick=()=>{gs(+e.dataset.q),localStorage.bs_q=e.dataset.q,_9.ayar(i,t)}),','i.querySelectorAll("[data-q]").forEach(e=>e.onclick=()=>{d.ultra=0,d.lite=!1,localStorage.bs_u=0,gs(+e.dataset.q),localStorage.bs_q=e.dataset.q,_9.ayar(i,t)}),i.querySelectorAll("[data-u]").forEach(e=>e.onclick=()=>{d.ultra=+e.dataset.u,d.lite=!!d.ultra,localStorage.bs_u=d.ultra,d.ultra&&(localStorage.bs_q=0),d.pxr=0,gs(d.ultra?0:d.quality),_9.ayar(i,t)}),i.querySelectorAll("[data-f]").forEach(e=>e.onclick=()=>{d.fpsOn=+e.dataset.f,localStorage.bs_f=d.fpsOn,_9.ayar(i,t)}),')
r('<p>Oyun takılırsa kaliteyi düşür. Ultra güçlü ekran kartı ister.</p>','<p>Oyun takılırsa kaliteyi düşür ya da en hafif çizimi aç. Oyun düşük kare hızını fark edince bunu kendisi de yapar.</p>')
# --- kayıt metni ---
r('<button id="cont" hidden>Devam et</button></div>','<button id="cont" hidden>Devam et</button><button id="imp" style="background:#22343b;color:#e8f1f2">Kayıt metniyle yükle</button></div><div id="impw" hidden style="width:min(520px,88vw);margin-top:14px"><p style="margin:0 0 8px">Öbür cihazda Menü > Kayıt aktar > “Kayıt metni oluştur” ile aldığın metni buraya yapıştır.</p><textarea id="impt" rows="2" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="BS1. ile başlayan kayıt metni" style="width:100%;box-sizing:border-box;font:14px monospace;padding:8px;background:#0d171b;color:#e8f1f2;border:1px solid #35505a"></textarea><div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button id="impp">Panodan yapıştır</button><button id="impo" style="background:var(--y);color:#16110a;font-weight:800">Yükle ve başla</button></div><p id="impm" style="min-height:1.2em;margin:8px 0 0"></p></div>')
r('#btn{display:none;gap:12px}','#btn{display:none;gap:12px;flex-wrap:wrap}#impw button{padding:10px 16px;font-size:15px}')
r('"harita","kariyer","sicil","hile","ayar","tuş"],n={kariyer:"Kariyer",','"harita","kariyer","sicil","hile","ayar","aktar","tuş"],n={aktar:"Kayıt aktar",kariyer:"Kariyer",')

# --- matkap ---
r('()=>{d.drill={b:o,t:0},d3(o),d.note("Matkap çalışıyor, kasadan uzaklaşma")}','()=>{d.drill={b:o,t:0,w:i},EK.drillOn(d.drill),d3(o)}')
r('{let c=d.drill;if(d.player.dead||ut(d.player.pos,c.b.poi.vault||c.b.door)>4)d.drill=null,d.bar=null;else{if(c.t+=i,d.bar=["Matkap",c.t/25],d.player.a.pose=d.player.aiming?d.player.a.pose:"work",Math.random()<.25){J0.beep();let l=c.b.poi.vault;Zt.spark(l.x,l.y+1.2,l.z,2)}c.t>25&&(d.openVault(c.b),d.drill=null,d.bar=null,d.player.a.pose=null)}}dd(i),pd(i);','EK.drill(i);dd(i),pd(i);')
r('!t||t.dead||d.over||t.task||(d.player=t,','!t||t.dead||d.over||t.task&&!t.task.dr||(d.player=t,')

# --- uçaktan atlama ---
r('e.speed>9&&!t&&this.k==="hero"&&this.hurt((e.speed-9)*2)}','e.speed>9&&!t&&this.k==="hero"&&!(e.T.fly&&e.pos.y-Mt(e.pos.x,e.pos.z,e.pos.y+1)>4)&&this.hurt((e.speed-9)*2)}')
r('i.exit(),d.mate?.car===s&&s.speed<5&&d.mate.exit(!0),K0.d=3.6;return}','i.exit(),d.mate?.car===s&&(s.speed<5||s.T.fly)&&d.mate.exit(!0),K0.d=3.6;return}')
r('t.task&&!t.task.dr||(d.player=t,d.mate=i,','t.task&&!t.task.dr||(d.player=t,d.mate=i,i.a.m.visible=!0,i.a.gun&&(i.a.gun.visible=!0),')

# --- çete, polis, teslim, korku ---
r('n!==t&&(n.k==="cop"?nv(n,i):','n!==t&&(n.k==="cop"?n.task&&!d.wanted?n.task(n,i):nv(n,i):')
r('o=d.wanted>1||d.armed,a=d.wanted===1&&!e.car;','o=(d.wanted>1||d.armed)&&!d.surr,a=d.wanted===1&&!e.car;')
r('d.wanted>2&&n.seat>0&&(','d.wanted>2&&!d.surr&&n.seat>0&&(')
r('e.st!=="hands"&&e.st!=="give"&&(e.st==="phone"&&e.rep&&(e.rep=null),','e.st!=="hands"&&e.st!=="give"&&!(e.fled>d.t)&&(e.st==="phone"&&e.rep&&(e.rep=null),')
r('J0.scream(e.pos,e.a.f),e.k==="clerk"&&e.b&&(d.robB=e.b)),e.held=.4,e.t=3}}','J0.scream(e.pos,e.a.f),EK.fear(e,t),e.k==="clerk"&&e.b&&(d.robB=e.b)),e.held=.4,e.t=3}}')
r('case"KeyK":d.maskOwn','case"KeyG":EK.surr();break;case"KeyK":d.maskOwn')
r('...s,["Doldur","tap","KeyR","e"]]:[["Vur","fire","","big a"],["Zıpla","hold","Space","b"],...s];','...s,EK.canSurr()?[d.surr?"Vazgeç":"Teslim ol","tap","KeyG","e"]:["Doldur","tap","KeyR","e"]]:[["Vur","fire","","big a"],["Zıpla","hold","Space","b"],...s,...EK.canSurr()?[[d.surr?"Vazgeç":"Teslim ol","tap","KeyG","e"]]:[]];')
r('let a=Math.min(d.money,e?d.money*.12+500:350);','let a=Math.min(d.money,e?d.surrD?d.money*.05+250:d.money*.12+500:350);')
r('for(let c in i.guns)+c&&delete i.guns[c];i.equip(0),d.sicil.unshift(','if(!d.surrD){for(let c in i.guns)+c&&delete i.guns[c];i.equip(0)}d.sicil.unshift(')
r('d.note(e?"Kefaletle çıktın, silahlarına el kondu":','d.note(e?d.surrD?"Teslim oldun: ceza indirildi, silahların sende kaldı":"Kefaletle çıktın, silahlarına el kondu":')
r('s.k==="cop"&&d.wanted>1||s.st==="fight"))continue;','s.k==="cop"&&d.wanted>1||s.st==="fight"&&(!s.foe||s.foe.k==="hero")))continue;')

# --- ev sahibi, düşüş, darbe, yumruk, pilotsuz hava aracı ---
r('(t.seed>>5)%4===0&&(s.give(3,20),s.a.hold=null,s.tough=1)','(t.seed>>5)%4===0&&!s.a.f&&(s.give(3,20),s.a.hold=null,s.tough=1)')
r('n&&setTimeout(()=>{n.dead||n.gone||(n.anim=null,n.name="Ev sahibi",','n&&setTimeout(()=>{n.dead||n.gone||EK.intr(n)||(n.anim=null,n.name="Ev sahibi",')
r('this.vy=At(this.vy,this.pw>.6?e.y*13:-7,2.6,t)}','this.vy=n||c<1?At(this.vy,this.pw>.6?e.y*13:-7,2.6,t):Math.max(-50,this.vy-15*t),n||c<1||(this.h+=2.1*t*(1-this.pw))}')
r('this.pos.y<o&&(this.vy<-8&&this.damage(60),','this.pos.y<o&&(this.vy<-17&&(this.hp=0),this.vy<-8&&this.damage(60),')
r('s?$+=n.z*(n.z>0?e.acc:$>0?28:7)*t:$-=Math.sign($)*Math.min(Math.abs($),8*t),','s?$+=n.z*(n.z>0?e.acc:$>0?28:7)*t:c?$-=Math.sign($)*Math.min(Math.abs($),8*t):$+=7*t,')
r('this.pit=At(this.pit||0,l?n.y*.8:0,2.2,t);','this.pit=At(this.pit||0,s||c?l?n.y*.8:0:-1.05,s||c?2.2:.55,t);')
r('this.vy<-13&&!this.dead&&this.hurt((-this.vy-13)*9),','this.vy<-15&&!this.dead&&(this.hurt((-this.vy-15)*5.5),this.dead||(this.vy<-19&&(this.down=1.3,this.a.fd2=-1),this===d.player&&(d.shake=.45))),')
r('this.hp-=t,this.last=0,this===d.player&&(d.hurt=','this.hp-=t,this.last=0,EK.hit(this,t,e),this===d.player&&(d.hurt=')
r('this.car||(this.a.fd2=Math.random()<.65?1:-1),this.a.play("m_idle_neutral_01")','this.car||(this.a.fd2=this.fdd||(Math.random()<.65?1:-1),this.a.fz=t0(-.45,.45)),this.a.play("m_idle_neutral_01")')
r('c.stg=.35,c.k==="civ"&&this.k==="hero"&&Xe("Darp"','c.stg=.45,EK.punch(this,c),c.k==="civ"&&this.k==="hero"&&Xe("Darp"')
r('this.a.loco(this.stg>0?0:this.sp));else{','this.a.loco(this.stg>0||this.af?0:this.sp));else{')
r('this.stg-=t,this.a.root.visible=','this.stg-=t,EK.air(this,t),this.a.root.visible=')
r('s.rotation.set(-o*1.5*this.fd2,this.h||0,0,"YXZ")','s.rotation.set(-o*1.5*this.fd2,(this.h||0)+o*(this.fz||0),o*(this.fz||0)*.5,"YXZ")')
r('s.position.y+=0;for(let[a,c,l]of[["L_UpperArm",.5,.9],["R_UpperArm",-.4,-.7],["L_Thigh",.25,.35],["R_Thigh",-.2,-.15],["R_Calf",0,-.5]])','s.position.y-=Math.sin(r*Math.PI)*.2;for(let[a,c,l]of[["L_UpperArm",.5,.9],["R_UpperArm",-.4,-.7],["L_Thigh",.25,.35],["R_Thigh",-.2,-.15],["R_Calf",0,-.5],["L_Calf",.9*Math.sin(r*Math.PI),0],["R_Calf",.7*Math.sin(r*Math.PI),0],["Head",.3*this.fd2,.25]])')
r('this.arm(u,this.loc(f*.16*(1-h),1.4+h*.08,.28+h*.42),e,l0(0,-1,0),s(0,0,1))','this.arm(u,this.loc(f*.2*(1-h),1.38+h*.14,.2+h*.68),e,l0(0,-1,0),s(0,0,1))')
r('else if(t==="punch"){let l=this.pp||0,h=Math.sin(w0(l,0,1)*Math.PI),','else if(t==="hang"){let l=Math.sin(this.ph*1.7)*.04;this.arm("R",this.loc(-.34,1.92,.02+l),e,c,l0(0,1,0)),this.arm("L",this.loc(.34,1.92,.02-l),e,c.clone().negate(),l0(0,1,0)),this.curl("R",1.2*e),this.curl("L",1.2*e),this.leg("R",this.loc(-.11,.1,.2+l*2),e,s(0,.3,1)),this.leg("L",this.loc(.11,.06,.1-l*2),e,s(0,.3,1))}else if(t==="ff"){let l=this.ph*13,h=Math.sin(l),u=Math.cos(l*.83);this.arm("R",this.loc(-.5-u*.14,1.7+h*.2,.3+u*.2),e,c,l0(0,1,0)),this.arm("L",this.loc(.5+h*.14,1.7-h*.2,.3-u*.2),e,c.clone().negate(),l0(0,1,0)),this.leg("R",this.loc(-.14,.3+h*.16,.05+h*.34),e,s(0,.3,1)),this.leg("L",this.loc(.14,.3-h*.16,.05-h*.34),e,s(0,.3,1))}else if(t==="punch"){let l=this.pp||0,h=Math.sin(Math.pow(w0(l,0,1),.6)*Math.PI),')

# --- akıcılık ---
r('n.update(i),kenar(n)','EK.cu(n,i),kenar(n)')
r('(n.phys(i),kenar(n))','(EK.ph(n,i),kenar(n))')
r('e>45&&this.sk<.07&&!this.fast','this.sk<EK.ar(this,e)&&!this.fast')
r('let n=e<14?0:e<38?1:2;','let n=e<EK.L0?0:e<EK.L1?1:2;')
r('this.a.root.visible=e<(d.quality>1?130:85)','this.a.root.visible=e<(d.quality>1?130:d.ultra?55:EK.low?70:85)')
r('Ie.castShadow=!(d.lite&&i<1)','Ie.castShadow=!(i<1&&(d.lite||v1)),vt.far=d.ultra?1500:3200')
r('v1&&!localStorage.bs_t2&&(d.quality=1,localStorage.bs_t2=1,localStorage.bs_q=1);','v1&&!localStorage.bs_t2&&(d.quality=1,localStorage.bs_t2=1,localStorage.bs_q=1);v1&&!localStorage.bs_t3&&(localStorage.bs_t3=1,d.quality>0&&(d.quality=0,localStorage.bs_q=0,d.t3=1));')
r('d.fT>2.5)){let e=d.fN/d.fT;d.fT=d.fN=0,e<27&&d.pxr>d.pxMin+.01?k8(Math.max(d.pxMin,d.pxr-.2)):e>50&&','d.fT>1.6)){let e=d.fN/d.fT;d.fT=d.fN=0,e<36&&d.pxr>d.pxMin+.01?k8(Math.max(d.pxMin,d.pxr-.25)):e>56&&')
r('d.lowT=d.fps<24&&!(d.pxr>d.pxMin+.01)?','d.lowT=d.fps<27&&!(d.pxr>d.pxMin+.01)?')
r('ad(i),Gu(),ju(','EK.hud(i),Gu(),ju(')
r('e||Math.abs(d.time-Pu)>.3){','e||Math.abs(d.time-Pu)>(d.ultra?99:EK.low?1.5:.3)){')
r('N5.intensity=ot(1.15,.95,ue)*(1-d.rain*.3)*(1-d.inK*.55),','N5.intensity=ot(1.15,.95,ue)*(1-d.rain*.3)*(1-d.inK*.55)*(d.ultra?1.7:1),')
r('d.pxr=w0(d.pxr||d.pxMax*.85,d.pxMin,d.pxMax)','d.pxr=w0(d.ultra?Math.min(d.pxr||9,.8):d.pxr||d.pxMax*.85,d.pxMin,d.pxMax)')
r('try{jl(t*(d.cheats.slow?.35:1))}','try{d.q1=performance.now(),jl(t*(d.cheats.slow?.35:1)),d.simMs=(d.simMs||0)*.9+(performance.now()-d.q1)*.1}')
r('if(Kt.info.reset(),I8(t),d.fps=','if(Kt.info.reset(),d.q0=performance.now(),I8(t),d.drwMs=(d.drwMs||0)*.9+(performance.now()-d.q0)*.1,d.fps=')
open('index.html','w',encoding='utf8',newline='').write(s)
