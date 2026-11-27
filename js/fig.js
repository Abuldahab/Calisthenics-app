const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
/* =========================================================
   FIGURE ENGINE — side-view body from joint angles, animated
   ========================================================= */
const LEN={T:34,UA:19,FA:17,TH:25,SH:25};
const dir=a=>[Math.cos(a*Math.PI/180),-Math.sin(a*Math.PI/180)];
const add=(p,a,l)=>[p[0]+dir(a)[0]*l,p[1]+dir(a)[1]*l];
const f1=n=>n.toFixed(1);

function solve(p){
  const H=[0,0],S=add(H,p.t,LEN.T),E=add(S,p.ua,LEN.UA),W=add(E,p.fa,LEN.FA),K=add(H,p.th,LEN.TH),F=add(K,p.sh,LEN.SH);
  const o={hip:H,S,E,hand:W,knee:K,foot:F};
  if(p.arm2){o.E2=add(S,p.arm2.ua,LEN.UA);o.W2=add(o.E2,p.arm2.fa,LEN.FA);}
  if(p.leg2){o.K2=add(H,p.leg2.th,LEN.TH);o.F2=add(o.K2,p.leg2.sh,LEN.SH);}
  const a=o[p.anchor||'hip'];const off=[p.at[0]-a[0],p.at[1]-a[1]];
  for(const k in o)o[k]=[o[k][0]+off[0],o[k][1]+off[1]];
  if(p.dy){for(const k in o){if(k!=='hand'&&k!=='W2')o[k]=[o[k][0],o[k][1]+p.dy];}}
  o.head=add(o.S,p.t+(p.ht||0),13);
  o.toe=add(o.foot,p.sh+(p.ft||0),6);
  if(o.F2)o.toe2=add(o.F2,p.leg2.sh+(p.ft||0),6);
  return o;
}
const ANG=['t','ua','fa','th','sh','ht','dy','ft'];
function lerpA(a,b,t){let d=((b-a+540)%360)-180;return a+d*t;}
function lerpPose(A,B,t){
  if(A.P){const P={};for(const k in A.P)P[k]=[A.P[k][0]+(B.P[k][0]-A.P[k][0])*t,A.P[k][1]+(B.P[k][1]-A.P[k][1])*t];return {P};}
  const o={anchor:A.anchor,at:[A.at[0]+(B.at[0]-A.at[0])*t,A.at[1]+(B.at[1]-A.at[1])*t]};
  for(const k of ANG){const x=A[k]||0,y=B[k]||0;o[k]=(k==='dy')?x+(y-x)*t:lerpA(x,y,t);}
  for(const s of ['arm2','leg2']){
    const fa=A[s]||(s==='arm2'?{ua:A.ua,fa:A.fa}:{th:A.th,sh:A.sh}), fb=B[s]||(s==='arm2'?{ua:B.ua,fa:B.fa}:{th:B.th,sh:B.sh});
    if(A[s]||B[s]){o[s]={};for(const k in fa)o[s][k]=lerpA(fa[k],fb[k],t);}
  }
  return o;
}
const L=(a,b,c,w)=>`<line class="${c}" stroke-width="${w}" x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}"/>`;
function propsSvg(list,back){
  let s='';
  for(const pr of list||[]){
    const k=Object.keys(pr)[0],v=pr[k];
    if(back){
      if(k==='floor')s+=`<rect x="-200" y="136" width="620" height="60" fill="#10151c"/><line class="pr" stroke-width="2" x1="-200" y1="136" x2="420" y2="136"/>`;
      if(k==='wall')s+=`<rect class="pf" x="${v}" y="-100" width="10" height="236"/>`+[20,45,70,95,120].map(y=>`<line class="pr" stroke-width="1" x1="${v}" y1="${y}" x2="${v+10}" y2="${y+8}"/>`).join('');
      if(k==='box')s+=`<rect class="pf" x="${v[0]}" y="${v[1]}" width="${v[2]}" height="${136-v[1]}" rx="3"/><line stroke="#9aa6b6" stroke-width="2" x1="${v[0]+2}" y1="${v[1]+1}" x2="${v[0]+v[2]-2}" y2="${v[1]+1}"/>`;
      if(k==='pole')s+=`<rect x="${v-4}" y="-100" width="8" height="236" rx="3" fill="#5d6a7b"/><rect x="${v-2}" y="-100" width="2" height="236" fill="#cfd8e3" opacity=".5"/>`;
      if(k==='pbar')s+=`<line class="pr" stroke-width="4" x1="${v[0]}" y1="${v[1]}" x2="${v[0]}" y2="136"/>`;
      if(k==='bar')s+=`<line class="pr" stroke-width="2" stroke-dasharray="3 4" x1="${v[0]}" y1="-100" x2="${v[0]}" y2="${v[1]}"/>`;
      if(k==='hbar')s+=`<line class="pr" stroke-width="3" x1="${v[0]}" y1="-100" x2="${v[0]}" y2="${v[2]}"/><line class="pr" stroke-width="3" x1="${v[1]}" y1="-100" x2="${v[1]}" y2="${v[2]}"/>`;
    }else{
      if(k==='bar'||k==='pbar')s+=`<circle cx="${v[0]}" cy="${v[1]}" r="6" fill="url(#barg)" stroke="#2a3340" stroke-width="1"/>`;
      if(k==='hbar')s+=`<line stroke="#b8c2ce" stroke-width="7" stroke-linecap="round" x1="${v[0]}" y1="${v[2]}" x2="${v[1]}" y2="${v[2]}"/>`;
    }
  }
  return s;
}
function extras(o,spec,layer,P){
  let s='';
  const ln=(a,b,w,c)=>`<line stroke="${c}" stroke-width="${w}" stroke-linecap="round" x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}"/>`;
  const dot=(p,r,cls)=>`<circle class="${cls}" cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}"/>`;
  const plate=(p,r)=>dot(p,r,'wtc')+`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(r*.28)}" fill="#0d1117"/>`;
  if(P){
    if(layer==='back'&&spec.cable){s+=ln(P.W1,spec.cable,1.5,'#7C8899')+dot(spec.cable,3.5,'pf');if(spec.cableM){const m=[2*P.hC[0]-spec.cable[0],spec.cable[1]];s+=ln(P.W2,m,1.5,'#7C8899')+dot(m,3.5,'pf');}}
    if(layer==='front'&&spec.db){s+=plate(P.W1,5);if(spec.db>1)s+=plate(P.W2,5);}
    return s;
  }
  if(layer==='back'){
    if(spec.pad){const d=[o.S[0]-o.hip[0],o.S[1]-o.hip[1]];const l=Math.hypot(d[0],d[1])||1;const u=[d[0]/l,d[1]/l];const n=[-u[1]*spec.pad.side,u[0]*spec.pad.side];
      const a=[o.hip[0]+n[0]*7-u[0]*5,o.hip[1]+n[1]*7-u[1]*5],b=[o.S[0]+n[0]*7+u[0]*3,o.S[1]+n[1]*7+u[1]*3],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];
      s+=ln(m,[m[0],136],2.5,'#7C8899')+ln(a,b,7,'#3b4656');}
    if(spec.cable)s+=ln(o.hand,spec.cable,1.5,'#7C8899')+dot(spec.cable,3.5,'pf');
    if(spec.sled){const p=o.foot;s+=ln([p[0]-11,p[1]-11],[p[0]+11,p[1]+11],4.5,'#7C8899')+ln([p[0]+6,p[1]-6],[p[0]+30,p[1]-30],2.5,'#56657C');}
    if(spec.roller){const p=o[spec.roller.at];s+=dot([p[0]+spec.roller.dx,p[1]+spec.roller.dy],4.5,'pf');}
    if(spec.load&&!spec.load.front){const p=o[spec.load.at];s+=plate([p[0]+spec.load.dx,p[1]+spec.load.dy],spec.load.r);}
  }else{
    if(spec.load&&spec.load.front){const p=o[spec.load.at];s+=plate([p[0]+spec.load.dx,p[1]+spec.load.dy],spec.load.r);}
    if(spec.db)s+=plate(o.hand,5);
  }
  return s;
}
function bodySvg(p,spec){
  const hl=new Set(spec.hl||[]);
  const c=k=>'lim'+(hl.has(k)?' hl':'');
  let s='';
  if(p.P){ /* front view, explicit points */
    const P=p.P;
    s+=L(P.H2,P.K2,'far',9)+L(P.K2,P.F2,'far',7)+L(P.S2,P.E2,'lim',7.5)+L(P.E2,P.W2,'lim',6.5);
    s+=L(P.sC,P.hC,'lim',16)+L(P.S1,P.S2,'lim',9)+L(P.H1,P.H2,'lim',10);
    s+=L(P.H1,P.K1,'lim',9)+L(P.K1,P.F1,'lim',7)+L(P.H2,P.K2,'lim',9)+L(P.K2,P.F2,'lim',7);
    s+=L(P.S1,P.E1,c('ua'),7.5)+L(P.E1,P.W1,c('fa'),6.5);
    s+=`<circle class="headc" cx="${f1(P.head[0])}" cy="${f1(P.head[1])}" r="9"/>`;
    return extras(null,spec,'back',P)+s+extras(null,spec,'front',P);
  }
  const o=solve(p);
  const off=[-3,-2];const sh=q=>[q[0]+off[0],q[1]+off[1]];
  /* far limbs */
  const K2=o.K2||sh(o.knee),F2=o.F2||sh(o.foot),T2=o.toe2||sh(o.toe);
  const E2=o.E2||sh(o.E),W2=o.W2||sh(o.hand);
  s+=L(o.hip,K2,'far',10)+L(K2,F2,'far',8)+L(F2,T2,'far',6);
  s+=L(o.S,E2,'far',8)+L(E2,W2,'far',7);
  /* torso + neck */
  const mid=[(o.S[0]+o.hip[0])/2,(o.S[1]+o.hip[1])/2];
  s+=L(o.hip,mid,c('t'),15)+L(mid,o.S,c('t'),16.5);
  s+=L(o.S,o.head,'lim',6);
  /* near leg + arm */
  s+=L(o.hip,o.knee,c('th'),10.5)+L(o.knee,o.foot,c('sh'),8.5)+L(o.foot,o.toe,'lim',6);
  s+=L(o.S,o.E,c('ua'),8.5)+L(o.E,o.hand,c('fa'),7.5);
  s+=`<circle class="headc" cx="${f1(o.head[0])}" cy="${f1(o.head[1])}" r="9.5"/>`;
  s=extras(o,spec,'back')+s+extras(o,spec,'front');
  if(spec.plate){const a=[o.hip[0]+3,o.hip[1]+5],b=[o.hip[0]+5,o.hip[1]+15];s+=L(a,b,'pr',2)+`<circle class="wtc" cx="${f1(b[0])}" cy="${f1(b[1]+7)}" r="8"/><circle cx="${f1(b[0])}" cy="${f1(b[1]+7)}" r="2" fill="#0d1117"/>`;}
  return s;
}
function fit(spec){
  if(spec.vb)return spec.vb;
  let xs=[],ys=[];
  const addP=q=>{xs.push(q[0]);ys.push(q[1]);};
  const fr=spec.frames;const samples=[];
  fr.forEach((f,i)=>{samples.push(f);if(i<fr.length-1){samples.push(lerpPose(f,fr[i+1],.33));samples.push(lerpPose(f,fr[i+1],.66));}});
  samples.forEach(f=>{if(f.P){for(const k in f.P)addP(f.P[k]);}else{const o=solve(f);for(const k in o)addP(o[k]);if(spec.plate)addP([o.hip[0]+5,o.hip[1]+30]);if(spec.load){const q=o[spec.load.at];addP([q[0]+spec.load.dx-spec.load.r,q[1]+spec.load.dy-spec.load.r]);addP([q[0]+spec.load.dx+spec.load.r,q[1]+spec.load.dy+spec.load.r]);}if(spec.pad){addP([o.hip[0],136]);}}});
  if(spec.cable){addP(spec.cable);if(spec.cableM&&fr[0].P)addP([2*fr[0].P.hC[0]-spec.cable[0],spec.cable[1]]);}
  (spec.props||[]).forEach(pr=>{const k=Object.keys(pr)[0],v=pr[k];if(k==='bar'||k==='pbar')addP(v);if(k==='box'){addP([v[0],v[1]]);addP([v[0]+v[2],136]);}if(k==='floor'){ys.push(142);}if(k==='wall'){xs.push(v);xs.push(v+10);}if(k==='pole'){xs.push(v-6);xs.push(v+6);}if(k==='hbar'){xs.push(v[0],v[1]);ys.push(v[2]);}});
  if(spec.arrow){addP([spec.arrow[0],spec.arrow[1]]);addP([spec.arrow[2],spec.arrow[3]]);}
  const pad=14;let x0=Math.min(...xs)-pad,x1=Math.max(...xs)+pad,y0=Math.min(...ys)-pad,y1=Math.max(...ys)+(spec.props||[]).some(p=>p.floor)?Math.max(...ys)+4:Math.max(...ys)+pad;
  y1=Math.max(...ys)+((spec.props||[]).some(p=>p.floor)?4:pad);
  let w=x1-x0,h=y1-y0;const ar=1.45;
  if(w<175){x0-=(175-w)/2;w=175;}if(h<120){const fl=(spec.props||[]).some(p=>p.floor);y0-=fl?(120-h):(120-h)/2;h=120;}
  if(w/h<ar){const nw=h*ar;x0-=(nw-w)/2;w=nw;}else{const nh=w/ar;y0-=(nh-h)/2;h=nh;}
  spec.vb=[x0,y0,w,h].map(n=>n.toFixed(1)).join(' ');
  return spec.vb;
}
function svgFor(spec,pose){
  let s=`<svg viewBox="${fit(spec)}" role="img" aria-hidden="true">`;
  s+=propsSvg(spec.props,true);
  if((spec.props||[]).some(p=>p.floor)&&!pose.P){const o=solve(pose);const xs=[o.hip[0],o.S[0],o.foot[0],o.hand[0],o.knee[0]];const mn=Math.min(...xs),mx=Math.max(...xs);s+=`<ellipse class="shadow" cx="${f1((mn+mx)/2)}" cy="138" rx="${f1((mx-mn)/2+14)}" ry="3.5"/>`;}
  s+=bodySvg(pose,spec);
  s+=propsSvg(spec.props,false);
  if(spec.arrow){const a=spec.arrow;s+=`<path class="arr" d="M${a[0]},${a[1]} L${a[2]},${a[3]}" marker-end="url(#ah)"/>`;}
  return s+'</svg>';
}
/* animation registry */
const REDUCE=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
let FIGS=[];
const io='IntersectionObserver' in window?new IntersectionObserver(es=>{es.forEach(e=>{const f=FIGS.find(x=>x.el===e.target);if(f)f.vis=e.isIntersecting;});}):null;
function mountFigs(root){
  if(io)FIGS.forEach(f=>io.unobserve(f.el));
  FIGS=[];
  root.querySelectorAll('[data-fig]').forEach(el=>{
    const spec=FIG[el.dataset.fig];if(!spec){return;}
    const still=el.dataset.still==='1'||spec.frames.length<2||REDUCE;
    const fr=spec.frames;
    el.innerHTML=svgFor(spec,still?fr[spec.thumb!=null?spec.thumb:fr.length-1]:fr[0]);
    if(!still){const f={el,spec,vis:!io};FIGS.push(f);if(io)io.observe(el);}
  });
}
const HOLD=650,MOVE=1150;
let lastT=0;
function tick(now){
  requestAnimationFrame(tick);
  if(document.hidden||now-lastT<33)return;lastT=now;
  for(const f of FIGS){
    if(!f.vis)continue;
    const fr=f.spec.frames,n=fr.length,HO=f.spec.hold??HOLD,MO=f.spec.move??MOVE,seg=HO+MO,cyc=2*(n-1)*seg;
    let t=now%cyc;const forward=t<cyc/2;if(!forward)t-=cyc/2;
    const i=Math.floor(t/seg),r=t-i*seg;let k=r<HO?0:(r-HO)/MO;k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
    let A,B;if(forward){A=fr[i];B=fr[i+1];}else{A=fr[n-1-i];B=fr[n-2-i];}
    f.el.innerHTML=svgFor(f.spec,lerpPose(A,B,k));
  }
}
requestAnimationFrame(tick);

/* =========================================================
   POSES
   ========================================================= */
const X=(o,e)=>Object.assign({},o,e);
const FL=[{floor:1}];
const hangB={t:90,ua:92,fa:92,th:-90,sh:-90,anchor:'hand',at:[110,14],ht:-20};
const invH={t:-80,ua:95,fa:95,th:-45,sh:80,anchor:'hand',at:[120,20]};
const tFL={t:0,ua:70,fa:70,th:30,sh:195,anchor:'hand',at:[120,20]};
const fl=(e)=>X({t:0,ua:70,fa:70,anchor:'hand',at:[150,20]},e);
const bl=(e)=>X({t:0,ua:115,fa:115,anchor:'hand',at:[104,24]},e);
const germ={t:60,ua:120,fa:120,th:-100,sh:-100,anchor:'hand',at:[110,16],ht:10};
const flag=(e)=>X({t:180,ua:125,fa:125,anchor:'hand',at:[55,45],arm2:{ua:235,fa:235}},e);
const sup={t:90,ua:-90,fa:-90,th:-90,sh:-125,anchor:'hand',at:[110,80]};
const plank={t:25,ua:-90,fa:-90,th:205,sh:205,anchor:'hand',at:[140,133]};
const pike={t:-40,ua:-40,fa:-40,th:244,sh:244,anchor:'hand',at:[150,133]};
const ePike={t:-90,ua:-90,fa:-90,th:180,sh:180,anchor:'hand',at:[150,133]};
const cwHS={t:-90,ua:-90,fa:-90,th:90,sh:90,anchor:'hand',at:[110,133]};
const muH={t:90,ua:92,fa:92,th:-90,sh:-95,anchor:'hand',at:[110,62],ht:-20};
const muP={t:82,ua:-60,fa:90,th:-100,sh:-120,anchor:'hand',at:[110,62]};
const muT={t:90,ua:-90,fa:-90,th:-85,sh:-95,anchor:'hand',at:[110,62]};
const hsA={t:-90,ua:-90,fa:-90,th:88,sh:88,anchor:'hand',at:[98,133]};
const hsB={t:-90,ua:-20,fa:-100,th:70,sh:70,anchor:'hand',at:[98,133]};

const FIG={
 /* front lever */
 hang:{frames:[hangB],props:[{bar:[110,14]}]},
 scap:{frames:[hangB,X(hangB,{dy:-6})],props:[{bar:[110,14]}],arrow:[132,80,132,60]},
 hollow:{frames:[{t:165,ua:172,fa:172,th:12,sh:12,anchor:'hip',at:[115,127]},{t:162,ua:170,fa:170,th:15,sh:15,anchor:'hip',at:[115,127]}],props:FL,hl:['t']},
 invHang:{frames:[invH],props:[{bar:[120,20]}]},
 tuckFLneg:{frames:[invH,tFL],props:[{bar:[120,20]}],arrow:[150,30,150,58],thumb:1},
 tuckFL:{frames:[tFL],props:[{bar:[120,20]}],hl:['ua']},
 advTuckFL:{frames:[fl({th:90,sh:180,at:[140,20]})],props:[{bar:[140,20]}],hl:['ua']},
 oneLegFL:{frames:[fl({th:180,sh:180,leg2:{th:90,sh:180}})],props:[{bar:[150,20]}],hl:['ua']},
 straddleFL:{frames:[fl({th:183,sh:183,leg2:{th:174,sh:174}})],props:[{bar:[150,20]}],hl:['ua']},
 fullFL:{frames:[fl({th:180,sh:180})],props:[{bar:[150,20]}],hl:['ua','t']},
 /* back lever */
 germanHang:{frames:[germ],props:[{bar:[110,16]}]},
 skinCat:{frames:[X(invH,{at:[110,16]}),germ],props:[{bar:[110,16]}],thumb:1},
 tuckBL:{frames:[bl({th:-25,sh:175})],props:[{bar:[104,24]}],hl:['ua']},
 advTuckBL:{frames:[bl({th:-90,sh:180})],props:[{bar:[104,24]}],hl:['ua']},
 oneLegBL:{frames:[bl({th:180,sh:180,leg2:{th:-90,sh:180}})],props:[{bar:[104,24]}],hl:['ua']},
 straddleBL:{frames:[bl({th:183,sh:183,leg2:{th:174,sh:174}})],props:[{bar:[104,24]}],hl:['ua']},
 fullBL:{frames:[bl({th:180,sh:180})],props:[{bar:[104,24]}],hl:['ua','t']},
 /* human flag */
 sidePlank:{frames:[{t:15,ua:-90,fa:0,th:195,sh:195,anchor:'E',at:[132,129]}],props:FL,hl:['t']},
 vFlag:{frames:[{t:-110,ua:125,fa:125,th:80,sh:80,anchor:'hand',at:[55,62],arm2:{ua:235,fa:235}}],props:[{floor:1},{pole:55}]},
 tuckFlag:{frames:[flag({th:25,sh:200})],props:[{floor:1},{pole:55}],hl:['t']},
 straddleFlag:{frames:[flag({th:9,sh:9,leg2:{th:-12,sh:-12}})],props:[{floor:1},{pole:55}],hl:['t']},
 fullFlag:{frames:[flag({th:0,sh:0})],props:[{floor:1},{pole:55}],hl:['t','ua']},
 /* muscle-up */
 mu:{frames:[muH,muP,muT],props:[{bar:[110,62]}],vh:190,thumb:2},
 muW:{frames:[muH,muP,muT],props:[{bar:[110,62]}],vh:190,thumb:2,plate:true},
 /* handstand */
 plank:{frames:[plank],props:FL,hl:['t']},
 pike:{frames:[pike],props:FL},
 elevPike:{frames:[ePike],props:[{floor:1},{box:[82,66,24]}]},
 wallWalk:{frames:[X(plank,{at:[128,133]}),{t:-44,ua:-90,fa:-90,th:136,sh:136,anchor:'hand',at:[112,133]}],props:[{floor:1},{wall:42}],thumb:1},
 cwHS:{frames:[cwHS],props:[{floor:1},{wall:122}]},
 toePull:{frames:[cwHS,X(cwHS,{th:97,sh:97})],props:[{floor:1},{wall:122}],arrow:[118,30,98,30]},
 kickUp:{frames:[X(pike,{at:[110,133],leg2:{th:205,sh:205}}),{t:-90,ua:-90,fa:-90,th:92,sh:92,anchor:'hand',at:[110,133],leg2:{th:96,sh:96}}],props:FL,thumb:1},
 freeHS:{frames:[{t:-88,ua:-90,fa:-90,th:92,sh:92,anchor:'hand',at:[110,133]}],props:FL},
 /* L-sit */
 support:{frames:[sup],props:[{pbar:[110,80]},{floor:1}]},
 kneeRaise:{frames:[sup,X(sup,{th:0,sh:-90})],props:[{pbar:[110,80]},{floor:1}],hl:['th']},
 tuckL:{frames:[X(sup,{th:40,sh:-80})],props:[{pbar:[110,80]},{floor:1}],hl:['th','t']},
 oneLegL:{frames:[X(sup,{th:0,sh:0,leg2:{th:40,sh:-80}})],props:[{pbar:[110,80]},{floor:1}],hl:['th']},
 lsit:{frames:[X(sup,{th:0,sh:0})],props:[{pbar:[110,80]},{floor:1}],hl:['th','t']},
 /* HSPU */
 pikePU:{frames:[pike,{t:-55,ua:-10,fa:-80,th:236,sh:236,anchor:'hand',at:[150,133]}],props:FL,hl:['ua']},
 elevPikePU:{frames:[ePike,{t:-95,ua:-15,fa:-80,th:155,sh:180,anchor:'hand',at:[150,133]}],props:[{floor:1},{box:[82,66,24]}],hl:['ua']},
 wallHSPU:{frames:[hsA,hsB],props:[{floor:1},{wall:108}],hl:['ua']},
 /* regular */
 wPull:{frames:[X(hangB,{at:[110,22]}),{t:90,ua:-60,fa:90,th:-95,sh:-110,anchor:'hand',at:[110,22]}],props:[{bar:[110,22]}],plate:true,hl:['ua']},
 archer:{vh:160,props:[{hbar:[40,180,18]}],hl:['ua'],thumb:1,frames:[
   {P:{head:[110,44],sC:[110,58],hC:[110,100],S1:[120,58],S2:[100,58],E1:[136,38],E2:[84,38],W1:[150,18],W2:[70,18],H1:[116,100],H2:[104,100],K1:[115,125],K2:[105,125],F1:[115,150],F2:[105,150]}},
   {P:{head:[130,10],sC:[128,26],hC:[126,68],S1:[138,26],S2:[118,26],E1:[156,40],E2:[94,22],W1:[150,18],W2:[70,18],H1:[132,68],H2:[120,68],K1:[131,93],K2:[121,93],F1:[131,118],F2:[121,118]}}]},
 hlr:{frames:[X(hangB,{at:[100,14]}),X(hangB,{at:[100,14],th:5,sh:5})],props:[{bar:[100,14]}],hl:['th']},
 dips:{frames:[{t:90,ua:-90,fa:-90,th:-100,sh:-150,anchor:'hand',at:[110,80]},{t:75,ua:-150,fa:-70,th:-110,sh:-160,anchor:'hand',at:[110,80]}],props:[{pbar:[110,80]},{floor:1}],plate:true,hl:['ua','fa'],thumb:1},
 comp:{frames:[{t:80,ua:-60,fa:-70,th:0,sh:0,anchor:'hip',at:[90,128]},{t:80,ua:-60,fa:-70,th:14,sh:14,anchor:'hip',at:[90,128]}],props:FL,hl:['th','t'],thumb:1},
 wrist:{frames:[{t:35,ua:-90,fa:-90,th:222,sh:180,anchor:'hand',at:[140,133]},{t:28,ua:250,fa:250,th:215,sh:180,anchor:'hand',at:[140,133]}],props:FL,hl:['fa'],thumb:1},
 fold:{frames:[{t:30,ua:8,fa:2,th:0,sh:0,anchor:'hip',at:[80,128]},{t:18,ua:2,fa:0,th:0,sh:0,anchor:'hip',at:[80,128]}],props:FL},
 germanMob:{frames:[germ],props:[{bar:[110,16]}]}
};
const GEN={"g_pullc2b":{"frames":[{"t":90,"ua":84.1,"fa":86.4,"th":-86,"sh":-96,"ft":96,"anchor":"hand","at":[83.1,17.7]},{"t":100,"ua":-42.8,"fa":92.5,"th":-65,"sh":-110,"ft":110,"anchor":"hand","at":[83.2,16]}],"props":[{"bar":[83.2,16]}]},"g_csrow":{"frames":[{"t":40,"ua":-90,"fa":-90,"th":-96.5,"sh":-98.6,"ft":98.6,"anchor":"foot","at":[56.1,135.6]},{"t":40,"ua":-165,"fa":-85,"th":-96.5,"sh":-98.6,"ft":98.6,"anchor":"foot","at":[56.1,135.6]}],"pad":{"side":1},"db":1,"props":[{"floor":1}]},"g_incdb":{"frames":[{"t":125,"ua":-65,"fa":35,"th":-16,"sh":-82,"ft":82,"anchor":"foot","at":[102.4,136]},{"t":125,"ua":35,"fa":35,"th":-16,"sh":-82,"ft":82,"anchor":"foot","at":[102.4,136]}],"pad":{"side":-1},"db":1,"props":[{"floor":1},{"box":[59.2,110.4,32]}]},"g_latraise":{"frames":[{"P":{"head":[80,42.4],"sC":[80,52.8],"hC":[80,88],"S1":[88.8,52.8],"S2":[71.2,52.8],"E1":[92.1,71.7],"E2":[67.9,71.7],"W1":[94.6,89.1],"W2":[65.4,89.1],"H1":[85.6,88],"H2":[74.4,88],"K1":[85.6,112],"K2":[74.4,112],"F1":[84.8,136],"F2":[75.2,136]}},{"P":{"head":[80,42.4],"sC":[80,52.8],"hC":[80,88],"S1":[88.8,52.8],"S2":[71.2,52.8],"E1":[107.9,54.5],"E2":[52.1,54.5],"W1":[125.4,56.9],"W2":[34.6,56.9],"H1":[85.6,88],"H2":[74.4,88],"K1":[85.6,112],"K2":[74.4,112],"F1":[84.8,136],"F2":[75.2,136]}}],"db":2,"props":[{"floor":1}]},"g_facepull":{"frames":[{"t":90,"ua":10,"fa":10,"th":-89,"sh":-91,"ft":91,"anchor":"foot","at":[80,136]},{"t":90,"ua":-165,"fa":50,"th":-89,"sh":-91,"ft":91,"anchor":"foot","at":[80,136]}],"cable":[152,43.2],"props":[{"floor":1}]},"g_hammer":{"frames":[{"t":90,"ua":-90,"fa":-90,"th":-89,"sh":-91,"ft":91,"anchor":"foot","at":[80,136]},{"t":90,"ua":-82,"fa":62,"th":-89,"sh":-91,"ft":91,"anchor":"foot","at":[80,136]}],"db":1,"props":[{"floor":1}]},"g_squat":{"frames":[{"t":90,"ua":-140,"fa":80,"th":-89,"sh":-91,"ft":91,"anchor":"foot","at":[80,136]},{"t":55,"ua":-140,"fa":80,"th":-4.6,"sh":-117.6,"ft":117.6,"anchor":"foot","at":[80,136]}],"load":{"front":false,"at":"S","r":8.8,"dx":-8.8,"dy":2.4},"props":[{"floor":1}]},"g_rdl":{"frames":[{"t":90,"ua":-90,"fa":-90,"th":-89,"sh":-91,"ft":91,"anchor":"foot","at":[80,136]},{"t":15,"ua":-90,"fa":-90,"th":-53.4,"sh":-86,"ft":86,"anchor":"foot","at":[80,136]}],"load":{"front":true,"at":"hand","r":10.4,"dx":0,"dy":0},"props":[{"floor":1}]},"g_bss":{"frames":[{"t":88,"ua":-90,"fa":-90,"th":-62.4,"sh":-101.3,"ft":101.3,"leg2":{"th":-141.5,"sh":-161.9},"anchor":"foot","at":[94.4,136]},{"t":80,"ua":-90,"fa":-90,"th":-5.8,"sh":-105.2,"ft":105.2,"leg2":{"th":-123.5,"sh":135.6},"anchor":"foot","at":[94.4,136]}],"db":1,"props":[{"floor":1},{"box":[20.8,115.2,33.6]}]},"g_legcurl":{"frames":[{"t":0,"ua":-30,"fa":-80,"th":-180,"sh":-180,"ft":180,"anchor":"hip","at":[56,97.6]},{"t":0,"ua":-30,"fa":-80,"th":-180,"sh":102,"ft":-102,"anchor":"hip","at":[56,97.6]}],"roller":{"at":"foot","dx":0,"dy":-4.8},"props":[{"floor":1},{"box":[14.4,103.2,94.4]}]},"g_calf":{"frames":[{"t":90,"ua":-90,"fa":-90,"th":-90,"sh":-90,"ft":90,"anchor":"hip","at":[80,88]},{"t":90,"ua":-90,"fa":-90,"th":-90,"sh":-90,"ft":50,"anchor":"hip","at":[80,82.4]}],"db":1,"props":[{"floor":1}]},"g_deadbug":{"frames":[{"t":0,"ua":90,"fa":90,"th":90,"sh":0,"anchor":"hip","at":[48,124.8]},{"t":0,"ua":5,"fa":5,"th":90,"sh":0,"arm2":{"ua":90,"fa":90},"leg2":{"th":-172,"sh":-174},"anchor":"hip","at":[48,124.8]}],"props":[{"floor":1}]},"g_hs":{"frames":[{"t":-90,"ua":-91.1,"fa":-88.8,"th":90,"sh":90,"anchor":"hand","at":[96,136]},{"t":-90,"ua":-92.3,"fa":-90.1,"th":90,"sh":90,"anchor":"hand","at":[96,134.4]}],"props":[{"floor":1},{"wall":80}]},"g_bench":{"frames":[{"t":0,"ua":-150,"fa":80,"th":-163.8,"sh":-80.8,"ft":80.8,"anchor":"foot","at":[36.8,136]},{"t":0,"ua":88,"fa":90,"th":-163.8,"sh":-80.8,"ft":80.8,"anchor":"foot","at":[36.8,136]}],"load":{"front":true,"at":"hand","r":10.4,"dx":0,"dy":0},"props":[{"floor":1},{"box":[24,111.2,76.8]}]},"g_pulldown":{"frames":[{"t":90,"ua":85,"fa":90,"th":-16,"sh":-82,"ft":82,"anchor":"foot","at":[102.4,136]},{"t":93,"ua":-78,"fa":78,"th":-16,"sh":-82,"ft":82,"anchor":"foot","at":[102.4,136]}],"cable":[77.6,-3.2],"roller":{"at":"knee","dx":0,"dy":-6.4},"props":[{"floor":1},{"box":[57.6,110.4,32]}]},"g_sdbpress":{"frames":[{"t":90,"ua":-20,"fa":85,"th":-16,"sh":-82,"ft":82,"anchor":"foot","at":[102.4,136]},{"t":90,"ua":88,"fa":88,"th":-16,"sh":-82,"ft":82,"anchor":"foot","at":[102.4,136]}],"pad":{"side":-1},"db":1,"props":[{"floor":1},{"box":[57.6,110.4,32]}]},"g_cfly":{"frames":[{"P":{"head":[80,42.4],"sC":[80,52.8],"hC":[80,88],"S1":[88.8,52.8],"S2":[71.2,52.8],"E1":[107.7,56.1],"E2":[52.3,56.1],"W1":[125.3,56.7],"W2":[34.7,56.7],"H1":[85.6,88],"H2":[74.4,88],"K1":[85.6,112],"K2":[74.4,112],"F1":[84.8,136],"F2":[75.2,136]}},{"P":{"head":[80,42.4],"sC":[80,52.8],"hC":[80,88],"S1":[88.8,52.8],"S2":[71.2,52.8],"E1":[102.4,66.4],"E2":[57.6,66.4],"W1":[85.8,72.4],"W2":[74.2,72.4],"H1":[85.6,88],"H2":[74.4,88],"K1":[85.6,112],"K2":[74.4,112],"F1":[84.8,136],"F2":[75.2,136]}}],"cable":[153.6,25.6],"cableM":1,"props":[{"floor":1}]},"g_ohtri":{"frames":[{"t":90,"ua":82,"fa":-100,"th":-89,"sh":-91,"ft":91,"anchor":"foot","at":[80,136]},{"t":90,"ua":82,"fa":86,"th":-89,"sh":-91,"ft":91,"anchor":"foot","at":[80,136]}],"db":1,"props":[{"floor":1}]},"g_rdfly":{"frames":[{"P":{"head":[80,61.4],"sC":[80,71.8],"hC":[80,91.2],"S1":[88.8,71.8],"S2":[71.2,71.8],"E1":[90.1,91],"E2":[69.9,91],"W1":[90.1,108.6],"W2":[69.9,108.6],"H1":[85.6,91.2],"H2":[74.4,91.2],"K1":[93.8,113.8],"K2":[66.2,113.8],"F1":[84.8,136],"F2":[75.2,136]}},{"P":{"head":[80,61.4],"sC":[80,71.8],"hC":[80,91.2],"S1":[88.8,71.8],"S2":[71.2,71.8],"E1":[107.9,73.5],"E2":[52.1,73.5],"W1":[125.5,75],"W2":[34.5,75],"H1":[85.6,91.2],"H2":[74.4,91.2],"K1":[93.8,113.8],"K2":[66.2,113.8],"F1":[84.8,136],"F2":[75.2,136]}}],"db":2,"props":[{"floor":1}]},"g_trapdl":{"frames":[{"t":50,"ua":-90,"fa":-90,"th":-24.1,"sh":-120.9,"ft":120.9,"anchor":"foot","at":[80,136]},{"t":90,"ua":-90,"fa":-90,"th":-89,"sh":-91,"ft":91,"anchor":"foot","at":[80,136]}],"load":{"front":true,"at":"hand","r":11.2,"dx":0,"dy":0},"props":[{"floor":1}]},"g_legext":{"frames":[{"t":96,"ua":-80,"fa":-50,"th":0,"sh":-90,"ft":90,"anchor":"hip","at":[72,105.6]},{"t":96,"ua":-80,"fa":-50,"th":0,"sh":-5,"ft":5,"anchor":"hip","at":[72,105.6]}],"pad":{"side":-1},"roller":{"at":"foot","dx":1.6,"dy":-3.2},"props":[{"floor":1},{"box":[49.6,110.4,46.4]}]},"g_pallof":{"frames":[{"t":90,"ua":-70,"fa":50,"th":-89,"sh":-91,"ft":91,"anchor":"foot","at":[80,136]},{"t":90,"ua":5,"fa":5,"th":-89,"sh":-91,"ft":91,"anchor":"foot","at":[80,136]}],"cable":[152,67.2],"props":[{"floor":1}]},"g_run":{"frames":[{"t":82,"ua":-125,"fa":-30,"th":-55,"sh":-105,"ft":105,"arm2":{"ua":-50,"fa":30},"leg2":{"th":-115,"sh":175},"anchor":"hip","at":[80,91.2]},{"t":82,"ua":-50,"fa":30,"th":-115,"sh":175,"ft":-175,"arm2":{"ua":-125,"fa":-30},"leg2":{"th":-55,"sh":-105},"anchor":"hip","at":[80,93.6]}],"props":[{"floor":1}],"hold":0,"move":430},"g_sprint":{"frames":[{"t":75,"ua":-140,"fa":-40,"th":-40,"sh":-100,"ft":100,"arm2":{"ua":-35,"fa":40},"leg2":{"th":-120,"sh":160},"anchor":"hip","at":[80,89.6]},{"t":75,"ua":-35,"fa":40,"th":-120,"sh":160,"ft":-160,"arm2":{"ua":-140,"fa":-40},"leg2":{"th":-40,"sh":-100},"anchor":"hip","at":[80,92.8]}],"props":[{"floor":1}],"hold":0,"move":270}};

Object.assign(FIG,GEN);
const PH=[110,133];
Object.assign(FIG,{
 plLean:{frames:[{t:22,ua:-112,fa:-112,th:200,sh:200,anchor:'hand',at:PH},{t:20,ua:-120,fa:-120,th:199,sh:199,anchor:'hand',at:[106,133]}],props:FL,hl:['ua']},
 plPPU:{frames:[{t:22,ua:-112,fa:-112,th:200,sh:200,anchor:'hand',at:PH},{t:12,ua:-165,fa:-70,th:193,sh:193,anchor:'hand',at:PH}],props:FL,hl:['ua','fa']},
 plFrog:{frames:[{t:28,ua:-118,fa:-80,th:-45,sh:195,anchor:'hand',at:PH}],props:FL,hl:['ua']},
 plTuck:{frames:[{t:0,ua:-110,fa:-110,th:-35,sh:195,anchor:'hand',at:PH},{t:2,ua:-112,fa:-112,th:-33,sh:195,anchor:'hand',at:PH}],props:FL,hl:['ua']},
 plAdv:{frames:[{t:0,ua:-112,fa:-112,th:-90,sh:180,anchor:'hand',at:PH}],props:FL,hl:['ua','t']},
 plStr:{frames:[{t:0,ua:-115,fa:-115,th:184,sh:184,anchor:'hand',at:PH,leg2:{th:176,sh:176}}],props:FL,hl:['ua']},
 plFull:{frames:[{t:0,ua:-115,fa:-115,th:180,sh:180,anchor:'hand',at:PH}],props:FL,hl:['ua','t']},
 dfLLR:{frames:[{t:180,ht:0,ua:0,fa:0,th:0,sh:0,anchor:'S',at:[60,126]},{t:180,ht:0,ua:0,fa:0,th:90,sh:90,anchor:'S',at:[60,126]}],props:FL,hl:['th']},
 dfTuck:{frames:[{t:-120,ht:-60,ua:165,fa:230,th:150,sh:-30,anchor:'S',at:[75,96]},{t:-125,ht:-55,ua:165,fa:230,th:148,sh:-32,anchor:'S',at:[75,96]}],props:[{floor:1},{box:[44,100,80]}],hl:['t']},
 dfNeg:{frames:[{t:-90,ht:-90,ua:165,fa:230,th:90,sh:90,anchor:'S',at:[75,96]},{t:-168,ht:-12,ua:165,fa:230,th:12,sh:12,anchor:'S',at:[75,96]}],props:[{floor:1},{box:[44,100,80]}],hl:['t'],thumb:1}
});
FIG.vFlagNeg={frames:[FIG.vFlag.frames[0],FIG.tuckFlag.frames[0]],props:[{floor:1},{pole:55}],hl:['t'],thumb:1};
FIG.oneLegFlag={frames:[flag({th:0,sh:0,leg2:{th:25,sh:200}})],props:[{floor:1},{pole:55}],hl:['t']};

/* fix sidePlank anchor key (elbow) */
FIG.sidePlank.frames[0].anchor='E';

FIG.sidePlank.frames[0].anchor='E';
