// Tara interactive 3D player: the same rig that rendered the videos, live in the page.
// Pause, slow down, scrub, and drag to turn the camera. Exposes window.P3D.mount(el, id).
import * as THREE from '../vendor/three.module.min.js';
import ex1 from './exercises.js';
import ex2 from './exercises2.js';
import ex3 from './exercises3.js';
import ex4 from './exercises4.js';
const EXS = {}; [ex1, ex2, ex3, ex4].forEach(f => f(EXS));

let scene, key, G;
function makeScene() {
  scene = new THREE.Scene();
  { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#1d2533'); gr.addColorStop(.62, '#12161d'); gr.addColorStop(1, '#0b0d11'); g.fillStyle = gr; g.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t; }
  scene.add(new THREE.HemisphereLight(0xdfe6f2, 0x1a1e26, 1.0));
  key = new THREE.DirectionalLight(0xfff3e4, 2.4); key.position.set(3, 6, 4.5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: .5, far: 25 }); key.shadow.radius = 4; key.shadow.bias = -0.0005; scene.add(key); scene.add(key.target);
  const rim = new THREE.DirectionalLight(0xff7a45, 1.1); rim.position.set(-3, 2.5, -4); scene.add(rim);
  const fill = new THREE.DirectionalLight(0x9bbcff, 0.45); fill.position.set(-4, 1.5, 3); scene.add(fill);
  G = new THREE.Group(); scene.add(G);
}
makeScene();
const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 60);
function clearG() { scene.remove(G); G.traverse(m => { if (m.isMesh && m.geometry && m.geometry.userData.tmp) m.geometry.dispose(); }); G = new THREE.Group(); scene.add(G); }
const M=(c,r=.5,m=0,e=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,emissive:e});
const BODY=M(0xf4f1eb,.45),BODYF=M(0xd9d4cb,.55),JOINT=M(0xe3ddd2,.4),DARKM=M(0x1b1f26,.6),FAR=M(0xa9a397,.55),FARJ=M(0x948e83,.5),SHIRT=M(0x3c4656,.55),SHORTS=M(0x2a303a,.6),SHOE=M(0xff7a45,.45,.1,0x2a0d03),SHOEF=M(0xb85a33,.5);
const METAL=M(0xb7bec8,.28,.85),RUBBER=M(0x24282f,.75,.1),ACC=M(0xff7a45,.4,.2,0x3a1407),PADM=M(0x2d333d,.8),PADT=M(0x3e4655,.6),WALLM=M(0x232833,.95),FLOORM=M(0x161b23,.92);
const HOT=new THREE.Color(0xff6a2c);
const SPH=new THREE.SphereGeometry(1,28,18),CYL=new THREE.CylinderGeometry(1,1,1,20),BOX=new THREE.BoxGeometry(1,1,1),TOR=new THREE.TorusGeometry(1,.07,10,40);
const capCache={};
function capGeo(r,L){const k=r.toFixed(3)+'_'+L.toFixed(2);return capCache[k]||(capCache[k]=new THREE.CapsuleGeometry(r,Math.max(.001,L),6,16))}
const Yv=new THREE.Vector3(0,1,0);

const v=(x,y,z)=>new THREE.Vector3(x,y,z);
const add=(m,shadow=true)=>{m.castShadow=shadow;m.receiveShadow=true;G.add(m);return m};
function cap(a,b,r,mat){const d=b.clone().sub(a);const L=d.length();const m=new THREE.Mesh(capGeo(r,Math.max(L,.001)),mat);m.position.copy(a).addScaledVector(d,.5);if(L>1e-6)m.quaternion.setFromUnitVectors(Yv,d.normalize());return add(m)}
function cyl(a,b,r,mat){const d=b.clone().sub(a);const L=d.length();const m=new THREE.Mesh(CYL,mat);m.scale.set(r,L,r);m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(Yv,d.normalize());return add(m)}
function sph(p,r,mat){const m=new THREE.Mesh(SPH,mat);m.scale.setScalar(r);m.position.copy(p);return add(m)}
function box(c,s,mat,nofit){const m=new THREE.Mesh(BOX,mat);m.scale.copy(s);m.position.copy(c);if(nofit)m.userData.nofit=1;return add(m)}

/* ---------- body model (meters) ---------- */
const B={trunk:.50,neck:.08,headR:.105,shHalf:.19,hipHalf:.09,ua:.30,fa:.27,hand:.07,th:.44,sh:.43,ankleH:.07,heel:.05,toe:.17};
const D2R=Math.PI/180;
function trunkFrame(pitch,roll=0,yaw=0){
  const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(roll*D2R,yaw*D2R,-pitch*D2R,'YXZ'));
  return {up:v(0,1,0).applyQuaternion(q),fwd:v(1,0,0).applyQuaternion(q),left:v(0,0,1).applyQuaternion(q)};
}
function ik(A,T,l1,l2,pole){
  const d0=T.clone().sub(A);let d=d0.length();const dir=d0.clone().normalize();
  d=Math.min(Math.max(d,Math.abs(l1-l2)+1e-4),l1+l2-1e-4);
  const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a));
  const p=pole.clone().addScaledVector(dir,-pole.dot(dir));if(p.lengthSq()<1e-9)p.set(0,1,0);p.normalize();
  const mid=A.clone().addScaledVector(dir,a).addScaledVector(p,h);
  const end=mid.clone().add(T.clone().sub(mid).normalize().multiplyScalar(l2));
  return [mid,end];
}
/* direction from anatomical angles in trunk frame: flex rotates from -up toward fwd, abd rotates out toward side */
function limbDir(F,flex,abd,side){
  const f=flex*D2R,a=abd*D2R;
  const d=F.up.clone().multiplyScalar(-Math.cos(f)).addScaledVector(F.fwd,Math.sin(f));
  return d.multiplyScalar(Math.cos(a)).addScaledVector(F.left,side*Math.sin(a)).normalize();
}
function solve(P){
  const F=trunkFrame(P.pitch,P.roll||0,P.yaw||0);
  const pel=v(...P.pelvis);
  const neck=pel.clone().addScaledVector(F.up,B.trunk);
  const prot=P.protract||0;
  const shC=neck.clone().addScaledVector(F.up,-.03-(P.dep||0)).addScaledVector(F.fwd,prot);
  const headDir=F.up.clone().multiplyScalar(Math.cos((P.head||0)*D2R)).addScaledVector(F.fwd,Math.sin((P.head||0)*D2R));
  const head=neck.clone().addScaledVector(F.up,B.neck).addScaledVector(headDir,B.headR*1.05);
  if(P.lock>0.001&&!P._locked){
    const reach=B.ua+B.fa+B.hand-0.0006;let sum=0;const gc=v(0,0,0);
    for(const s of [1,-1]){const arm=P.arm?.[s>0?'L':'R']||P.arm;const g=v(...arm.t);if(arm.zmirror)g.z*=s;const shj=shC.clone().addScaledVector(F.left,s*B.shHalf);sum+=g.distanceTo(shj);gc.add(g)}
    gc.multiplyScalar(.5);const delta=sum/2-reach;const dir=gc.clone().sub(shC).normalize();
    const np=pel.clone().addScaledVector(dir,delta*Math.min(1,P.lock));return solve({...P,pelvis:[np.x,np.y,np.z],_locked:1});
  }
  const o={F,pel,neck,shC,head,headDir};
  for(const s of [1,-1]){
    const k=s>0?'L':'R';
    const sh=shC.clone().addScaledVector(F.left,s*B.shHalf);
    const hp=pel.clone().addScaledVector(F.left,s*B.hipHalf);
    const arm=P.arm?.[k]||P.arm;
    let el,wr,grip;
    if(arm.at==='backbar'){arm.t=[0,0,0];}
    if(arm.t){grip=arm.at==='backbar'?shC.clone().addScaledVector(F.fwd,-.07).addScaledVector(F.up,-.04).add(v(0,0,s*arm.w)):v(...arm.t);if(arm.zmirror&&arm.at!=='backbar')grip.z*=s;const pole=v(...arm.pole);pole.z*=s;
      const wrT=grip.clone().addScaledVector(v(...(arm.hdir||[0,0,0])),-B.hand);
      [el,wr]=ik(sh,arm.hdir?wrT:grip,B.ua,B.fa+(arm.hdir?0:B.hand),pole);if(!arm.hdir){const dd=wr.clone().sub(el).normalize();wr=el.clone().addScaledVector(dd,B.fa);}
    }else{const d1=limbDir(F,arm.flex,arm.abd||0,s);el=sh.clone().addScaledVector(d1,B.ua);
      const d2=d1.clone().applyAxisAngle(F.left,(arm.elbow||0)*D2R);
      wr=el.clone().addScaledVector(d2,B.fa);}
    const hand=grip||wr.clone().addScaledVector(wr.clone().sub(el).normalize(),B.hand*.6);
    const leg=P.leg?.[k]||P.leg;
    let kn,an;
    if(leg.t){const t=v(...leg.t);if(leg.zmirror)t.z*=s;if(leg.rel)t.add(v(pel.x,pel.y,0));const pole=v(...leg.pole);pole.z*=s;[kn,an]=ik(hp,t,B.th,B.sh,pole)}
    else{const d1=limbDir(F,leg.flex,leg.abd||0,s);kn=hp.clone().addScaledVector(d1,B.th);const d2=d1.clone().applyAxisAngle(F.left,-(leg.knee||0)*D2R);an=kn.clone().addScaledVector(d2,B.sh)}
    const shin=an.clone().sub(kn).normalize();
    let toeDir;
    if(leg.toe){toeDir=v(...leg.toe);if(leg.zmirror)toeDir.z*=s;toeDir.normalize()}
    else{toeDir=shin.clone().applyAxisAngle(F.left,(90-(leg.plantar||0))*D2R).normalize()}
    const sole=new THREE.Vector3().crossVectors(toeDir,F.left).normalize();
    const heel=an.clone().addScaledVector(toeDir,-B.heel).addScaledVector(leg.t?v(0,-1,0):shin,B.ankleH);
    const toe=an.clone().addScaledVector(toeDir,B.toe).addScaledVector(leg.t?v(0,-1,0):shin,B.ankleH*.9);
    o[k]={sh,hp,el,wr,hand,kn,an,heel,toe};
  }
  return o;
}
/* ---------- joint angle report (for validation) ---------- */
const ang=(a,b,c)=>{const x=a.clone().sub(b).normalize(),y=c.clone().sub(b).normalize();return Math.acos(Math.max(-1,Math.min(1,x.dot(y))))/D2R};
function report(o){
  const r={};
  for(const k of ['L','R']){const s=o[k];
    r[k]={knee:180-ang(s.hp,s.kn,s.an),hip:180-ang(o.neck,s.hp,s.kn),elbow:180-ang(s.sh,s.el,s.wr),
      shoulderFlex:ang(o.pel.clone().sub(o.neck).add(s.sh),s.sh,s.el),
      shinFromVertical:ang(s.kn,s.an,s.an.clone().add(v(0,1,0))),handY:s.hand.y,heelY:s.heel.y,toeY:s.toe.y,elbowY:s.el.y,shY:s.sh.y}}
  r.trunkFromVertical=ang(o.neck,o.pel,o.pel.clone().add(v(0,1,0)));
  r.headY=o.head.y;
  return r;
}
/* ---------- draw ---------- */
function drawBody(o,hot){
  const tint=(base,k)=>{const h=hot[k]||0;if(!h)return base;const m=base.clone();m.emissive=HOT.clone();m.emissiveIntensity=h*0.85;m.color=base.color.clone().lerp(new THREE.Color(0xff8a55),h*.6);return m};
  /* far side first (R = -Z, away from camera), then near side */
  for(const k of ['R','L']){const s=o[k];const near=k==='L';const L=near?BODY:FAR,J=near?JOINT:FARJ;
    cap(s.hp,s.kn,.058,tint(L,'thigh'));cap(s.kn,s.an,.048,tint(L,'shank'));
    sph(s.kn,.056,J);sph(s.an,.044,J);cap(s.heel,s.toe,.036,near?SHOE:SHOEF);
    cap(s.sh,s.el,.046,tint(L,'upperarm'));cap(s.el,s.wr,.039,tint(L,'forearm'));sph(s.el,.046,J);sph(s.hand,.044,J);sph(s.sh,.056,tint(SHIRT,'shoulder'));}
  cap(o.pel,o.neck,.1,tint(SHIRT,'torso'));
  cap(o.L.sh,o.R.sh,.047,tint(SHIRT,'shoulder'));cap(o.L.hp,o.R.hp,.062,tint(SHORTS,'hips'));
  sph(o.pel,.085,tint(SHORTS,'hips'));
  cap(o.neck,o.head.clone().addScaledVector(o.headDir,-B.headR*.8),.035,BODY);
  sph(o.head,B.headR,BODY);
  sph(o.head.clone().addScaledVector(o.F.fwd,B.headR*.92).addScaledVector(o.headDir,-.01),.024,ACC);
}
function drawProps(ex,o,P){
  for(const pr of ex.props){
    if(pr.floor!==undefined){const m=new THREE.Mesh(FLOORG,FLOORM);m.rotation.x=-Math.PI/2;m.position.y=pr.floor-.002;m.receiveShadow=true;G.add(m);
      const r=new THREE.Mesh(RINGG,ACC);r.rotation.x=-Math.PI/2;r.position.set(pr.cx||0,pr.floor,0);G.add(r);}
    if(pr.pullbar){const [x,y]=pr.pullbar;cyl(v(x,y,-.8),v(x,y,.8),.016,METAL);for(const z of [-.8,.8]){const m=cyl(v(x,y,z),v(x,0,z),.035,RUBBER);m.userData.nofit=1}}
    if(pr.barbell){const c=pr.barbell==='hip'?o.pel.clone().addScaledVector(o.F.fwd,.13):pr.barbell==='hands'?o.L.hand.clone().add(o.R.hand).multiplyScalar(.5):(pr.barbell==='back'?o.shC.clone().addScaledVector(o.F.fwd,-.07).addScaledVector(o.F.up,-.04):v(...pr.barbell));
      cyl(c.clone().add(v(0,0,-1.1)),c.clone().add(v(0,0,1.1)),.014,METAL);
      for(const s of [-1,1]){for(let i=0;i<2;i++){const m=new THREE.Mesh(CYL,RUBBER);const r=.225-i*.035;m.scale.set(r,.048,r);m.rotation.x=Math.PI/2;m.position.copy(c).add(v(0,0,s*(.66+i*.052)));add(m);const rr=new THREE.Mesh(TOR,ACC);rr.scale.set(r-.012,r-.012,.3);rr.position.copy(m.position).add(v(0,0,s*.025));G.add(rr)}
        cyl(c.clone().add(v(0,0,s*.6)),c.clone().add(v(0,0,s*.63)),.028,METAL)}}
    if(pr.bench){const [x1,x2,y]=pr.bench;box(v((x1+x2)/2,y-.04,0),v(x2-x1,.08,.3),PADT);box(v((x1+x2)/2,(y-.08)/2,0),v(.1,y-.08,.26),PADM,1);box(v(x1+.08,(y-.08)/2,0),v(.05,y-.08,.4),PADM,1);box(v(x2-.08,(y-.08)/2,0),v(.05,y-.08,.4),PADM,1);
      if(pr.rack){for(const z of [-.55,.55]){const m=cyl(v(pr.rack,0,z),v(pr.rack,1.15,z),.025,METAL);m.userData.nofit=1;cyl(v(pr.rack,1.02,z),v(pr.rack+.06,1.06,z),.015,METAL)}}}
    if(pr.wall!==undefined){box(v(pr.wall-.1,1.6,0),v(.2,4.2,3),WALLM,1)}
    if(pr.db){const fa=s=>o[s].wr.clone().sub(o[s].el).normalize();
      const dumb=(c,ax,big)=>{const h=big?.12:.09,r=big?.075:.062;cyl(c.clone().addScaledVector(ax,-h),c.clone().addScaledVector(ax,h),.014,METAL);for(const sg of [-1,1]){cyl(c.clone().addScaledVector(ax,sg*h),c.clone().addScaledVector(ax,sg*(h+.075)),r,RUBBER);const rr=new THREE.Mesh(TOR,ACC);rr.scale.set(r-.006,r-.006,.25);rr.position.copy(c).addScaledVector(ax,sg*(h+.076));rr.quaternion.setFromUnitVectors(v(0,0,1),ax);G.add(rr)}};
      if(pr.db==='mid'){const c=o.L.hand.clone().add(o.R.hand).multiplyScalar(.5);dumb(c,fa('L'),1)}
      else for(const s of (pr.side?[pr.side]:['L','R'])){const ax=pr.ax==='z'?o.F.left.clone():new THREE.Vector3().crossVectors(fa(s),o.F.left).normalize();dumb(o[s].hand,ax)}}
    if(pr.trapbar){const c=o.L.hand.clone().add(o.R.hand).multiplyScalar(.5);const y=c.y;
      for(const s of [1,-1]){cyl(v(c.x-.1,y,s*.25),v(c.x+.1,y,s*.25),.016,METAL);cyl(v(c.x-.1,y,s*.25),v(c.x-.32,y,s*.36),.018,METAL);cyl(v(c.x+.1,y,s*.25),v(c.x+.32,y,s*.36),.018,METAL);
        cyl(v(c.x,y,s*.36),v(c.x,y,s*1.0),.02,METAL);
        for(let i=0;i<2;i++){const m=new THREE.Mesh(CYL,RUBBER);const r=.225-i*.035;m.scale.set(r,.048,r);m.rotation.x=Math.PI/2;m.position.set(c.x,y,s*(.62+i*.052));add(m);const rr=new THREE.Mesh(TOR,ACC);rr.scale.set(r-.012,r-.012,.3);rr.position.copy(m.position).add(v(0,0,s*.025));G.add(rr)}}
      cyl(v(c.x-.32,y,.36),v(c.x-.32,y,-.36),.018,METAL);cyl(v(c.x+.32,y,.36),v(c.x+.32,y,-.36),.018,METAL)}
    if(pr.pad){const [x,y,z,sx,sy,sz,rz]=pr.pad;const m=box(v(x,y,z),v(sx,sy,sz),pr.dark?PADM:PADT,pr.nofit);m.rotation.z=(rz||0)*D2R}
    if(pr.cable){const a=v(...pr.cable);const h=pr.from==='L'?o.L.hand.clone():pr.from==='R'?o.R.hand.clone():o.L.hand.clone().add(o.R.hand).multiplyScalar(.5);cyl(h,a,.006,METAL);sph(a,.045,ACC);
      if(pr.tower){const m=box(v(a.x+(pr.tower[0]||0),1.1,a.z+(pr.tower[1]||0)),v(.22,2.2,.22),PADM,1)}}
    if(pr.hbar){const c=o.L.hand.clone().add(o.R.hand).multiplyScalar(.5);const d=o.L.hand.clone().sub(o.R.hand).normalize();cyl(c.clone().addScaledVector(d,-pr.hbar),c.clone().addScaledVector(d,pr.hbar),.016,METAL)}
    if(pr.rope){const c=o.L.hand.clone().add(o.R.hand).multiplyScalar(.5);cyl(o.L.hand,c.clone().add(v(.04,0,0)),.012,ACC);cyl(o.R.hand,c.clone().add(v(.04,0,0)),.012,ACC)}
    if(pr.pbars){const [y,z,x1,x2]=pr.pbars;for(const s of [1,-1]){cyl(v(x1,y,s*z),v(x2,y,s*z),.022,METAL);for(const x of [x1+.08,x2-.08]){const m=cyl(v(x,y,s*z),v(x,0,s*z),.03,RUBBER);m.userData.nofit=1}}}
    if(pr.plt){const [y,z,x]=pr.plt;for(const s of [1,-1]){cyl(v((x||0)-.17,y,s*z),v((x||0)+.17,y,s*z),.017,METAL);for(const dx of [-.15,.15]){cyl(v((x||0)+dx,y,s*z),v((x||0)+dx*1.4,0,s*z),.015,METAL)}}}
    if(pr.pole){const [x,z,h]=pr.pole;const m=cyl(v(x,0,z),v(x,h,z),.024,METAL);m.userData.nofit=1}
    if(pr.roller){const a=o.L.an.clone().add(o.R.an).multiplyScalar(.5).add(v(...pr.roller));cyl(a.clone().add(v(0,0,-.24)),a.clone().add(v(0,0,.24)),.055,PADT)}
    if(pr.tread){box(v(0,.04,0),v(1.9,.08,.7),PADM,1);for(const s of [1,-1]){const m=cyl(v(.85,.08,s*.36),v(1.0,1.15,s*.36),.02,METAL);m.userData.nofit=1}box(v(1.02,1.18,0),v(.12,.1,.8),PADT,1)}
    if(pr.band){const h=o.L.hand.clone().add(o.R.hand).multiplyScalar(.5);const f=o.L.an.clone().add(o.R.an).multiplyScalar(.5);cyl(h.clone().add(v(0,0,.08)),f.clone().add(v(0,0,.08)),.012,ACC);cyl(h.clone().add(v(0,0,-.08)),f.clone().add(v(0,0,-.08)),.012,ACC)}
    if(pr.rings){for(const s of ['L','R']){const h=o[s].hand;const r=new THREE.Mesh(TOR,ACC);r.scale.set(.09,.09,1.6);r.position.copy(h);r.quaternion.setFromUnitVectors(v(0,0,1),v(1,0,0));G.add(r);const m=cyl(h.clone().add(v(0,.09,0)),v(h.x,pr.rings,h.z),.008,ACC);m.userData.nofit=1}}
    if(pr.bandh){cyl(o.L.hand,o.R.hand,.012,ACC)}
    if(pr.hipplate){const p=o.pel.clone().addScaledVector(o.F.left,-.13);const m=new THREE.Mesh(CYL,RUBBER);m.scale.set(.17,.04,.17);m.position.copy(p);m.quaternion.setFromUnitVectors(Yv,o.F.left.clone().negate());add(m)}
    if(pr.wheel){const c=o.L.hand.clone().add(o.R.hand).multiplyScalar(.5).add(v(0,.02,0));cyl(c.clone().add(v(0,0,-.07)),c.clone().add(v(0,0,.07)),.1,RUBBER);cyl(o.L.hand,o.R.hand,.014,METAL)}
    if(pr.crank){const c=v(...pr.crank);sph(c,.05,METAL);for(const s of ['L','R']){cyl(c.clone().add(v(0,0,s==='L'?.09:-.09)),o[s].an.clone(),.012,METAL)}}
    if(pr.seat==='pel'){box(v(o.pel.x,o.pel.y-.13,0),v(.34,.06,.3),PADT)}
    if(pr.belt){const p=o.pel.clone().add(v(.06,-.42,0));cyl(o.pel.clone().add(v(.02,-.08,0)),p,.005,METAL);const m=new THREE.Mesh(CYL,RUBBER);m.scale.set(.13,.035,.13);m.rotation.x=Math.PI/2;m.position.copy(p);add(m);const rr=new THREE.Mesh(TOR,ACC);rr.scale.set(.12,.12,.3);rr.position.copy(p).add(v(0,0,.02));G.add(rr)}
  }
}
/* ---------- timeline ---------- */
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
function lerp(a,b,s){if(typeof a==='number')return a+(b-a)*s;if(Array.isArray(a))return a.map((x,i)=>lerp(x,b[i],s));if(a&&typeof a==='object'){const o={};const ks=new Set([...Object.keys(a),...Object.keys(b||{})]);for(const k of ks){const x=a[k],y=b?b[k]:undefined;if(x!==undefined&&y!==undefined)o[k]=lerp(x,y,s);else if(typeof (x??y)==='number')o[k]=lerp(x??0,y??0,s);else o[k]=x??y}return o}return a}
function poseAt(ex,t){
  const T=ex.seq;const tot=T[T.length-1].t;t=((t%tot)+tot)%tot;
  for(let i=0;i<T.length-1;i++){if(t<=T[i+1].t){const s=(t-T[i].t)/Math.max(1e-6,T[i+1].t-T[i].t);const P=lerp(ex.poses[T[i].p],ex.poses[T[i+1].p],ease(s));return {P,seg:i,s,cue:T[i].cue,hot:T[i].hot||0,phase:T[i].ph}}}
  return {P:ex.poses[T[T.length-1].p],seg:T.length-1,s:0};
}
function render(ex,t){
  clearG();
  const {P,cue,hot,phase}=poseAt(ex,t);
  const o=solve(P);
  const H={};for(const m of ex.muscles||[])H[m]=hot;
  drawBody(o,H);drawProps(ex,o,P);
  return {o,cue,phase};
}

const FLOORG = new THREE.CircleGeometry(5, 64), RINGG = new THREE.RingGeometry(1.05, 1.07, 96);
function frameEx(ex) {
  const bb = new THREE.Box3(); const tot = ex.seq[ex.seq.length - 1].t;
  for (let i = 0; i <= 12; i++) { render(ex, tot * i / 12); G.traverse(m => { if (m.isMesh && !m.userData.nofit && m.geometry.type !== 'CircleGeometry' && m.geometry.type !== 'RingGeometry') bb.expandByObject(m) }) }
  const c = bb.getCenter(v()), s = bb.getSize(v()); const R = Math.max(s.x, s.y, s.z * .6) * .5;
  ex._c = c; ex._d = R / Math.tan(camera.fov * Math.PI / 360) * 1.32 * (ex.cam?.zoom || 1);
}

let renderer = null;
function getRenderer() {
  if (renderer) return renderer;
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
  return renderer;
}
let active = null;
const SPEEDS = [0.25, 0.5, 1];
function mount(el, id) {
  const ex = EXS[id]; if (!ex) return false;
  if (active) active.stop();
  let R; try { R = getRenderer(); } catch (e) { return false; }
  const tot = ex.seq[ex.seq.length - 1].t;
  if (!ex._c) frameEx(ex);
  el.classList.add('p3d');
  el.replaceChildren();
  const cv = R.domElement; el.appendChild(cv);
  const cue = document.createElement('div'); cue.className = 'p3d-cue';
  const dots = document.createElement('div'); dots.className = 'p3d-dots';
  const bar = document.createElement('div'); bar.className = 'p3d-bar';
  const play = document.createElement('button'); play.className = 'p3d-btn'; play.setAttribute('aria-label', 'تشغيل أو إيقاف');
  const scrub = document.createElement('input'); scrub.type = 'range'; scrub.min = 0; scrub.max = 1000; scrub.value = 0; scrub.className = 'p3d-scrub'; scrub.setAttribute('aria-label', 'مكان الحركة');
  const spd = document.createElement('button'); spd.className = 'p3d-btn p3d-spd'; spd.setAttribute('aria-label', 'السرعة');
  const reset = document.createElement('button'); reset.className = 'p3d-btn'; reset.setAttribute('aria-label', 'رجّع الزاوية'); reset.textContent = '⟲';
  bar.append(play, scrub, spd, reset);
  const hint = document.createElement('div'); hint.className = 'p3d-hint'; hint.textContent = 'اسحب بصباعك عشان تلف';
  el.append(cue, dots, hint, bar);
  const st = { t: 0, playing: true, speed: 1, dyaw: 0, del: 0, touched: false, last: performance.now(), raf: 0, dead: false };
  const label = () => { play.textContent = st.playing ? '❚❚' : '▶'; spd.textContent = st.speed + '×'; };
  label();
  play.onclick = e => { e.stopPropagation(); st.playing = !st.playing; label(); };
  spd.onclick = e => { e.stopPropagation(); st.speed = SPEEDS[(SPEEDS.indexOf(st.speed) + SPEEDS.length - 1) % SPEEDS.length]; label(); };
  reset.onclick = e => { e.stopPropagation(); st.dyaw = 0; st.del = 0; st.touched = false; };
  scrub.oninput = () => { st.t = scrub.value / 1000 * tot; st.playing = false; label(); };
  let drag = null;
  cv.style.touchAction = 'pan-y';
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, yaw: st.dyaw, el: st.del, id: e.pointerId, moved: false }; });
  cv.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
    if (!drag.moved && Math.abs(dy) > Math.abs(dx) * 1.2 && e.pointerType === 'touch') { drag = null; return; }
    if (!drag.moved) { drag.moved = true; try { cv.setPointerCapture(e.pointerId); } catch (_) { } }
    st.dyaw = drag.yaw - dx * 0.45; st.del = Math.max(-25, Math.min(70, drag.el + dy * 0.3)); st.touched = true; hint.style.opacity = 0; });
  const end = () => { drag = null; };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  cv.addEventListener('dblclick', () => { st.dyaw = 0; st.del = 0; st.touched = false; });
  let lastCue = null, lastPh = -1;
  const size = () => { const w = el.clientWidth || 300, h = el.clientHeight || w; R.setSize(w, h, false); cv.style.width = '100%'; cv.style.height = '100%'; camera.aspect = w / h; camera.updateProjectionMatrix(); };
  size(); const ro = new ResizeObserver(size); ro.observe(el);
  const io = new IntersectionObserver(es => { st.visible = es[0].isIntersecting; }); io.observe(el); st.visible = true;
  const tick = now => {
    if (st.dead) return; st.raf = requestAnimationFrame(tick);
    const dt = Math.min(0.1, (now - st.last) / 1000); st.last = now;
    if (!st.visible || document.hidden) return;
    if (st.playing) { st.t = (st.t + dt * st.speed) % tot; scrub.value = Math.round(st.t / tot * 1000); }
    const r = render(ex, st.t);
    const yaw = ((ex.cam?.yaw ?? 30) + (st.touched ? 0 : (ex.cam?.orbit ?? 6) * Math.sin(2 * Math.PI * st.t / tot)) + st.dyaw) * D2R;
    const elv = Math.max(-20, Math.min(80, (ex.cam?.el ?? 10) + st.del)) * D2R;
    const c = ex._c.clone().add(v(0, ex.cam?.dy || 0, 0)), d = ex._d;
    camera.position.set(c.x + Math.sin(yaw) * Math.cos(elv) * d, c.y + Math.sin(elv) * d, c.z + Math.cos(yaw) * Math.cos(elv) * d); camera.lookAt(c); key.target.position.copy(c);
    R.render(scene, camera);
    if (r.cue !== undefined && r.cue !== lastCue) { lastCue = r.cue; cue.textContent = r.cue || ''; cue.style.opacity = r.cue ? 1 : 0; }
    if (r.phase !== lastPh) { lastPh = r.phase; dots.replaceChildren(...ex.phases.map((x, i) => { const e = document.createElement('i'); if (i === r.phase) e.className = 'on'; e.title = x; return e; })); }
  };
  st.raf = requestAnimationFrame(tick);
  setTimeout(() => { hint.style.opacity = 0; }, 2600);
  active = { el, stop() { st.dead = true; cancelAnimationFrame(st.raf); ro.disconnect(); io.disconnect(); if (cv.parentNode === el) el.removeChild(cv); } };
  return true;
}
function stopAll() { if (active) { active.stop(); active = null; } }
window.P3D = { mount, stopAll, has: id => !!EXS[id], ids: () => Object.keys(EXS) };
window.dispatchEvent(new Event('p3d-ready'));
