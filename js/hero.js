/* eMariner+ Hero & Home Dashboard: welcome stage, astronomical chronometer, bento command center */
var HN={sun:'Sunčev luk',hor:'Obzor',tide:'Plima',ring:'Prsten'};
const setHero=v=>{S.hero=v;save();R(1);toast(HN[v]||'')};
function setRot(n){if(n>0&&n<200){S.rot=n;S.rotSet=true;save();R()}}

function burst(){
  if(RM)return;
  const c=document.createElement('canvas');
  c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:120';
  c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);
  const x=c.getContext('2d'),cols=['#f5b94a','#5cd497','#6ea8ff','#ffffff'],
    ps=[...Array(56)].map(()=>({x:c.width/2,y:c.height*.35,vx:(Math.random()-.5)*12,vy:-Math.random()*10-3,r:Math.random()*4+2,c:cols[Math.random()*4|0],a:1}));
  (function step(){
    x.clearRect(0,0,c.width,c.height);let alive=0;
    ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.28;p.a-=.014;if(p.a>0){alive=1;x.globalAlpha=p.a;x.fillStyle=p.c;x.fillRect(p.x,p.y,p.r,p.r*1.6)}});
    if(alive)requestAnimationFrame(step);else c.remove();
  })();
}

function heroMsg(st){
  const r=st.rem,p=st.p;
  if(st.m=='on')return r<0?'Unesi iskrcaj u Stažu':r==0?'Danas ideš doma':r<=3?'Gotovo kod kuće':r<=7?'Zadnji tjedan':p>=.75?'Završnica ture':p>=.5?'Prošla je polovica':p>=.25?'Ritam je uhvaćen':'Dobar početak';
  return r<0?'Provjeri datum ukrcaja':r<=3?'Uskoro na brod':r<=7?'Provjeri popis za pakiranje':p<.15?'Odmori se, zaslužio si':'Uživaj u slobodnom vremenu';
}
function heroInfo(){
  const h=window.__hero;if(!h)return;
  const r=Math.max(0,Math.round(h.rem)),p=Math.round(Math.min(1,h.p)*100);
  toast(h.m=='on'?`Dan ${Math.round(h.el)} od ${h.tot} · još ${r} ${dn(r)} · ${p}%`:`Još ${r} ${dn(r)} do ukrcaja · ${p}%`);
}

function easeRun(b,fn){const p=+b.dataset.p,t0=performance.now();(function f(t){if(!b.isConnected)return;const k=Math.max(0,Math.min(1,(t-t0)/1050));fn(p*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)}
function setSun(g,pp,v,rf){const x=195-150*Math.cos(Math.PI*v),y=236-150*Math.sin(Math.PI*v);g.setAttribute('transform','translate('+x+' '+y+')');if(rf)rf.setAttribute('transform','translate('+x+' 0)');pp.style.strokeDasharray=v*100+' 100';pp.style.opacity=v>.002?1:0}
function animSun(sb){const g=sb.querySelector('.sunG'),pp=sb.querySelector('.sunp'),rf=sb.querySelector('.refl');if(g&&pp)easeRun(sb,v=>setSun(g,pp,v,rf))}
var HZY=100;
function setHz(b,v){const g=b.querySelector('.hzG'),pp=b.querySelector('.hzp');if(!g||!pp)return;g.setAttribute('transform','translate('+(45+300*v)+' 0)');pp.style.strokeDasharray=v*100+' 100';pp.style.opacity=v>.002?1:0}
function animHz(b){easeRun(b,v=>setHz(b,v))}
var TDY=v=>182-164*v;
function setTide(b,v){const w=b.querySelector('.tdW');if(w)w.setAttribute('transform','translate(0 '+TDY(v)+')')}
function animTide(b){easeRun(b,v=>setTide(b,v))}

function heroMeta(st,on){
  window.__hero=st;
  const home=st.m=='home',p=Math.max(0,Math.min(1,st.p)),n=Math.abs(st.rem),c0=home?'#3fb8a8':'#6ea8ff',c1=home?'#9be7a8':acc();
  return{home,p,n,c0,c1,w:lerp(c0,c1,p),lab:st.rem<0?'Preko plana':home?'Uživaj još':'Doma za',pay:!home&&on?payEst(on):0,
    sub:home?'Ukrcaj '+dow(st.end)+', '+fd(st.end):'Iskrcaj '+dow(st.end)+', '+fd(st.end)+(st.tot?' · dan '+Math.round(st.el)+' od '+st.tot:'')};
}

function heroFooterHtml(st,m){
  return`<div class="hero-status-line ${m.home?'home':''}">${m.home?'Kod kuće':'Na moru'} · ${heroMsg(st)}</div>
  <div class="hero-sub-line">${m.sub}</div>
  ${m.pay?`<div class="hero-sub-line">Isplata na dan iskrcaja ≈ <b class="num mny" style="color:var(--tx)">${n2(m.pay)} ${esc(S.cur)}</b></div>`:''}`;
}

function sunSlide(st,on){
  const m=heroMeta(st,on),sk=skyAt(),hz=lerp(sk.hz,'#d28f52',(m.home?.15:m.p)*.45);
  const x=195-150*Math.cos(Math.PI*m.p),y=236-150*Math.sin(Math.PI*m.p);
  const stars=[[60,70],[110,44],[190,30],[250,70],[310,42],[340,100],[40,124],[150,104]].map(([a,b],i)=>`<circle cx="${a}" cy="${b}" r="${i%2?1.1:1.5}" class="tw" style="animation-delay:${(i*.8).toFixed(1)}s" fill="#fff" opacity="${Math.max(0,(.85-m.p*.35)*sk.st).toFixed(2)}"/>`).join('')+moonSvg(sk.st)+(sk.st>=.4?`<g class="shoot"><line x1="72" y1="42" x2="96" y2="53" stroke="#fff3cf" stroke-width="1.3" stroke-linecap="round" opacity=".75"/></g>`:'');
  const waves=[[250,.5],[264,.35],[278,.22],[294,.14]].map(([yy,o],i)=>`<g class="wv w${i}"><path d="M0 ${yy}q16 -5 32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0" fill="none" stroke="#35507a" stroke-width="1.2" opacity="${o}"/></g>`).join('');
  const cl=[[40,64,.9],[240,96,.7],[330,48,1.1]].map(([cx,cy,sc],i)=>`<g class="cld c${i}"><g transform="translate(${cx} ${cy}) scale(${sc})" fill="#fff" opacity="${(.05+.2*(1-sk.st)).toFixed(2)}"><ellipse cx="0" cy="0" rx="26" ry="7"/><ellipse cx="14" cy="-6" rx="16" ry="8"/><ellipse cx="-12" cy="-4" rx="14" ry="6"/></g></g>`).join('');
  const refl=[[244,12,.7],[252,9,.55],[261,13,.4],[271,8,.28],[282,11,.16]].map(([yy,rx,o])=>`<ellipse cx="0" cy="${yy}" rx="${rx}" ry="1.6" fill="#ffd98a" opacity="${o}"/>`).join('');
  const mound=m.home?'<path d="M0 236Q45 216 90 236V244H0Z" fill="#0b121d"/>':'<path d="M300 236Q345 216 390 236V244H300Z" fill="#0b121d"/>';
  const lp=m.home?`<g transform="translate(45 218)">${HOUSE}</g>`:`<g transform="translate(45 236)">${vsl()}</g>`;
  const rp=m.home?`<g transform="translate(345 236)">${vsl()}</g>`:`<g transform="translate(347 218)">${HOUSE}</g>`;
  return`<div class="sunbox" data-p="${m.p}" onclick="heroInfo()">
    <div class="sky-canvas" style="position:relative">
      <svg viewBox="0 0 390 302" width="100%" style="display:block;max-height:290px">
        <defs>
          <linearGradient id="sg" gradientUnits="userSpaceOnUse" x1="45" y1="0" x2="345" y2="0"><stop offset="0" stop-color="${m.c0}"/><stop offset="1" stop-color="${m.c1}"/></linearGradient>
          <radialGradient id="sh"><stop offset="0" stop-color="#fff3cf"/><stop offset=".45" stop-color="${m.w}" stop-opacity=".85"/><stop offset="1" stop-color="${m.w}" stop-opacity="0"/></radialGradient>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sk.top}" stop-opacity=".85"/><stop offset=".6" stop-color="${sk.mid}" stop-opacity=".7"/><stop offset="1" stop-color="${hz}" stop-opacity=".65"/></linearGradient>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#223b5c"/><stop offset="1" stop-color="#0d1726"/></linearGradient>
          <linearGradient id="fg" gradientUnits="userSpaceOnUse" x1="0" y1="236" x2="0" y2="164"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>
          <mask id="fm" maskUnits="userSpaceOnUse" x="0" y="0" width="390" height="302"><rect width="390" height="302" fill="url(#fg)"/></mask>
        </defs>
        <rect width="390" height="236" fill="url(#sky)"/><rect y="236" width="390" height="66" fill="url(#sea)"/>
        <g class="pl1">${stars}${cl}</g><g class="pl2">${waves}</g>
        <g class="refl" transform="translate(${x} 0)">${refl}</g>
        <g mask="url(#fm)"><path d="M45 236A150 150 0 0 1 345 236" fill="none" stroke="#3a5072" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9"/><path class="sunp" pathLength="100" d="M45 236A150 150 0 0 1 345 236" fill="none" stroke="url(#sg)" stroke-width="5" stroke-linecap="round" style="stroke-dasharray:${m.p*100} 100;opacity:${m.p>.002?1:0}"/></g>
        <g class="sunG" transform="translate(${x} ${y})"><circle class="halo" r="30" fill="url(#sh)"/><circle r="10" fill="#ffeab0"/></g>
        ${mound}${lp}${rp}
      </svg>
      <div style="position:absolute;left:0;right:0;top:40%;text-align:center;color:#edf3fa">
        <div class="lbl" style="color:rgba(237,243,250,.72)">${m.lab}</div>
        <div style="display:flex;align-items:baseline;justify-content:center;gap:8px;margin-top:4px">
          <span class="cu num" data-v="${m.n}" style="font-size:62px;font-weight:700;letter-spacing:-.03em;line-height:1">${m.n}</span>
          <span style="font-size:15px;color:rgba(237,243,250,.78)">${dn(m.n)}</span>
        </div>
      </div>
    </div>
    ${heroFooterHtml(st,m)}
  </div>`;
}

function horSlide(st,on){
  const m=heroMeta(st,on),sk=skyAt(),Y=HZY,hz=lerp(sk.hz,'#d28f52',(m.home?.15:m.p)*.45);
  const mx=m.home?0:300,mound=`<path d="M${mx} ${Y}Q${mx+45} ${Y-20} ${mx+90} ${Y}V${Y+8}H${mx}Z" fill="#0b121d"/>`;
  const lp=m.home?`<g transform="translate(45 ${Y-18})">${HOUSE}</g>`:`<g transform="translate(45 ${Y})">${vsl()}</g>`;
  const rp=m.home?`<g transform="translate(345 ${Y})">${vsl()}</g>`:`<g transform="translate(347 ${Y-18})">${HOUSE}</g>`;
  const refl=[[6,12,.6],[13,9,.42],[21,6,.26]].map(([dy,rx,o])=>`<ellipse cx="0" cy="${Y+dy}" rx="${rx}" ry="1.5" fill="#ffd98a" opacity="${o}"/>`).join('');
  return`<div class="hzbox" data-p="${m.p}" onclick="heroInfo()" style="padding:10px 0 0">
    <div style="text-align:center"><div class="lbl">${m.lab}</div><div style="display:flex;align-items:baseline;justify-content:center;gap:8px;margin-top:4px"><span class="cu num" data-v="${m.n}" style="font-size:62px;font-weight:700;letter-spacing:-.03em;line-height:1">${m.n}</span><span style="font-size:15px;color:var(--mu)">${dn(m.n)}</span></div></div>
    <div class="sky-canvas" style="margin-top:12px">
      <svg viewBox="0 0 390 140" width="100%" style="display:block">
        <defs><linearGradient id="hg" gradientUnits="userSpaceOnUse" x1="45" y1="0" x2="345" y2="0"><stop offset="0" stop-color="${m.c0}"/><stop offset="1" stop-color="${m.c1}"/></linearGradient><radialGradient id="hh"><stop offset="0" stop-color="#fff3cf"/><stop offset=".45" stop-color="${m.w}" stop-opacity=".85"/><stop offset="1" stop-color="${m.w}" stop-opacity="0"/></radialGradient><linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sk.top}" stop-opacity=".85"/><stop offset=".6" stop-color="${sk.mid}" stop-opacity=".65"/><stop offset="1" stop-color="${hz}" stop-opacity=".65"/></linearGradient><linearGradient id="hw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#223b5c"/><stop offset="1" stop-color="#0d1726"/></linearGradient><clipPath id="hc"><rect x="-80" y="0" width="160" height="${Y}"/></clipPath></defs>
        <rect width="390" height="${Y}" fill="url(#hs)"/><rect y="${Y}" width="390" height="40" fill="url(#hw)"/>
        <path d="M45 ${Y}H345" fill="none" stroke="#3a5072" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9"/>
        <path class="hzp" pathLength="100" d="M45 ${Y}H345" fill="none" stroke="url(#hg)" stroke-width="5" stroke-linecap="round" style="stroke-dasharray:${m.p*100} 100;opacity:${m.p>.002?1:0}"/>
        <g class="hzG" transform="translate(${45+300*m.p} 0)">${refl}<g clip-path="url(#hc)"><circle cy="${Y}" r="30" fill="url(#hh)"/><circle cy="${Y}" r="10" fill="#ffeab0"/></g></g>${mound}${lp}${rp}
      </svg>
    </div>
    ${heroFooterHtml(st,m)}
  </div>`;
}

function tideSlide(st,on){
  const m=heroMeta(st,on),d='M-40 0q10 -6 20 0'+'t20 0'.repeat(15);
  return`<div class="tdbox" data-p="${m.p}" onclick="heroInfo()" style="padding:10px 0 0">
    <div style="position:relative;width:236px;height:236px;margin:0 auto">
      <svg width="236" height="236" viewBox="0 0 200 200">
        <defs><clipPath id="tdc"><circle cx="100" cy="100" r="82"/></clipPath><linearGradient id="tdg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m.c0}" stop-opacity=".75"/><stop offset="1" stop-color="${m.c0}" stop-opacity=".3"/></linearGradient></defs>
        <circle cx="100" cy="100" r="82" fill="#0d192b"/>
        <g clip-path="url(#tdc)"><g class="tdW" transform="translate(0 ${TDY(m.p)})"><g class="tdx2"><path d="${d}V260H-40Z" transform="translate(0 4)" fill="${m.c0}" opacity=".3"/></g><g class="tdx"><path d="${d}V260H-40Z" fill="url(#tdg)"/><path d="${d}" fill="none" stroke="${lerp(m.c0,'#ffffff',.45)}" stroke-width="1.4" opacity=".9"/></g></g></g>
        <circle cx="100" cy="100" r="88" fill="none" stroke="var(--ln2)" stroke-width="5"/>
      </svg>
      <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#edf3fa">
        <div style="text-align:center"><div class="lbl" style="color:rgba(237,243,250,.75)">${m.lab}</div><div style="display:flex;align-items:baseline;justify-content:center;gap:6px;margin-top:4px"><span class="cu num" data-v="${m.n}" style="font-size:58px;font-weight:700;letter-spacing:-.03em;line-height:1">${m.n}</span><span style="font-size:14px;color:rgba(237,243,250,.8)">${dn(m.n)}</span></div></div>
      </div>
    </div>
    ${heroFooterHtml(st,m)}
  </div>`;
}

function ringBox(p,big,sub,col,num,foot){
  return`<div style="padding:10px 0 0;text-align:center">
    <div style="position:relative;width:236px;height:236px;margin:0 auto">
      <svg width="236" height="236" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="86" fill="none" stroke="var(--ln2)" stroke-width="10"/>
        ${p>0?`<circle class="rg" data-d="${Math.max(0,Math.min(1,p))*540.35}" cx="100" cy="100" r="86" fill="none" stroke="${col||'var(--ac)'}" stroke-width="10" stroke-linecap="round" style="stroke-dasharray:${Math.max(0,Math.min(1,p))*540.35} 541" transform="rotate(-90 100 100)"/>`:''}
      </svg>
      <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 30px">
        <div class="cu num" data-v="${num??(typeof big=='number'?big:'')}" style="font-size:58px;font-weight:700;letter-spacing:-.03em;line-height:1">${big}</div>
        <div style="font-size:12px;color:var(--mu);margin-top:8px;line-height:1.45">${sub}</div>
      </div>
    </div>
    ${foot||''}
  </div>`;
}

/* Interactive 3-Step Onboarding Wizard when S.sea is empty */
let _wz=0;
function wzStep(n){_wz=Math.max(0,Math.min(2,n));R()}
function wzSet(k,v){S[k]=v;save();R()}
function welcome2(){
  const rc=[14,21,28,35,42].map(n=>`<button class="${S.rot==n?'on':''}" onclick="setRot(${n})">${n}/${n}</button>`).join('');
  const cc=['EUR','USD','GBP','NOK'].map(c=>`<button class="${S.cur==c?'on':''}" onclick="wzSet('cur','${c}')">${c}</button>`).join('');
  const tc=[183,180,120].map(t=>`<button class="${S.thr==t?'on':''}" onclick="wzSet('thr',${t})">${t} d</button>`).join('');
  const vc=[0,4,8].map(t=>`<button class="${S.trv==t?'on':''}" onclick="wzSet('trv',${t})">+${t} d</button>`).join('');
  const step0=`<div><div class="lbl" style="margin-bottom:8px">1. Odaberi rotaciju (na brodu / doma)</div><div class="chips" style="margin:0">${rc}</div><div class="lbl" style="margin:14px 0 8px">Valuta isplate</div><div class="chips" style="margin:0">${cc}</div></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-primary" style="flex:1" onclick="wzStep(1)">Dalje ›</button><button class="btn" onclick="ed('sea',-1)">Preskoči i unesi turu</button></div>`;
  const step1=`<div><div class="lbl" style="margin-bottom:8px">2. Godišnji porezni prag</div><div class="chips" style="margin:0">${tc}</div><div class="lbl" style="margin:14px 0 8px">Dani putovanja priznati po turi</div><div class="chips" style="margin:0">${vc}</div></div>
    <div style="display:flex;gap:8px"><button class="btn btn-ghost" onclick="wzStep(0)">‹ Natrag</button><button class="btn btn-primary" style="flex:1" onclick="wzStep(2)">Dalje ›</button></div>`;
  const step2=`<div><div class="lbl" style="margin-bottom:6px">3. Tvoje ime (za raspored i CV)</div><input placeholder="npr. Marko" value="${esc(S.nm||'')}" onchange="S.nm=this.value.trim();save()" style="margin:0"></div>
    <div style="display:flex;flex-direction:column;gap:8px"><button class="btn btn-primary" style="width:100%;height:48px" onclick="ed('sea',-1)">Dodaj prvu turu</button><div style="display:flex;gap:8px"><button class="btn btn-ghost" onclick="wzStep(1)">‹ Natrag</button><button class="btn" style="flex:1" onclick="loadDemo()">Isprobaj s oglednim podacima</button></div></div>`;
  return`<div class="hero-welcome">
    <div class="hero-media">
      <img class="hero-photo" src="/src/assets/images/mariner_bridge_dusk_1796040459021.jpg" alt="Zapovjednički most na moru u sumrak" referrerpolicy="no-referrer" onerror="this.style.display='none'">
      <div class="hero-scrim">
        <div style="font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:rgba(245,185,74,.95);margin-bottom:6px">eMariner+ · Zapovjednički dnevnik</div>
        <div style="font-family:'Outfit',sans-serif;font-size:24px;font-weight:700;line-height:1.2">Svaki ukrcaj, svaki dan plovidbe i povratak doma na jednom mjestu.</div>
      </div>
    </div>
    <div class="hero-welcome-body">
      <div>
        <div class="wz-steps"><i class="${_wz>=0?'on':''}"></i><i class="${_wz>=1?'on':''}"></i><i class="${_wz>=2?'on':''}"></i></div>
        <div class="lbl">Brzo postavljanje · Korak ${_wz+1} od 3</div>
        <h1 style="margin-top:6px">Dobrodošao na brod</h1>
        <p style="color:var(--mu);margin:6px 0 0;font-size:14px;line-height:1.5">Sve postavke spremaju se lokalno na tvoj uređaj i rade bez interneta na platformi ili brodu.</p>
      </div>
      ${_wz===0?step0:_wz===1?step1:step2}
      <div style="display:flex;gap:8px;flex-wrap:wrap;border-top:1px solid var(--ln);padding-top:12px">
        ${_wz<2?`<button class="btn" style="flex:1" onclick="loadDemo()">Isprobaj s oglednim podacima</button>`:''}
        <button class="btn btn-ghost" style="flex:1" onclick="$('#fi').click()">Uvezi JSON kopiju</button>
      </div>
    </div>
  </div>`;
}

/* Home Action & Summary Helpers */
function nextTourInfo(){const L=srt(S.sea,'from',1)[0];if(!L||!L.to||curTour()||S.sea.some(c=>pd(c.from)>T))return null;const f=iso(pd(L.to)+S.rot*D);return{L,f,t:iso(pd(f)+S.rot*D)}}
function nextTour(){const n=nextTourInfo();if(!n)return;const sn=snap(),L=n.L;S.sea.push({co:L.co||'',ship:L.ship||'',type:L.type||'',rank:L.rank||'',from:n.f,to:n.t,pay:''});logAdd({d:n.f,t:'Ukrcaj: '+(L.ship||'')});save();R(1);hap(15);snack('Tura dodana: '+fd(n.f).slice(0,5)+'. – '+fd(n.t).slice(0,5)+'.',sn)}

function quickBoard(){
  const on=curTour(),sn=snap();
  if(on){on.to=td;logAdd({d:td,t:'Iskrcaj: '+(on.ship||'')});save();R(1);hap([20,40,20]);snack('Iskrcaj zabilježen',sn)}
  else{
    const L=srt(S.sea,'from',1)[0]||{},nx=srt(S.sea.filter(c=>pd(c.from)>T),'from')[0];
    if(nx&&nx.from==td){toast('Ukrcaj je već upisan');return}
    S.sea.push({co:L.co||'',ship:L.ship||'',type:L.type||'',rank:L.rank||'',from:td,to:'',pay:''});
    logAdd({d:td,t:'Ukrcaj: '+(L.ship||'')});save();R(1);hap([20,40,20]);snack('Ukrcaj zabilježen',sn);
  }
}

function quickActHtml(){
  const on=curTour();let lab=null;
  if(on){const e=on.to?pd(on.to):pd(on.from)+S.rot*D;if((e-T)/D<=3&&on.to!=td)lab='Iskrcao sam se danas'}
  else{const nx=srt(S.sea.filter(c=>pd(c.from)>T),'from')[0],fn=srt(S.sea.filter(c=>c.to&&pd(c.to)<=T),'to',1)[0],b=nx?pd(nx.from):(fn?pd(fn.to)+S.rot*D:null);if(b!=null&&(b-T)/D<=3)lab='Ukrcao sam se danas'}
  if(lab)return`<button class="btn btn-primary" style="width:100%" onclick="quickBoard()">${lab}</button>`;
  const nt=nextTourInfo();
  if(nt)return`<button class="btn" style="width:100%" onclick="nextTour()">＋ Planiraj iduću turu (${fd(nt.f).slice(0,5)}.)</button>`;
  return'';
}

function askQ(){
  if(S.askSn===td||!S.sea.length)return null;
  const on=curTour();
  if(on){if(!on.to){const e=pd(on.from)+S.rot*D;if(e<T)return{k:'a',n:Math.round((T-e)/D),f:iso(e)}}return null}
  const n=nextTourInfo();if(n&&pd(n.f)<T)return{k:'b',n:Math.round((T-pd(n.f))/D),f:n.f};
  const L=srt(S.sea.filter(c=>c.to&&pd(c.to)<=T),'to',1)[0];
  if(L&&!(+L.pay>0)&&PM().d<=0)return{k:'c',L,i:S.sea.indexOf(L)};
  return null;
}
function askLine(){
  const q=askQ();if(!q)return'';
  const b=(k,l,p)=>`<button${p?' class="p"':''} onclick="askAct('${k}')">${l}</button>`;
  if(q.k=='a')return`<div class="askq">Planirani iskrcaj (${fd(q.f)}) je prošao prije ${q.n} ${dn(q.n)}.<div>${b('a1','Iskrcao sam se tada',1)}${b('a2','Danas')}${b('x','Ne sada')}</div></div>`;
  if(q.k=='b')return`<div class="askq">Ukrcaj je bio planiran ${fd(q.f)}. Jesi li se ukrcao?<div>${b('b1','Da, tada',1)}${b('b2','Danas')}${b('x','Ne sada')}</div></div>`;
  return`<div class="askq">Tura ${fd(q.L.from)} – ${fd(q.L.to)} nema upisanu plaću.<div>${b('c1','Upiši',1)}${b('x','Ne sada')}</div></div>`;
}
function askAct(k){
  const sn=snap();if(k=='x'){S.askSn=td;save();R();return}
  const q=askQ();if(!q)return;
  if(k=='a1'||k=='a2'){const on=curTour();on.to=k=='a1'?q.f:td;logAdd({d:on.to,t:'Iskrcaj: '+(on.ship||'')});save();R(1);snack('Iskrcaj zabilježen',sn);return}
  if(k=='b1'||k=='b2'){const L=srt(S.sea,'from',1)[0],f=k=='b1'?q.f:td;S.sea.push({co:L.co||'',ship:L.ship||'',type:L.type||'',rank:L.rank||'',from:f,to:'',pay:''});logAdd({d:f,t:'Ukrcaj: '+(L.ship||'')});save();R(1);snack('Ukrcaj zabilježen',sn);return}
  if(k=='c1')ed('sea',q.i);
}

function nextStep(){
  const A=S.sea;if(!A.length)return'';
  const L=[],on=curTour(),nx=srt(A.filter(c=>pd(c.from)>T),'from')[0],fn=srt(A.filter(c=>c.to&&pd(c.to)<=T),'to',1)[0];
  let b=null;if(nx)b=pd(nx.from);else{const t=on||fn;if(t)b=(t.to?pd(t.to):pd(t.from)+S.rot*D)+S.rot*D}
  if(b!=null){
    const e=b+S.rot*D,it=[...S.certs,...S.docs].filter(x=>x.exp&&pd(x.exp)<=e).sort((a,c)=>a.exp.localeCompare(c.exp)),
      pre=it.filter(x=>pd(x.exp)<b),du=it.filter(x=>pd(x.exp)>=b),
      nm=a=>a.slice(0,2).map(x=>esc(x.n)).join(', ')+(a.length>2?' +'+(a.length-2):'');
    if(pre.length)L.push([3,`${nm(pre)} ističe prije ukrcaja (${fd(iso(b))})`,"go('docs')"]);
    if(du.length)L.push([2,`${nm(du)} ističe tijekom iduće ture`,"go('docs')"]);
    const dd=(b-T)/D;
    if(dd<=7&&dd>=0){const tot=S.pack.reduce((a,c)=>a+c.i.length,0),dn2=S.pack.reduce((a,c)=>a+c.i.filter(x=>x.d).length,0);if(tot&&dn2<tot)L.push([2,`Pakiranje: ${dn2} od ${tot} stavki spakirano`,"go('pack')"])}
  }
  const np=srt(A.filter(c=>c.to&&pd(c.to)<=T&&pd(c.to)>=T-14*D&&!(+c.pay>0)),'to',1)[0];
  if(np)L.push([2,`Upiši plaću za turu ${fd(np.from).slice(0,5)}.–${fd(np.to).slice(0,5)}.`,`ed('sea',${A.indexOf(np)})`]);
  const ge=S.goals.map((g,j)=>[g,goalEta(j)]).filter(x=>x[1]&&x[1].d).sort((a,c)=>a[1].d-c[1].d)[0];
  if(ge)L.push([1,'Cilj "'+esc(ge[0].n)+'": ~'+fd(iso(ge[1].d)).slice(3),"go('money')"]);
  if(!S.lb||(T-pd(S.lb))/D>30)L.push([1,'Izradi sigurnosnu kopiju podataka',"go('set')"]);
  L.sort((a,c)=>c[0]-a[0]);
  if(!L.length)return`<div style="font-size:13px;color:var(--mu);padding-top:4px">Sve je uredno. Nema hitnih podsjetnika.</div>`;
  return L.slice(0,3).map(([sv,t,f])=>`<button class="ns" onclick="${f}"><span style="flex:1">${t}</span><span class="ns-sev" style="color:${sv==3?'var(--red)':sv==2?'var(--ac)':'var(--mu)'}">${sv==3?'Hitno':sv==2?'Uskoro':'Info'}</span><b>›</b></button>`).join('');
}

function liveCard(){
  const on=curTour();if(!on)return'';
  const ex=payEst(on);if(!ex)return'';
  const t0=new Date(on.from+'T00:00:00').getTime(),t1=on.to?new Date(on.to+'T00:00:00').getTime()+D:t0+(S.rot+1)*D;
  const k=Math.max(0,Math.min(1,(Date.now()-t0)/(t1-t0))),days=(t1-t0)/D,g=S.goals[0],est=!(+on.pay>0);
  let gh='';
  if(g&&+g.amt>0){
    const a=+g.amt,sv=+g.saved||0,p1=Math.min(100,sv/a*100),p2=Math.min(100,(sv+ex)/a*100);
    gh=`<div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--ln)"><div style="display:flex;justify-content:space-between;font-size:13px"><span>${esc(g.n)}</span><span class="num">${Math.round((sv+ex)/a*100)}%</span></div><div class="pbar" style="margin:8px 0 6px"><div class="pbar-proj" style="width:${p2}%"></div><div class="pbar-fill" style="width:${p1}%"></div></div><div style="font-size:12px;color:var(--mu)">Svaki dan na brodu ≈ +${(ex/days/a*100).toFixed(1).replace('.',',')}% cilja</div></div>`;
  }
  return`<div style="padding-bottom:14px;border-bottom:1px solid var(--ln)">
    <div style="display:flex;justify-content:space-between"><span class="lbl">Zarada ove ture</span><span class="lbl">${est?'Procjena':'Upisana plaća'}</span></div>
    <div id="live" class="num mny" onclick="S.hide=!S.hide;save();R()" data-a="${t0}" data-b="${t1}" data-e="${ex}" style="font-size:32px;font-weight:700;letter-spacing:-.02em;margin:6px 0 2px;cursor:pointer"><span id="lv">${fm(ex*k)}</span> <small style="font-size:14px;color:var(--mu);font-weight:500">${esc(S.cur)}</small></div>
    <div style="font-size:12px;color:var(--mu)"><span class="mny">≈ +${n2(ex/days)} ${esc(S.cur)} dnevno · ukupno ${n2(ex)} ${esc(S.cur)}</span></div>
    ${gh}
  </div>`;
}
function crewTimes(tz){
  const now=new Date(),home=now.toLocaleTimeString('hr-HR',{hour:'2-digit',minute:'2-digit'});
  const off=Number(tz);
  const ship=isNaN(off)?home:new Date(now.getTime()+off*36e5).toISOString().slice(11,16);
  return{home,ship,lbl:isNaN(off)?'Lokalno':'UTC'+(off>=0?'+'+off:off)};
}
function editCrewChange(){
  const c=S.crew||{};
  form('Smjena posade i putovanje',[
    {k:'port',l:'Luka ukrcaja / iskrcaja'},
    {k:'heli',l:'Helidrom / transfer'},
    {k:'flight',l:'Broj leta / relacija'},
    {k:'agent',l:'Kontakt agenta / agencije'},
    {k:'tz',l:'Vremenska zona broda (UTC pomak, npr. 1 ili -3)',t:'number'},
    {k:'note',l:'Napomena za putovanje'}
  ],c,o=>{S.crew={...o,tz:o.tz===''?1:+o.tz}});
}
function openCrewChange(){
  const c=S.crew||{},ct=crewTimes(c.tz??1);
  sheet(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><b style="font-family:'Outfit',sans-serif;font-size:18px">Smjena posade i sat</b><button class="btn" style="min-height:36px;padding:6px 12px;font-size:12px" onclick="$('#mn').close();editCrewChange()">Uredi</button></div>
  <div class="crew-clocks" style="margin-bottom:14px">
    <div><div class="lbl">Doma</div><div id="cc-hm" class="crew-clock-val">${ct.home}</div></div>
    <div><div class="lbl">Brod (${ct.lbl})</div><div id="cc-sh" class="crew-clock-val" style="color:var(--ac)">${ct.ship}</div></div>
  </div>
  <div class="list-wrap">
    <div class="row"><span>Luka</span><b class="r">${esc(c.port||'Nije upisano')}</b></div>
    <div class="row"><span>Helidrom / Transfer</span><b class="r">${esc(c.heli||'—')}</b></div>
    <div class="row"><span>Let</span><b class="r">${esc(c.flight||'—')}</b></div>
    <div class="row"><span>Agent</span><b class="r">${esc(c.agent||'—')}</b></div>
  </div>
  ${c.note?`<div style="margin-top:12px;font-size:13px;color:var(--mu)">${esc(c.note)}</div>`:''}
  <button class="btn" style="width:100%;margin-top:14px" onclick="$('#mn').close()">Zatvori</button>`);
}
function shareCountdown(){
  const h=window.__hero;if(!h)return;
  const n=Math.max(0,Math.abs(Math.round(h.rem)));
  const title=h.m=='on'?(n===0?'Danas doma!':'Doma za '+n+' '+dn(n)):'Ukrcaj za '+n+' '+dn(n);
  const on=curTour(),sub=(on&&on.ship?on.ship+' · ':'')+fd(h.end);
  shareCard(title,sub,[['Status',h.m=='on'?'Na moru':'Kod kuće'],['Napredak',Math.round(Math.min(1,h.p)*100)+'%'],['Rotacija',S.rot+'/'+S.rot]],'odbrojavanje-'+td+'.png');
}

setInterval(()=>{
  if(document.hidden)return;
  const e=$('#live');
  if(e){const a=+e.dataset.a,b=+e.dataset.b,x=+e.dataset.e;$('#lv').textContent=fm(x*Math.max(0,Math.min(1,(Date.now()-a)/(b-a))))}
  const hm=$('#cc-hm'),sh=$('#cc-sh');
  if(hm&&sh){const ct=crewTimes((S.crew||{}).tz??1);hm.textContent=ct.home;sh.textContent=ct.ship}
},1000);

function sumCard(){
  const c=srt(S.sea.filter(c=>c.to&&pd(c.to)<=T&&pd(c.to)>=T-5*D),'to',1)[0];
  if(!c||curTour())return'';
  const d=cd(c),pay=+c.pay||0,i=S.sea.indexOf(c);
  return`<div class="surface" style="padding:18px 20px">
    <div class="lbl">Tura završena</div>
    <div style="font-family:'Outfit',sans-serif;font-size:21px;font-weight:600;margin:4px 0 10px">Dobrodošao doma</div>
    <div style="display:flex;gap:18px;flex-wrap:wrap;color:var(--mu);font-size:13px">
      <span><b class="num" style="color:var(--tx);font-size:18px">${n2(d)}</b> dana</span>
      <span><b class="num" style="color:var(--tx);font-size:18px">${S.trv}</b> putovanje</span>
      ${pay?`<span class="mny"><b class="num" style="color:var(--tx);font-size:18px">${n2(pay)}</b> ${esc(S.cur)}</span>`:''}
    </div>
    <button class="btn" style="margin-top:14px" onclick="shareTour(${i})">Podijeli sažetak</button>
  </div>`;
}

function evCard(){
  if(!S.ev.length)return'';
  const A=tl(),L=S.ev.map(e=>({e,m:nextOcc(e)})).filter(x=>x.m&&x.m-T<=150*D).sort((a,b)=>a.m-b.m).slice(0,3);
  if(!L.length)return'';
  return`<div class="surface" style="padding:18px 20px">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><span class="lbl">Nadolazeći važni datumi</span><button class="mx" style="min-height:28px;padding:0" onclick="go('cal')">Kalendar ›</button></div>
    ${L.map(({e,m})=>{
      const dd=Math.round((m-T)/D),on=where(m,A)=='on';
      return`<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-top:1px solid var(--ln)"><span>${esc(e.n)}<small style="display:block;color:var(--mu);font-size:12px">${dow(iso(m))}, ${fd(iso(m))} · ${dd==0?'danas':'za '+dd+' '+dn(dd)}</small></span><span style="font-size:12px;font-weight:600;color:${on?'var(--ac)':'var(--grn)'}">${on?'Na moru':'Doma'}</span></div>`;
    }).join('')}
  </div>`;
}

function setSlide(i){S.sl=i;save();R(1)}

V.home=()=>{
  if(!S.sea.length)return welcome2();
  const cy=+td.slice(0,4),f=Math.min(...S.sea.map(c=>pd(c.from))),cur=ys(cy);
  const home=Math.max(0,(T-Math.max(f,pd(cy+'-01-01')))/D+1-cur.on);
  const on=curTour(),fin=srt(S.sea.filter(c=>c.to&&pd(c.to)<T),'to',1)[0],nxt=srt(S.sea.filter(c=>pd(c.from)>T),'from')[0];
  let st=null;
  if(on){const el=(T-pd(on.from))/D+1;if(on.to){const tot=cd(on);st={m:'on',p:el/tot,rem:(pd(on.to)-T)/D,end:on.to,el,tot}}else{st={m:'on',p:el/(S.rot+1),rem:S.rot+1-el,end:iso(pd(on.from)+S.rot*D),el,tot:S.rot+1}}}
  else if(nxt){const a0=fin?pd(fin.to):T;st={m:'home',p:pd(nxt.from)>a0?(T-a0)/(pd(nxt.from)-a0):1,rem:(pd(nxt.from)-T)/D,end:nxt.from}}
  else if(fin){const el=(T-pd(fin.to))/D;st={m:'home',p:el/S.rot,rem:S.rot-el,end:iso(pd(fin.to)+S.rot*D)}}

  const P=proj(cy),t=cur.on+cur.tv,all=S.sea.reduce((a,c)=>a+ov(c,f,T),0),nT=S.sea.filter(c=>pd(c.from)<=T).length,tt=all+nT*S.trv;
  const sl=S.sl||0;

  let stageBody='';
  if(sl===0&&st){
    const hm=S.hero||'sun';
    if(hm=='ring'){
      const lab=st.m=='on'?(st.rem>=0?'Dana do doma<br>'+fd(st.end):'Dana preko plana<br>iskrcaj nije unesen'):(st.rem>=0?'Dana do ukrcaja<br>'+fd(st.end):'Dana preko plana<br>ukrcaj nije unesen');
      const m=heroMeta(st,on);
      stageBody=ringBox(st.p,Math.abs(st.rem),lab,st.m=='on'?'':'var(--grn)',Math.abs(st.rem),heroFooterHtml(st,m));
    }else if(hm=='hor')stageBody=horSlide(st,on);
    else if(hm=='tide')stageBody=tideSlide(st,on);
    else stageBody=sunSlide(st,on);
  }else if(sl===1){
    stageBody=ringBox(t/S.thr,n2(t),'od '+S.thr+' dana plovidbe u '+cy+'.'+(P?'<br>Procjena do 31.12.: ~'+n2(P.tot)+' dana':''),t>=S.thr?'var(--grn)':'var(--ac)',t);
  }else{
    stageBody=ringBox(all/((T-f)/D+1),n2(tt),'ukupno dana plovidbe<br>'+n2(all)+' na brodu + '+nT*S.trv+' putovanje','var(--tx)',tt);
  }

  let yl='';
  for(let y=cy;y>=new Date(f).getUTCFullYear();y--){
    const q=ys(y),d=q.on+q.tv;
    yl+=`<div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--ln)"><div style="width:44px;color:var(--mu);font-size:13px;font-weight:600">${y}</div><div class="pbar" style="flex:1"><div class="bar pbar-fill" style="width:${Math.min(100,d/S.thr*100)}%"></div></div><div class="num" style="width:58px;text-align:right;font-size:13px;font-weight:600">${n2(d)} d</div></div>`;
  }

  const nHome=(S.home||[]).filter(h=>!h.d).length;
  const pctThr=Math.min(100,Math.round(t/S.thr*100));
  const modeBtns=sl===0?`<div class="mode-tabs">${[['sun','Luk'],['hor','Obzor'],['tide','Plima'],['ring','Prsten']].map(([k,l])=>`<button class="${(S.hero||'sun')==k?'on':''}" onclick="setHero('${k}')">${l}</button>`).join('')}</div>`:'';

  return`${askLine()}
  <div class="bento">
    <div class="bento-hero">
      <div id="stage" class="surface stage-card">
        <div class="stage-top">
          <div class="lbl">${on&&on.ship?esc(on.ship)+(on.rank?' · '+esc(on.rank):''):'Pregled rotacije · '+S.rot+'/'+S.rot}</div>
          ${modeBtns}
        </div>
        ${stageBody}
        <div>
          <div class="slide-tabs">
            ${[['0','Odbrojavanje'],['1','Prag '+S.thr+' d'],['2','Ukupni staž']].map(([i,l])=>`<button class="${sl==+i?'on':''}" onclick="setSlide(${i})">${l}</button>`).join('')}
          </div>
          <div class="hero-astro-strip">
            <span>Mjesec: ${moonName()}</span>
            <span aria-hidden="true">·</span>
            <span>Sat brod: ${crewTimes((S.crew||{}).tz??1).ship}</span>
            <span aria-hidden="true">·</span>
            <button class="mx" style="min-height:24px;padding:0;font-size:12px" onclick="shareCountdown()">Podijeli karticu ↗</button>
          </div>
        </div>
      </div>

      <div class="surface cmd-panel">
        ${liveCard()}
        <div>
          <div class="lbl" style="margin-bottom:10px">Brze radnje</div>
          <div class="cmd-actions">
            <button class="cmd-btn" onclick="openEntry()">${ico('M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z')}<span>Zapiši dan</span></button>
            <button class="cmd-btn" onclick="openCrewChange()">${ico('M12 2v20M2 12h20M4.9 4.9l14.2 14.2')}<span>Smjena i sat</span></button>
            <button class="cmd-btn" onclick="openHome()">${ico('M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z')}<span>Kući${nHome?' ('+nHome+')':''}</span></button>
            ${S.ig===0?`<button class="cmd-btn" onclick="asstDraw()">${ico('M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z')}<span>Asistent</span></button>`:`<button class="cmd-btn" onclick="gmMenu()">${ico('M6 12h4m-2-2v4m8-3h.01M18 13h.01M5 8h14a3 3 0 013 3v4a3 3 0 01-3 3H5a3 3 0 01-3-3v-4a3 3 0 013-3z')}<span>Igre</span></button>`}
          </div>
          ${quickActHtml()?`<div style="margin-top:10px">${quickActHtml()}</div>`:''}
        </div>
        <div style="border-top:1px solid var(--ln);padding-top:12px;margin-top:auto">
          <div class="lbl" style="margin-bottom:6px">Danas</div>
          ${nextStep()}
        </div>
      </div>
    </div>

    <div class="kpi-strip">
      <div class="kpi-cell"><div class="lbl">Na brodu (${cy})</div><div class="kpi-val cu" data-v="${cur.on}">${n2(cur.on)}</div><div class="kpi-sub">dana plovidbe</div></div>
      <div class="kpi-cell"><div class="lbl">Putovanje</div><div class="kpi-val cu" data-v="${cur.tv}">${n2(cur.tv)}</div><div class="kpi-sub">priznati dani</div></div>
      <div class="kpi-cell"><div class="lbl">Kod kuće</div><div class="kpi-val cu" data-v="${home}">${n2(home)}</div><div class="kpi-sub">slobodnih dana</div></div>
      <div class="kpi-cell"><div class="lbl">Porezni prag (${S.thr} d)</div><div class="kpi-val">${pctThr}%</div><div class="pbar" style="margin-top:8px"><div class="pbar-fill" style="width:${pctThr}%;background:${t>=S.thr?'var(--grn)':'var(--ac)'}"></div></div></div>
    </div>

    <div class="grid-2">
      <div style="display:flex;flex-direction:column;gap:16px">
        ${sumCard()}
        ${yl?`<div class="surface" style="padding:18px 20px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span class="lbl">Dani plovidbe po godinama</span><button class="mx" style="min-height:28px;padding:0" onclick="go('stat')">Statistika ›</button></div>${yl}</div>`:''}
      </div>
      <div style="display:flex;flex-direction:column;gap:16px">
        ${evCard()}
        ${allocCard()}
      </div>
    </div>
  </div>`;
};
