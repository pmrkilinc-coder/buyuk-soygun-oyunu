// ek34.js — takım elbise giyince Kerem ve Baran kendi yüzünü korur (kendi başı + takım elbiseli gövde), renkleri korumalardan ayrı
(()=>{
const wt=(g,v,S)=>{let w=0,I=g.attributes.skinIndex,W=g.attributes.skinWeight;for(let k=0;k<4;k++)S[I.array[v*4+k]]&&(w+=W.array[v*4+k]/255);return w};
const HD=Ms.bones.map((b,i)=>{for(let j=i;j>=0;j=Ms.parents[j])if(j===Ze.Head)return 1;return 0}),NK=HD.map((v,i)=>v||i===Ze.Neck?1:0);
const bp=(A,i)=>new _0().copy(A.inv[i]).invert().elements;
const kur=(ad,bas,gov,kod,o={})=>{let A=Sf(bas),B=Sf(gov),ga=A.lod[0],gb=B.lod[0],na=ga.attributes.position.count,nb=gb.attributes.position.count,ea=bp(A,Ze.Head),eb=bp(B,Ze.Head),d_=[12,13,14].map((k,i)=>eb[k]-ea[k]+(o.d?.[i]||0)),at={};
 for(let k in gb.attributes){let a=ga.attributes[k],b=gb.attributes[k],n=b.itemSize,r=new b.array.constructor((na+nb)*n);r.set(b.array);r.set(a.array,nb*n);if(k==="position")for(let v=0;v<na;v++){let k=1-.1*(1-wt(ga,v,HD));for(let c=0;c<3;c++){let q=(nb+v)*3+c;c!==2&&(r[q]=ea[12+c]+(r[q]-ea[12+c])*k);r[q]+=d_[c]}}at[k]=new et(r,n,b.normalized)}
 let hy=eb[14],pb=gb.attributes.position.array,on=(()=>{let m=0;for(let v=0;v<nb;v++)if(wt(gb,v,HD)>.9){let q=pb[v*3+1]-eb[13];Math.abs(q)>Math.abs(m)&&(m=q)}return Math.sign(m)})();
 {let r=at.position.array;for(let v=0;v<nb;v++){let w=wt(gb,v,HD);if(w>.3)for(let c=0;c<2;c++)r[v*3+c]=eb[12+c]+(r[v*3+c]-eb[12+c])*(1-.07*w)}}
 let lod=B.lod.map((L,i)=>{let ix=[],b=L.index.array,a=A.lod[i].index.array,g=new X0;
  for(let t=0;t<b.length;t+=3)((wt(gb,b[t],HD)+wt(gb,b[t+1],HD)+wt(gb,b[t+2],HD))/3<(o.gk??.5)||[0,1,2].every(j=>{let v=b[t+j]*3;return pb[v+2]<hy+.07&&(pb[v+1]-eb[13])*on<.075}))&&ix.push(b[t],b[t+1],b[t+2]);let n=ix.length;
  for(let t=0;t<a.length;t+=3){let h=(wt(ga,a[t],HD)+wt(ga,a[t+1],HD)+wt(ga,a[t+2],HD))/3,P=ga.attributes.position.array,y=Math.min(P[a[t]*3+2],P[a[t+1]*3+2],P[a[t+2]*3+2]);(h>=.5||y>ea[14]-.05&&(wt(ga,a[t],NK)+wt(ga,a[t+1],NK)+wt(ga,a[t+2],NK))/3>.5)&&ix.push(a[t]+nb,a[t+1]+nb,a[t+2]+nb)}
  for(let k in at)g.setAttribute(k,at[k]);g.setIndex(new et(nb+na>65535?new Uint32Array(ix):new Uint16Array(ix),1));g.addGroup(0,n,0);g.addGroup(n,ix.length-n,1);g.boundingSphere=new Ae(l0(0,1,0),1.4);return g});
 let m=st({map:B.mat.map,normalMap:B.mat.normalMap,roughness:.72,alphaTest:.45,side:ge,envMapIntensity:.85}),f=B.mat.onBeforeCompile;
 m.onBeforeCompile=(h,r)=>{f.call(m,h,r);h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>\n{vec3 q=diffuseColor.rgb;float l=dot(q,vec3(.3,.59,.11)),s=1.-smoothstep(.0,.05,q.r-q.b);s*=1.-smoothstep(.10,.22,l);"+kod+"}")};m.customProgramCacheKey=()=>ad;
 ol[ad]={lod,mat:[m,A.mat],inv:B.inv,rest:B.rest}};
kur("Business_Kerem","Male_Adult_07","Business_Male_02","diffuseColor.rgb=mix(q,vec3(l*.55),s);");
kur("Business_Baran","Male_Adult_08","Business_Male_02","diffuseColor.rgb=mix(q,l*vec3(3.1,3.,2.9)+.012,s);");
// ---------- sonsuz deniz ----------
const T0=EK.tick,AD=350;EK.tick=dt=>{T0(dt);let m=Ya.m;if(!m)return;let x=Math.round(vt.position.x/AD)*AD,z=Math.round(vt.position.z/AD)*AD;if(x!==m.position.x||z!==m.position.z){m.position.x=x;m.position.z=z;m.updateMatrixWorld();let f=v=>(v/7e3*620)%1000;Ya.O.value=[f(x),f(-z)]}};
})();
