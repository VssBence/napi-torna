const $=id=>document.getElementById(id);

// ha egy végtag az egyik állomáson szöggel, a másikon ponttal adott, mindenhol pont legyen
for(const g of Object.values(GY))if(g.f===oldalrol)for(const q of['lab','kar'])for(const i of[0,1])if(g.poz.some(p=>p[q][i].t))for(const p of g.poz)if(p[q][i].a){
  const h=p.csipo,o=q==='lab'?h:[h[0]+96*Math.sin(p.dol*R),h[1]-96*Math.cos(p.dol*R)+8];p[q][i]={t:vegtag(o,p[q][i],q==='lab'?78:51,q==='lab'?78:48,1)[1]}}
const osszeg=a=>a.reduce((x,y)=>x+y,0);
const kor1=g=>2*osszeg(g.ido)+g.tart+(g.mp?1:.5);
const olvas=s=>2+s.length*.085;
const gyIdo=g=>olvas(g.nev+g.le)+4+g.db*kor1(g)*(g.fordulj?2:1)+(g.fordulj?6:0)+3;
const perc=p=>Math.max(1,Math.round(osszeg(p.gy.map(k=>gyIdo(GY[k])))/60));
const csere=p=>{const q={...p,kar:[p.kar[1],p.kar[0]]};if(p.lab)q.lab=[p.lab[1],p.lab[0]];if(p.fej)q.fej=[p.fej[1],p.fej[0]];if('fordul'in p){q.fordul=-p.fordul;q.dol=-p.dol}return q};
const sima=k=>k*k*(3-2*k);
function poz(g,t,n){ // t: idő az ismétlésen belül
  let P=g.poz;if(g.valt&&n%2)P=P.map(csere);
  const o=osszeg(g.ido);let u=t<o?t:t<o+g.tart?o:Math.max(0,2*o+g.tart-t),i=0;
  while(i<g.ido.length-1&&u>g.ido[i])u-=g.ido[i++];
  return lerp(P[i],P[i+1],sima(Math.min(1,u/g.ido[i])));
}
const rajzol=(g,t,n)=>$('figura').innerHTML=g.f(poz(g,t,n));

/* ---------- Tárolás ---------- */
const tar={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const nap=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function hetNapjai(){const m=new Date(),e=(m.getDay()+6)%7,k=tar.get('napok',[]);return[...Array(7)].map((_,i)=>k.includes(nap(new Date(m.getFullYear(),m.getMonth(),m.getDate()-e+i))))}

/* ---------- Hang ---------- */
let hang=tar.get('hang',true);
const SZAM='nulla egy kettő három négy öt hat hét nyolc kilenc tíz tizenegy tizenkettő'.split(' ');
function mond(s,vagj=true){
  if(!hang||!('speechSynthesis'in window))return;
  const v=speechSynthesis.getVoices(),hu=v.find(x=>/^hu/i.test(x.lang));
  if(v.length&&!hu)return;               // magyar hang nélkül inkább csend
  if(vagj)speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(s);u.lang='hu-HU';if(hu)u.voice=hu;u.rate=.9;speechSynthesis.speak(u);
}
const csend=()=>'speechSynthesis'in window&&speechSynthesis.cancel();
if('speechSynthesis'in window)speechSynthesis.getVoices();
function hangGomb(){for(const i of['hang1','hang2'])$(i).textContent=hang?'Hang: be':'Hang: ki'}
for(const i of['hang1','hang2'])$(i).onclick=()=>{hang=!hang;tar.set('hang',hang);hangGomb();hang?mond('A hang be van kapcsolva.'):csend()};

/* ---------- Képernyő ébren tartása ---------- */
let zar=null;
async function ebren(be){try{if(be&&!zar&&'wakeLock'in navigator){zar=await navigator.wakeLock.request('screen');zar.addEventListener('release',()=>zar=null)}else if(!be&&zar){await zar.release();zar=null}}catch{}}

/* ---------- Képernyők ---------- */
function mutat(id){for(const s of document.querySelectorAll('section'))s.classList.toggle('on',s.id===id);scrollTo(0,0)}
function home(){
  const o=new Date().getHours();$('koszon').textContent=o<9?'Jó reggelt!':o<18?'Jó napot!':'Jó estét!';
  const n=lada('lada'),m=NAPI[new Date().getDay()];
  $('het').textContent=n?`Ezen a héten ${n} napon tornázott. Minden tornás nap egy virág.`:'Minden nap, amikor tornázik, kinyílik egy virág.';
  $('indit').innerHTML=`Kezdjük!<small>${PR[m].nev}, kb. ${perc(PR[m])} perc</small>`;$('indit').onclick=()=>kezd(m);
  $('masik').innerHTML=PR.map((p,i)=>i===m?'':`<button data-i="${i}"><span>${p.nev}</span><span>${perc(p)} perc</span></button>`).join('');
  hangGomb();mutat('home');
}
$('masik').onclick=e=>{const b=e.target.closest('button');if(b)kezd(+b.dataset.i)};
$('ertem').onclick=()=>{tar.set('elfogadta',true);home()};
$('bizgomb').onclick=()=>mutat('biz');

/* ---------- Torna ---------- */
let P,ix,g,fazis,t,all,mondva,megvolt,utolso=0,fut=0,felido;
function kezd(i){P=PR[i];megvolt=new Set();all=false;ebren(true);mutat('play');gyak(0);utolso=performance.now();cancelAnimationFrame(fut);fut=requestAnimationFrame(kor2)}
function gyak(i){
  ix=i;g=GY[P.gy[i]];fazis='elo';t=0;mondva=-1;felido=false;
  $('hanyadik').textContent=`${i+1} / ${P.gy.length}`;$('nev').textContent=g.nev;$('leiras').textContent=g.le;
  $('elozo').style.visibility=i?'visible':'hidden';
  mond(g.nev+'. '+g.le);if(all)szunet(false);felirat();
}
function felirat(){
  $('szunet').textContent=all?'Folytatom':fazis==='elo'?'Kezdhetjük':'Szünet';
  $('allapot').textContent=all?'Szünet. Pihenjen nyugodtan.':fazis==='elo'?'Nézze meg a mozdulatot. Mindjárt kezdjük.':fazis==='ford'?'Forduljon meg nyugodtan.':fazis==='go'?(felido?'Most a másik lába.':'Csinálja velem!'):'Nagyon jó!';
  if(fazis!=='go')$('szam').innerHTML='';
}
function szunet(b){all=b;if(b)csend();ebren(!b);felirat()}
function lep(f){fazis=f;t=0;mondva=-1;felirat()}
$('szunet').onclick=()=>{if(all)szunet(false);else if(fazis==='elo'){lep('go');mond('Kezdjük!')}else szunet(true)};
$('elozo').onclick=()=>gyak(Math.max(0,ix-1));
$('kovetkezo').onclick=()=>tovabb();
function tovabb(){ix+1<P.gy.length?gyak(ix+1):vege()}
function kor2(most){
  const dt=Math.min(.1,(most-utolso)/1000);utolso=most;fut=requestAnimationFrame(kor2);
  if(all)return;t+=dt;const D=kor1(g);
  if(fazis==='elo'){
    rajzol(g,g.mp?Math.min(t%6,osszeg(g.ido)+.01):t%D,g.mp?0:Math.floor(t/D));
    const kell=olvas(g.nev+g.le)+3,beszel=hang&&'speechSynthesis'in window&&speechSynthesis.speaking;
    if(t>kell&&(!beszel||t>kell*1.7)){lep('go');mond('Kezdjük!')}
  }else if(fazis==='go'){
    const n=Math.floor(t/D),u=t-n*D,o=osszeg(g.ido);
    if(n>=g.db){
      if(g.fordulj&&!felido){felido=true;lep('ford');mond(g.fordulj);return}
      megvolt.add(ix);lep('jo');mond(ix+1<P.gy.length?'Nagyon jó!':'');return}
    rajzol(g,u,n);
    if(g.mp){
      const m=Math.ceil(g.tart-(u-o)),bent=u>=o&&u<o+g.tart;
      $('szam').innerHTML=bent?`${m}<small>másodperc</small>`:'';
      if(bent&&mondva!==n){mondva=n;mond('Tartsa meg.')}
      if(!bent&&u>=o&&mondva===n&&n+1<g.db){mondva=n+.5;mond(g.valt?'Most a másik oldal.':'Még egyszer.')}
    }else{
      const k=u>=o*.8?n+1:n;$('szam').innerHTML=k?`${k}<small>/ ${g.db}</small>`:'';
      if(k>n&&mondva!==n){mondva=n;mond(SZAM[k])}
    }
  }else if(fazis==='ford'){rajzol(g,0,0);if(t>7)lep('go')}
  else{rajzol(g,0,0);if(t>2.5)tovabb()}
}
function leall(){cancelAnimationFrame(fut);fut=0;csend();ebren(false)}
function vege(){
  leall();const jo=megvolt.size>=P.gy.length/2;
  if(jo){const k=tar.get('napok',[]),m=nap(new Date());if(!k.includes(m)){k.push(m);tar.set('napok',k.slice(-800))}}
  lada('lada2');$('vegecim').textContent=jo?'Nagyon ügyes volt!':'Vége a tornának';
  $('vegeszoveg').textContent=jo?'Kinyílt a mai virága. Igyon egy pohár vizet, és pihenjen egy kicsit.':'Ma sok gyakorlatot átugrott. Ha legalább a felét végigcsinálja, kinyílik a virág.';
  mutat('vege');if(jo)mond('Nagyon ügyes volt! Igyon egy pohár vizet, és pihenjen egy kicsit.');
}
$('kesz').onclick=()=>{csend();home()};
let voltSzunet;
$('kilep').onclick=()=>{voltSzunet=all;szunet(true);$('kerdes').showModal()};
$('folytat').onclick=()=>{$('kerdes').close();szunet(voltSzunet)};
$('megis').onclick=()=>{$('kerdes').close();leall();home()};
$('kerdes').oncancel=()=>szunet(voltSzunet);
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(fut&&!all)szunet(true)}else if(!fut&&$('home').classList.contains('on'))home()});

/* ---------- Indulás, offline ---------- */
const appkent=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
$('telepit').hidden=appkent;
if('serviceWorker'in navigator&&location.protocol!=='file:'){
  navigator.serviceWorker.register('sw.js').catch(()=>{});
  if(!appkent)navigator.serviceWorker.ready.then(()=>$('offline').textContent='Letöltve. Internet nélkül is működik.');
}
navigator.storage?.persist?.().catch(()=>{});
tar.get('elfogadta',false)?home():(hangGomb(),mutat('biz'));
