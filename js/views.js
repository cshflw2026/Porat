/* eMariner+ Views: Sea Service, Calendar, Stats, Career, Badges, Docs, Money, Packing, CV, Settings */
function bkb(){return S.sea.length&&(!S.lb||(T-pd(S.lb))/D>30)?`<div class="banner" onclick="go('set')"><span>Preporuka: napravi sigurnosnu kopiju podataka (zadnja kopija starija od 30 dana).</span><b>Postavke ›</b></div>`:''}

/* ---- Staž & Smjene ---- */
function printSeaRecord(){
  const A=srt(S.sea,'from',1),totD=A.reduce((s,c)=>s+cd(c),0),c=S.cv||{};
  const rows=A.map(x=>`<tr><td style="padding:6px 8px;border-bottom:1px solid #cbd5e1">${esc(x.co)}</td><td style="padding:6px 8px;border-bottom:1px solid #cbd5e1">${esc(x.ship||'—')}</td><td style="padding:6px 8px;border-bottom:1px solid #cbd5e1">${esc(x.type||'—')}</td><td style="padding:6px 8px;border-bottom:1px solid #cbd5e1">${esc(x.rank||'—')}</td><td style="padding:6px 8px;border-bottom:1px solid #cbd5e1;white-space:nowrap">${fd(x.from)} – ${x.to?fd(x.to):'u tijeku'}</td><td style="padding:6px 8px;border-bottom:1px solid #cbd5e1;text-align:right;font-weight:600">${n2(cd(x))}</td></tr>`).join('');
  printSheet('Evidencija plovidbe (Sea Service)',`<h2 style="margin:0 0 4px">Evidencija pomorskog staža</h2><div style="color:#475569;font-size:13px;margin-bottom:12px">${esc(c.name||S.nm||'Pomorac')} · Ukupno ${A.length} tura · ${n2(totD)} dana na moru · Ispis ${fd(td)}</div><table style="width:100%;border-collapse:collapse;font-size:12.5px"><thead><tr style="background:#f1f5f9;text-align:left"><th style="padding:6px 8px">Kompanija</th><th style="padding:6px 8px">Brod</th><th style="padding:6px 8px">Tip</th><th style="padding:6px 8px">Čin</th><th style="padding:6px 8px">Razdoblje</th><th style="padding:6px 8px;text-align:right">Dana</th></tr></thead><tbody>${rows}</tbody></table>`);
}
V.sea=()=>{
  const A=srt(S.sea,'from',1),totD=S.sea.reduce((s,c)=>s+cd(c),0),on=curTour(),nt=nextTourInfo();
  const stale=S.sea.find(c=>!c.to&&(T-pd(c.from))/D>S.rot+7);
  const gapWarn=stale?`<div class="banner" onclick="ed('sea',${S.sea.indexOf(stale)})"><span>Tura na ${esc(stale.ship||'brodu')} od ${fd(stale.from)} još nema upisan datum iskrcaja.</span><b>Uredi ›</b></div>`:'';
  const kpi=S.sea.length?`<div class="kpi-strip" style="margin-bottom:16px;grid-template-columns:repeat(3,1fr)">
    <div class="kpi-cell"><div class="lbl">Ukupno tura</div><div class="kpi-val">${S.sea.length}</div></div>
    <div class="kpi-cell"><div class="lbl">Dani na brodu</div><div class="kpi-val">${n2(totD)}</div></div>
    <div class="kpi-cell" style="border-right:0"><div class="lbl">Status</div><div class="kpi-val" style="font-size:18px;color:${on?'var(--ac)':'var(--grn)'}">${on?'Na moru':'Kod kuće'}</div></div>
  </div>`:'';
  const topBtn=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">${nt?`<button class="btn" onclick="nextTour()">＋ Iduća tura · ukrcaj ${fd(nt.f).slice(0,5)}.</button>`:''}${S.sea.length?`<button class="btn" onclick="printSeaRecord()">PDF / Ispis staža</button>`:''}</div>`;
  return bkb()+gapWarn+kpi+topBtn+list('sea',A,c=>`<div><div style="font-weight:600">${esc(c.co)}${act(c)?` <span style="color:var(--grn);font-size:12px;font-weight:600">· U tijeku</span>`:''}</div><small>${esc(c.ship||'Brod nije upisan')}${c.rank?' · '+esc(c.rank):''}${c.type?' · '+esc(c.type):''}</small></div><div class="r">${n2(cd(c)+S.trv)} d<small>${fd(c.from)} – ${c.to?fd(c.to):'na brodu'}${c.pay?' · <span class="mny">'+n2(c.pay)+' '+esc(S.cur)+'</span>':''}</small></div>`)+`<button class="fab" onclick="add('sea')">+</button>`;
};

function quickShift(h,ot,note){
  const sn=snap();
  S.shifts=S.shifts||[];
  S.shifts.push({d:td,h:String(h),ot:String(ot),note});
  save();R();hap(10);snack('Smjena upisana: '+h+'h',sn);
}
V.shifts=()=>{
  const A=srt(S.shifts||[],'d',1),w7=A.filter(x=>pd(x.d)>=T-6*D&&pd(x.d)<=T),w30=A.filter(x=>pd(x.d)>=T-29*D&&pd(x.d)<=T);
  const h7=w7.reduce((s,x)=>s+(+x.h||0),0),rest7=Math.max(0,7*24-h7),ot30=w30.reduce((s,x)=>s+(+x.ot||0),0);
  const last=A[0],rest24=last?Math.max(0,24-(+last.h||0)-(+last.ot||0)):24;
  const mlcOk=rest24>=10&&(w7.length<7||rest7>=77);
  return`<div class="kpi-strip" style="margin-bottom:16px">
    <div class="kpi-cell"><div class="lbl">Rad (zadnjih 7 d)</div><div class="kpi-val">${n2(h7)}h</div><div class="kpi-sub">odmor ${n2(rest7)}h</div></div>
    <div class="kpi-cell"><div class="lbl">Odmor (zadnji dan)</div><div class="kpi-val" style="color:${rest24>=10?'var(--grn)':'var(--red)'}">${n2(rest24)}h</div><div class="kpi-sub">min. 10h / 24h</div></div>
    <div class="kpi-cell"><div class="lbl">Prekovremeni (30 d)</div><div class="kpi-val">${n2(ot30)}h</div><div class="kpi-sub">dodatni sati</div></div>
    <div class="kpi-cell"><div class="lbl">MLC / STCW</div><div class="kpi-val" style="font-size:18px;color:${mlcOk?'var(--grn)':'var(--red)'}">${mlcOk?'Uredno':'Pazi odmor'}</div><div class="kpi-sub">min. 77h / 7 dana</div></div>
  </div>
  <div class="surface" style="padding:16px 18px;margin-bottom:14px">
    <div class="lbl" style="margin-bottom:10px">Brzi upis za danas (${fd(td)})</div>
    <div class="chips" style="margin:0">
      <button onclick="quickShift(12,0,'Redovna 12h smjena')">+ 12h smjena</button>
      <button onclick="quickShift(8,0,'Dnevna 8h straža')">+ 8h dnevna</button>
      <button onclick="quickShift(12,2,'12h + 2h prekovremeno')">+ 12h + 2h OT</button>
      <button onclick="ed('shifts',-1,{d:td,h:'12',ot:'0',note:''})">Prilagođeno…</button>
    </div>
  </div>`
  +(A.length?list('shifts',A,x=>{
    const tot=(+x.h||0)+(+x.ot||0),r=Math.max(0,24-tot);
    return`<div><b>${fd(x.d)} · ${dow(x.d)}</b><small>${esc(x.note||'Smjena')}</small></div><div class="r">${n2(tot)}h<small style="color:${r>=10?'var(--grn)':'var(--red)'}">odmor ${n2(r)}h${+x.ot?' · +'+n2(x.ot)+'h OT':''}</small></div>`;
  }):empty('Nema upisanih smjena','Bilježi dnevne sate rada i prati zakonski odmor po MLC/STCW pravilima.',`<button class="btn btn-primary" onclick="ed('shifts',-1,{d:td,h:'12',ot:'0',note:''})">Upiši prvu smjenu</button>`))
  +`<button class="fab" onclick="ed('shifts',-1,{d:td,h:'12',ot:'0',note:''})">+</button>`;
};

/* ---- Kalendar i važni datumi ---- */
function tl(){const a=S.sea.map(c=>{const f=pd(c.from);return{f,e:c.to?pd(c.to):f+S.rot*D,k:'e',c}});if(!a.length)return a;let b=Math.max(...a.map(x=>x.e))+S.rot*D;const lim=T+550*D;while(b<lim){const e=b+S.rot*D;if(e>=T)a.push({f:b,e,k:'s'});b=e+S.rot*D}return a}
const evOn=q=>S.ev.filter(e=>e.d&&(e.rep=='god'?e.d.slice(5)==q.slice(5):e.d==q));
function nextOcc(e){if(!e.d)return null;if(e.rep=='god'){const y=+td.slice(0,4),f=yy=>{const m=pd(yy+e.d.slice(4));return isNaN(m)?pd(yy+'-02-28'):m};let m=f(y);if(m<T)m=f(y+1);return m}const m=pd(e.d);return m>=T?m:null}
const where=(ms,A)=>A.find(t=>t.f<=ms&&ms<=t.e)?'on':'home';
function cm(n){const[y,m]=(S.cm||td.slice(0,7)).split('-').map(Number),d=new Date(y,m-1+n,1);S.cm=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');R()}

let _selDay=null;
function dayDetailHtml(q){
  const A=tl(),ms=pd(q),x=A.find(t=>t.f<=ms&&ms<=t.e),evs=evOn(q);
  const exs=[...S.certs.map(c=>({...c,t:'Certifikat'})),...S.docs.map(c=>({...c,t:'Dokument'}))].filter(c=>c.exp==q);
  let st;
  if(x){const a=Math.round((ms-x.f)/D)+1,b=Math.round((x.e-x.f)/D)+1;st=(x.k=='e'?'Na brodu':'Na brodu (plan po rotaciji)')+' · dan '+a+' od '+b+(x.c&&x.c.ship?' · '+esc(x.c.ship):'')}
  else st='Kod kuće';
  return`<div class="lbl">${dow(q)}, ${fd(q)}</div><div style="font-family:'Outfit',sans-serif;font-size:19px;font-weight:600;margin:6px 0 12px">${st}</div>`
    +evs.map(e=>`<div style="padding:10px 0;border-top:1px solid var(--ln)">${esc(e.n)}<small style="display:block;color:var(--mu);font-size:12px">Važan datum${e.rep?' · svake godine':''}</small></div>`).join('')
    +exs.map(c=>`<div style="padding:10px 0;border-top:1px solid var(--ln)">${esc(c.n)}<small style="display:block;color:var(--red);font-size:12px">${c.t} ističe</small></div>`).join('')
    +`<div style="margin-top:14px"><button class="btn" onclick="if($('#mn').open)$('#mn').close();ed('ev',-1,{d:'${q}',rep:''})">+ Važan datum za ovaj dan</button></div>`;
}
function dayInfo(q){
  _selDay=q;
  if(innerWidth>=1024){const p=$('#cal-ins');if(p){p.innerHTML=dayDetailHtml(q);return}}
  sheet(dayDetailHtml(q));
}
function monthPick(y){
  const cur=S.cm||td.slice(0,7);
  sheet(`<div class="mh" style="padding:0 0 12px"><button onclick="monthPick(${y-1})" aria-label="Prethodna godina">‹</button><b>${y}</b><button onclick="monthPick(${y+1})" aria-label="Sljedeća godina">›</button></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${MON.map((m,i)=>{const v=y+'-'+String(i+1).padStart(2,'0');return`<button class="btn" style="height:46px;${cur==v?'border-color:var(--ac);color:var(--ac)':''}" onclick="S.cm='${v}';$('#mn').close();R()">${m.slice(0,3)}</button>`}).join('')}</div>`);
}

function wkView(){
  const A=tl(),o=S.wk||0,m0=T-((new Date(T).getUTCDay()+6)%7)*D+o*7*D,ex=[...S.certs,...S.docs];
  let h=`<div class="surface" style="padding:18px"><div class="mh"><button onclick="S.wk=(S.wk||0)-1;R()" aria-label="Prethodni tjedan">‹</button><b>${fd(iso(m0)).slice(0,5)}. – ${fd(iso(m0+6*D)).slice(0,5)}.</b><button onclick="S.wk=(S.wk||0)+1;R()" aria-label="Sljedeći tjedan">›</button></div><div class="list-wrap">`;
  for(let i=0;i<7;i++){
    const ms=m0+i*D,q=iso(ms),x=A.find(t=>t.f<=ms&&ms<=t.e),tg=[...evOn(q).map(e=>e.n),...ex.filter(c=>c.exp==q).map(c=>'Istek: '+c.n)];
    h+=`<div class="row" onclick="dayInfo('${q}')" style="${q==td?'background:var(--ac-soft)':''}"><div><b>${WD[i]} ${fd(q).slice(0,5)}.</b><small>${esc(tg.join(' · ')||'Nema događaja')}</small></div><div class="r" style="color:${x?'var(--ac)':'var(--grn)'}">${x?(x.k=='e'?'Na brodu':'Plan')+'<small>dan '+(Math.round((ms-x.f)/D)+1)+'</small>':'Doma'}</div></div>`;
  }
  return h+'</div></div>';
}

V.cal=()=>{
  const f=S.cmode||'m',A=tl(),[y,m]=(S.cm||td.slice(0,7)).split('-').map(Number);
  const first=(new Date(y,m-1,1).getDay()+6)%7,dim=new Date(y,m,0).getDate(),ex=[...S.certs,...S.docs].map(x=>x.exp).filter(Boolean);
  let cells='';for(let i=0;i<first;i++)cells+='<div></div>';
  for(let d=1;d<=dim;d++){
    const q=`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`,ms=pd(q),x=A.find(t=>t.f<=ms&&ms<=t.e),ev=evOn(q).length,xp=ex.includes(q);
    cells+=`<button class="cd ${x?x.k:''} ${q==td?'t':''} ${(first+d-1)%7>4?'we':''} ${x&&ms==x.f?'bd':''} ${x&&ms==x.e?'dd':''}" data-d="${q}" onclick="dayInfo('${q}')"><span>${d}</span>${mo(q)}${ev||xp?`<u>${ev?'<b style="background:var(--grn)"></b>':''}${xp?'<b style="background:var(--red)"></b>':''}</u>`:''}</button>`;
  }
  const up=[...S.ev].sort((a,b)=>(nextOcc(a)||9e15)-(nextOcc(b)||9e15));
  const calCard=f=='w'?wkView():`<div class="surface" style="padding:18px">
    <div class="mh"><button onclick="cm(-1)" aria-label="Prethodni mjesec">‹</button><div style="display:flex;align-items:center;gap:4px"><button class="mt" onclick="monthPick(${y})">${MON[m-1]} ${y} ▾</button>${(S.cm||td.slice(0,7))!=td.slice(0,7)?`<button class="mt" style="color:var(--ac);font-size:13px" onclick="S.cm=td.slice(0,7);R()">Danas</button>`:''}</div><button onclick="cm(1)" aria-label="Sljedeći mjesec">›</button></div>
    <div class="cg">${WD.map(w=>`<i>${w}</i>`).join('')}${cells}</div>
    <div class="lg"><span><b style="background:rgb(var(--acr)/.5)"></b>Na brodu</span><span><b style="border:1.5px dashed rgb(var(--acr)/.6)"></b>Plan rotacije</span><span><b style="background:var(--grn);border-radius:50%;width:8px;height:8px"></b>Važan datum</span><span><b style="background:var(--red);border-radius:50%;width:8px;height:8px"></b>Istek</span></div>
  </div>`;

  const sidePanel=`<div style="display:flex;flex-direction:column;gap:16px">
    <div id="cal-ins" class="surface" style="padding:18px">${dayDetailHtml(_selDay||td)}</div>
    <div>
      <div class="sec-head" style="padding-top:4px"><h2>Važni datumi</h2><button class="btn" style="min-height:36px;padding:6px 12px;font-size:12px" onclick="ed('ev',-1)">+ Dodaj</button></div>
      ${list('ev',up,e=>{
        const o=nextOcc(e),on=o&&where(o,A)=='on',dd=o?Math.round((o-T)/D):null;
        return`<div><b>${esc(e.n)}</b><small>${o?dow(iso(o))+', '+fd(iso(o))+' · '+(dd==0?'danas':'za '+dd+' '+dn(dd)):fd(e.d)+' · prošlo'}${e.rep?' · svake godine':''}</small></div>${o?`<div class="r" style="color:${on?'var(--ac)':'var(--grn)'}">${on?'Na brodu':'Doma'}</div>`:''}`;
      })}
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn" style="flex:1" onclick="schedSheet()">Podijeli raspored (.ics / slika)</button>
      <button class="btn" style="flex:1" onclick="famShare()">Obiteljska poveznica</button>
    </div>
  </div>`;

  return`<div class="chips">${[['m','Mjesec'],['w','Tjedan']].map(([v,l])=>`<button class="${f==v?'on':''}" onclick="S.cmode='${v}';save();R()">${l}</button>`).join('')}</div>
  <div class="bento-cal">${calCard}${sidePanel}</div>
  <button class="fab" onclick="ed('ev',-1)">+</button>`;
};

/* ---- Statistika, Karijera i Značke ---- */
function statTip(id,l,v){const e=$('#'+id);if(e)e.innerHTML=`<span>${esc(l)}</span><b>${esc(v)}</b>`}
function charts(){
  if(!S.sea.length)return'';
  const cy=+td.slice(0,4),Y=S.yr=='all'?cy:+S.yr,A=tl(),j1=pd(Y+'-01-01'),z=pd(Y+'-12-31'),off=(new Date(Y,0,1).getDay()+6)%7,nd=(z-j1)/D+1,cols=Math.ceil((nd+off)/7);
  let hm='',ml='';
  for(let i=0;i<nd;i++){
    const ms=j1+i*D,q=iso(ms),w=Math.floor((i+off)/7),d=(i+off)%7,x=A.find(t=>t.f<=ms&&ms<=t.e),col=x?(x.k=='e'?'var(--ac)':'rgb(var(--acr)/.28)'):'var(--bg2)';
    const st=x?(x.k=='e'?'Na brodu'+(x.c&&x.c.ship?' · '+x.c.ship:''):'Plan rotacije'):'Kod kuće';
    hm+=`<rect class="hm-cell" x="${w*7}" y="${d*7}" width="6" height="6" rx="1.5" fill="${col}"${ms==T?' stroke="var(--tx)" stroke-width="1"':''} onmouseenter="statTip('hm-tip','${fd(q)} (${dow(q)})','${esc(st)}')" onclick="statTip('hm-tip','${fd(q)} (${dow(q)})','${esc(st)}')"><title>${fd(q)} · ${esc(st)}</title></rect>`;
  }
  for(let k=0;k<12;k++){const i=(pd(Y+'-'+String(k+1).padStart(2,'0')+'-01')-j1)/D;ml+=`<span style="position:absolute;left:${(Math.floor((i+off)/7)/cols*100).toFixed(1)}%">${MON[k].slice(0,3)}</span>`}
  const y0=new Date(Math.min(...S.sea.map(c=>pd(c.from)))).getUTCFullYear(),yl=[];
  for(let y=y0;y<=cy;y++){const q=ys(y);yl.push([y,q.on,q.tv])}
  const mx=Math.max(S.thr*1.1,...yl.map(a=>a[1]+a[2])),pitch=310/yl.length,bw=Math.min(46,pitch-10);
  let bars='';
  yl.forEach(([y,on,tv],i)=>{
    const x=20+i*pitch+(pitch-bw)/2,h1=on/mx*100,h2=tv/mx*100,tot=Math.round(on+tv);
    const tip=`statTip('yr-tip','Godina ${y}.','${n2(on)} na brodu + ${n2(tv)} putovanje = ${n2(tot)} d')`;
    bars+=`<g onmouseenter="${tip}" onclick="${tip}"><rect class="vb" x="${x}" y="${120-h1}" width="${bw}" height="${h1}" rx="3" fill="var(--ac)"/><rect class="vb" x="${x}" y="${120-h1-h2}" width="${bw}" height="${h2}" rx="3" fill="#6ea8ff"/><text x="${x+bw/2}" y="135" text-anchor="middle" fill="var(--mu)" font-size="11">${y}</text><text x="${x+bw/2}" y="${120-h1-h2-5}" text-anchor="middle" fill="var(--tx)" font-size="11" font-family="Outfit">${tot}</text></g>`;
  });
  const ty=120-S.thr/mx*100;
  const inc=new Array(nd).fill(0);A.forEach(t=>{for(let ms=Math.max(t.f,j1);ms<=Math.min(t.e,z);ms+=D)inc[(ms-j1)/D]+=1;if(t.e>=j1&&t.e<=z)inc[(t.e-j1)/D]+=S.trv});
  const cum=[];let c0=0;inc.forEach(v=>{c0+=v;cum.push(c0)});
  const m2=Math.max(S.thr*1.1,c0*1.05),px=i=>20+i/(nd-1)*320,py=v=>120-v/m2*100,ti=Y==cy?Math.round((T-j1)/D):(Y<cy?nd-1:-1);
  let p1='',p2='';for(let i=0;i<nd;i+=3){const pt=`${px(i).toFixed(1)} ${py(cum[i]).toFixed(1)}`;if(i<=ti)p1+=(p1?'L':'M')+pt;if(i>=ti-3)p2+=(p2?'L':'M')+pt}
  const ty2=py(S.thr);
  return`<div class="surface" style="padding:18px;margin-bottom:16px"><div class="lbl">Godina ${Y} na jednom pogledu</div><div style="position:relative;height:18px;margin-top:10px;font-size:11px;color:var(--mu)">${ml}</div><svg viewBox="0 0 ${cols*7} 49" width="100%" style="display:block;margin-top:4px">${hm}</svg><div id="hm-tip" class="chart-tip"><span>Dodirni ili prijeđi preko kvadratića za detalj dana</span><b>${Y}.</b></div><div class="lg"><span><b style="background:var(--ac)"></b>Na brodu</span><span><b style="background:rgb(var(--acr)/.28)"></b>Plan</span><span><b style="background:var(--bg2);border:1px solid var(--ln)"></b>Doma</span></div></div>
  <div class="grid-2" style="margin-bottom:16px">
    <div class="surface" style="padding:18px"><div class="lbl">Dani plovidbe po godinama</div><svg viewBox="0 0 350 144" width="100%" style="display:block;margin-top:10px">${bars}<line x1="14" y1="${ty}" x2="340" y2="${ty}" stroke="var(--mu)" stroke-dasharray="3 4"/><text x="340" y="${ty-4}" text-anchor="end" fill="var(--mu)" font-size="11">prag ${S.thr}</text></svg><div id="yr-tip" class="chart-tip"><span>Dodirni stupac godine</span><b>Prag ${S.thr} d</b></div><div class="lg"><span><b style="background:var(--ac)"></b>Na brodu</span><span><b style="background:#6ea8ff"></b>Putovanje</span></div></div>
    <div class="surface" style="padding:18px"><div class="lbl">Skupljeni dani ${Y}</div><svg viewBox="0 0 350 132" width="100%" style="display:block;margin-top:10px"><line x1="20" y1="${ty2}" x2="340" y2="${ty2}" stroke="var(--mu)" stroke-dasharray="3 4"/><text x="340" y="${ty2-4}" text-anchor="end" fill="var(--mu)" font-size="11">prag ${S.thr}</text><path d="${p2}" fill="none" stroke="var(--ac)" stroke-opacity=".45" stroke-width="2.5" stroke-dasharray="3 5" stroke-linecap="round"/><path class="cl" pathLength="100" stroke-dasharray="100 100" d="${p1}" fill="none" stroke="var(--ac)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
  </div>`;
}

function matBlock(){
  const L=S.sea.length?srt(S.sea,'from',1)[0]:{},m={t:S.mx.t??L.type,c:S.mx.c??L.co,r:S.mx.r??L.rank},u=k=>[...new Set(S.sea.map(c=>c[k]).filter(Boolean))];
  const sel=(k,key,l)=>`<label style="display:block;color:var(--mu);font-size:12px;font-weight:600">${l}<select onchange="S.mx.${key}=this.value;save();R()">${u(k).map(o=>`<option ${o==m[key]?'selected':''}>${esc(o)}</option>`).join('')}</select></label>`;
  const by=(k,v)=>S.sea.filter(c=>c[k]==v),days=a=>a.reduce((s,c)=>s+cd(c),0),span=a=>a.length?(Math.max(...a.map(seaEnd))-Math.min(...a.map(c=>pd(c.from))))/D+1:0;
  const C=by('co',m.c),Tp=by('type',m.t),Rk=by('rank',m.r);
  return`<div class="surface" style="padding:18px;margin-top:16px">
    <div class="lbl" style="margin-bottom:12px">Staž po tipu, kompaniji i činu (godine)</div>
    <div class="grid-3" style="gap:10px;margin-bottom:14px">${sel('type','t','Tip plovila')}${sel('co','c','Kompanija')}${sel('rank','r','Dužnost')}</div>
    <div class="list-wrap">
      <div class="row"><span>Kod operatera<small>samo staž</small></span><b class="r">${yrs(days(C))} god.</b></div>
      <div class="row"><span>Kod operatera<small>uključujući dopust</small></span><b class="r">${yrs(span(C))} god.</b></div>
      <div class="row"><span>U činu<small>samo staž</small></span><b class="r">${yrs(days(Rk))} god.</b></div>
      <div class="row"><span>Na tipu plovila<small>samo staž</small></span><b class="r">${yrs(days(Tp))} god.</b></div>
      <div class="row"><span>Na tipu plovila<small>uključujući dopust</small></span><b class="r">${yrs(span(Tp))} god.</b></div>
    </div>
  </div>`;
}

function simTax(d){
  d=+d||0;
  const cy=+td.slice(0,4),P=proj(cy);if(!P)return;
  const adj=Math.max(0,P.tot+d),pct=Math.round(adj/S.thr*100);
  const o=$('#sim-out');if(!o)return;
  const dl=d>0?'+'+d+' d':d<0?d+' d':'0 d';
  const st=adj>=S.thr?`<span style="color:var(--grn);font-weight:600">Prag dosegnut (${pct}%)</span>`:`<span style="color:var(--red);font-weight:600">Nedostaje ${n2(S.thr-adj)} d (${pct}%)</span>`;
  o.innerHTML=`<div class="sim-head"><span>Pomak: <b class="sim-delta">${dl}</b></span><span>Procjena 31.12.: <b class="num">${n2(adj)} d</b></span></div><div style="margin-top:6px;font-size:12.5px">${st}</div>`;
}
function printTaxReport(){
  const cy=S.yr=='all'?+td.slice(0,4):+S.yr,q=ys(cy),a=pd(cy+'-01-01'),z=pd(cy+'-12-31');
  const ts=srt(S.sea.filter(c=>pd(c.from)<=z&&seaEnd(c)>=a),'from');
  const inc=ts.filter(c=>c.to&&pd(c.to)>=a&&pd(c.to)<=z).reduce((s,c)=>s+(+c.pay||0),0);
  const rows=ts.map(x=>`<tr><td style="padding:6px 8px;border-bottom:1px solid #cbd5e1">${esc(x.ship||x.co)}</td><td style="padding:6px 8px;border-bottom:1px solid #cbd5e1">${fd(x.from)} – ${x.to?fd(x.to):'u tijeku'}</td><td style="padding:6px 8px;border-bottom:1px solid #cbd5e1;text-align:right">${n2(ov(x,a,Math.min(T,z)))}</td><td style="padding:6px 8px;border-bottom:1px solid #cbd5e1;text-align:right">${x.pay?n2(x.pay)+' '+esc(S.cur):'—'}</td></tr>`).join('');
  printSheet('Porezni sažetak '+cy+'.',`<h2 style="margin:0 0 4px">Godišnji pregled plovidbe za ${cy}.</h2><div style="color:#475569;font-size:13px;margin-bottom:12px">${esc((S.cv||{}).name||S.nm||'Pomorac')} · Prag ${S.thr} dana · Ispis ${fd(td)}</div><p><b>Na brodu:</b> ${n2(q.on)} dana · <b>Putovanje:</b> ${n2(q.tv)} dana · <b>Ukupno za porez:</b> ${n2(q.on+q.tv)} dana (${q.on+q.tv>=S.thr?'prag dosegnut':'nedostaje '+n2(S.thr-q.on-q.tv)+' d'})${!S.hide&&inc?` · <b>Prihod:</b> ${n2(inc)} ${esc(S.cur)}`:''}</p><table style="width:100%;border-collapse:collapse;font-size:12.5px"><thead><tr style="background:#f1f5f9;text-align:left"><th style="padding:6px 8px">Brod / Kompanija</th><th style="padding:6px 8px">Razdoblje</th><th style="padding:6px 8px;text-align:right">Dana u ${cy}.</th><th style="padding:6px 8px;text-align:right">Plaća</th></tr></thead><tbody>${rows}</tbody></table>`);
}

V.stat=()=>{
  if(!S.sea.length)return empty('Prvo dodaj staž','Statistika, grafikoni i porezni izračuni prikazat će se nakon prve ture.',`<button class="btn btn-primary" onclick="add('sea')">Dodaj prvu turu</button>`);
  const f=Math.min(...S.sea.map(c=>pd(c.from))),y0=new Date(f).getUTCFullYear(),y1=+td.slice(0,4),ys2=[];
  for(let y=y0;y<=y1;y++)ys2.push(y);
  const rg=y=>{let a=f,b=T;if(y!='all'){a=Math.max(f,pd(y+'-01-01'));b=Math.min(T,pd(y+'-12-31'))}const tvn=S.sea.filter(c=>pd(c.from)<=T&&seaEnd(c)>=a&&seaEnd(c)<=(y=='all'?pd('9999-12-31'):pd(y+'-12-31'))).length,pt=S.sea.filter(c=>c.to&&pd(c.to)>=a&&pd(c.to)<=b),on=S.sea.reduce((s,c)=>s+ov(c,a,b),0),tot=Math.max(0,(b-a)/D+1);return{on,home:Math.max(0,tot-on),inc:pt.reduce((s,c)=>s+(+c.pay||0),0),pdays:pt.reduce((s,c)=>s+cd(c),0),tvn,tv:tvn*S.trv}},r=rg(S.yr);
  const tDays=r.on+r.tv,pct=Math.round(tDays/S.thr*100);
  const P=S.yr=='all'||S.yr==td.slice(0,4)?proj(+td.slice(0,4)):null;
  return`<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:16px">
    <select style="width:auto;min-width:170px;margin:0" onchange="S.yr=this.value;save();R()"><option value="all">Cijela karijera</option>${ys2.map(y=>`<option ${S.yr==y?'selected':''}>${y}</option>`).join('')}</select>
    <button class="btn" onclick="csv()">⬇ CSV za knjigovođu</button>
    <button class="btn" onclick="printTaxReport()">PDF porezni sažetak</button>
    <button class="btn" onclick="yearStory()">Godina u moru</button>
    <button class="btn" onclick="shareYear()">Podijeli godinu (PNG)</button>
  </div>
  ${charts()}
  <div class="grid-2">
    <div class="surface" style="padding:18px">
      <div class="lbl" style="margin-bottom:10px">Dani plovidbe za porez</div>
      <div class="list-wrap">
        <div class="row"><span>Na brodu</span><b class="r">${n2(r.on)}</b></div>
        <div class="row"><span>Putovanje (${r.tvn} × ${S.trv})</span><b class="r">${n2(r.tv)}</b></div>
        <div class="row"><b>Ukupno dani plovidbe</b><b class="r">${n2(tDays)}</b></div>
        <div class="row"><span>Kod kuće</span><b class="r">${n2(r.home)}</b></div>
      </div>
      ${S.yr!='all'?`<div style="margin-top:14px"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><span>Prag ${S.thr} dana</span><b class="num">${pct}%</b></div><div class="pbar"><div class="bar pbar-fill" style="width:${Math.min(100,pct)}%"></div></div></div>`:''}
      ${P?`<div style="margin-top:12px;font-size:13px;color:var(--mu)">Procjena do 31.12.: <b style="color:var(--tx)">${n2(P.tot)} d</b> · ${P.now>=S.thr?'prag dosegnut':P.hit?'dosiže se '+fd(iso(P.hit)):'nedostaje '+n2(Math.max(0,S.thr-P.tot))+' d'}</div>
      <div class="sim-box">
        <div class="lbl" style="margin-bottom:6px">Simulator praga („Što ako produžiš/skratiš turu?”)</div>
        <input type="range" min="-14" max="28" value="0" oninput="simTax(this.value)">
        <div id="sim-out" style="margin-top:6px"><div class="sim-head"><span>Pomak: <b class="sim-delta">0 d</b></span><span>Procjena 31.12.: <b class="num">${n2(P.tot)} d</b></span></div></div>
      </div>`:''}
    </div>
    <div class="surface" style="padding:18px">
      <div class="lbl" style="margin-bottom:10px">Zarada i godine</div>
      <div class="list-wrap">
        <div class="row"><span>Ukupno (${esc(S.cur)})</span><b class="r mny">${n2(r.inc)}</b></div>
        <div class="row"><span>Prosjek po danu<small>plaća se broji u godini iskrcaja</small></span><b class="r mny">${r.pdays?n2(r.inc/r.pdays):0}</b></div>
        ${ys2.slice().reverse().map(y=>{const q=rg(y);return`<div class="row"><span>${y}.</span><span class="r">${n2(q.on+q.tv)} d · <span class="mny">${n2(q.inc)} ${esc(S.cur)}</span></span></div>`}).join('')}
      </div>
    </div>
  </div>
  ${matBlock()}`;
};

function csv(){const h=['Kompanija','Brod','Tip','Dužnost','Ukrcaj','Iskrcaj','Dani na brodu','Dani putovanja','Dani plovidbe','Plaća','Godina iskrcaja'],q=x=>'"'+String(x??'').replace(/"/g,'""')+'"',rows=srt(S.sea,'from').map(c=>[c.co,c.ship,c.type,c.rank,fd(c.from),c.to?fd(c.to):'u tijeku',cd(c),S.trv,cd(c)+S.trv,c.pay||'',iso(seaEnd(c)).slice(0,4)]),a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+[h,...rows].map(x=>x.map(q).join(';')).join('\n')],{type:'text/csv'}));a.download='plovidba-'+td+'.csv';a.click()}

/* Karijera */
V.car=()=>{
  if(!S.sea.length)return empty('Još nema tura','Karijera se gradi iz tvog staža.');
  const A=srt(S.sea,'from'),MS=[100,200,365,500,730,1000,1500,2000],hit={};let cum=0;
  A.forEach(c=>{const d=pd(c.from)<=T?cd(c):0,b=cum;cum+=d;MS.forEach(m=>{if(b<m&&cum>=m){const i=S.sea.indexOf(c);(hit[i]=hit[i]||[]).push(m)}})});
  let h=`<div class="surface" style="overflow:hidden;margin-bottom:18px"><div style="position:relative;height:150px;background:#102138"><img class="hero-photo" src="/src/assets/images/mariner_sea_horizon_1796040460206.jpg" alt="Plovidba prema horizontu" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;display:block" onerror="this.style.display='none'"><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,16,28,.2),rgba(10,16,28,.85));display:flex;flex-direction:column;justify-content:flex-end;padding:18px 22px;color:#edf3fa"><div class="lbl" style="color:rgba(245,185,74,.9)">Pomorski put</div><div style="font-family:'Outfit',sans-serif;font-size:22px;font-weight:700">${S.sea.length} tura · ${n2(cum)} dana na moru · od ${A[0].from.slice(0,4)}.</div></div></div></div><div class="surface" style="padding:20px 24px"><div class="tlv">`;
  let yr='';
  [...A].reverse().forEach(c=>{
    const i=S.sea.indexOf(c),y=c.from.slice(0,4);
    if(y!=yr){yr=y;h+=`<div class="yh">${y}</div>`}
    (hit[i]||[]).slice().reverse().forEach(m=>{h+=`<div class="tn ms"><b>${n2(m)} dana na moru</b><small>Prekretnica karijere</small></div>`});
    h+=`<div class="tn" onclick="ed('sea',${i})"><b>${esc(c.ship||'—')}${c.rank?' · '+esc(c.rank):''}</b><small>${fd(c.from)} – ${c.to?fd(c.to):'u tijeku'} · ${n2(cd(c))} dana${c.co?' · '+esc(c.co):''}</small></div>`;
  });
  return h+'</div></div>';
};

/* Značke */
const onDays=()=>S.sea.reduce((a,c)=>a+(pd(c.from)<=T?ov(c,pd(c.from),T):0),0),finN=()=>S.sea.filter(c=>c.to&&pd(c.to)<=T).length;
const STAR='M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z',SUNI='M12 8a4 4 0 100 8 4 4 0 000-8M12 2v3M12 19v3M2 12h3M19 12h3';
const BDG=[
  ['first','Prva tura','Dovrši prvu turu',()=>[finN(),1],STAR],['t5','5 tura','Dovrši 5 tura',()=>[finN(),5],STAR],
  ['t10','10 tura','Dovrši 10 tura',()=>[finN(),10],STAR],['t25','25 tura','Dovrši 25 tura',()=>[finN(),25],STAR],
  ['d100','100 dana','Skupi 100 dana na brodu',()=>[onDays(),100],SUNI],['d365','Godina na moru','365 dana na brodu',()=>[onDays(),365],SUNI],
  ['d1000','1000 dana','1000 dana na brodu',()=>[onDays(),1000],SUNI],
  ['goal','Cilj ostvaren','Odvoji cijeli iznos cilja',()=>[S.goals.filter(g=>+g.amt>0&&+g.saved>=+g.amt).length,1],'M5 21V4M5 4h11l-2 4 2 4H5'],
  ['planer','Planer','Dodaj 3 važna datuma',()=>[S.ev.length,3],'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4'],
  ['safe','Sigurna luka','Uključi zaključavanje',()=>[S.lock?1:0,1],'M6 11h12v9H6zM8 11V8a4 4 0 018 0v3'],
  ['bk','Kopija spremljena','Izvezi kopiju u zadnjih 30 dana',()=>[S.lb&&(T-pd(S.lb))/D<=30?1:0,1],'M5 4h12l2 2v14H5zM8 4v5h8V4'],
  ['plan','Raspodjela','Primijeni raspodjelu isplate',()=>[S.allocUsed?1:0,1],'M12 3a9 9 0 109 9h-9zM13 3.1A9 9 0 0120.9 11H13z']
];
function shareBadges(){
  const won=BDG.filter(([,,,fn])=>{const[c,t]=fn();return c>=t});
  shareCard('Moja postignuća','Osvojeno '+won.length+' od '+BDG.length+' znački',[['Dani na moru',n2(onDays())],['Završene ture',String(finN())],['Najnovije',won.length?won[won.length-1][1]:'Početak']],'postignuca-'+td+'.png');
}
V.bdg=()=>`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px"><div class="lbl">Osvojeno ${BDG.filter(([,,,fn])=>{const[c,t]=fn();return c>=t}).length} / ${BDG.length} znački</div><button class="btn" onclick="shareBadges()">Podijeli postignuća (PNG)</button></div>
<div class="grid-cards grid-cards-3">${BDG.map(([id,n,d,fn,ic])=>{
  const[cur,tgt]=fn(),won=cur>=tgt,pct=Math.min(100,Math.round(cur/tgt*100));
  return`<div class="bdg-card ${won?'won':''}"><div class="bdg-ico">${ico(ic)}</div><div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:14px">${n}</b><span class="num" style="font-size:12px;color:${won?'var(--ac)':'var(--mu)'}">${won?'Osvojeno':n2(cur)+'/'+n2(tgt)}</span></div><div style="font-size:12px;color:var(--mu);margin-top:2px">${d}</div><div class="pbar" style="margin-top:8px;height:5px"><div class="pbar-fill" style="width:${pct}%"></div></div></div></div>`;
}).join('')}</div>`;

/* ---- Dokumenti & Certifikati ---- */
const bn=k=>{const a=S[k].filter(x=>exp(x)!==null&&exp(x)<180);return a.length?`<div class="banner ${a.some(x=>exp(x)<0)?'r':''}"><span>${a.length} ${k=='certs'?'certifikat(a)':'dokument(a)'} ističe unutar 180 dana ili je isteklo.</span></div>`:''};
V.certs=()=>{
  const f=S.df||'all',row=k=>x=>`<div><b>${esc(x.n)}</b><small>${esc(x.no||'Bez broja')}</small></div><div class="r">${fd(x.exp)||'—'}<small>${exl(x)}</small>${+x.mo>0?`<button class="btn" style="margin-top:6px;min-height:34px;padding:4px 10px;font-size:12px" onclick="event.stopPropagation();renew('${k}',${S[k].indexOf(x)})">Obnovljeno</button>`:''}</div>`;
  const L=k=>S[k].length?list(k,srt(S[k],'exp'),row(k),0,cl):'',o=(f!='docs'?L('certs'):'')+(f!='certs'?L('docs'):'');
  return bn('certs')+bn('docs')+`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px"><div class="chips" style="margin:0">${[['all','Sve'],['certs','Certifikati'],['docs','Dokumenti']].map(([v,l])=>`<button class="${f==v?'on':''}" onclick="S.df='${v}';save();R()">${l}</button>`).join('')}</div><button class="btn" onclick="icsDocs()">Rokovi u kalendar (.ics)</button></div>`+(o||empty('Nema certifikata ili dokumenata','Dodaj putovnicu, pomorsku knjižicu ili STCW svjedodžbe.',`<button class="btn btn-primary" onclick="addCD()">+ Dodaj dokument</button>`))+`<button class="fab" onclick="addCD()">+</button>`;
};
function addCD(){if(S.df=='certs')return add('certs');if(S.df=='docs')return add('docs');sheet(`<div style="font-weight:600;margin-bottom:12px">Što dodaješ?</div><div style="display:flex;gap:8px"><button class="btn" style="flex:1" onclick="$('#mn').close();add('certs')">Certifikat</button><button class="btn" style="flex:1" onclick="$('#mn').close();add('docs')">Dokument</button></div>`)}
async function renew(k,i){const c=S[k][i];if(!c||!(+c.mo>0))return;const d=new Date(td+'T00:00:00');d.setMonth(d.getMonth()+ +c.mo);const v=await askDate('Novi rok: '+c.n,d.toLocaleDateString('sv'));if(!v)return;if(!/^\d{4}-\d{2}-\d{2}$/.test(v.trim())||isNaN(pd(v.trim()))){toast('Neispravan datum');return}const sn=snap();(c.h=c.h||[]).push([td,c.exp]);c.exp=v.trim();save();R();snack('Rok produljen do '+fd(c.exp),sn)}

/* ---- Novac: Ciljevi, Raspodjela, Dugovi ---- */
V.goals=()=>{
  const on=curTour(),ex=on?payEst(on):0;
  return list('goals',S.goals,g=>{
    const a=+g.amt||1,sv=+g.saved||0,p1=Math.min(100,sv/a*100),p2=Math.min(100,(sv+ex)/a*100);
    return`<div style="flex:1;min-width:0"><b>${esc(g.n)}</b><div class="pbar" style="margin:10px 0 6px"><div class="pbar-proj" style="width:${p2}%"></div><div class="pbar-fill" style="width:${p1}%"></div></div><small><span class="mny">${n2(sv)} / ${n2(a)} ${esc(S.cur)}</span>${ex?' · s ovom turom '+Math.round((sv+ex)/a*100)+'%':''}${etaTxt(S.goals.indexOf(g))}</small></div><div class="r" style="padding-left:12px">${Math.round(sv/a*100)}%</div>`;
  })+`<button class="fab" onclick="add('goals')">+</button>`;
};

const APAL=['var(--ac)','#6ea8ff','#5cd497','#ff8d7a','#b48cff','#7ee0e0'];
function allocInit(){if(!S.alloc||!S.alloc.length)S.alloc=[{n:'Računi',p:40,g:''},{n:'Štednja',p:25,g:''},{n:'Cilj',p:20,g:S.goals.length?'0':''},{n:'Slobodno',p:15,g:''}]}
function allocBase(){if(+S.allocAmt>0)return[+S.allocAmt,'upisani iznos'];const on=curTour();if(on){const e=payEst(on);if(e)return[e,+on.pay>0?'plaća ove ture':'procjena ove ture']}const nx=srt(S.sea.filter(c=>pd(c.from)>T&&+c.pay>0),'from')[0];if(nx)return[+nx.pay,'plaća iduće ture'];const f=srt(S.sea.filter(c=>c.to&&+c.pay>0),'to',1)[0];return f?[+f.pay,'zadnja isplata']:[0,'']}
function allocBarHtml(){return S.alloc.map((c,j)=>`<i style="flex:${Math.max(c.p,.5)};background:${APAL[j%6]}"></i>`).join('')}
function allocPaint(){const b=allocBase()[0];S.alloc.forEach((c,j)=>{const r=$('#ar'+j);if(r&&+r.value!==Math.round(c.p))r.value=Math.round(c.p);const p=$('#ap'+j),m=$('#am'+j);if(p)p.textContent=Math.round(c.p)+'%';if(m)m.textContent=n2(b*c.p/100)+' '+S.cur});const bar=$('#abar');if(bar)bar.innerHTML=allocBarHtml()}
function allocSet(i,v){allocInit();v=Math.max(0,Math.min(100,+v));const a=S.alloc,rest=100-v,so=a.reduce((s,c,j)=>s+(j==i?0:c.p),0);a.forEach((c,j)=>{if(j==i)c.p=v;else c.p=so>0?c.p*rest/so:(a.length>1?rest/(a.length-1):0)});allocPaint()}
V.alloc=()=>{
  allocInit();const[b,lb]=allocBase();
  return`<div class="grid-2" style="margin-bottom:16px">
    <div class="surface" style="padding:18px"><label class="lbl">Iznos isplate (prazno = automatski${lb?': '+lb:''})<input type="number" inputmode="decimal" step="any" value="${S.allocAmt||''}" placeholder="${b?n2(b):''}" onchange="S.allocAmt=+this.value||0;save();R()"></label></div>
    <div class="surface" style="padding:18px"><div class="lbl" style="margin-bottom:10px">Raspodjela isplate</div><div id="abar" class="abar">${allocBarHtml()}</div><div class="num mny" style="font-size:28px;font-weight:700;margin-top:12px">${n2(b)} ${esc(S.cur)}</div></div>
  </div>
  <div class="list-wrap" style="margin-bottom:16px">`+S.alloc.map((c,j)=>`<div class="row" style="display:block"><div style="display:flex;justify-content:space-between;align-items:center"><span onclick="ed('alloc',${j})"><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${APAL[j%6]};margin-right:8px"></i><b>${esc(c.n)}</b>${c.g!==''&&S.goals[+c.g]?'<small>cilj: '+esc(S.goals[+c.g].n)+'</small>':''}</span><span class="r"><span id="ap${j}">${Math.round(c.p)}%</span> · <span id="am${j}" class="mny">${n2(b*c.p/100)} ${esc(S.cur)}</span></span></div><input id="ar${j}" type="range" min="0" max="100" value="${Math.round(c.p)}" oninput="allocSet(${j},this.value)" onchange="save()"></div>`).join('')+`</div>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" onclick="ed('alloc',-1)">+ Kategorija</button><button class="btn btn-primary" onclick="allocApply()">Primijeni na ciljeve</button></div>`;
};
async function allocApply(){allocInit();const b=allocBase()[0];if(!b){toast('Nema iznosa isplate');return}const L=S.alloc.filter(c=>c.g!==''&&S.goals[+c.g]&&c.p>0);if(!L.length){toast('Poveži barem jednu kategoriju s ciljem');return}if(!(await ask('Dodati na ciljeve: '+L.map(c=>S.goals[+c.g].n+' +'+n2(b*c.p/100)+' '+S.cur).join(', ')+'?','Primijeni')))return;const sn=snap();L.forEach(c=>{const g=S.goals[+c.g];g.saved=(+g.saved||0)+b*c.p/100});logAdd({d:td,t:'Raspodjela isplate primijenjena na ciljeve'});S.allocUsed=1;save();R();hap(20);if(window.burst)burst();snack('Ciljevi ažurirani',sn)}
function allocCard(){allocInit();const b=allocBase()[0];if(!b)return'';return`<div class="surface" style="padding:18px 20px;cursor:pointer" onclick="S.last.money='alloc';go('money')"><div style="display:flex;justify-content:space-between;align-items:center"><span class="lbl">Raspodjela isplate</span><span class="num mny" style="font-weight:700">${n2(b)} ${esc(S.cur)}</span></div><div class="abar" style="margin-top:12px">${allocBarHtml()}</div><div style="display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:12px;font-size:12px;color:var(--mu)">${S.alloc.slice(0,4).map((c,j)=>`<span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${APAL[j%6]};margin-right:5px"></i>${esc(c.n)} <b class="mny" style="color:var(--tx)">${n2(b*c.p/100)}</b></span>`).join('')}</div></div>`}

V.debt=()=>{
  const t=S.debts.reduce((s,x)=>s+(+x.amt||0),0);
  return`<div class="surface" style="padding:16px 20px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center"><span class="lbl">Neto saldo dugovanja</span><span class="num mny" style="font-size:22px;font-weight:700;color:${t<0?'var(--red)':'var(--grn)'}">${n2(t)} ${esc(S.cur)}</span></div>`
    +list('debts',S.debts,x=>`<div><b>${esc(x.who)}</b><small>${esc(x.note)}</small></div><div class="r mny" style="color:${x.amt<0?'var(--red)':'var(--grn)'}">${n2(x.amt)} ${esc(S.cur)}</div>`)
    +`<button class="fab" onclick="add('debts')">+</button>`;
};

/* ---- Popis za pakiranje ---- */
function ai(i){const e=$('#a'+i);if(e.value.trim()){S.pack[i].i.push({t:e.value.trim(),d:0});save();R();$('#a'+i).focus()}}
function nc(){askText('Naziv kategorije','').then(n=>{if(n){S.pack.push({c:n,i:[]});save();R()}})}
function rn(i){askText('Novi naziv',S.pack[i].c).then(n=>{if(n){S.pack[i].c=n;save();R()}})}
function smartPack(){
  const t=((curTour()||srt(S.sea,'from',1)[0]||{}).type||'').toLowerCase();
  const catName=/tank|lng|lpg|chem|oil|gas/.test(t)?'Tanker oprema':/sup|psv|ahts|offshore|rig|plat/.test(t)?'Offshore & platforma':'Brod & kabina';
  const items=/tank|lng|lpg|chem|oil|gas/.test(t)?['Osobni H2S detektor','Antistatik kombinezon','Ex baterijska lampa','Zaštitne naočale']:
    /sup|psv|ahts|offshore|rig|plat/.test(t)?['BOSIET / HUET kartica','FR radni kombinezon','Offshore rukavice','Čepići za uši / zaštita']:
    ['Radne cipele S3','Kišno / vjetrootporno odijelo','Termos boca','Čepići za spavanje'];
  let c=S.pack.find(x=>x.c===catName);if(!c){c={c:catName,i:[]};S.pack.push(c)}
  const sn=snap();let added=0;
  items.forEach(it=>{if(!c.i.some(x=>x.t.toLowerCase()==it.toLowerCase())){c.i.push({t:it,d:0});added++}});
  if(!added){toast('Sve preporučene stavke su već na popisu');return}
  save();R();snack('Dodano '+added+' stavki ('+catName+')',sn);
}
V.pack=()=>`<div class="grid-cards">${S.pack.map((c,i)=>{
  const done=c.i.filter(x=>x.d).length;
  return`<div class="surface" style="overflow:hidden"><div style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid var(--ln)"><button class="mx" style="padding:0;font-family:'Outfit',sans-serif;font-size:15px;color:var(--tx)" onclick="rn(${i})">${esc(c.c)} <span style="color:var(--mu);font-weight:500;font-size:12px">(${done}/${c.i.length})</span></button><button class="x" onclick="delU(()=>S.pack.splice(${i},1))">✕</button></div><div class="add"><input id="a${i}" placeholder="Nova stavka" onkeydown="if(event.key=='Enter')ai(${i})"><button class="x" onclick="ai(${i})">＋</button></div>${c.i.map((x,j)=>`<div class="row"><label style="display:flex;gap:12px;align-items:center;flex:1;cursor:pointer"><input type="checkbox" ${x.d?'checked':''} onchange="S.pack[${i}].i[${j}].d^=1;save();this.nextElementSibling.classList.toggle('done',this.checked);hap(8)"><span class="${x.d?'done':''}">${esc(x.t)}</span></label><button class="x" onclick="delU(()=>S.pack[${i}].i.splice(${j},1))">✕</button></div>`).join('')}</div>`;
}).join('')}</div><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button class="btn" onclick="nc()">＋ Kategorija</button><button class="btn" onclick="smartPack()">Pametni prijedlozi</button><button class="btn btn-ghost" onclick="S.pack.forEach(c=>c.i.forEach(x=>x.d=0));save();R()">Očisti kvačice</button></div>`;

/* ---- CV ---- */
function ecv(){form('Osobni podaci',[{k:'name',l:'Ime i prezime'},{k:'addr',l:'Adresa'},{k:'phone',l:'Telefon',t:'tel'},{k:'email',l:'E-mail',t:'email'},{k:'cover',l:'Uvodno pismo',t:'area'}],S.cv,o=>S.cv=o)}
function shr(){const c=S.cv,t=[c.name,c.phone,c.email,'',c.cover,'',...srt(S.sea,'from',1).map(x=>`${x.rank}, ${x.ship}, ${x.co}: ${fd(x.from)}–${x.to?fd(x.to):'danas'}`)].join('\n');navigator.share?navigator.share({title:'CV',text:t}):navigator.clipboard.writeText(t).then(()=>toast('Kopirano'))}
V.cv=()=>{
  const c=S.cv,ex=srt(S.sea,'from',1);
  return`<div class="np" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px"><button class="btn btn-primary" onclick="ecv()">✎ Podaci</button><button class="btn" onclick="add('edu')">＋ Školovanje</button><button class="btn" onclick="print()">PDF / Ispis</button><button class="btn" onclick="shr()">Podijeli</button></div>
  <div class="cv"><h2>${c.name?esc(c.name):'<span class="np" style="color:#64748b;font-weight:400">Dodaj ime — ✎ Podaci</span>'}</h2><div style="color:#475569;font-size:14px">${esc(c.addr)}${c.addr?'<br>':''}${[c.phone,c.email].filter(Boolean).map(esc).join(' · ')}</div>${c.cover?`<h4>Uvodno pismo</h4><div style="white-space:pre-wrap">${esc(c.cover)}</div>`:''}${S.edu.length?'<h4>Obrazovanje</h4>':''}${S.edu.map((e,i)=>`<div style="display:flex;justify-content:space-between;gap:10px;margin:6px 0;cursor:pointer" onclick="ed('edu',${i})"><span><b>${esc(e.n)}</b> ${esc(e.lv)}</span><span style="white-space:nowrap">${esc(e.a)}–${esc(e.b)}</span></div>`).join('')}<h4>Iskustvo</h4>${ex.map(x=>`<div style="display:flex;justify-content:space-between;gap:10px;margin:8px 0"><span>${[x.rank?`<b>${esc(x.rank)}</b>`:'',x.ship?esc(x.ship)+(x.type?' ('+esc(x.type)+')':''):''].filter(Boolean).join(', ')}<br><small style="color:#475569">${esc(x.co)}</small></span><span style="white-space:nowrap">${fd(x.from)}–${x.to?fd(x.to):'danas'}</span></div>`).join('')}${S.certs.length?'<h4>Certifikati</h4>'+srt(S.certs,'n').map(x=>esc(x.n)+(x.exp?' ('+fd(x.exp)+')':'')).join(', '):''}</div>`;
};

/* ---- Postavke ---- */
function sgs(k,title,hint,body){return`<details class="surface" style="padding:0 6px"${S.sgo==k?' open':''} ontoggle="if(this.open)S.sgo='${k}'"><summary style="list-style:none;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:16px 14px;min-height:58px;cursor:pointer"><span style="font-weight:600">${title}</span><small style="color:var(--mu);text-align:right">${hint}</small></summary><div style="padding:0 14px 16px;border-top:1px solid var(--ln)">${body}</div></details>`}
function schemes(nt){const c=nt.sc||(nt.bg=='light'?'svijetla':nt.bg=='amoled'?'amoled':'ocean');return`<div class="chips">${Object.keys(SCN).map(k=>`<button class="${c==k?'on':''}" onclick="setSc('${k}')"><i style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${SCC[k]};margin-right:8px;vertical-align:-1px"></i>${SCN[k]}</button>`).join('')}</div>`}
function payFields(){const p=PM(),f=(l,k)=>`<label style="display:block;margin-top:10px;color:var(--mu);font-size:12px">${l}<input type="number" inputmode="decimal" step="any" value="${p[k]||''}" onchange="PM().${k}=+this.value||0;save()"></label>`;return`<div style="color:var(--mu);font-size:13px;margin:14px 0 4px">Plaća se sama izračuna pri iskrcaju; ručni unos u turi ima prednost.</div>${f('Dnevnica po danu na brodu','d')}${f('Bonus po turi','b')}${f('Odbitak (%)','x')}<label style="display:block;margin-top:10px;color:var(--mu);font-size:12px">Valuta plaće<select onchange="PM().c=this.value;save();R()">${['EUR','USD','GBP','NOK'].map(c=>`<option ${c==p.c?'selected':''}>${c}</option>`).join('')}</select></label>${f('Tečaj (1 '+p.c+' = ? '+S.cur+')','fx')}<label style="display:block;margin-top:10px;color:var(--mu);font-size:12px">Prikazna valuta<input value="${esc(S.cur)}" onchange="S.cur=this.value;save()"></label>`}
function setGeo(k,v){S.geo=Object.assign({},geo(),{[k]:+v||0});save()}
function gpsGeo(){navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>{S.geo={lat:+p.coords.latitude.toFixed(3),lon:+p.coords.longitude.toFixed(3)};save();toast('Položaj spremljen');R()},()=>toast('GPS nije dostupan'),{timeout:15000}):toast('GPS nije dostupan')}
function remTour(){return S.sea.find(c=>pd(c.from)<=T&&seaEnd(c)>=T)}
function remHint(){return S.rt?S.rt:'nije postavljen'}
function setRm(v){S.rm=v;save();R(1)}
function remBody(){const t=remTour();return`<p style="color:var(--mu);font-size:13px;line-height:1.5;margin:12px 0">Ponavljajući podsjetnik u kalendaru telefona za večernji zapis dana.</p><label style="display:block;color:var(--mu);font-size:12px">Vrijeme<input type="time" value="${S.rt||'21:00'}" onchange="S.rt=this.value;save();R()"></label>${t?`<div class="lbl" style="margin:14px 0 8px">Do kada</div><div class="chips">${[['tour','Do kraja ove ture'],['all','Bez kraja']].map(([v,l])=>`<button class="${(S.rm||'tour')==v?'on':''}" onclick="setRm('${v}')">${l}</button>`).join('')}</div>`:''}<button class="btn" style="width:100%;margin-top:12px" onclick="remIcs()">Dodaj u kalendar (.ics)</button>`}

V.set=()=>{
  const ch=(arr,cur,fn)=>`<div class="chips">${arr.map(([v,l])=>`<button class="${cur==v?'on':''}" onclick="${fn}('${v}')">${l}</button>`).join('')}</div>`;
  const lb=t=>`<div class="lbl" style="margin:16px 0 8px">${t}</div>`,B=bakList(),nt=S.theme||{},bg=SCN[nt.sc||(nt.bg=='light'?'svijetla':nt.bg=='amoled'?'amoled':'ocean')],pm=PM();
  return`<div class="grid-2">
    <div style="display:flex;flex-direction:column;gap:12px">
      ${sgs('rot','Rotacija i plaća',S.rot+'/'+S.rot+(pm.d>0?' · plaća računata':''),`<div style="color:var(--mu);font-size:13px;margin:12px 0 8px">Koliko dana si na brodu, toliko si i kod kuće</div><div class="chips">${[[14,'14/14'],[21,'21/21'],[28,'28/28'],[35,'35/35']].map(([v,l])=>`<button class="${S.rot==v?'on':''}" onclick="setRot(${v})">${l}</button>`).join('')}</div><label style="display:block;color:var(--mu);font-size:12px">Ili upiši broj dana<input type="number" inputmode="numeric" value="${S.rot}" onchange="setRot(+this.value)"></label><label style="display:block;margin-top:10px;color:var(--mu);font-size:12px">Dani putovanja po turi<input type="number" inputmode="numeric" value="${S.trv}" onchange="S.trv=+this.value||0;save()"></label>${payFields()}`)}
      ${sgs('tax','Porez',S.thr+' dana',`<label style="display:block;margin-top:12px;color:var(--mu);font-size:12px">Godišnji prag dana plovidbe<input type="number" inputmode="numeric" value="${S.thr}" onchange="S.thr=+this.value||1;save()"></label>`)}
      ${sgs('rem','Večernji podsjetnik',remHint(),remBody())}
      ${sgs('sec','Sigurnost',S.lock?(S.lock.t=='pin'?'PIN':'Biometrija'):'Isključeno',`<label style="display:block;margin-top:12px;color:var(--mu);font-size:12px">Zaključavanje aplikacije<select onchange="setLock(this.value)"><option value="off" ${!S.lock?'selected':''}>Isključeno</option><option value="pin" ${S.lock&&S.lock.t=='pin'?'selected':''}>PIN</option><option value="bio" ${S.lock&&S.lock.t=='bio'?'selected':''}>Otisak prsta / zaključavanje uređaja</option></select></label><p style="color:var(--mu);font-size:12px;margin-bottom:0">Štiti pristup aplikaciji; ikona oka u zaglavlju sakriva iznose.</p>`)}
    </div>
    <div style="display:flex;flex-direction:column;gap:12px">
      ${sgs('look','Izgled i tema',HN[S.hero||'sun']+' · '+bg,`${lb('Prikaz na Pregledu')}${ch([['sun','Sunčev luk'],['hor','Obzor'],['tide','Plima'],['ring','Prsten']],S.hero||'sun','setHero')}${lb('Igre na Pregledu')}${ch([['1','Prikaži'],['0','Sakrij']],S.ig===0?'0':'1','setIg')}${lb('Paleta boja')}${schemes(nt)}${lb('Položaj broda (za sunce i mjesec)')}<div style="display:flex;gap:8px"><input type="number" step="any" value="${geo().lat}" onchange="setGeo('lat',this.value)"><input type="number" step="any" value="${geo().lon}" onchange="setGeo('lon',this.value)"></div><button class="btn" style="width:100%;margin-top:8px" onclick="gpsGeo()">Koristi GPS</button>${lb('Noćni način (crveni)')}${ch([['off','Ručno'],['auto','Automatski']],nt.auto?'auto':'off','setNm')}<div style="display:flex;gap:8px"><input type="number" min="0" max="23" value="${nt.ns??22}" onchange="setNH('ns',this.value)"><input type="number" min="0" max="23" value="${nt.ne??6}" onchange="setNH('ne',this.value)"></div>`)}
      ${sgs('dat','Podaci i kopije',S.lb?'kopija '+fd(S.lb).slice(0,5)+'.':'bez kopije',`<div class="chips" style="margin-top:12px"><button onclick="shareBk()">Spremi / podijeli kopiju</button><button onclick="$('#fi').click()">Uvezi kopiju</button></div>${lb('Automatske kopije (zadnjih 5 dana)')}${B.length?B.map((x,i)=>`<div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--ln);min-height:52px"><span>${fd(x.d)}<small style="display:block;color:var(--mu);font-size:12px">${Math.round(x.s.length/1024)} KB</small></span><button class="btn" style="min-height:36px;padding:6px 12px" onclick="restoreBak(${i})">Povrati</button></div>`).join(''):'<p style="color:var(--mu);font-size:13px">Prva kopija nastaje pri idućem otvaranju.</p>'}${lb('Aplikacija')}<div id="vst" style="color:var(--mu);font-size:13px">Verzija ${APPV}</div><div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn" onclick="checkUpdate()">Provjeri ažuriranje</button><button class="btn" onclick="hardRefresh()">Očisti predmemoriju</button></div>${lb('Fotografije i glas')}<div id="mvs" style="color:var(--mu);font-size:13px"></div>${(setTimeout(mvStat,60),'')}${lb('Opasna zona')}<button class="btn btn-danger" style="width:100%" onclick="resetAll()">Obriši sve i kreni ispočetka</button>`)}
    </div>
  </div>`;
};

/* ---- Dijeljenje, ICS, Priča godine ---- */
const icsEsc=t=>String(t).replace(/[\\;,]/g,m=>'\\'+m).replace(/\n/g,'\\n'),ymd=m=>iso(m).replace(/-/g,'');
function icsBuild(nm,plan,evs){const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//eMariner+//HR','CALSCALE:GREGORIAN','X-WR-CALNAME:'+icsEsc('Raspored — '+nm)],stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';let k=0;const em=(d1,d2,sum,desc,alarm,rr)=>{L.push('BEGIN:VEVENT','UID:emariner-'+(++k)+'-'+ymd(d1)+'@emariner','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+ymd(d1),'DTEND;VALUE=DATE:'+ymd(d2+D),'SUMMARY:'+icsEsc(sum));if(desc)L.push('DESCRIPTION:'+icsEsc(desc));if(rr)L.push('RRULE:'+rr);if(alarm)L.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsEsc(sum),'TRIGGER:-PT15H','END:VALARM');L.push('END:VEVENT')};tl().filter(t=>t.e>=T-30*D&&(t.k=='e'||plan)).forEach(t=>{const pl=t.k=='s'?'Plan po rotaciji':'';em(t.f,t.e,nm+' je na brodu',t.c&&t.c.ship?'Brod/platforma: '+t.c.ship:pl,0);em(t.f,t.f,'Ukrcaj: '+nm,pl,1);em(t.e,t.e,nm+' se vraća doma',pl,1)});if(evs)S.ev.forEach(e=>{if(e.d)em(pd(e.d),pd(e.d),e.n,'Važan datum',1,e.rep=='god'?'FREQ=YEARLY':'')});L.push('END:VCALENDAR');return L.join('\r\n')}
function schedSheet(){sheet(`<div style="font-weight:600;font-size:17px;margin-bottom:12px">Podijeli raspored</div><label style="display:block;color:var(--mu);font-size:12px">Ime na rasporedu<input id="sn" value="${esc(S.nm||'')}" placeholder="npr. Marko"></label><label style="display:flex;gap:10px;align-items:center;margin:14px 0 6px;color:var(--tx);font-size:14px"><input type="checkbox" id="sp" checked> Uključi planirane ture po rotaciji</label><label style="display:flex;gap:10px;align-items:center;margin:6px 0 16px;color:var(--tx);font-size:14px"><input type="checkbox" id="se" checked> Uključi važne datume</label><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-primary" onclick="schedGo('ics')">Kalendar (.ics)</button><button class="btn" onclick="schedGo('img')">Slika rasporeda</button></div>`)}
async function schedGo(m){const nm=($('#sn').value||'').trim()||'Ja',pl=$('#sp').checked,ev=$('#se').checked;S.nm=nm==='Ja'?'':nm;save();$('#mn').close();if(m=='ics'){const f=new File([icsBuild(nm,pl,ev)],'raspored.ics',{type:'text/calendar'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Raspored'})}catch(e){}}else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download='raspored.ics';a.click()}}else{const A=tl().filter(t=>t.e>=T&&(t.k=='e'||pl)).sort((a,b)=>a.f-b.f).slice(0,4);shareCard('Raspored',nm,A.map(t=>[fd(iso(t.f)).slice(0,5)+'. – '+fd(iso(t.e)).slice(0,5)+'.',(Math.round((t.e-t.f)/D)+1)+' dana']),'raspored.png')}}
function icsDocs(){const it=[...S.certs,...S.docs].filter(x=>x.exp&&pd(x.exp)>=T-30*D);if(!it.length){toast('Nema rokova');return}const st=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//eMariner+//HR','CALSCALE:GREGORIAN','X-WR-CALNAME:eMariner+ rokovi'];it.forEach((x,i)=>{const d=pd(x.exp),s='Ističe: '+x.n;L.push('BEGIN:VEVENT','UID:emariner-exp-'+i+'-'+x.exp+'@emariner','DTSTAMP:'+st,'DTSTART;VALUE=DATE:'+ymd(d),'DTEND;VALUE=DATE:'+ymd(d+D),'SUMMARY:'+icsEsc(s));if(x.no)L.push('DESCRIPTION:'+icsEsc(x.no));[90,60,30,7].forEach(n=>L.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsEsc(s),'TRIGGER:-P'+n+'D','END:VALARM'));L.push('END:VEVENT')});L.push('END:VCALENDAR');const f=new File([L.join('\r\n')],'emariner-rokovi.ics',{type:'text/calendar'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:'Rokovi'}).catch(()=>{});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click()}}
function remIcs(){S.rt=S.rt||'21:00';save();const hm=(S.rt||'21:00').replace(':',''),t=remTour(),st=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',day=ymd(T),[h,m]=(S.rt||'21:00').split(':').map(Number),en=String((h*60+m+10)%1440),eh=String(Math.floor(en/60)).padStart(2,'0')+String(en%60).padStart(2,'0')+'00',until=t&&(S.rm||'tour')=='tour'?';UNTIL='+ymd(seaEnd(t))+'T235900':'';const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//eMariner+//HR','CALSCALE:GREGORIAN','X-WR-CALNAME:eMariner+ večernji podsjetnik','BEGIN:VEVENT','UID:emariner-evening@emariner','DTSTAMP:'+st,'DTSTART:'+day+'T'+hm+'00','DTEND:'+day+'T'+eh,'RRULE:FREQ=DAILY'+until,'SUMMARY:'+icsEsc('Zapiši dan'),'DESCRIPTION:'+icsEsc('Jedna rečenica o danu.'),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsEsc('Zapiši dan'),'TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'];const f=new File([L.join('\r\n')],'emariner-podsjetnik.ics',{type:'text/calendar'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:'Večernji podsjetnik'}).catch(()=>{});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click()}}

async function shareCard(title,sub,rows,fname){await document.fonts.ready;const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');let g=x.createLinearGradient(0,0,0,1350);g.addColorStop(0,'#0d1522');g.addColorStop(.55,'#1d2d4a');g.addColorStop(1,'#c58a55');x.fillStyle=g;x.fillRect(0,0,1080,1350);let sg=x.createLinearGradient(0,1000,0,1350);sg.addColorStop(0,'#223b5c');sg.addColorStop(1,'#0d1522');x.fillStyle=sg;x.fillRect(0,1000,1080,350);let rg=x.createRadialGradient(540,900,0,540,900,300);rg.addColorStop(0,'rgba(255,243,207,1)');rg.addColorStop(.35,AR(.7));rg.addColorStop(1,AR(0));x.fillStyle=rg;x.beginPath();x.arc(540,900,300,0,7);x.fill();x.fillStyle='#ffeab0';x.beginPath();x.arc(540,900,90,0,7);x.fill();x.fillStyle='#edf3fa';x.textAlign='center';x.font='700 88px Outfit, sans-serif';x.fillText(title,540,200);x.font='500 38px "DM Sans", sans-serif';x.fillStyle='#b8c6dc';x.fillText(sub,540,265);rows.slice(0,5).forEach(([l,v],i)=>{const y=400+i*100;x.textAlign='left';x.font='500 34px "DM Sans", sans-serif';x.fillStyle='#b8c6dc';x.fillText(l,110,y);x.textAlign='right';x.font='600 52px Outfit, sans-serif';x.fillStyle='#fff';x.fillText(v,970,y+6);x.fillStyle='rgba(255,255,255,.12)';x.fillRect(110,y+30,860,2)});x.textAlign='center';x.font='500 28px "DM Sans", sans-serif';x.fillStyle='rgba(255,255,255,.6)';x.fillText('eMariner+',540,1300);const b=await new Promise(r=>c.toBlob(r,'image/png')),f=new File([b],fname,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(e){}}else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fname;a.click()}}
function shareTour(i){const c=S.sea[i],d=cd(c);shareCard('Tura završena',(c.ship||'')+' · '+fd(c.from)+' – '+fd(c.to),[['Dani na brodu',n2(d)],['Putovanje',String(S.trv)],['Ukupno dana plovidbe',n2(d+S.trv)],...(!S.hide&&+c.pay?[['Zarada',n2(c.pay)+' '+S.cur]]:[])],'tura-'+c.to+'.png')}
function shareYear(){const cy=+td.slice(0,4),q=ys(cy),a=pd(cy+'-01-01'),z=pd(cy+'-12-31'),tt=S.sea.filter(c=>pd(c.from)<=T&&pd(c.from)<=z&&seaEnd(c)>=a),lg=Math.max(0,...tt.map(c=>cd(c))),inc=S.sea.filter(c=>c.to&&pd(c.to)>=a&&pd(c.to)<=Math.min(z,T)).reduce((s,c)=>s+(+c.pay||0),0);shareCard('Moja '+cy+'.','Godina na moru u brojkama',[['Dani plovidbe',n2(q.on+q.tv)],['Ture',String(tt.length)],['Najduža tura',n2(lg)+' dana'],...(!S.hide&&inc?[['Zarada',n2(inc)+' '+S.cur]]:[])],'godina-'+cy+'.png')}

const plr=(n,a,b,c)=>{const m=n%10,h=n%100;return m==1&&h!=11?a:(m>=2&&m<=4&&(h<12||h>14))?b:c};
function yearLines(y){const a=pd(y+'-01-01'),e=pd(y+'-12-31'),b=Math.min(T,e),cur=+td.slice(0,4)==+y,tot=Math.max(1,(b-a)/D+1),ts=S.sea.map(c=>({c,o:ov(c,a,b)})).filter(x=>x.o>0),on=ts.reduce((s,x)=>s+x.o,0);const L=[];if(!on&&!(S.en||[]).some(x=>x.day&&x.day.startsWith(y)))return null;const pc=Math.round(on/tot*100);L.push(`${cur?'Do danas si':'Bio si'} ${on} ${plr(on,'dan','dana','dana')} na moru (${pc}% ${cur?'ove godine':'godine'}), kroz ${ts.length} ${plr(ts.length,'turu','ture','tura')}.`);if(ts.length){const lg=ts.slice().sort((p,q)=>q.o-p.o)[0];L.push(`Najduža tura: ${lg.o} ${plr(lg.o,'dan','dana','dana')}${lg.c.ship?' na '+esc(lg.c.ship):''}.`);const sh=[...new Set(ts.map(x=>x.c.ship).filter(Boolean))];if(sh.length>1)L.push(`Plovio si na ${sh.length} ${plr(sh.length,'brodu','broda','brodova')}: ${sh.map(esc).join(', ')}.`)}L.push(`Kod kuće: ${Math.max(0,Math.round(tot-on))} ${plr(Math.max(0,Math.round(tot-on)),'dan','dana','dana')}.`);const en=(S.en||[]).filter(x=>x.day&&x.day.startsWith(y)&&x.kind!='auto'),N=['teško','loše','ok','dobro','odlično'];if(en.length){const mc={},nd=new Set(en.map(x=>x.day)).size;en.forEach(x=>{if(x.mood)mc[x.mood]=(mc[x.mood]||0)+1});const so=Object.entries(mc).sort((p,q)=>q[1]-p[1]),top=so[0]&&(!so[1]||so[0][1]>so[1][1])?so[0]:null;L.push(`Zapisao si ${nd} ${plr(nd,'dan','dana','dana')}${top?`; najčešće je dan bio „${N[top[0]-1]}”`:''}.`);const bd=en.filter(x=>x.mood==5&&x.text).sort((p,q)=>p.day<q.day?1:-1)[0];if(bd)L.push(`Jedan od najboljih dana, ${fd(bd.day)}: „${esc(bd.text.length>90?bd.text.slice(0,88)+'…':bd.text)}”`)}const inc=S.sea.filter(c=>c.to&&pd(c.to)>=a&&pd(c.to)<=b).reduce((s,c)=>s+(+c.pay||0),0);if(inc>0)L.push(`Isplate u ${y}.: <span class="mny">${n2(inc)} ${esc(S.cur)}</span>`);return{L,on,cur}}
function yearStory(y){y=y||(S.yr&&S.yr!='all'?S.yr:td.slice(0,4));const f=S.sea.length?Math.min(...S.sea.map(c=>pd(c.from))):T,y0=new Date(f).getUTCFullYear(),y1=+td.slice(0,4),ys3=[];for(let k=y0;k<=y1;k++)ys3.push(k);const o=yearLines(y);sheet(`<div style="font-weight:700;font-size:18px;margin-bottom:10px">Godina u moru</div>${ys3.length>1?`<div class="chips" style="margin-bottom:6px">${ys3.map(k=>`<button class="${k==y?'on':''}" onclick="yearStory('${k}')">${k}</button>`).join('')}</div>`:''}${o?`<div style="text-align:center;margin:14px 0 6px"><div class="lbl">${y}.</div><div style="display:flex;align-items:baseline;justify-content:center;gap:7px;margin-top:4px"><span class="num" style="font-size:54px;font-weight:700;line-height:1">${o.on}</span><span style="color:var(--mu);font-size:14px">${plr(o.on,'dan','dana','dana')} na moru</span></div></div><div style="line-height:1.55">${o.L.slice(1).map(x=>`<p style="margin:10px 0">${x}</p>`).join('')}</div><button class="btn btn-primary" style="width:100%;margin-top:10px" onclick="yearShare('${y}')">Podijeli</button>`:'<p style="color:var(--mu)">Za ovu godinu još nema podataka.</p>'}`)}
function yearShare(y){const o=yearLines(y);if(!o)return;const t='Godina u moru '+y+'\n'+o.L.map(x=>x.replace(/<[^>]+>/g,'')).join('\n');if(navigator.share)navigator.share({text:t}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>toast('Kopirano'))}

/* Backup & Family Share */
function bk(){S.lb=td;save();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='emariner-'+td+'.json';a.click()}
function shareBk(){S.lb=td;save();const f=new File([JSON.stringify(S)],'emariner-'+td+'.json',{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:'eMariner+ kopija'}).catch(()=>{});else bk()}
$('#fi').onchange=e=>{const fl=e.target.files[0];e.target.value='';if(!fl)return;const r=new FileReader();r.onload=()=>{try{const raw=JSON.parse(r.result);if(!raw||typeof raw!=='object'||!['sea','pack','certs','docs','goals'].some(k=>Array.isArray(raw[k])))throw 0;const sn=snap(),n=norm(raw);if(!n)throw 0;S=migrate(n);save();applyTheme();R();snack('Kopija uvezena',sn)}catch{toast('Neispravna datoteka')}};r.readAsText(fl)};

const b64u=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),ub64u=s=>decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/'))));
function famLink(nm,msg){
  const E=tl().filter(t=>t.k=='e'),A=E.filter(t=>t.e>=T-3*D).sort((a,b)=>a.f-b.f).slice(0,4).map(t=>[iso(t.f),iso(t.e),'e']);
  const on=curTour(),sh=on&&on.ship?on.ship:'',wh=(S.home||[]).filter(h=>!h.d).slice(0,4).map(h=>h.t);
  return location.origin+location.pathname+'#f='+b64u(JSON.stringify({v:3,n:nm,g:td,p:A,a:E.length?iso(Math.max(...E.map(t=>t.e))):'',r:S.rot,m:msg||'',s:sh,w:wh,e:S.ev.filter(e=>e.d).map(e=>[e.d,e.n,e.rep||''])}));
}
function famProj(P,o){if(o.r&&o.a){let b=pd(o.a)+o.r*D;const lim=T+550*D;while(b<lim&&P.length<14){const e=b+o.r*D;if(e>=T)P.push({f:b,e,k:'s'});b=e+o.r*D}}P.sort((a,b)=>a.f-b.f)}
async function famShare(){const n=await askText('Ime na obiteljskom pregledu',S.nm||'');if(!n)return;S.nm=n;const fm2=await askText('Poruka dana (neobavezno)',S.fm||'');if(fm2===null||fm2===undefined)return;S.fm=fm2.trim().slice(0,80);save();const u=famLink(n,S.fm);if(navigator.share){try{await navigator.share({title:'Raspored — '+n,url:u})}catch(e){}}else navigator.clipboard.writeText(u).then(()=>toast('Obiteljska poveznica kopirana'))}
function famView(){
  let o;try{o=JSON.parse(ub64u(location.hash.slice(3)))}catch(e){return'<div style="padding:60px 24px;text-align:center">Poveznica nije ispravna.</div>'}
  const P=(o.p||[]).map(([f,e,k])=>({f:pd(f),e:pd(e),k}));famProj(P,o);
  const cur=P.find(x=>x.f<=T&&T<=x.e),nx=P.find(x=>x.f>T),nm=esc(o.n||'Ja');
  let big='—',sub='nema podataka o rasporedu',lab=nm,pct=0;
  if(cur){big=Math.round((cur.e-T)/D);pct=Math.max(0,Math.min(100,Math.round(((T-cur.f)/D+1)/((cur.e-cur.f)/D+1)*100)));lab=nm+' je na brodu'+(o.s?' · '+esc(o.s):'');sub=dn(big)+' do povratka · '+fd(iso(cur.e))}
  else if(nx){big=Math.round((nx.f-T)/D);lab=nm+' je doma';sub=dn(big)+' do ukrcaja · '+fd(iso(nx.f))}
  const rows=P.filter(x=>x.e>=T).slice(0,5).map(x=>`<div class="row"><div>${x.k=='s'?'Plan po rotaciji':'Na brodu'}</div><div class="r">${fd(iso(x.f)).slice(0,5)}. – ${fd(iso(x.e)).slice(0,5)}.<small>${Math.round((x.e-x.f)/D)+1} ${dn(Math.round((x.e-x.f)/D)+1)}</small></div></div>`).join('');
  const ev=(o.e||[]).map(([d,n,rep])=>({n,m:nextOcc({d,rep})})).filter(x=>x.m&&x.m-T<=150*D).sort((a,b)=>a.m-b.m).slice(0,5).map(x=>`<div class="row"><div>${esc(x.n)}</div><div class="r">${fd(iso(x.m))}</div></div>`).join('');
  const wh=(o.w||[]).map(x=>`<div class="row"><span>${esc(x)}</span></div>`).join('');
  return`<div style="max-width:560px;margin:0 auto;padding:36px 20px">
    <div class="surface" style="padding:26px 22px;text-align:center;margin-bottom:18px">
      <div class="lbl">${lab}</div>
      <div class="num" style="font-size:80px;font-weight:700;line-height:1.05;margin:10px 0 4px;color:var(--ac)">${big}</div>
      <div style="color:var(--mu)">${sub}</div>
      ${cur?`<div class="pbar" style="margin:16px auto 4px;max-width:280px"><div class="pbar-fill" style="width:${pct}%"></div></div><div style="font-size:12px;color:var(--mu)">Napredak ture: ${pct}%</div>`:''}
      ${o.m?`<div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--ln);font-weight:600">„${esc(o.m)}”</div>`:''}
    </div>
    ${rows?'<div class="lbl" style="margin-bottom:8px">Raspored</div><div class="list-wrap" style="margin-bottom:18px">'+rows+'</div>':''}
    ${wh?'<div class="lbl" style="margin-bottom:8px">Kad stigne doma</div><div class="list-wrap" style="margin-bottom:18px">'+wh+'</div>':''}
    ${ev?'<div class="lbl" style="margin-bottom:8px">Važni datumi</div><div class="list-wrap">'+ev+'</div>':''}
    <p style="color:var(--mu);font-size:12px;text-align:center;margin-top:20px">Stanje od ${fd(o.g)}.</p>
  </div>`;
}
