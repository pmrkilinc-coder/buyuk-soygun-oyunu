// ek5.js — araca binme, hasar, çete minibüsü, tetikçi işleri, ekipli soygunlar, mülk
(()=>{
const G=EK._g,ang=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),TL=n=>"₺"+Math.round(n).toLocaleString("tr-TR"),dP=o=>ut(o.car?o.car.pos:o.pos,d.player.car?d.player.car.pos:d.player.pos);
const tell=(n,t,s=4)=>{d.sub&&d.sub(n,t,s);EK.say({vp:.3,a:{}},t)};
const fresh=()=>({hit:0,hs:{},hsN:0,own:{},gar:[],biz:{},day:0,garOwn:0});
let X=fresh();try{Object.assign(X,JSON.parse(localStorage.bs_x5||"{}"))}catch(e){}
const sv=()=>{try{localStorage.bs_x5=JSON.stringify(X)}catch(e){}};
document.querySelector("#new")?.addEventListener("click",()=>{X=fresh();sv()});
const curb=p=>{let r=r4({x:p.x,z:p.z});if(!r||!r[0])return null;let a=r[0].pts[r[1]],b=r[0].pts[r[1]+1]||r[0].pts[r[1]-1],L=Math.hypot(b[0]-a[0],b[2]-a[2])||1,ux=(b[0]-a[0])/L,uz=(b[2]-a[2])/L;if(r[1]+1>=r[0].pts.length){ux=-ux;uz=-uz}return{x:a[0]-uz*3.9,z:a[2]+ux*3.9,h:Math.atan2(ux,uz)}};
const freeAt=(b,r=5)=>{for(let k=0;k<14;k++){let a=k*.9,c={x:b.x+Math.sin(a)*(r+k*.3),z:b.z+Math.cos(a)*(r+k*.3)};if(!h2({...c},.4,Mt(c.x,c.z,(b.y??0)+1.5),1.7))return c}return{x:b.x+1,z:b.z+1}};
// ===== araca binme =====
EK.getIn=c=>{let P=d.player,T=c.T;if(T.fly||T.bike||T.sh==="tank"||!c.q?.seat||P.busy>0)return Nf(c);
 let sd=c.seatPos(0),sg=sd[0]>=0?1:-1,q=c.local(sg*(T.W/2+.5),0,sd[2]+.05),z=sg>0?4:2,lock=c.stolen===void 0&&!c.own&&!c.mission&&!c.seats.some(Boolean)&&!!c.glass&&c!==d.taxi&&Math.abs(c.speed)<1.5&&!c.gb[z]&&!!c.glass.geometry.userData.zb[z];
 {let r={x:q.x,z:q.z};if(h2(r,.3,c.pos.y)&&Math.hypot(r.x-q.x,r.z-q.z)>.5)return Nf(c)}P.pos.set(q.x,Mt(q.x,q.z,P.pos.y+1),q.z);P.h=c.h-sg*Math.PI/2;P.sp=0;P.aiming=!1;
 const fin=()=>{P.a.pose==="give"&&(P.a.pose=null);!P.dead&&!P.car&&!c.dead&&!c.gone&&!c.seats[0]&&!d.jail&&!d.over&&ut(P.pos,c.pos)<6&&Nf(c)},reach=()=>{P.a.pose="give";P.a.dir.set(Math.sin(P.h),-.2,Math.cos(P.h))};
 if(lock){P.busy=1.3;P.a.pose="punch";P.a.pp=0;P.pt=.36;s4(.2,()=>{if(c.dead||c.gone)return;_s(c,z,l0(Math.sin(P.h),0,Math.cos(P.h)));c.alT=11;Xe("Araç camı kırma",c.pos,1)});s4(.5,reach);s4(1.15,fin)}
 else{P.busy=.5;reach();s4(.4,fin)}};
EK.jacked=(n,by)=>{n.stg=.9;n.down=Math.random()<.55?1.3:0;n.say(Lt(["Ne yapıyorsun be! Arabam!","İmdat! Arabamı çalıyorlar!","Bırak! Polis! Polis!","Dur, ne olur vurma, al götür!"]))};
EK.crash=(c,y)=>{if(c.T.fly||c.T.sh==="tank"||c.dead)return;if(y>6&&c.wh?.length){let w=Lt(c.wh);w.p.rotation.z=w0(w.p.rotation.z+t0(-.1,.1)*(y/8),-.3,.3);w.p.rotation.y=w0(w.p.rotation.y+t0(-.06,.06),-.2,.2)}
 if(y>8&&c.pm){if(!c.pmOwn){c.pmOwn=1;c.pm.material=c.pm.material.clone()}let m=c.pm.material;m.roughness=Math.min(.95,(m.roughness||.4)+.09);m.color.multiplyScalar(.94);m.metalness!==void 0&&(m.metalness*=.9)}
 if(y>7){let f=c.local(0,c.T.H*.5,c.T.L*.42);Zt.dust&&Zt.dust(f.x,f.y,f.z);Zt.smoke(f.x,f.y,f.z,.4,.5)}
 if(y>13&&c===d.player.car&&!d.cheats.god)d.player.hurt((y-11)*2.2,null)};
// ===== çete: ek mahalle + minibüs takviyesi =====
const THM=["Male_Adult_10","Male_Adult_05","Male_Adult_14","Business_Male_04"];
for(let T of G.TURF.slice()){let c=T.c;if(c.nx<4||c.nz<4)continue;let cand=[[1,1],[c.nx-1,1],[1,c.nz-1],[c.nx-1,c.nz-1]].map(([i,j])=>({i,j,x:c.x+i*tt,z:c.z+j*tt})).filter(o=>Math.hypot(o.x-T.x,o.z-T.z)>tt*1.9&&Math.hypot(o.x+1224,o.z+546)>300);if(!cand.length)continue;
 let o=cand.sort((a,b)=>Math.hypot(b.x-T.x,b.z-T.z)-Math.hypot(a.x-T.x,a.z-T.z))[0],spots=[[6.9,6.9],[-6.9,6.9],[6.9,-6.9],[-6.9,-6.9]].map(([a,b])=>({x:o.x+a,z:o.z+b}));G.TURF.push({c,n:T.n,x:o.x,z:o.z,spots,men:[],cool:0,hot:0,in:0,aim:0,g2:1})}
const van=T=>{let P=d.player,q=bl(P.pos.x,P.pos.z,65,120);if(!q)return;let c=new ui("bus",q[2],q[4]);c.pos.y=q[3];c.paintTo(1842204);c.keep=!0;c.ai="gvan";c.vT=0;c.rp=0;let crew=[];
 for(let k=0;k<4;k++){let m=new Ue(Lt(THM),c.pos.x,c.pos.z,{k:"npc",hp:90,acc:.32,see:45});m.keep=!0;m.name="Sokak serserisi";m.label="serseriyi";m.give(Lt([1,2,2,3]),200);m.a.hold=null;m.enter(c,k);m.tf=T;crew.push(m)}crew[0].st="drive";
 u3(c,P.pos.x,P.pos.z);c.script=(v,dt)=>{let P=d.player,pp=P.car?P.car.pos:P.pos,D=ut(v.pos,pp);v.vT+=dt;if(D<17||v.vT>28||v.dead){v.brk=1;v.thr=0;if(Math.abs(v.speed)<2||v.dead){for(let m of crew){if(m.dead||m.gone)continue;m.car&&m.exit(!0);m.k="gang";m.st="fight";m.foe=P;m.equip(m.wp);T.men.push(m)}v.script=null;v.keep=!1;v.stolen=1;crew[0].say("İşte orada! İndirin şunu!");D<60&&d.note("Çete takviyesi minibüsle geldi!")}}
  else{if((v.rp-=dt)<0){v.rp=2.5;u3(v,pp.x,pp.z)}h3(v,dt,17,{end:1,rush:1})}}};
// ===== tetikçi işleri =====
const HN=[["Tefeci Nazmi","Mahalleyi haraca bağlamış."],["Müteahhit Ferit","Çürük bina dikip parayla kaçmış."],["Kumarbaz Tayfun","Yanlış adamlara borçlanmış."],["Muhbir Sadi","Çok konuşuyor."],["Kaçakçı Rüstem","Malı kendine ayırmış."],["Avukat Kenan","Rakip aileyi savunuyor."],["Barcı Orhan","Haracı kesmiş."],["Sahte doktor Veli","Çok can yakmış."],["Tetikçi Bekir","Bize kurşun sıkmış."],["Hakem Suat","Maçı satmış."]];
let hit=null,hitCd=0;
const hitPay=L=>Math.round((6e3+L*2500)*(1+Math.floor(L/8)*.5));
const hot=()=>{if(!hit||hit.hot)return;hit.hot=1;let P=d.player;for(let g of hit.men){if(g.dead||g.gone)continue;g.car&&(Math.abs(g.car.speed)<4||g.car.dead)&&g.exit(!0);if(g.car)continue;g.k="gang";g.st="fight";g.foe=P;g.task=null;g.anim=null;g.equip(g.wp)}let t=hit.tg;!t.dead&&!t.car&&(t.k="civ",t.task=null,t.anim=null,t.scare(P.pos));hit.men[0]&&!hit.men[0].dead&&hit.men[0].say("Patronu koruyun!")};
const hitStart=()=>{if(hit)return tell("Tetikçi Lütfü","Elindeki işi bitir önce.");if(d.mis||B5()||hs||d.wanted||d.t<hitCd)return tell("Tetikçi Lütfü",d.wanted?"Peşinde polis varken iş vermem.":d.t<hitCd?"Biraz ortalık yatışsın, sonra ara.":"Önce elindeki işi bitir.");
 let P=d.player,L=X.hit,q=bl(P.pos.x,P.pos.z,150,340);if(!q)return tell("Tetikçi Lütfü","Bu civarda iş yok. Şehre in.");
 let[nm,why]=HN[L%HN.length],ty=L%3,pay=hitPay(L),ng=Math.min(4,1+Math.floor(L/3))+(ty===2?1:0),men=[],car=null,tg,gm=()=>{let g=new Ue(Lt(["Business_Male_04","Male_Adult_05","Business_Male_02"]),q[2],q[4],{k:"npc",hp:80+L*4,acc:Math.min(.62,.28+L*.02),see:40});g.give(L>5?2:1,240);g.a.hold=null;g.keep=!0;g.name="Koruma";return g};
 if(ty===1){car=new ui(Lt(["suv","spor","gt","sedan"]),q[2],q[4]);car.ai="traf";car.path=[];x9(car,q[0],1,q[1]);let l=car.path[0],h=car.path[1]||l;car.pos.set(l[0],l[1],l[2]);car.h=Math.atan2(h[0]-l[0],h[2]-l[2]);car.keep=!0;tg=Ml(car,"Business_Male_04");for(let k=0;k<Math.min(3,ng);k++){let g=gm();g.enter(car,k+1);men.push(g)}}
 else{let at=freeAt({x:q[2],z:q[4],y:q[3]},5.5);tg=new Ue("Business_Male_02",at.x,at.z,ty===2?{k:"npc",hp:100}:{k:"civ",hp:100});if(ty===2){tg.anim="m_cell_phone_talk_01";tg.task=s=>{s.sp=0;s.anim&&s.a.play(s.anim)}}
  for(let k=0;k<ng;k++){let g=gm(),a=k/ng*6.28;g.pos.set(at.x+Math.sin(a)*1.7,tg.pos.y,at.z+Math.cos(a)*1.7);g.of=[Math.sin(a)*1.9,Math.cos(a)*1.9];g.task=(s,dt)=>{let q={x:tg.pos.x+s.of[0],z:tg.pos.z+s.of[1]},D=ut(s.pos,q);D>.8?s.move(dt,Math.min(5,1.2+D),ang(s.pos,q)):(s.sp=0,s.h+=w0(Ve(s.h,ang(tg.pos,s.pos)),-dt*4,dt*4))};men.push(g)}}
 tg.keep=!0;tg.name=nm;hit={tg,men,car,pay,t:0,nm,L,hot:0,ty,lim:330,wT:0};
 tell("Tetikçi Lütfü",`Hedef: ${nm}. ${why} ${ty===1?"Arabayla dolaşıyor, ":ty===2?"Bir buluşmada bekliyor, ":"Sokakta yürüyor, "}${ng} koruması var. Ücret ${TL(pay)}.`,6.5);d.title&&d.title("SÖZLEŞME",nm);d.way={x:tg.pos.x,z:tg.pos.z};J0.ui()};
const hitEnd=(win)=>{let h=hit;hit=null;if(!h)return;for(let g of h.men)g.keep=!1;h.tg.keep=!1;h.car&&(h.car.keep=!1);d.way=null;hitCd=d.t+15;
 if(win){let clean=!d.wanted,pay=Math.round(h.pay*(clean?1.25:1));cn(pay);X.hit++;sv();d.title&&d.title("SÖZLEŞME TAMAM",TL(pay)+(clean?" · temiz iş primi":""));J0.ok();s4(2.5,()=>tell("Tetikçi Lütfü",clean?"Tertemiz iş. Paran hesabında.":"İş tamam ama ortalığı ayağa kaldırdın. Paran hesabında."))}
 else win===0&&tell("Tetikçi Lütfü","Hedef kaçtı. Bu işten para yok.")};
const hitTick=dt=>{let h=hit,P=d.player,t=h.tg,tp=t.car?t.car.pos:t.pos;h.t+=dt;if(t.dead)return hitEnd(1);if(d.jail||d.over)return hitEnd();if(t.gone||h.t>h.lim&&dP(t)>90)return hitEnd(0);
 if((h.wT-=dt)<0){h.wT=1.5;let D=ut(tp,P.car?P.car.pos:P.pos);D>28?d.way={x:tp.x,z:tp.z}:d.way=null}
 if(!h.hot){let D=dP(t);if(t.hp<t.mh||h.men.some(g=>g.dead||g.hp<g.mh)||D<13&&P.aiming&&P.wp>0&&!P.car||d.noise&&!d.noise.npc&&ut(d.noise,tp)<28&&(d.noise.r||30)>=20)hot()}
 else for(let g of h.men)!g.dead&&g.car&&(Math.abs(g.car.speed)<4||g.car.dead||g.car.hp<g.car.T.hp*.5)&&(g.exit(!0),g.k="gang",g.st="fight",g.foe=P,g.task=null,g.equip(g.wp))};
// ===== soygunlar =====
const HS=[["kuyumcu","Kuyumcu Soygunu",18e4,"market",5],["doviz","Döviz Bürosu",45e4,"market",6],["muzayede","Müzayede Evi",12e5,"banka",6],["rafineri","Altın Rafinerisi",4e6,"banka",7],["merkez","Merkez Kasası",4e7,"banka",8]];
const CREW=[["Silahşor",[["Acemi Tolga",.04,"Tabancalı, çabuk yorulur"],["Kabadayı Şükrü",.08,"Makineli, dayanıklı"],["Eski komando Yavuz",.13,"Keskin nişancı, çok dayanıklı"]]],["Alarmcı",[["Stajyer Can",.03,"Alarmı 6 sn geciktirir"],["Kablocu Erdem",.07,"Alarmı 22 sn geciktirir"],["Hayalet Zeynep",.12,"Alarmı 50 sn geciktirir"]]],["Şoför",[["Dolmuşçu İsmet",.03,"Kaçış aracı: sedan"],["Ralli Kaan",.07,"Kaçış aracı: spor"],["Şimşek Leyla",.11,"Kaçış aracı: süper spor"]]]];
let hs=null;
const hsClean=()=>{let h=hs;hs=null;if(!h)return;for(let c of h.cases||[])N0.remove(c.g);h.ally&&!h.ally.gone&&(h.ally.keep=!1,h.ally.task=(s,dt)=>{s.aiming=!1;s.a.pose=null;s.move(dt,2.8,ang(d.player.pos,s.pos));(s.lt=(s.lt||0)+dt)>10&&s.remove()});h.car&&(h.car.keep=!1);d.way=null;EK.pbar(null)};
const allyT=(s,dt)=>{let P=d.player;if(s.dead)return;if(P.car){if(!s.car){if(ut(s.pos,P.car.pos)<5.5&&P.car.q?.seat){for(let k=1;k<4;k++)if(!P.car.seats[k]){s.aiming=!1;s.a.pose=null;s.enter(P.car,k);break}}else s.move(dt,6,ang(s.pos,P.car.pos))}return}
 if(s.car)s.exit(!0);let D=ut(s.pos,P.pos),foe=null;if((s.ft=(s.ft||0)-dt)<0){s.ft=.4;s.foe=null;if(d.wanted){let bd=42;for(let o of d.peds){if(o.dead||o.gone||o.k!=="cop"&&o.k!=="guard")continue;let op=o.car?o.car.pos:o.pos,dd=ut(op,s.pos);dd<bd&&Gi(s.eye(),o.car?l0(op.x,op.y+1.2,op.z):o.eye())&&(bd=dd,s.foe=o)}}}foe=s.foe;
 if(foe&&!foe.dead&&D<30){let fp=foe.car?l0(foe.car.pos.x,foe.car.pos.y+1.1,foe.car.pos.z):foe.eye();s.aiming=!0;s.a.pose=s.W.two?"aim2":"aim";s.a.dir.copy(fp).sub(s.eye()).normalize();s.h+=w0(Ve(s.h,Math.atan2(s.a.dir.x,s.a.dir.z)),-dt*9,dt*9);s.sp=0;s.bt=(s.bt??.4)-dt;if(s.bt<0){let l=(1-s.acc)*.07;s.fire(s.a.dir.clone().add(l0(t0(-l,l),t0(-l,l)*.6,t0(-l,l))).normalize(),s.eye());s.bn=(s.bn||0)+1;s.bt=s.bn%4?s.W.rate*1.3:t0(.5,1.1)}}
 else{s.aiming=!1;s.a.pose=null;D>3.6?s.move(dt,D>9?6.2:3.3,ang(s.pos,P.pos)+(s.bk||0)):s.sp=0;s.ck=(s.ck||0)+dt;if(s.ck>.7){s.bk=D>3.6&&Math.hypot(s.pos.x-(s.ox||0),s.pos.z-(s.oz||0))<.6?Lt([1.2,-1.2]):0;s.ck=0;s.ox=s.pos.x;s.oz=s.pos.z}if(D>70){let q=freeAt(P.pos,3);s.pos.set(q.x,Mt(q.x,q.z,P.pos.y+1),q.z)}}};
const hsGo=(H,cr)=>{let P=d.player,c=_i(P.pos.x,P.pos.z,500),list=(hi[H[3]]||[]).filter(b=>b.door),b=list.filter(x=>x.c===c).sort((a,z)=>ut(z.door,P.pos)-ut(a.door,P.pos))[0]||list.slice().sort((a,z)=>ut(a.door,P.pos)-ut(z.door,P.pos))[0];if(!b)return tell("Planlamacı Cevdet","Bu şehirde uygun hedef yok.");
 let cut=cr.reduce((s,k,i)=>s+CREW[i][1][k][1],0);hs={H,cr,b,cut,ph:0,take:0,n:0,al:-1,t:0};d.way={x:b.door.x,z:b.door.z};d.title&&d.title(H[1].toUpperCase(),"Hedefe git");
 tell("Planlamacı Cevdet",`Ekip hazır, payları %${Math.round(cut*100)}. Hedef haritada. Maskeni tak, içeri gir, vitrinleri boşalt.`,6)};
const hsCrew=(H,i,cr)=>{if(i>=CREW.length)return hsGo(H,cr);let[role,opts]=CREW[i];EK.pop(`Ekip: ${role}`,`${H[1]} · tahmini ${TL(H[2])}`,opts.map((o,k)=>[`${o[0]} · %${Math.round(o[1]*100)} pay`,o[2],()=>hsCrew(H,i+1,[...cr,k])]))};
const hsMenu=()=>{if(hs)return tell("Planlamacı Cevdet","Önce elindeki işi bitir.");if(d.mis||B5()||hit||d.wanted)return tell("Planlamacı Cevdet",d.wanted?"Polis peşindeyken plan yapılmaz.":"Önce elindeki işi bitir.");
 EK.pop("Planlamacı Cevdet","Ekipli soygunlar — sırayla açılır",HS.map((H,i)=>{let open=i===0||X.hs[HS[i-1][0]]!==void 0,today=X.hs[H[0]]===d.day;return[`${open?"":"🔒 "}${H[1]} · ${TL(H[2])}`,!open?`Önce: ${HS[i-1][1]}`:today?"Bugün yapıldı — yarın tekrar":X.hs[H[0]]!==void 0?"Tekrar yapılabilir":"Yeni hedef",()=>{if(!open)return tell("Planlamacı Cevdet","Ona daha hazır değilsin.");if(today)return tell("Planlamacı Cevdet","Orası bugün çok kızışık. Yarın gel.");hsCrew(H,0,[])}]}))};
const mkCases=h=>{let b=h.b,A=b.hw-1,m=b.hd,N=h.H[4],r=r2(b.seed+h.H[2]),out=[],gm=new ht,gl=new ht;gm.box(-.36,0,-.3,.36,.92,.3,[.16,.13,.1],1,!0);for(let k=0;k<5;k++)gm.box(-.26+k*.11,.92,-.08+(k%2)*.1,-.2+k*.11,.99,-.02+(k%2)*.1,k%2?[1,.82,.25]:[.85,.95,1]);gl.box(-.36,.92,-.3,.36,1.28,.3,[.75,.9,1],1,!1);
 let G1=gm.geo(),G2=gl.geo(),M1=st({vertexColors:!0,roughness:.5,metalness:.3}),M2=st({color:11134207,transparent:!0,opacity:.32,roughness:.05});
 for(let k=0;k<70&&out.length<N;k++){let lx=(r()*2-1)*A,lz=-m+1.6+r()*(2*m-4.2),[x,z]=vs(b,lx,lz);if(out.some(o=>Math.hypot(o.x-x,o.z-z)<1.5)||h2({x,z},.45,b.y+.05,1.2)||Math.hypot(x-b.door.x,z-b.door.z)<2.4)continue;let g=new ie,gg=new L0(G2,M2);g.add(new L0(G1,M1),gg);g.position.set(x,b.y+.02,z);g.rotation.y=b.rot||0;N0.add(g);out.push({x,z,g,gg,done:0})}return out};
const hsTick=dt=>{let h=hs,P=d.player,b=h.b;h.t+=dt;if(d.jail||d.over){d.note(`${h.H[1]} başarısız: ganimet kaybedildi`);return hsClean()}
 if(h.ph===0){if(ut(P.pos,b.door)<14&&!P.car){h.ph=1;d.way=null;let cb=curb(b.door);if(cb){let c=new ui(["sedan","spor","gt"][h.cr[2]],cb.x,cb.z,cb.h);c.own=1;c.keep=!0;c.stolen=1;h.car=c}
   let q=freeAt(P.pos,2.5),lv=h.cr[0],a=new Ue(["Male_Adult_10","Male_Adult_05","Business_Male_04"][lv],q.x,q.z,{k:"npc",hp:[130,210,340][lv],acc:[.32,.5,.72][lv],see:50});a.keep=!0;a.name=CREW[0][1][lv][0];a.give(lv?2:1,600);a.task=allyT;h.ally=a;a.say("Hazırım. Arkandayım.");d.note("Kaçış aracı kapının önünde. İçeri gir ve vitrinleri kır")}}
 else if(h.ph===1){let n=P.car?null:an(P.pos),inn=n&&n.b===b;if(inn&&!h.cases){h.cases=mkCases(h);h.sh=h.H[2]/Math.max(1,h.cases.length)}
  if(h.al>0){h.al-=dt;EK.pbar("Alarm devre dışı",h.al/h.al0);if(h.al<=0){h.al=0;EK.pbar(null);d3(b);d.wanted<3&&zn(3,P.pos)}}
  if(inn&&h.cases){let c=h.cases.find(o=>!o.done&&Math.hypot(o.x-P.pos.x,o.z-P.pos.z)<1.5);if(c&&!(P.busy>0))d.ctx=["Vitrini kır",()=>{P.busy=.75;P.h=ang(P.pos,c);P.a.pose="punch";P.a.pp=0;P.pt=.36;s4(.22,()=>{if(c.done||!hs)return;c.done=1;c.gg.visible=!1;J0.glass(P.pos);Zt.spark(c.x,b.y+1.1,c.z,10);let v=Math.round(h.sh*t0(.85,1.15));h.take+=v;h.n++;d.note(`+${TL(v)} · toplam ${TL(h.take)}`);d.noise={x:c.x,z:c.z,t:.6,r:9};if(h.al<0){h.al=h.al0=[6,22,50][h.cr[1]];d.note(`Alarm ${h.al0} sn sonra çalacak`)}})}]}
  if(!inn&&h.take>0&&ut(P.pos,b.door)>7){h.ph=2;EK.pbar(null);h.al>0&&(d3(b),d.wanted<2&&zn(2,P.pos));let q=bl(b.door.x,b.door.z,420,760)||bl(b.door.x,b.door.z,200,420);h.drop=q?{x:q[2],z:q[4]}:{x:b.door.x+300,z:b.door.z};d.way={...h.drop};d.title&&d.title("KAÇ",`Ganimet ${TL(h.take)} · izini kaybettir, teslim noktasına git`)}}
 else{let pp=P.car?P.car.pos:P.pos,D=ut(pp,h.drop);if((h.wT=(h.wT||0)-dt)<0){h.wT=2;D>20&&(d.way={...h.drop})}
  if(D<13){if(d.wanted){(h.nT=(h.nT||0)-dt)<0&&(h.nT=6,d.note("Önce polisi atlat"))}else{let net=Math.round(h.take*(1-h.cut));cn(net);X.hs[h.H[0]]=d.day;X.hsN++;sv();d.title&&d.title("SOYGUN TAMAM",`${TL(net)} sana kaldı · ekip payı ${TL(h.take-net)}`);J0.ok();hsClean()}}}};
// ===== mülk =====
const BIZ=[["taksi","Taksi durağı",25e4,4e3],["galeri","Oto galeri",9e5,16e3],["kulup","Gece kulübü",3e6,6e4],["otel","Sahil oteli",12e6,28e4],["holding","Holding hissesi",6e7,16e5]];
let HM=null;const homes=()=>HM||(HM=ft.map((c,i)=>{let h=(c.list||[]).find(b=>b.type==="ev_"&&b.door);return h?{id:"h"+i,n:c.n.split(" —")[0]+(i===1?" (Anadolu)":""),b:h,p:2e5+i*15e4}:null}).filter(Boolean));
const buy=(p,fn,who="Emlakçı Sevim")=>{if(d.money<p)return tell(who,`Bunun için ${TL(p)} lazım. Paran yetmiyor.`);cn(-p);fn();sv();J0.ok();tell(who,"Hayırlı olsun! Tapu işlemleri tamam.")};
const estate=()=>EK.pop("Emlakçı Sevim","Ev, garaj ve işletme",[["Evler","Sahip olduğun eve telefonla ışınlanıp dinlenebilirsin",()=>EK.pop("Evler","",homes().map(h=>[`${h.n} dairesi · ${X.own[h.id]?"SENİN":TL(h.p)}`,X.own[h.id]?"Mülklerim menüsünden gidebilirsin":"Satın al",()=>{X.own[h.id]?tell("Emlakçı Sevim","O daire zaten senin."):buy(h.p,()=>{X.own[h.id]=1})}]))],
 [`Garaj · ${X.garOwn?"SENİN":TL(12e4)}`,"5 araç saklar, telefonla getirtirsin",()=>{X.garOwn?tell("Emlakçı Sevim","Garajın zaten var."):buy(12e4,()=>{X.garOwn=1})}],
 ["İşletmeler","Her gün gelir getirir",()=>EK.pop("İşletmeler","",BIZ.map(z=>[`${z[1]} · ${X.biz[z[0]]?"SENİN":TL(z[2])}`,`Günlük gelir ${TL(z[3])}`,()=>{X.biz[z[0]]?tell("Emlakçı Sevim","Orası zaten senin."):buy(z[2],()=>{X.biz[z[0]]=1})}]))]]);
const mine=()=>{let P=d.player,rows=homes().filter(h=>X.own[h.id]).map(h=>[`Evime git: ${h.n}`,"Dinlen, iyileş (aranırken olmaz)",()=>{if(d.wanted||d.mis||hit||hs||B5())return d.note("Şu an eve gidemezsin");EK.fade(1);setTimeout(()=>{P.car&&P.exit(!0);let o=[[0,1],[1,0],[0,-1],[-1,0]][h.b.f],x=h.b.door.x+o[0]*3,z=h.b.door.z+o[1]*3;P.pos.set(x,Mt(x,z),z);P.vy=0;P.hp=P.mh;let m=d.mate;m&&!m.dead&&(m.car&&m.exit(!0),m.pos.set(x+1.3,Mt(x+1.3,z+.5),z+.5),m.hp=m.mh);d.time=(d.time+2)%24;EK.fade(0);d.note("Evinde dinlendin")},700)}]);
 if(X.garOwn){let c=P.car;rows.push(["Garaj: bu aracı sakla",c&&P.seat===0&&!c.T.fly&&c.T.sh!=="tank"&&c.type!=="polis"?`${c.T.n} (${X.gar.length}/5)`:"Sürdüğün aracı garaja gönderir",()=>{let c=P.car;if(!c||P.seat!==0||c.T.fly||c.T.sh==="tank"||c.type==="polis")return d.note("Bunun için saklanabilir bir aracın sürücü koltuğunda olmalısın");if(X.gar.length>=5)return d.note("Garaj dolu");X.gar.push({t:c.type,c:c.col});sv();for(let s of c.seats)s&&s.exit(!0);c.keep=!1;c.remove();d.note(`${c.T.n} garaja gönderildi`)}]);
  X.gar.forEach((g,i)=>rows.push([`Garajdan getir: ${Df[g.t]?.n||g.t}`,"Yakınına bırakılır",()=>{let cb=curb(P.pos);if(!cb||P.car)return d.note("Araç buraya getirilemiyor");let c=new ui(g.t,cb.x,cb.z,cb.h,g.c);c.own=1;c.stolen=1;X.gar.splice(i,1);sv();d.note(`${c.T.n} yola bırakıldı`)}]))}
 let inc=BIZ.filter(z=>X.biz[z[0]]).reduce((s,z)=>s+z[3],0);EK.pop("Mülklerim",inc?`Günlük işletme geliri ${TL(inc)}`:"Emlakçıdan ev, garaj, işletme alabilirsin",rows.length?rows:[["Henüz mülkün yok","Emlakçı Sevim'i ara",estate]])};
EK.telX=()=>[["Tetikçi Lütfü",hit?`Sürüyor: ${hit.nm}`:`${X.hit} iş bitti · sıradaki ${TL(hitPay(X.hit))}`,hitStart],["Planlamacı Cevdet",hs?`Sürüyor: ${hs.H[1]}`:`Ekipli soygunlar · ${X.hsN} tamam`,hsMenu],["Emlakçı Sevim","Ev, garaj, işletme satın al",estate],["Mülklerim","Evine git, garaj, gelir",mine]];
// ===== harita + döngü =====
const B5=EK.busy;EK.busy=()=>B5()||!!hit||!!hs;
const M5=EK.mm;EK.mm=(s,r)=>{M5(s,r);if(hit&&!hit.tg.dead){let t=hit.tg;s(t.car?t.car.pos:t.pos,r("#ff3b30",7),1)}if(hs){hs.ph<2?s(hs.b.door,r("#ffd23c",7),1):s(hs.drop,r("#3ddc84",7),1)}};
const G5=EK.big;EK.big=$=>{G5($);if(hit&&!hit.tg.dead){let t=hit.tg;$(t.car?t.car.pos:t.pos,"#ff3b30",8)}if(hs)hs.ph<2?$(hs.b.door,"#ffd23c",8):$(hs.drop,"#3ddc84",8)};
const T7=EK.tick;EK.tick=dt=>{T7(dt);if(!d.on||!d.player)return;
 for(let c of d.cars)if(c.alT>0){c.alT-=dt;if((c.alB=(c.alB||0)-dt)<0){c.alB=.45;dP(c)<70&&J0.horn(c.pos)}}
 if(!d.jail)for(let T of G.TURF){if(T.hot){if(!T.van&&ut(T,d.player.pos)<150&&(T.vt=(T.vt||0)+dt)>7){T.van=1;van(T)}}else{T.van=0;T.vt=0}}
 hit&&hitTick(dt);hs&&hsTick(dt);
 if(X.day!==d.day){let inc=X.day?BIZ.filter(z=>X.biz[z[0]]).reduce((s,z)=>s+z[3],0)*Math.min(3,Math.max(1,d.day-X.day)):0;X.day=d.day;sv();inc&&(cn(inc),d.note(`İşletme geliri: ${TL(inc)}`))}};
EK._x={get X(){return X},set cd(v){hitCd=v},get hit(){return hit},get hs(){return hs},hitStart,hsGo,van,HS,hot};
})();
