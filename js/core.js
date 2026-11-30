/* eMariner+ Core: state, astronomy, themes, shell navigation, dialogs, lock */
const FAM=/^#f=/.test(location.hash);if(FAM)Storage.prototype.setItem=function(){};
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),D=864e5;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const APPV='v46.0';

const DEF=()=>({
  pack:[
    {c:'Dokumenti',i:[{t:'Putovnica',d:0},{t:'Pomorska knjižica',d:0},{t:'STCW certifikati',d:0}]},
    {c:'Elektronika',i:[{t:'Punjač i powerbank',d:0},{t:'Adapteri za utičnice',d:0}]}
  ],
  sea:[],certs:[],docs:[],cv:{},edu:[],log:[],debts:[],ev:[],goals:[],shifts:[],crew:{},
  cur:'EUR',tab:'home',yr:'all',mx:{},hero:'sun',trv:8,thr:183,rot:28,last:{}
});

function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}

function norm(o){
  const isO=x=>x&&typeof x==='object'&&!Array.isArray(x);
  if(!isO(o))return null;
  for(const k of['sea','certs','docs','edu','log','debts','ev','goals','shifts'])
    o[k]=Array.isArray(o[k])?o[k].filter(isO):[];
  o.pack=(Array.isArray(o.pack)?o.pack:DEF().pack).filter(isO).map(c=>({
    ...c,c:String(c.c??''),i:(Array.isArray(c.i)?c.i:[]).filter(isO)
  }));
  for(const k of['cv','mx','last','crew'])if(!isO(o[k]))o[k]={};
  if(typeof o.cur!='string'||!o.cur)o.cur='EUR';
  if(typeof o.yr!='string'&&typeof o.yr!='number')o.yr='all';
  o.sea=o.sea.filter(c=>/^\d{4}-\d{2}-\d{2}$/.test(c.from||''));
  return o;
}

function migrate(o){
  const n=norm(o)||norm(DEF());
  n.tab='home';delete n.look;
  n.ev??=[];n.last??={};n.goals??=[];n.shifts??=[];n.crew??={};n.hero??='sun';n.trv??=8;n.thr??=183;n.rot??=28;
  if((n.v||0)<28){n.sea.forEach(c=>{if(c.to&&+c.pay>0&&+c.pay===c.pa)c.pf=1});n.v=28}
  n.en??=[];n.home??=[];n.mem??=[];n.games??={};
  if((n.v||0)<29){
    (n.log||[]).forEach(l=>{
      if(l&&l.d&&l.t&&!n.en.some(e=>e.src=='log'&&e.day==l.d&&e.text==l.t))
        n.en.push({id:uid(),day:l.d,ts:Date.parse(l.d)||0,kind:'auto',text:l.t,mood:0,src:'log'});
    });
    n.v=29;
  }
  return n;
}

let S;
const ld=k=>{try{return norm(JSON.parse(localStorage.getItem(k)||'null'))}catch(e){return null}};
S=ld('em_next')||ld('em');
if(!S){
  try{const r=localStorage.getItem('em');if(r)localStorage.em_corrupt=r}catch(_){}
  try{const b=JSON.parse(localStorage.em_bak||'[]')[0];if(b){S=norm(JSON.parse(b.s));if(S)window.__rec='Povraćeno iz zadnje kopije'}}catch(_){}
}
S=migrate(S||DEF());
delete S.adv;delete S.look;delete S.lookSeen;
if(S.theme){delete S.theme.acc;delete S.theme.fs}

let td=new Date().toLocaleDateString('sv'),T=Date.parse(td);
const save=()=>{
  try{
    const j=JSON.stringify(S);
    if(!j||!Array.isArray(JSON.parse(j).sea))throw new Error('x');
    localStorage.setItem('em_next',j);
    localStorage.setItem('em',j);
    localStorage.removeItem('em_next');
  }catch(e){
    if(!window.__qw){window.__qw=1;setTimeout(()=>{try{toast('Pohrana nije uspjela — izvezi kopiju')}catch(_){}},0)}
  }
};
const pd=s=>Date.parse(s),
  iso=m=>new Date(m).toISOString().slice(0,10),
  fd=s=>s?s.split('-').reverse().join('.'):'',
  n2=x=>(+x||0).toLocaleString('hr',{maximumFractionDigits:2}),
  fm=v=>v.toLocaleString('hr',{minimumFractionDigits:2,maximumFractionDigits:2}),
  seaEnd=c=>c.to?pd(c.to):T,
  cd=c=>Math.max(0,(seaEnd(c)-pd(c.from))/D+1),
  ov=(c,a,b)=>{const s=Math.max(pd(c.from),a),e=Math.min(seaEnd(c),b);return e>=s?(e-s)/D+1:0},
  yrs=d=>(d/365.25).toFixed(1),
  srt=(a,k,r)=>[...a].sort((x,y)=>(r?-1:1)*String(x[k]).localeCompare(String(y[k]))),
  dow=q=>['ned','pon','uto','sri','čet','pet','sub'][new Date(q+'T12:00:00').getDay()],
  dn=n=>n%10==1&&n%100!=11?'dan':'dana',
  hd=q=>q?dow(q)+', '+fd(q):'',
  act=c=>pd(c.from)<=T&&(!c.to||pd(c.to)>=T),
  curTour=()=>S.sea.find(c=>pd(c.from)<=T&&(!c.to||pd(c.to)>=T));

const MON=['Siječanj','Veljača','Ožujak','Travanj','Svibanj','Lipanj','Srpanj','Kolovoz','Rujan','Listopad','Studeni','Prosinac'];
const WD=['Pon','Uto','Sri','Čet','Pet','Sub','Ned'];
const hdate=()=>{const d=new Date();return['nedjelja','ponedjeljak','utorak','srijeda','četvrtak','petak','subota'][d.getDay()]+', '+d.getDate()+'. '+['siječnja','veljače','ožujka','travnja','svibnja','lipnja','srpnja','kolovoza','rujna','listopada','studenoga','prosinca'][d.getMonth()]};

const SYSRM=matchMedia('(prefers-reduced-motion:reduce)').matches;
S.anim??='on';
const RM=S.anim=='off'||(S.anim=='auto'&&SYSRM);
document.documentElement.classList.toggle('noanim',RM);

function hap(m){try{navigator.vibrate&&(!navigator.userActivation||navigator.userActivation.hasBeenActive)&&navigator.vibrate(m)}catch(e){}}
function toast(t){const e=$('#tt');if(!e)return;e.textContent=t;e.classList.remove('sh');void e.offsetWidth;e.classList.add('sh')}
const snap=()=>JSON.stringify(S);
let _sk=0;
function snack(t,sn){
  let e=$('#snk');
  if(!e){e=document.createElement('div');e.id='snk';document.body.appendChild(e)}
  e.innerHTML=`<span>${esc(t)}</span>${sn?'<button>Poništi</button>':''}`;
  e.classList.remove('sh');void e.offsetWidth;e.classList.add('sh');
  clearTimeout(_sk);_sk=setTimeout(()=>e.classList.remove('sh'),5200);
  if(sn)e.querySelector('button').onclick=()=>{
    clearTimeout(_sk);e.classList.remove('sh');
    S=migrate(JSON.parse(sn));save();applyTheme();R();hap(10);toast('Poništeno');
  };
}
function delU(fn){const sn=snap();fn();save();R();snack('Obrisano',sn)}

/* Themes */
const ACC={amber:'#f5b94a',teal:'#4fd1c5',pink:'#ff7eb6',lime:'#9be15d'};
const SCN={ocean:'Ocean',sume:'Šuma',sumrak:'Sumrak',grafit:'Grafit',amoled:'AMOLED',pijesak:'Pijesak',svijetla:'Svijetla'};
const SCC={ocean:'#f5b94a',sume:'#9be15d',sumrak:'#ff7eb6',grafit:'#4fd1c5',amoled:'#f5b94a',pijesak:'#9e5500',svijetla:'#b56b00'};
const lerp=(a,b,t)=>{const h=q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)),A=h(a),B=h(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const effBg=()=>{const t=S.theme||{},h=new Date().getHours();return t.nm||(t.auto&&(h>=(t.ns??22)||h<(t.ne??6)))?'red':(t.bg||'')};
const acc=()=>{const b=effBg();return b=='red'?'#ff6b4a':b=='light'?'#b56b00':getComputedStyle(document.documentElement).getPropertyValue('--ac').trim()||ACC.amber};
const AR=a=>{const h=acc();return`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`};

function applyTheme(){
  const t=S.theme||{},r=document.documentElement,b=effBg(),n=t.sc,nr=b=='red';
  r.classList.toggle('amoled',b=='amoled');
  r.classList.toggle('rednight',nr);
  r.classList.toggle('light',b=='light');
  ['sume','sumrak','grafit','pijesak'].forEach(k=>r.classList.toggle('sc-'+k,n==k&&!nr));
  setTimeout(()=>{const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(r).getPropertyValue('--bg').trim()||'#0d1522'},0);
}
function setSc(k){S.theme=S.theme||{};S.theme.sc=k;S.theme.bg={svijetla:'light',pijesak:'light',amoled:'amoled'}[k]||'';delete S.theme.acc;save();applyTheme();R()}
function setNm(v){S.theme=S.theme||{};if(v=='auto')S.theme.auto=1;else delete S.theme.auto;save();applyTheme();R()}
function nightT(){S.theme=S.theme||{};S.theme.nm=!S.theme.nm;save();applyTheme();R();hap(10)}
function setNH(k,v){S.theme=S.theme||{};S.theme[k]=Math.max(0,Math.min(23,+v||0));save();applyTheme()}
function resetTheme(){S.theme={};save();applyTheme();R();hap(10);toast('Vraćena zadana tema (Ocean)')}
setInterval(()=>{if(S.theme&&S.theme.auto)applyTheme()},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.theme&&S.theme.auto)applyTheme()});

/* Navigation Map */
const N=[
  ['home','M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z','Pregled'],
  ['sea','M4 6h16M4 12h16M4 18h10','Ture'],
  ['shifts','M12 6v6l4 2M12 22a10 10 0 100-20 10 10 0 000 20z','Smjene i sati'],
  ['cal','M4 6h16v14H4zM4 10h16M9 3v4M15 3v4','Kalendar'],
  ['bdg','M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z','Značke'],
  ['car','M12 3v18M12 7h6M12 12h-6M12 17h6','Karijera'],
  ['alloc','M12 3a9 9 0 109 9h-9zM13 3.1A9 9 0 0120.9 11H13z','Raspodjela'],
  ['stat','M5 20V10M12 20V4M19 20v-7','Statistika'],
  ['certs','M7 3h8l4 4v14H7zM14 3v5h5','Dokumenti'],
  ['pack','M6 8h12l1 12H5zM9 8a3 3 0 016 0','Popis'],
  ['goals','M12 3a9 9 0 100 18 9 9 0 000-18M12 8a4 4 0 100 8 4 4 0 000-8','Ciljevi'],
  ['cv','M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0','CV'],
  ['debt','M16 7a5 5 0 100 10M6 10h8M6 14h8','Dugovi'],
  ['set','M12 15a3 3 0 100-6 3 3 0 000 6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1','Postavke']
];
const GRP={home:['home'],cal:['cal'],sea:['sea','shifts'],stat:['stat','car','bdg'],docs:['certs'],money:['goals','alloc','debt'],pack:['pack'],cv:['cv'],set:['set']};
const GL={home:'Pregled',cal:'Kalendar',sea:'Staž',stat:'Statistika',docs:'Dokumenti',money:'Novac',pack:'Popis',cv:'CV',set:'Postavke'};
const GIC={home:'home',cal:'cal',sea:'sea',stat:'stat',docs:'certs',money:'goals',pack:'pack',cv:'cv',set:'set'};
const PR=['home','cal','money','docs'],ORD=['home','cal','sea','stat','docs','money','pack','cv','set'];
const GRID='M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z';
const ico=d=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const icg=g=>ico(N.find(n=>n[0]==GIC[g])[1]);
const grp=t=>Object.keys(GRP).find(k=>GRP[k].includes(t))||'home';
const gt=g=>GRP[g];

const exp=x=>x.exp?Math.round((pd(x.exp)-T)/D):null;
const cl=x=>{const e=exp(x);return e===null?'':e<0?'red':e<180?'yel':''};
const warn=k=>(S[k]||[]).some(x=>exp(x)!==null&&exp(x)<180);
const exl=x=>{const e=exp(x);return e===null?'':e<0?'isteklo':e+' dana'};

function go(t){
  const L=gt(t),lv=L?(S.last&&L.includes(S.last[t])?S.last[t]:L[0]):t;
  S.tab=lv;save();
  const d=$('#mn');if(d&&d.open)d.close();
  hap(6);R(2);
}
function segGo(t){
  const g=grp(t),L=gt(g),sg=document.querySelector('.seg');
  S.tab=t;(S.last??={})[g]=t;save();
  if(sg&&!RM){
    sg.style.setProperty('--i',L.indexOf(t));
    sg.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('on',k==L.indexOf(t)));
    setTimeout(()=>R(1),140);
  }else R(1);
}
function segHtml(){
  const L=gt(grp(S.tab));
  if(!L||L.length<2)return'';
  return`<div class="seg" style="--n:${L.length};--i:${L.indexOf(S.tab)}"><u></u>${L.map(t=>`<button class="${t==S.tab?'on':''}" onclick="segGo('${t}')">${N.find(n=>n[0]==t)[2]}</button>`).join('')}</div>`;
}

function nav(){
  const nv=$('#nv'),g=grp(S.tab);
  if(nv&&!nv.children.length){
    nv.innerHTML=PR.map(k=>`<button data-t="${k}" aria-label="${GL[k]}" onclick="go('${k}')">${icg(k)}<span>${GL[k]}</span></button>`).join('')
      +`<button id="nm" aria-label="Izbornik" onclick="menu()">${ico(GRID)}<span>Izbornik</span><i class="wd" hidden></i></button>`;
  }
  if(nv){
    nv.querySelectorAll('button[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t==g));
    const sec=!PR.includes(g),m=$('#nm');
    if(m){m.classList.toggle('on',sec);m.querySelector('span').textContent=sec?GL[g]:'Izbornik';m.querySelector('.wd').hidden=true}
    const dk=nv.querySelector('[data-t=docs]');
    if(dk)(dk.querySelector('.wd')||dk.appendChild(Object.assign(document.createElement('i'),{className:'wd'}))).hidden=!(warn('certs')||warn('docs'));
  }
  const rail=$('#rail');
  if(rail){
    const wDocs=warn('certs')||warn('docs');
    const items=['home','sea','cal','stat','docs','money','pack','cv'];
    rail.innerHTML=`
      <div class="rail-brand">
        <img src="/src/assets/images/mariner_compass_emblem_1796040459603.jpg" alt="eMariner+" onerror="this.style.display='none'">
        <div><strong>eMariner+</strong><span class="lbl">Pomorski dnevnik</span></div>
      </div>
      <div class="rail-nav">
        ${items.map(k=>`<button class="rail-btn ${g==k?'on':''}" onclick="go('${k}')">${icg(k)}<span>${GL[k]}</span>${k=='docs'&&wDocs?'<span class="rw">!</span>':''}</button>`).join('')}
      </div>
      <div class="rail-foot">
        <button class="rail-btn" onclick="openEntry()">${ico('M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z')}<span>Zapiši dan</span></button>
        <button class="rail-btn" onclick="gmMenu()">${ico('M6 12h4m-2-2v4m8-3h.01M18 13h.01M5 8h14a3 3 0 013 3v4a3 3 0 01-3 3H5a3 3 0 01-3-3v-4a3 3 0 013-3z')}<span>Igre bez signala</span></button>
        <button class="rail-btn ${g=='set'?'on':''}" onclick="go('set')">${icg('set')}<span>Postavke</span></button>
      </div>`;
  }
}

function sheet(h){
  const d=$('#mn');
  d.innerHTML=`<div style="padding:12px 20px calc(22px + env(safe-area-inset-bottom))"><div style="width:40px;height:4px;border-radius:2px;background:var(--ln2);margin:0 auto 16px"></div>${h}</div>`;
  if(!d.open)d.showModal();
}
function menu(){
  const wDocs=warn('certs')||warn('docs');
  sheet(`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">`
    +['sea','stat','pack','cv','set'].map((g,i)=>`<button class="tile ${grp(S.tab)==g?'on':''}" style="animation-delay:${i*24}ms" onclick="go('${g}')"><b>${icg(g)}${g=='docs'&&wDocs?'<i class="wd"></i>':''}</b><span>${GL[g]}</span></button>`).join('')
    +`<button class="tile" onclick="$('#mn').close();gmMenu()"><b>${ico('M6 12h4m-2-2v4m8-3h.01M18 13h.01M5 8h14a3 3 0 013 3v4a3 3 0 01-3 3H5a3 3 0 01-3-3v-4a3 3 0 013-3z')}</b><span>Igre</span></button></div>`);
  hap(6);
}
$('#mn').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});

/* Astronomy & Vessels */
const RIG='<g transform="scale(.62)" fill="#0b121d" stroke="#0b121d"><rect x="-46" y="2" width="92" height="5" stroke="none" opacity=".4"/><g stroke="none"><rect x="-40" y="-16" width="8" height="16"/><rect x="-20" y="-16" width="8" height="16"/><rect x="10" y="-16" width="8" height="16"/><rect x="30" y="-16" width="8" height="16"/><rect x="-46" y="-28" width="92" height="12"/><rect x="-44" y="-42" width="24" height="14"/><rect x="-58" y="-45" width="22" height="2.5"/><rect x="10" y="-76" width="10" height="4"/><rect x="34" y="-46" width="3" height="18"/></g><path d="M-48 -42L-44 -37M-40 -42L-44 -37" stroke-width="1" fill="none"/><path d="M5 -28L11 -72M25 -28L19 -72M6.7 -40H23.3M8.4 -52H21.6M10 -64H20M6.7 -40L21.6 -52M23.3 -40L8.4 -52M8.4 -52L19.9 -64M21.6 -52L10.1 -64" stroke-width="1.6" fill="none"/><path d="M35 -46L58 -56" stroke-width="2.2"/><path d="M58 -56V-40" stroke-width=".8"/><g stroke="none" fill="#f5b94a"><rect x="-40" y="-38" width="2.2" height="2.2"/><rect x="-34" y="-38" width="2.2" height="2.2"/><rect x="-28" y="-38" width="2.2" height="2.2"/><circle cx="-36" cy="-24" r="1.2"/><circle cx="-12" cy="-24" r="1.2"/><circle cx="12" cy="-24" r="1.2"/><circle cx="36" cy="-24" r="1.2"/></g><circle cx="15" cy="-78" r="1.8" fill="#ff5a4a" stroke="none"/><circle cx="-55" cy="-46" r="1.4" fill="#5cd497" stroke="none"/></g>';
const HOUSE='<g fill="#0b121d"><path d="M-20 0L0 -18L20 0Z"/><rect x="-15" y="-1" width="30" height="16"/><rect x="9" y="-16" width="4" height="9"/></g><rect x="-4" y="4" width="8" height="8" rx="1" fill="#f5b94a"/>';
const VH='<path d="M-36 -2H36L30 10H-30Z"/>',VL='fill="#f5b94a"',VS={
  tank:'<g fill="#0b121d">'+VH+'<rect x="-30" y="-16" width="12" height="14"/><rect x="-32" y="-19" width="16" height="3"/><rect x="-26" y="-27" width="4" height="8"/><path d="M-12 -2V-6H26V-2M-4 -6V-9M8 -6V-9M20 -6V-9" stroke="#0b121d" stroke-width="2" fill="none"/><rect x="-27" y="-12" width="2" height="2" '+VL+'/><rect x="-23" y="-12" width="2" height="2" '+VL+'/><circle cx="-24" cy="-29" r="1.4" fill="#ffeab0"/><circle cx="29" cy="-4" r="1.3" fill="#5cd497"/><circle cx="-31" cy="-16" r="1.3" fill="#ff5a4a"/></g>',
  cont:'<g fill="#0b121d">'+VH+'<rect x="-30" y="-18" width="12" height="16"/><rect x="-32" y="-21" width="16" height="3"/><rect x="-27" y="-14" width="2" height="2" '+VL+'/><rect x="-14" y="-12" width="9" height="10"/><rect x="-4" y="-12" width="9" height="10"/><rect x="6" y="-12" width="9" height="10"/><rect x="16" y="-12" width="9" height="10"/><rect x="-9" y="-22" width="9" height="9"/><rect x="1" y="-22" width="9" height="9"/><rect x="11" y="-22" width="9" height="9"/><circle cx="-24" cy="-24" r="1.4" fill="#ffeab0"/><circle cx="28" cy="-4" r="1.3" fill="#5cd497"/><circle cx="-32" cy="-18" r="1.3" fill="#ff5a4a"/></g>',
  crs:'<g fill="#0b121d"><path d="M-38 0H38L30 11H-30Z"/><rect x="-30" y="-8" width="58" height="8"/><rect x="-26" y="-15" width="46" height="7"/><rect x="-20" y="-21" width="32" height="6"/><rect x="-4" y="-30" width="7" height="9"/><path d="M-28 -4H26M-24 -11.5H16" stroke="#f5b94a" stroke-width="1.6" stroke-dasharray="2 3" fill="none"/><circle cx="0" cy="-32" r="1.4" fill="#ffeab0"/><circle cx="29" cy="-2" r="1.3" fill="#5cd497"/><circle cx="-31" cy="-2" r="1.3" fill="#ff5a4a"/></g>',
  sup:'<g fill="#0b121d"><path d="M-30 0H30L26 10H-26Z"/><rect x="8" y="-16" width="14" height="16"/><rect x="6" y="-19" width="18" height="3"/><path d="M15 -19V-30M-22 0V-14L-8 -22" stroke="#0b121d" stroke-width="2.2" fill="none"/><rect x="12" y="-12" width="3" height="3" '+VL+'/><circle cx="15" cy="-32" r="1.4" fill="#ffeab0"/><circle cx="25" cy="-3" r="1.3" fill="#5cd497"/><circle cx="-23" cy="-3" r="1.3" fill="#ff5a4a"/></g>'
};
function vsl(){
  const t=((curTour()||srt(S.sea,'from',1)[0]||{}).type||'').toLowerCase();
  const k=/tank|lng|lpg|chem|oil|gas/.test(t)?'tank':/cont|cargo|bulk|general|ro-?ro|carrier/.test(t)?'cont':/cruise|pass|ferry|yacht/.test(t)?'crs':/tug|suppl|osv|psv|ahts|diving|survey/.test(t)?'sup':'';
  return k?VS[k]:RIG;
}
function geo(){return S.geo||{lat:44,lon:14.5}}
function astro(){
  const g=geo(),r=Math.PI/180,d=Date.now()/864e5-10957.5,la=g.lat*r,
  pos=(ra,de)=>{const H=(280.46061837+360.98564736629*d+g.lon)*r-ra;return{al:Math.asin(Math.sin(la)*Math.sin(de)+Math.cos(la)*Math.cos(de)*Math.cos(H)),az:Math.atan2(Math.sin(H),Math.cos(H)*Math.sin(la)-Math.tan(de)*Math.cos(la))+Math.PI}},
  ec=(l,b)=>{const e=(23.439-4e-7*d)*r;return[Math.atan2(Math.sin(l)*Math.cos(e)-Math.tan(b)*Math.sin(e),Math.cos(l)),Math.asin(Math.sin(b)*Math.cos(e)+Math.cos(b)*Math.sin(e)*Math.sin(l))]},
  gs=(357.528+.9856003*d)*r,ls=(280.46+.9856474*d+1.915*Math.sin(gs)+.02*Math.sin(2*gs))*r,
  Mm=(134.963+13.064993*d)*r,Fm=(93.272+13.22935*d)*r,lm=(218.316+13.176396*d+6.289*Math.sin(Mm))*r,bm=5.128*Math.sin(Fm)*r,
  sp=pos(...ec(ls,0)),mp=pos(...ec(lm,bm)),el=lm-ls,v=p=>[Math.sin(p.az)*Math.cos(p.al),Math.sin(p.al),Math.cos(p.az)*Math.cos(p.al)];
  return{s:v(sp),m:v(mp),k:(1-Math.cos(el))/2,w:Math.sin(el)>=0?1:-1,yaw:sp.al>-.1?sp.az:mp.al>0?mp.az:Math.PI,sa:sp.al,sz:sp.az};
}
function skyAt(){
  const a=astro(),al=a.sa*180/Math.PI,tb=a.sz<Math.PI?[[-18,4.5],[-12,5.5],[-6,6.5],[0,7.2],[6,8],[25,11]]:[[25,13],[15,16.5],[3,18.3],[0,19],[-6,19.8],[-12,21],[-18,22.6]],asc=tb[1][0]>tb[0][0];
  let h=tb[tb.length-1][1];
  if(asc?al<=tb[0][0]:al>=tb[0][0])h=tb[0][1];
  else for(let i=0;i<tb.length-1;i++){const a0=tb[i][0],a1=tb[i+1][0];if(asc?al<=a1:al>=a1){h=tb[i][1]+(tb[i+1][1]-tb[i][1])*(al-a0)/(a1-a0);break}}
  const K=[[0,'#0f1624','#1b2742','#3a4a70',1],[5,'#141c2b','#2a3050','#6a4a62',.7],[7,'#1f3552','#3a5f8a','#d28f52',.15],[12,'#24466f','#3f6fa0','#8fb0d0',0],[17,'#24406a','#4a5c8c','#d28f52',.1],[19.5,'#1a2040','#4a3a62','#e0894e',.5],[22,'#121a2a','#202c4a','#4a5a80',.9],[24,'#0f1624','#1b2742','#3a4a70',1]];
  let i=1;while(i<K.length-1&&K[i][0]<h)i++;
  const p=K[i-1],q=K[i],t=(h-p[0])/(q[0]-p[0]);
  return{top:lerp(p[1],q[1],t),mid:lerp(p[2],q[2],t),hz:lerp(p[3],q[3],t),st:p[4]+(q[4]-p[4])*t};
}
const SYN=29.530588853,mph=ms=>(((ms-Date.UTC(2000,0,6,18,14))/864e5)%SYN+SYN)%SYN;
function mo(q){const f=mph(pd(q)+12*36e5),a=Math.abs(f-SYN/2)<=.5,n=f<=.5||f>=SYN-.5;return a?'<i class="mn mf"></i>':n?'<i class="mn mnw"></i>':''}
function moonSvg(k){if(k<.2)return'';const ph=mph(Date.now()),f=(1-Math.cos(2*Math.PI*ph/SYN))/2,dx=(ph<SYN/2?-1:1)*18*f;return `<g transform="translate(300 62)" opacity="${(.85*k).toFixed(2)}"><mask id="mmk"><rect x="-12" y="-12" width="24" height="24" fill="#fff"/><circle cx="${dx.toFixed(1)}" r="9.2" fill="#000"/></mask><circle r="9" fill="#e8eefc" opacity=".14"/><circle r="9" fill="#eef3ff" mask="url(#mmk)"/></g>`}
function moonName(){const f=mph(Date.now());if(f<1.5||f>SYN-1.5)return'Mlađak';if(f<6.5)return'Rastući srp';if(f<8.5)return'Prva četvrt';if(f<13.8)return'Rastući mjesec';if(f<16)return'Puni mjesec';if(f<21.5)return'Padajući mjesec';if(f<23.5)return'Zadnja četvrt';return'Padajući srp'}

/* Forms & CRUD */
const F={
  sea:[{k:'co',l:'Kompanija',rc:'co'},{k:'ship',l:'Brod / platforma',rc:'ship'},{k:'type',l:'Tip plovila',rc:'type'},{k:'rank',l:'Dužnost',rc:'rank'},{k:'from',l:'Ukrcaj',t:'date',ch:[['Danas','today'],['Prema rotaciji','rot']]},{k:'to',l:'Iskrcaj (prazno = još na brodu)',t:'date',ch:[['Danas','today'],['Prema rotaciji','rot']]},{k:'pay',l:'Plaća za ovu turu (unosiš sam)',t:'number'}],
  certs:[{k:'n',l:'Naziv'},{k:'no',l:'Broj / bilješka'},{k:'exp',l:'Vrijedi do',t:'date'},{k:'mo',l:'Trajanje u mjesecima (za gumb Obnovljeno)',t:'number'}],
  docs:[{k:'n',l:'Naziv'},{k:'no',l:'Broj / bilješka'},{k:'exp',l:'Vrijedi do',t:'date'},{k:'mo',l:'Trajanje u mjesecima (za gumb Obnovljeno)',t:'number'}],
  alloc:[{k:'n',l:'Naziv kategorije'},{k:'g',l:'Poveži s ciljem',t:'sel',o:[['','Bez cilja']]}],
  ev:[{k:'n',l:'Naziv (npr. Rođendan)'},{k:'d',l:'Datum',t:'date'},{k:'rep',l:'Ponavljanje',t:'sel',o:[['','Samo jednom'],['god','Svake godine']]}],
  goals:[{k:'n',l:'Naziv cilja'},{k:'amt',l:'Iznos cilja',t:'number'},{k:'saved',l:'Već odvojeno',t:'number'}],
  debts:[{k:'who',l:'Osoba'},{k:'amt',l:'Iznos (+ duguju meni, − dugujem ja)',t:'number'},{k:'note',l:'Bilješka'}],
  edu:[{k:'n',l:'Škola / fakultet'},{k:'lv',l:'Razina'},{k:'a',l:'Od (god.)'},{k:'b',l:'Do (god.)'}],
  shifts:[{k:'d',l:'Datum',t:'date',ch:[['Danas','today']]},{k:'h',l:'Radni sati (u 24h)',t:'number'},{k:'ot',l:'Prekovremeni sati (neobavezno)',t:'number'},{k:'note',l:'Napomena (smjena, operacija)'}]
};
function form(t,fs,v={},ok,del){
  const d=$('#dlg'),dk=t+'|'+fs.map(f=>f.k).join(','),isNew=t.startsWith('Novo');
  if(isNew&&window.__dr&&window.__dr.k==dk&&Date.now()-window.__dr.t<6e5){v={...v,...window.__dr.v};setTimeout(()=>toast('Vraćena nespremljena skica'),300)}
  const rcv=k=>[...new Set(srt(S.sea,'from',1).map(c=>c[k]).filter(Boolean))].slice(0,4);
  d.innerHTML=`<form method="dialog"><h3 style="margin:0 0 12px;font-family:'Outfit',sans-serif">${t}</h3>${fs.map(f=>`<label>${f.l}${f.t=='sel'?`<select name="${f.k}">${f.o.map(([o,t])=>`<option value="${o}" ${(v[f.k]||'')==o?'selected':''}>${t}</option>`).join('')}</select>`:f.t=='area'?`<textarea name="${f.k}" rows="5">${esc(v[f.k])}</textarea>`:`<input name="${f.k}" type="${f.t||'text'}" ${f.t=='number'?'step="any" inputmode="decimal"':''} enterkeyhint="next" ${f.t=='date'?`oninput="this.parentNode.querySelector('.dh').textContent=hd(this.value)"`:''} value="${esc(v[f.k])}">`}${f.t=='date'?`<small class="dh">${hd(v[f.k])}</small>`:''}${f.ch?`<span class="chp">${f.ch.map(([l,m])=>`<button type="button" onclick="fchip('${f.k}','${m}')">${l}</button>`).join('')}</span>`:''}${f.rc?`<span class="chp">${rcv(f.rc).filter(x=>x!==v[f.rc]).map(x=>`<button type="button" onclick="this.closest('label').querySelector('input').value=this.textContent">${esc(x)}</button>`).join('')}</span>`:''}</label>`).join('')}<div class="r">${del?'<button type="button" id="dl">Obriši</button>':''}<button value="c" onclick="window.__dr=null">Odustani</button><button id="sv" value="s">Spremi</button></div></form>`;
  d.showModal();
  {const a=document.activeElement;if(a&&a.matches&&a.matches('input,textarea')&&a.value)a.blur()}
  d.oninput=isNew?()=>{const o={};new FormData(d.querySelector('form')).forEach((x,k)=>o[k]=x);window.__dr={k:dk,t:Date.now(),v:o}}:null;
  $('#sv').onclick=e=>{
    const o={};new FormData(d.querySelector('form')).forEach((x,k)=>o[k]=x);
    if(ok(o)===false){e.preventDefault();return}
    window.__dr=null;hap(10);save();R();if(isNew)toast('Spremljeno');
  };
  if(del)$('#dl').onclick=()=>{hap(25);const sn=snap();del();save();d.close();R();snack('Obrisano',sn)};
}
function ed(k,i,pre){
  if(k=='alloc')F.alloc[1].o=[['','Bez cilja'],...S.goals.map((g,j)=>[String(j),g.n])];
  const nw=i<0,L=k=='sea'&&S.sea.length?srt(S.sea,'from',1)[0]:null;
  const v=nw?(pre||(L?{co:L.co,ship:L.ship,type:L.type,rank:L.rank,from:L.to?iso(pd(L.to)+S.rot*D):'',to:L.to?iso(pd(L.to)+2*S.rot*D):''}:{})):S[k][i];
  form(nw?'Novo':'Uredi',F[k],v,o=>{
    if(k=='sea'){
      if(!o.co||!o.from){toast('Kompanija i ukrcaj su obavezni');return false}
      if(o.to&&o.to<o.from){toast('Iskrcaj ne može biti prije ukrcaja');return false}
      const oa=pd(o.from),ob=o.to?pd(o.to):oa+S.rot*D;
      if(S.sea.some((c,j)=>(nw||j!==i)&&(()=>{const f=pd(c.from),e=c.to?pd(c.to):f+S.rot*D;return oa<=e&&ob>=f})())){toast('Ova se tura preklapa s drugom turom');return false}
    }
    if(nw){
      if(k=='alloc')o.p=0;
      S[k].push(o);
      if(k=='sea'){logAdd({d:o.from,t:'Ukrcaj: '+o.ship+' ('+o.co+')'});if(o.to)logAdd({d:o.to,t:'Iskrcaj: '+o.ship})}
    }else S[k][i]={...v,...o};
  },nw?null:()=>S[k].splice(i,1));
}
const add=k=>ed(k,-1);
function fchip(k,m){
  const f=document.querySelector('#dlg [name='+k+']');if(!f)return;let val='';
  if(m=='today')val=td;
  else if(k=='from'){const A=S.sea.filter(c=>c.to),la=A.length?Math.max(...A.map(c=>pd(c.to))):T;val=iso(la+S.rot*D)}
  else{const fr=document.querySelector('#dlg [name=from]');val=fr&&fr.value?iso(pd(fr.value)+S.rot*D):''}
  if(val){f.value=val;f.dispatchEvent(new Event('input',{bubbles:true}))}
}

function empty(t,u,cta){
  return`<div class="surface" style="text-align:center;padding:42px 22px;color:var(--mu)"><svg viewBox="0 0 120 70" width="120" style="opacity:.85"><circle cx="60" cy="28" r="12" fill="var(--ac)" opacity=".55"/><rect y="44" width="120" height="26" fill="#2a4468" opacity=".5" rx="6"/><g transform="translate(60 48) scale(.9)">${RIG.replace(/#0b121d/g,'#4a5f82')}</g></svg><div style="color:var(--tx);font-family:'Outfit',sans-serif;font-size:18px;font-weight:600;margin-top:12px">${t}</div><div style="font-size:13px;margin-top:5px">${u||''}</div>${cta?`<div style="margin-top:16px">${cta}</div>`:''}</div>`;
}
const list=(k,arr,row,fs,extra)=>arr.length?`<div class="list-wrap">${arr.map(x=>`<div class="row ${extra?extra(x):''}" data-k="${k}" data-i="${S[k].indexOf(x)}" onclick="if(!SW)ed('${k}',${S[k].indexOf(x)})">${row(x)}</div>`).join('')}</div>`:empty('Još nema unosa','Dodaj prvi zapis gumbom za unos');

/* Prompts & Undo */
function ask(msg,ok){
  return new Promise(res=>{
    sheet(`<div style="font-weight:600;font-size:16px;margin-bottom:16px;line-height:1.45">${msg}</div><div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn btn-ghost" id="ano">Odustani</button><button class="btn btn-primary" id="ayes">${ok||'U redu'}</button></div>`);
    const d=$('#mn');let done=0;const fin=v=>{if(done)return;done=1;d.removeEventListener('close',h);res(v)},h=()=>{if(d.open)return;fin(false)};
    $('#ayes').onclick=()=>{fin(true);d.close()};$('#ano').onclick=()=>d.close();d.addEventListener('close',h);
  });
}
function askText(msg,val){
  return new Promise(res=>{
    sheet(`<div style="font-weight:600;font-size:16px;margin-bottom:12px">${msg}</div><input id="pi" type="text" autocomplete="off" enterkeyhint="done" value="${esc(val||'')}"><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px"><button class="btn btn-ghost" id="ano">Odustani</button><button class="btn btn-primary" id="pok">U redu</button></div>`);
    const d=$('#mn');let done=0;const fin=v=>{if(done)return;done=1;d.removeEventListener('close',h);res(v)},h=()=>{if(d.open)return;fin('')};
    $('#pok').onclick=()=>{fin($('#pi').value.trim());d.close()};$('#ano').onclick=()=>d.close();
    $('#pi').onkeydown=e=>{if(e.key=='Enter')$('#pok').click()};d.addEventListener('close',h);setTimeout(()=>$('#pi').focus(),60);
  });
}
function askDate(title,def){
  return new Promise(res=>{
    sheet(`<div style="font-weight:600;font-size:16px;margin-bottom:12px">${esc(title)}</div><input id="dp" type="date" value="${def}"><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px"><button class="btn btn-ghost" id="dpn">Odustani</button><button class="btn btn-primary" id="dpy">Spremi</button></div>`);
    let d=0;const f=v=>{if(d)return;d=1;res(v)};
    $('#dpn').onclick=()=>{$('#mn').close();f(null)};$('#dpy').onclick=()=>{const v=$('#dp').value;$('#mn').close();f(v||null)};
    $('#mn').addEventListener('close',()=>f(null),{once:true});
  });
}

/* Sample Mariner Data (explicitly triggered by user on Welcome screen) */
function loadDemo(){
  const sn=snap();
  const dAgo=n=>iso(T-n*D), dFwd=n=>iso(T+n*D);
  S.rot=28;S.trv=8;S.thr=183;S.cur='EUR';S.nm='Marko';
  S.pm={d:260,b:400,x:0,c:'EUR',fx:1};
  S.sea=[
    {co:'Adriatic Offshore',ship:'AHTS Velebit',type:'Supply / AHTS',rank:'2. časnik palube',from:dAgo(190),to:dAgo(162),pay:'7800'},
    {co:'Adriatic Offshore',ship:'AHTS Velebit',type:'Supply / AHTS',rank:'2. časnik palube',from:dAgo(134),to:dAgo(106),pay:'7950'},
    {co:'Adriatic Offshore',ship:'PSV Kornati',type:'Supply / PSV',rank:'2. časnik palube',from:dAgo(78),to:dAgo(50),pay:'8100'},
    {co:'Adriatic Offshore',ship:'PSV Kornati',type:'Supply / PSV',rank:'2. časnik palube',from:dAgo(16),to:dFwd(12),pay:''}
  ];
  S.certs=[
    {n:'STCW Temeljna sigurnost (B2)',no:'HR-STCW-4821',exp:dFwd(420),mo:'60'},
    {n:'Liječnička svjedodžba',no:'MED-2025-119',exp:dFwd(94),mo:'24'},
    {n:'DP Advanced / DPO',no:'NI-DPO-7740',exp:dFwd(580),mo:'60'}
  ];
  S.docs=[
    {n:'Pomorska knjižica',no:'RI-094821',exp:dFwd(920),mo:'120'},
    {n:'Putovnica',no:'HR-8841209',exp:dFwd(610),mo:'120'}
  ];
  S.goals=[
    {n:'Novi obiteljski auto',amt:'24000',saved:'14800'},
    {n:'Uređenje kuće',amt:'15000',saved:'6200'}
  ];
  S.alloc=[{n:'Kućanstvo',p:35,g:''},{n:'Novi auto',p:30,g:'0'},{n:'Uređenje',p:20,g:'1'},{n:'Slobodno',p:15,g:''}];
  S.ev=[
    {n:'Godišnjica braka',d:dFwd(22),rep:'god'},
    {n:'Lukin rođendan',d:dFwd(48),rep:'god'}
  ];
  S.home=[{t:'Odvesti auto na servis',d:0},{t:'Večera s obitelji',d:0},{t:'Zamijeniti gume',d:1}];
  S.en=[
    {id:uid(),day:dAgo(3),ts:T-3*D,kind:'zapis',text:'Mirno more na smjeni, lijep zalazak nad platformom.',mood:5},
    {id:uid(),day:dAgo(1),ts:T-D,kind:'zapis',text:'Redovna vježba spašavanja, sve prošlo glatko.',mood:4}
  ];
  S.cv={name:'Marko Kovačić',addr:'Rijeka, Hrvatska',phone:'+385 91 555 0142',email:'marko@example.hr',cover:'Iskusni 2. časnik palube i DPO s višegodišnjim iskustvom na AHTS i PSV offshore brodovima.'};
  S.edu=[{n:'Pomorski fakultet u Rijeci',lv:'Mag. ing. nautike',a:'2014',b:'2019'}];
  S.crew={port:'Bergen / Flesland',heli:'CHC Helikopter 08:15',flight:'OU441 ZAG → BGO',agent:'Adriatic Crew Ops · +47 55 102 440',tz:1,note:'Check-in 60 min prije polaska.'};
  S.shifts=[
    {d:dAgo(4),h:'12',ot:'0',note:'Dnevna straža na mostu (06–18)'},
    {d:dAgo(3),h:'12',ot:'1',note:'DP operacija opskrbe platforme'},
    {d:dAgo(2),h:'12',ot:'0',note:'Dnevna straža na mostu (06–18)'},
    {d:dAgo(1),h:'13',ot:'1',note:'Vježba spašavanja + straža'},
    {d:td,h:'12',ot:'0',note:'Redovna smjena'}
  ];
  save();R(1);snack('Učitani ogledni podaci za pregled',sn);
}

/* Lock Screen (PIN + WebAuthn) */
const b64=a=>btoa(String.fromCharCode(...new Uint8Array(a))),ub64=q=>Uint8Array.from(atob(q),c=>c.charCodeAt(0)),rnd=n=>crypto.getRandomValues(new Uint8Array(n));
let pin='',hid=0;
async function sha(t){return b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))}
function showLock(){
  const L=S.lock,k=$('#lk');pin='';
  if(L.t=='pin'){
    k.innerHTML=`<img src="/src/assets/images/mariner_compass_emblem_1796040459603.jpg" alt="" onerror="this.src='icon-192.png'"><div style="font-weight:600;font-size:18px">Unesi PIN</div><div class="pd">${[...Array(L.n||4)].map(()=>'<i></i>').join('')}</div><div class="kp">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(x=>x===''?'<span></span>':`<button onclick="pk('${x}')">${x}</button>`).join('')}</div>`;
  }else{
    k.innerHTML=`<img src="/src/assets/images/mariner_compass_emblem_1796040459603.jpg" alt="" onerror="this.src='icon-192.png'"><div style="font-weight:600;font-size:18px">eMariner+ je zaključan</div><button class="btn btn-primary" onclick="bioUnlock()">Otključaj</button>`;
    bioUnlock();
  }
}
async function pk(x){
  const L=S.lock,n=L.n||4;
  if(x=='⌫')pin=pin.slice(0,-1);else if(pin.length<n)pin+=x;
  $$('#lk .pd i').forEach((e,i)=>e.classList.toggle('f',i<pin.length));
  if(pin.length==n){
    if(await sha(L.s+pin)==L.h)unlock();
    else{const d=$('#lk .pd');d.classList.add('shake');hap([30,40,30]);setTimeout(()=>{d.classList.remove('shake');pin='';$$('#lk .pd i').forEach(e=>e.classList.remove('f'))},320)}
  }
}
function unlock(){document.documentElement.classList.remove('locked');R(1)}
async function bioUnlock(){try{await navigator.credentials.get({publicKey:{challenge:rnd(32),allowCredentials:[{type:'public-key',id:ub64(S.lock.id),transports:['internal']}],userVerification:'required',timeout:60000}});unlock()}catch(e){}}
function askPin(msg){
  return new Promise(res=>{
    sheet(`<div style="font-weight:600;margin-bottom:12px">${msg}</div><input id="pi" type="password" inputmode="numeric" maxlength="6" autocomplete="off"><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px"><button class="btn btn-ghost" onclick="$('#mn').close()">Odustani</button><button class="btn btn-primary" id="pok">U redu</button></div>`);
    const d=$('#mn');let done=0;const fin=v=>{if(done)return;done=1;res(v)},h=()=>{if(d.open)return;d.removeEventListener('close',h);fin('')};
    $('#pok').onclick=()=>{d.removeEventListener('close',h);fin($('#pi').value);d.close()};d.addEventListener('close',h);setTimeout(()=>$('#pi').focus(),50);
  });
}
async function setLock(v){
  if(v=='off'){delete S.lock;save();R();return}
  if(v=='pin'){
    const a=await askPin('Odaberi PIN (4–6 znamenki)');if(!a||!/^\d{4,6}$/.test(a)){toast('PIN mora imati 4 do 6 znamenki');R();return}
    const b=await askPin('Ponovi PIN');if(a!==b){toast('PIN se ne podudara');R();return}
    const sl=b64(rnd(8));S.lock={t:'pin',n:a.length,s:sl,h:await sha(sl+a)};save();R();return;
  }
  try{
    const c=await navigator.credentials.create({publicKey:{rp:{name:'eMariner+'},user:{id:rnd(16),name:'korisnik',displayName:'Korisnik'},challenge:rnd(32),pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required'},timeout:60000}});
    S.lock={t:'bio',id:b64(c.rawId)};save();
  }catch(e){toast('Zaključavanje uređaja nije dostupno ili je otkazano. Odaberi PIN.')}
  R();
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)hid=Date.now();else if(S.lock&&hid&&Date.now()-hid>30000){document.documentElement.classList.add('locked');showLock()}});

/* Swipe-to-delete on rows */
let SW=0,tr=null,tx0=0,ty0=0;
document.addEventListener('touchstart',e=>{const r=e.target.closest('.row[data-k]');tr=r;if(r){tx0=e.touches[0].clientX;ty0=e.touches[0].clientY;r.style.transition='none'}},{passive:true});
document.addEventListener('touchmove',e=>{if(!tr)return;const dx=e.touches[0].clientX-tx0,dy=e.touches[0].clientY-ty0;if(!tr.dataset.sw&&Math.abs(dy)>Math.abs(dx))return;if(dx<-8){tr.dataset.sw=1;tr.style.transform='translateX('+dx+'px)';tr.style.boxShadow='100vw 0 0 0 rgba(255,141,122,'+Math.min(.25,-dx/400)+')'}},{passive:true});
function endSw(e){
  if(!tr)return;const r=tr;tr=null;const dx=e.changedTouches?e.changedTouches[0].clientX-tx0:0;
  delete r.dataset.sw;if(dx<-8){SW=1;setTimeout(()=>SW=0,350)}
  r.style.transition='transform .2s,background .2s,opacity .2s';
  if(e.type=='touchend'&&dx<-110){
    r.style.transform='translateX(-100%)';r.style.opacity=0;hap(25);const sn=snap();
    setTimeout(()=>{S[r.dataset.k].splice(+r.dataset.i,1);save();R();snack('Obrisano',sn)},200);
  }else{r.style.transform='';r.style.boxShadow=''}
}
document.addEventListener('touchend',endSw,{passive:true});
document.addEventListener('touchcancel',endSw,{passive:true});

/* Keyboard & Icons */
const IC={'✕':'M6 6l12 12M18 6L6 18','＋':'M12 5v14M5 12h14','+':'M12 5v14M5 12h14','⬇':'M12 4v11m0 0l-4-4m4 4l4-4M5 20h14','✎':'M4 20h4L19 9l-4-4L4 16z'};
function icons(){
  $$('button:not([data-g])').forEach(b=>{
    if(b.children.length)return;const t=b.textContent.trim();if(!IC[t[0]])return;
    b.dataset.g=1;b.innerHTML='<svg class="ic" viewBox="0 0 24 24"><path d="'+IC[t[0]]+'"/></svg>'+(t.length>1?' '+esc(t.slice(1).trim()):'');
  });
}
function lab(){$$('button.x:not([aria-label]),.fab:not([aria-label])').forEach(b=>{const t=b.textContent.trim();if(t=='✕')b.setAttribute('aria-label','Obriši');else if(t=='＋'||t=='+')b.setAttribute('aria-label','Dodaj')})}
function kbFix(){const a=document.activeElement;if(!a||!a.matches('input:not([type=checkbox]),textarea'))document.body.classList.remove('kb')}
document.addEventListener('focusin',e=>{if(e.target.matches('input:not([type=checkbox]),textarea')&&!e.target.closest('dialog'))document.body.classList.add('kb')});
document.addEventListener('focusout',()=>setTimeout(kbFix,120));
document.addEventListener('pointerdown',()=>setTimeout(kbFix,150),true);
if(window.visualViewport)visualViewport.addEventListener('resize',()=>setTimeout(kbFix,200));

function logAdd(o){(S.en=S.en||[]).push({id:uid(),day:o.d,ts:Date.now(),kind:'auto',text:o.t,mood:0})}
const PM=()=>S.pm??={d:0,b:0,x:0,c:'EUR',fx:1};
const pcalc=c=>{const p=PM();return Math.round(((cd(c)*p.d+p.b)*(1-p.x/100))*(p.fx||1)*100)/100};
function autoPay(){if(!(PM().d>0))return;let ch=0;S.sea.forEach(c=>{if(!c.to||pd(c.to)>T)return;if(!(+c.pay>0)){const v=pcalc(c);if(v>0){c.pay=v;c.pa=v;c.pf=1;ch=1}}});if(ch)save()}
function payEst(on){if(+on.pay>0)return +on.pay;if(PM().d>0)return pcalc({from:on.from,to:on.to||iso(pd(on.from)+S.rot*D)});const a=srt(S.sea.filter(c=>c!==on&&c.to&&+c.pay>0&&pd(c.to)<T),'to',1).slice(0,3);return a.length?a.reduce((q,c)=>q+ +c.pay,0)/a.length:0}

function ys(y){const f=Math.min(...S.sea.map(c=>pd(c.from))),a=Math.max(f,pd(y+'-01-01')),b=Math.min(T,pd(y+'-12-31')),n=S.sea.filter(c=>pd(c.from)<=T&&seaEnd(c)>=a&&seaEnd(c)<=pd(y+'-12-31')).length;return{on:S.sea.reduce((s,c)=>s+ov(c,a,b),0),tv:n*S.trv}}
function proj(y){
  if(!S.sea.length)return null;const z=pd(y+'-12-31'),a0=pd(y+'-01-01'),cu=ys(y);let tot=cu.on+cu.tv,hit=null;const now=tot,ev=[];
  S.sea.forEach(c=>{const f=pd(c.from),e=c.to?pd(c.to):f+S.rot*D;if(e<T)return;const s0=Math.max(f,T+D),e0=Math.min(e,z);let ad=e0>=s0?(e0-s0)/D+1:0;if(f>T&&e<=z&&e>=a0)ad+=S.trv;ev.push([Math.min(e,z),ad])});
  const last=Math.max(...S.sea.map(c=>c.to?pd(c.to):pd(c.from)+S.rot*D));let b=Math.max(last+S.rot*D,T+D);
  while(b<=z){const e=b+S.rot*D,e0=Math.min(e,z);let ad=(e0-b)/D+1;if(e<=z)ad+=S.trv;ev.push([e0,ad]);b=e+S.rot*D}
  ev.sort((p,q)=>p[0]-q[0]);ev.forEach(([d,ad])=>{tot+=ad;if(hit===null&&now<S.thr&&tot>=S.thr)hit=d});return{tot,now,hit};
}
function goalEta(j){
  const g=S.goals[j];if(!g)return null;const rem=(+g.amt||0)-(+g.saved||0);if(rem<=0)return{done:1};
  const pc=(S.alloc||[]).filter(c=>c.g===String(j)).reduce((a,c)=>a+(+c.p||0),0);if(!(pc>0))return{nolink:1};
  const dn2=srt(S.sea.filter(c=>c.to&&pd(c.to)<=T&&+c.pay>0),'to',1),on=curTour();
  const base=on&&payEst(on)>0?payEst(on):dn2.length?dn2.slice(0,3).reduce((a,c)=>a+ +c.pay,0)/Math.min(3,dn2.length):0;
  if(!(base>0))return{nopay:1};
  const per=base*pc/100,n=Math.ceil(rem/per),E=S.sea.map(c=>c.to?pd(c.to):pd(c.from)+S.rot*D).filter(e=>e>=T).sort((a,b)=>a-b);
  let last=Math.max(...S.sea.map(c=>c.to?pd(c.to):pd(c.from)+S.rot*D));
  while(E.length<n){last+=2*S.rot*D;if(last>=T)E.push(last)}
  return{d:E[n-1],n};
}
function etaTxt(j){const e=goalEta(j);if(!e)return'';if(e.done)return' · cilj dosegnut';if(e.nolink)return' · poveži cilj s raspodjelom isplate';if(e.nopay)return'';return' · cilj ~'+fd(iso(e.d)).slice(3)+' ('+e.n+(e.n%10==1&&e.n%100!=11?' isplata':e.n%10>=2&&e.n%10<=4&&(e.n%100<10||e.n%100>=20)?' isplate':' isplata')+')'}

function autoSnap(){try{if(!(S.sea.length||S.goals.length))return;const B=JSON.parse(localStorage.em_bak||'[]');if(!B.length||B[0].d!==td){B.unshift({d:td,s:snap()});localStorage.em_bak=JSON.stringify(B.slice(0,5))}}catch(e){}}
const bakList=()=>{try{return JSON.parse(localStorage.em_bak||'[]')}catch(e){return[]}};
async function restoreBak(i){const x=bakList()[i];if(!x)return;if(!(await ask('Povratiti stanje iz '+fd(x.d)+'? Trenutni podaci se zamjenjuju.','Povrati')))return;const sn=snap();S=migrate(JSON.parse(x.s));save();applyTheme();R();snack('Stanje povraćeno',sn)}

function packReset(){const f=srt(S.sea.filter(c=>c.to&&pd(c.to)<T),'to',1)[0];if(S.packReset===undefined){S.packReset=f?f.to:'';save();return}if(f&&S.packReset!==f.to){S.packReset=f.to;if(S.pack.some(c=>c.i.some(x=>x.d))){S.pack.forEach(c=>c.i.forEach(x=>x.d=0));save();setTimeout(()=>toast('Popis za pakiranje je spreman za iduću turu'),500)}else save()}}
function inferRot(){if(S.rotSet)return;const A=srt(S.sea.filter(c=>c.to),'from');if(A.length<3)return;const v=[];for(let i=A.length-1;i>0&&v.length<4;i--){v.push((pd(A[i].to)-pd(A[i].from))/D);v.push((pd(A[i].from)-pd(A[i-1].to))/D)}if(v.length<4)return;const n=v[0];if(n>=7&&n<=90&&v.every(x=>x===n)&&n!==S.rot){S.rot=n;save();toast('Rotacija prepoznata: '+n+'/'+n)}}
function thrCheck(){if(!S.sea.length)return;const cy=+td.slice(0,4),y=ys(cy);if(y.on+y.tv>=S.thr){if(S.thrY===undefined)S.thrY=cy;else if(S.thrY!==cy){S.thrY=cy;toast('Prag od '+S.thr+' dana plovidbe dosegnut');hap(20);if(window.burst)burst()}save()}else if(S.thrY===undefined){S.thrY=-1;save()}}
function badge(){try{if(!navigator.setAppBadge||FAM)return;const r=S.sea.length&&toEnd();if(!r){navigator.clearAppBadge&&navigator.clearAppBadge();return}const n=Math.round((r[1]-T)/D);n>0?navigator.setAppBadge(n):navigator.clearAppBadge&&navigator.clearAppBadge()}catch(e){}}
function bkNudge(){const L=srt(S.sea.filter(c=>c.to&&pd(c.to)<=T&&T-pd(c.to)<=3*D),'to',1)[0];if(!L||S.bp===L.to||(S.lb&&S.lb>=L.to)||window.__bkp||document.querySelector('dialog[open]'))return;window.__bkp=1;S.bp=L.to;save();setTimeout(()=>ask('Tura je završena. Podijeli sigurnosnu kopiju podataka sada?','Podijeli').then(y=>{if(y)shareBk()}),1500)}

const EYE='M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z',EYE0='M3 3l18 18M10.6 6.2A9.8 9.8 0 0112 6c6 0 10 6 10 6a17 17 0 01-3.2 3.9M6.1 7.7C3.7 9.4 2 12 2 12s4 7 10 7a9 9 0 004-1';
function hdrPrimaryAction(){
  const t=S.tab;
  if(t=='home'||t=='sea')return`<button class="hdr-cta" onclick="add('sea')">+ Nova tura</button>`;
  if(t=='shifts')return`<button class="hdr-cta" onclick="ed('shifts',-1,{d:td,h:'12',ot:'0',note:''})">+ Upis smjene</button>`;
  if(t=='cal')return`<button class="hdr-cta" onclick="ed('ev',-1)">+ Važan datum</button>`;
  if(t=='certs')return`<button class="hdr-cta" onclick="addCD()">+ Novi dokument</button>`;
  if(t=='goals')return`<button class="hdr-cta" onclick="add('goals')">+ Novi cilj</button>`;
  if(t=='debt')return`<button class="hdr-cta" onclick="add('debts')">+ Novi unos</button>`;
  if(t=='alloc')return`<button class="hdr-cta" onclick="ed('alloc',-1)">+ Kategorija</button>`;
  if(t=='pack')return`<button class="hdr-cta" onclick="nc()">+ Kategorija</button>`;
  if(t=='cv')return`<button class="hdr-cta" onclick="ecv()">✎ Uredi CV</button>`;
  return'';
}
function printSheet(title,bodyHtml){
  sheet(`<div class="np" style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px"><b style="font-family:'Outfit',sans-serif;font-size:17px">${esc(title)}</b><button class="btn btn-primary" onclick="doPrintSheet()">Ispiši / PDF</button></div><div class="cv" style="margin:0">${bodyHtml}</div>`);
}
function doPrintSheet(){
  document.body.classList.add('printing-sheet');
  const cl=()=>{document.body.classList.remove('printing-sheet');window.removeEventListener('afterprint',cl)};
  window.addEventListener('afterprint',cl);
  setTimeout(()=>{print();setTimeout(cl,1200)},50);
}
function kbdHelp(){
  sheet(`<div style="font-weight:700;font-size:18px;margin-bottom:10px">Tipkovnički prečaci</div>
  ${[['1 – 8','Glavni pogledi (Pregled, Staž, Kalendar, Statistika, Dokumenti, Novac, Popis, CV)'],['9','Postavke'],['N','Dodaj novu turu'],['/','Otvori lokalnog asistenta'],['Z','Zapiši dan u dnevnik'],['?','Ovaj popis prečaca']].map(([k,l])=>`<div class="kbd-row"><span>${l}</span><span class="kbd-key">${k}</span></div>`).join('')}
  <button class="btn" style="width:100%;margin-top:14px" onclick="$('#mn').close()">Zatvori</button>`);
}
function eyeBtn(){
  return`${hdrPrimaryAction()}
  <button class="ey" aria-label="Asistent" title="Asistent" onclick="asstDraw()">${ico('M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z')}</button>
  <button class="ey" aria-label="Noćni način" title="Noćni način (crveni)" onclick="nightT()" style="${(S.theme||{}).nm?'color:var(--ac)':''}">${ico('M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z')}</button>
  <button class="ey" aria-label="Sakrij iznose" title="Sakrij ili prikaži iznose" onclick="S.hide=!S.hide;save();R()">${ico(S.hide?EYE0:EYE)}</button>`;
}

const V={};
function after(){packReset();inferRot();lab();icons();thrCheck();autoPay();badge();bkNudge();kbFix()}
function countUp(e){const v=parseFloat(e.dataset.v);if(RM||isNaN(v))return;const t0=performance.now(),I=Number.isInteger(v);(function f(t){if(!e.isConnected)return;const k=Math.max(0,Math.min(1,(t-t0)/700)),q=1-Math.pow(1-k,3);e.textContent=n2(I?Math.round(v*q):v*q);if(k<1)requestAnimationFrame(f)})(t0)}
function play(sl){if(!sl||RM)return;const c=sl.querySelector('.rg');if(c){c.style.transition='none';c.style.strokeDasharray='0 541';c.getBoundingClientRect();c.style.transition='stroke-dasharray .9s cubic-bezier(.2,.7,.2,1)';c.style.strokeDasharray=c.dataset.d+' 541'}const sb=sl.querySelector('.sunbox');if(sb)animSun(sb);const hb=sl.querySelector('.hzbox');if(hb)animHz(hb);const tb=sl.querySelector('.tdbox');if(tb)animTide(tb);sl.querySelectorAll('.cu').forEach(countUp)}
function fx(a){const v=$('#v');v.classList.toggle('go',a==1&&!RM);v.classList.toggle('go2',a==2&&!RM);if(!a||RM)return;v.querySelectorAll('.cu').forEach(countUp);const stg=$('#stage');if(stg)play(stg)}

function R(a){
  const v=$('#v'),y=v.scrollTop;
  const g=grp(S.tab);
  v.innerHTML=`<div class="page">${segHtml()}${V[S.tab]?V[S.tab]():''}</div>`;
  v.scrollTop=y;
  $('#ttl').textContent=GL[g]||'eMariner+';
  const hs=$('#hs');
  if(hs){
    const on=curTour();
    hs.textContent=S.tab=='home'?(hdate()+(on&&on.ship?' · '+on.ship:'')):'';
  }
  $('#hx').innerHTML=eyeBtn();
  document.documentElement.classList.toggle('hide',!!S.hide);
  nav();
  fx(a);
  after();
}
{const r=R;R=function(a){try{r(a)}catch(e){recover(e)}}}
function recover(e){
  if($('#rec'))return;
  const d=document.createElement('div');d.id='rec';
  d.style.cssText='position:fixed;inset:0;z-index:300;background:var(--bg,#0d1522);color:var(--tx,#fff);display:flex;flex-direction:column;justify-content:center;gap:12px;padding:28px;max-width:460px;margin:auto';
  d.innerHTML='<div style="font-weight:700;font-size:20px">Greška pri prikazu</div><div style="color:var(--mu,#9aa)">Podaci nisu obrisani. Izvezi ih ili povrati zadnju kopiju.</div><button class="btn" onclick="recExport()">Izvezi trenutne podatke</button><button class="btn" onclick="recRestore()">Povrati zadnju kopiju</button><button class="btn btn-ghost" onclick="$(\'#rec\').remove()">Zatvori</button>';
  document.body.appendChild(d);console.error(e);
}
function recExport(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([localStorage.getItem('em')||JSON.stringify(S)],{type:'application/json'}));a.download='emariner-recovery-'+td+'.json';a.click()}
function recRestore(){const x=bakList()[0];if(!x){toast('Nema automatske kopije');return}S=migrate(JSON.parse(x.s));save();location.reload()}
