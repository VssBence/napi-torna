const $=id=>document.getElementById(id);

// ha egy végtag az egyik állomáson szöggel, a másikon ponttal adott, mindenhol pont legyen
for(const g of Object.values(GY))if(g.f===oldalrol)for(const q of['lab','kar'])for(const i of[0,1])if(g.poz.some(p=>p[q][i].t))for(const p of g.poz)if(p[q][i].a){
  const h=p.csipo,o=q==='lab'?h:[h[0]+96*Math.sin(p.dol*R),h[1]-96*Math.cos(p.dol*R)+8];p[q][i]={t:vegtag(o,p[q][i],q==='lab'?78:51,q==='lab'?78:48,1)[1]}}
const osszeg=a=>a.reduce((x,y)=>x+y,0);
const kor1=g=>g.hurok?osszeg(g.ido)+g.tart:2*osszeg(g.ido)+g.tart+(g.mp?1:g.ket?2:.5);
const olvas=s=>2+s.length*.085;
// szint: -2..1 (kétkörösnél -3-ig), tornánként a „Hogy esett?” válaszokból; a megtartásos gyakorlatok nem változnak, a szédítők pedig nem emelkednek
const szint=i=>Math.max(legkisebb(i),Math.min(1,tar.get('szint',{})[i]||0));
const ism=(g,sz)=>{if(g.mp||!sz||(sz>0&&[GY.fej,GY.dol,GY.ringat,GY.legzes,GY.flegzes,GY.kkcsere].includes(g)))return g.db;const n=g.db*(1+.2*sz);return Math.max(2,Math.min(12,g.valt?2*Math.round(n/2):Math.round(n)))};
// az álló gyakorlatok előtt több idő kell, hogy ne siessen a szék mögé
const helyre=g=>g.allva||g.var?8:0;
const gyIdo=(g,sz)=>olvas(g.nev+g.le)+4+helyre(g)+ism(g,sz)*kor1(g)*(g.fordulj?2:1)+(g.fordulj?10:0)+3;
// a kétkörös tornánál az első „Nehéz volt” a második kört veszi el, csak a következő csökkenti az ismétlést
// és az első hét tornás napon még mindenhol csak egy kör van
const dupla=i=>!!PR[i].ujra&&tar.get('ketkor',false)&&tar.get('napok',[]).length>=7,legkisebb=i=>dupla(i)?-3:-2,ketkor=i=>dupla(i)&&szint(i)>=0,ismszint=i=>dupla(i)&&szint(i)<0?szint(i)+1:szint(i);
// a hetedik tornás nap után átvált két körre; aki addig könnyebbet kért, annak egy kör marad, ugyanannyi ismétléssel, aki nehezebbet, annak elég a második kör
function atvalt(){
  if(tar.get('ketkor',false)||tar.get('napok',[]).length<7)return;
  const sz={...tar.get('szint',{})};for(const i in sz)if(PR[i]?.ujra&&sz[i])sz[i]--;
  tar.set('szint',sz);tar.set('ketkor',true);
}
const lista=i=>{const p=PR[i],gy=bemelegit(p),n=gy.length-p.veg;return ketkor(i)?[...gy.slice(0,n),...p.ujra,...gy.slice(n)]:gy};
const perc=p=>{const i=PR.indexOf(p);return Math.max(1,Math.round((osszeg(lista(i).map(k=>gyIdo(GY[k],ismszint(i))))+(ketkor(i)?60:0))/60))};
const csere=p=>{const q={...p,kar:[p.kar[1],p.kar[0]]};if(p.lab)q.lab=[p.lab[1],p.lab[0]];if(p.fej)q.fej=[p.fej[1],p.fej[0]];if('fordul'in p){q.fordul=-p.fordul;q.dol=-p.dol}return q};
const sima=k=>k*k*(3-2*k);
function poz(g,t,n){ // t: idő az ismétlésen belül
  let P=g.poz;if(g.valt&&n%2)P=P.map(csere);
  const o=osszeg(g.ido);
  if(g.hurok){let i=0;while(i<P.length&&t>=g.ido[i])t-=g.ido[i++];return i<P.length?lerp(P[i],P[(i+1)%P.length],sima(t/g.ido[i])):P[0]}
  let u=t<o?t:t<o+g.tart?o:Math.max(0,2*o+g.tart-t),i=0;
  while(i<g.ido.length-1&&u>g.ido[i])u-=g.ido[i++];
  return lerp(P[i],P[i+1],sima(Math.min(1,u/g.ido[i])));
}
const rajzol=(g,t,n)=>{$('figura').innerHTML=g.f(poz(g,t,n));$('oldalt').hidden=!g.mas;if(g.mas){const sz=g.f===oldalrol;$('oldalnev').textContent=sz?'Szemből':'Oldalról';$('oldalkep').setAttribute('viewBox',g.masvb||(sz?'80 72 200 200':'58 50 202 202'));$('oldalkep').innerHTML=(sz?szembol:oldalrol)(poz({...g,poz:g.mas},t,n))}$('figura').style.transform=g.fordulj&&felido?'scaleX(-1)':g.mas&&g.f===oldalrol?'translateX(20px)':'' /* a betétkép ne érjen a fejéhez */};

/* ---------- Tárolás ---------- */
const tar={get(k,d){try{const v=JSON.parse(localStorage.getItem(k))??d;return Array.isArray(d)&&!Array.isArray(v)?d:v}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const nap=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function hetNapjai(){const m=new Date(),e=(m.getDay()+6)%7,k=tar.get('napok',[]);return[...Array(7)].map((_,i)=>k.includes(nap(new Date(m.getFullYear(),m.getMonth(),m.getDate()-e+i))))}

/* ---------- Hang ---------- */
let hang=tar.get('hang',true);
const SZAM='nulla egy kettő három négy öt hat hét nyolc kilenc tíz tizenegy tizenkettő'.split(' ');
function mond(s,vagj=true){
  if(!hang)return;
  if(vagj)csend();
  if(s&&!Hang.mond(s,vagj))gepi(s);
}
// ha egy szövegnek nincs felvétele, a telefon gépi hangja mondja
function gepi(s){
  if(!hang||!('speechSynthesis'in window))return;
  const v=speechSynthesis.getVoices(),hu=v.find(x=>/^hu/i.test(x.lang));
  if(v.length&&!hu)return;               // magyar hang nélkül inkább csend
  const u=new SpeechSynthesisUtterance(s);u.lang='hu-HU';if(hu)u.voice=hu;u.rate=.9;speechSynthesis.speak(u);
}
const csend=()=>{Hang.allj();if('speechSynthesis'in window)speechSynthesis.cancel()};
Hang.tartalek=gepi;
document.addEventListener('click',()=>hang&&Hang.feloldas(),true);
if('speechSynthesis'in window)speechSynthesis.getVoices();
function hangGomb(){for(const i of['hang1','hang2'])$(i).textContent=hang?'Hang: be':'Hang: ki'}
for(const i of['hang1','hang2'])$(i).onclick=()=>{hang=!hang;tar.set('hang',hang);hangGomb();if(!hang)return csend();mond('A hang be van kapcsolva.');if($('play').classList.contains('on')&&!all&&fazis==='elo')beolvas(false)};

/* ---------- Képernyő ébren tartása ---------- */
let zar=null,kellZar=false,kerem=false;
async function ebren(be){kellZar=be;if(kerem)return;try{
  if(be&&!zar&&'wakeLock'in navigator){kerem=true;const z=zar=await navigator.wakeLock.request('screen');z.addEventListener('release',()=>{if(zar===z)zar=null})}
  if(!kellZar&&zar){const z=zar;zar=null;await z.release()}
}catch{}finally{kerem=false}}

/* ---------- Képernyők ---------- */
// képernyőváltás után egy pillanatig nem fogad koppintást, hogy a dupla koppintás ne nyomjon meg mást
let valtas=-1e9;const valt=()=>{valtas=performance.now()};
document.addEventListener('click',e=>{if(performance.now()-valtas<600&&!e.target.closest('#kilep,a')){e.stopPropagation();e.preventDefault()}},true);
function mutat(id){valt();for(const s of document.querySelectorAll('section'))s.classList.toggle('on',s.id===id);kitolt();scrollTo(0,0)}
// a betű és a kép akkora, amekkora a képernyőre még görgetés nélkül kifér (--n: 1 = alapméret)
const HATAR={biz:[.86,1.15],home:[.7,1.3],vege:[.84,1.25],virag:[.8,1.3],kert:[.8,1.35]};
function kitolt(){
  const s=document.querySelector('section.on'),h=s&&HATAR[s.id];if(!h)return;
  let [a,b]=h;const jo=n=>{s.style.setProperty('--n',n);return s.scrollHeight<=innerHeight&&s.offsetHeight<=innerHeight&&s.scrollWidth<=s.clientWidth};
  if(jo(b))return;
  for(let i=0;i<6;i++){const k=(a+b)/2;jo(k)?a=k:b=k}
  s.style.setProperty('--n',a);
}
addEventListener('resize',kitolt);if(document.fonts)document.fonts.ready.then(kitolt);
$('kertlap').addEventListener('click',kitolt);
// a torna jellemző mozdulata kis képen
const kep=p=>{const g=GY[p.kep];return`<svg viewBox="${p.fold?'6 62 296 339':g.allva?'66 12 298 345':'68 80 256 295'}" aria-hidden="true">${g.f(poz(g,g.csucs??osszeg(g.ido),0))}</svg>`};
function home(){
  if(Bemutato.megy()){if(tar.get('bemutato',{}).nap!==nap(new Date()))Bemutato.vege()}else atvalt();
  const o=new Date().getHours();$('koszon').textContent=o<9?'Jó reggelt!':o<18?'Szép napot!':'Szép estét!';
  lada('lada');
  const mn=nap(new Date()),k=tar.get('napok',[]).filter(d=>d!==mn||!Bemutato.megy()),ma=k.includes(mn),napi=k.length?napiTorna(new Date()):0,
    m=ma?(napi===2?0:2):napi; // ha ma már tornázott, csak könnyűt ajánl ráadásnak
  const h=new Date();h.setDate(h.getDate()+1);const hol=napiTorna(h),l=ma?hol:m;
  $('maicimke').textContent=ma?'Mára kész! Holnap:':'A mai tornád:';
  $('maicim').textContent=PR[l].nev;$('mai').textContent=`${perc(PR[l])} perc, ${PR[l].mi}`;$('maikep').innerHTML=kep(PR[l]);
  $('indit').innerHTML=ma?`Még egyet!<small>${PR[m].nev}, ${perc(PR[m])} perc</small>`:'Kezdjük!';$('indit').onclick=()=>kezd(m);
  $('masik').innerHTML=PR.map((p,i)=>`<button data-i="${i}"><span class="kep">${kep(p)}</span><span><b>${p.nev}</b>${perc(p)} perc, ${p.mi}</span></button>`).join('');
  hangGomb();mutat('home');
}
$('masik').onclick=e=>{const b=e.target.closest('button');if(b)kezd(+b.dataset.i)};
if($('kertgomb')){$('kertgomb').onclick=()=>{Kert.rajzol($('kertlap'));mutat('kert')};$('kertvissza').onclick=home}
$('masikgomb').onclick=()=>mutat('valaszt');$('valasztvissza').onclick=home;
$('ertem').onclick=()=>{tar.set('elfogadta2',true);home()};
$('bizgomb').onclick=()=>mutat('biz');

/* ---------- Torna ---------- */
// egyik gyakorlat sem indul magától: mindig megvárja a Kezdhetjük gombot, így nem kell sietnie
const ujkor=()=>P.kor2===ix;
const hivo=()=>ujkor()?'Jön a második kör! Ülj le, pihenj, és igyál. Utána nyomd meg a Kezdhetjük, vagy ha mára elég, a Kilépés gombot.':!g.allva&&!g.var&&ix&&GY[P.gy[ix-1]].allva?'Lassan ülj le. Ha kényelmesen ülsz, nyomd meg a Kezdhetjük gombot.':'Ha a helyeden vagy, nyomd meg a Kezdhetjük gombot.';
let varo=0,aktiv=0,prog=0,P,ix,g,fazis,t,all,mondva,megvolt,utolso=0,fut=0,felido;
function kezd(i){Bemutato.vege();atvalt();ujvirag=null;prog=i;P={...PR[i],gy:lista(i),kor2:ketkor(i)?PR[i].gy.length-PR[i].veg:-1};megvolt=new Set();kihagyva=new Set();all=false;aktiv=0;Naplo.indul(i,P.gy.length);ebren(true);mutat('play');gyak(0);utolso=performance.now();cancelAnimationFrame(fut);fut=requestAnimationFrame(kor2)}
function gyak(i){
  valt();Naplo.halad(megvolt.size,aktiv);ix=i;g=GY[P.gy[i]];fazis='elo';t=0;mondva=-1;felido=false;
  $('hanyadik').textContent=`${i+1} / ${P.gy.length}`;$('nev').textContent=g.nev;
  $('elozo').style.visibility=i?'visible':'hidden';
  if(all){all=false;ebren(true)}jovair();beolvas();felirat();
}
function beolvas(vagj=true){const l=[g.nev+'. '+g.le,hivo()];if(ujkor())l.reverse();mond(l[0],vagj);mond(l[1],false)}
// a naplóból csak akkor kerül ki, ha ugyanazt a kihagyott gyakorlatot csinálta meg, nem a második körbelit
let kihagyva=new Set();
function megvan(){megvolt.add(ix);if(kihagyva.delete(ix)&&![...kihagyva].some(j=>P.gy[j]===P.gy[ix]))Naplo.megtette(P.gy[ix])}
function felirat(){
  $('szunet').textContent=all?'Folytatom':fazis==='elo'?'Kezdhetjük':fazis==='ford'?'Megfordultam':'Szünet';
  $('allapot').textContent=all?'Szünet. Pihenj nyugodtan.':fazis==='elo'?hivo():fazis==='ford'?'Lassan fordulj meg. Nem kell sietni.':fazis==='go'?(felido?'Most a másik lábaddal.':g.lepes?g.lepes[0]:'Csináljuk együtt!'):'Nagyon jó!';
  document.querySelector('.szinpad').classList.toggle('tukor',!!g.fordulj&&felido);
  $('allapot').classList.toggle('lepes',!all&&fazis==='go'&&!!g.lepes);
  if(fazis!=='go')$('szam').innerHTML='';
  $('leiras').classList.toggle('sorlista',!!g.sor&&fazis==='go');
  if(g.sor&&fazis==='go')$('leiras').innerHTML=g.sor.map((s,i)=>`<span class="${i<g.kesz?'':'kesobb'}">${i+1}. ${s}</span>`).join('');else $('leiras').textContent=g.le;
}
function szunet(b){all=b;if(b)csend();else if(fazis==='elo')beolvas();ebren(!b);felirat()}
// az „Akkor kezdjük!” után vár egy kicsit, hogy az első szó ne vágja el
function indit(){lep('go');varo=hang?1.2:0;mond('Akkor kezdjük!');if(g.szol){mond(g.lepes[0]+'.',false);szolt='0'+g.lepes[0]}}
function lep(f){valt();szolt='';varo=0;fazis=f;t=0;mondva=-1;felirat()}
$('szunet').onclick=()=>{if(all)szunet(false);else if(fazis==='elo'){indit()}else if(fazis==='ford'){lep('go');varo=hang?1.6:0;mond('Most a másik lábaddal.')}else szunet(true)};
$('elozo').onclick=()=>gyak(Math.max(0,ix-1));
// a gyakorlatok maguktól követik egymást; kihagyni csak megerősítéssel lehet, közben áll a torna
let kihagySzunet;
$('kihagy').onclick=()=>{if(fazis==='jo'){tovabb();return}kihagySzunet=all;szunet(true);valt();$('kihagyjam').showModal()};
const megse=()=>{$('kihagyjam').close();valt();szunet(kihagySzunet)};
$('megcsinalom').onclick=megse;$('kihagyjam').oncancel=e=>{e.preventDefault();megse()};
// ha a felénél tovább csinálta, akkor is számít, ha előbb továbblép
$('kihagyom').onclick=()=>{$('kihagyjam').close();all=kihagySzunet;ebren(true);if(felido||fazis==='go'&&!g.fordulj&&t/kor1(g)>=ism(g,ismszint(prog))/2)megvan();else if(!megvolt.has(ix)){kihagyva.add(ix);Naplo.kihagy(P.gy[ix])}tovabb()};
function tovabb(){ix+1<P.gy.length?gyak(ix+1):vege()}
// vezényszavak: az első és az utolsó két ismétlésnél „Fel… Le.”, közben számol; a vége előtt „Még kettő!”, „Utolsó!”
let szolt='';
function vezeny(n,u,o,db){
  if(varo>0)return;
  const vissza=u>=o+g.tart&&u<2*o+g.tart,j=n+(vissza?'b':'a');if(szolt===j||(!vissza&&u>o))return;
  // a két utolsó előtt visszafelé menet szól előre, hogy a „Fel.” megint a mozdulattal essen egybe
  const vege=db>5&&n>=db-2;
  if(g.szo&&(n<2||db<6||vege)){szolt=j;mond(g.szo[+vissza],!vege);if(vissza&&db>5&&n===db-2)mond('Utolsó!',false)}
  else if(g.szo?vissza&&db>5&&n===db-3:!vissza&&vege){szolt=j;mond(g.szo||n<db-1?'Még kettő!':'Utolsó!',!g.szo)}
}
function kor2(most){
  const dt=Math.min(.1,(most-utolso)/1000);utolso=most;fut=requestAnimationFrame(kor2);
  if(all)return;t+=dt;if(fazis!=='elo'||t<60)aktiv+=dt;if(varo>0){varo-=dt;if(fazis==='go')t=0}const D=kor1(g);
  if(fazis==='elo'){
    rajzol(g,g.mp?Math.min(t%6,osszeg(g.ido)+.01):t%D,g.mp?0:Math.floor(t/D));
  }else if(fazis==='go'){
    const n=Math.floor(t/D),u=t-n*D,o=osszeg(g.ido);
    const db=ism(g,ismszint(prog));
    if(n>=db){
      if(g.fordulj&&!felido){felido=true;lep('ford');mond(g.fordulj);return}
      megvan();lep('jo');mond(ix+1<P.gy.length?'Nagyon jó!':'');return}
    rajzol(g,u,n);
    if(g.lepes){let i=0,v=u;while(i<g.ido.length-1&&v>=g.ido[i])v-=g.ido[i++];if(g.sor)[...$('leiras').children].forEach((e,q)=>e.classList.toggle('most',g.sor[q]===g.lepes[i]));const uj=g.sor&&varo<=0&&szolt!==n+g.lepes[i];if($('allapot').textContent!==g.lepes[i]||uj){$('allapot').textContent=g.lepes[i];if(g.szol)szolt=n+g.lepes[i];if(g.szol&&g.lepes[i]!=='Térd le')mond(g.lepes[i].replace(/!?$/,'.'))}}
    if(g.mp){
      const m=Math.ceil(g.tart-(u-o)),bent=u>=o&&u<o+g.tart;
      $('szam').innerHTML=bent?`${m}<small>másodperc</small>`:'';
      if(bent&&mondva!==n){mondva=n;mond('Tartsd meg, és lélegezz nyugodtan.')}
      if(!bent&&u>=o&&mondva===n&&n+1<db){mondva=n+.5;mond(g.valt?'Most a másik oldal.':'Még egyszer.')}
    }else{
      const k=u>=o*.8?n+1:n;$('szam').innerHTML=k?`${k}<small>/ ${db}</small>`:'';
      if(k>n&&mondva!==n){mondva=n;if(!g.szol&&!(g.szo&&(n<2||db<6))&&!(db>5&&n>=db-2))mond(SZAM[k])}
      if(!g.szol)vezeny(n,u,o,db)
    }
  }else if(fazis==='ford')rajzol(g,0,0);
  else{rajzol(g,0,0);if(t>2.5)tovabb()}
}
function leall(){cancelAnimationFrame(fut);fut=0;csend();ebren(false)}
// a virághoz az első kör fele kell, így egy kör után is abba lehet hagyni
const fele=()=>megvolt.size>=PR[prog].gy.length/2;
// ahogy megvan a fele, a nap máris számít: ha a telefon közben bezárja az appot, akkor se vesszen el
function jovair(){
  if(!fele())return;const k=tar.get('napok',[]),m=nap(new Date());if(k.includes(m)||ujvirag)return;
  k.push(m);tar.set('napok',k);Viragok.rogzit();ujvirag={jeles:Kert.merfoldko(k),nap:m};
}
function vege(korabban){
  // a második kör előtt abbahagyni teljes torna
  const egykor=korabban&&ujkor()&&fazis==='elo';leall();Naplo.halad(egykor?Math.min(megvolt.size,PR[prog].gy.length):megvolt.size,aktiv,!korabban||egykor,egykor&&PR[prog].gy.length);jovair();const jo=fele(),mar=tar.get('napok',[]).includes(nap(new Date())),
    zaro=P.fold?'Fordulj az oldaladra, és lassan ülj fel. Ülj egy kicsit az ágy szélén, mielőtt felállsz.':'Igyál egy kis vizet, és pihenj egy kicsit.';
  lada('lada2');$('vegecim').textContent=jo?'Mára megvolt a torna!':'Vége a tornának';
  $('vegeszoveg').textContent=jo?zaro:(P.fold?zaro+' ':'')+(mar?'Ma már kinyílt a virágod. Ez a torna rövidebb volt, ez sem baj.':'Ma rövidebb volt a torna, ez sem baj. A virág akkor nyílik ki, ha legalább a gyakorlatok felét végigcsinálod.');
  if($('esett')){$('esett').hidden=!jo;$('esettvalasz').textContent=''}
  $('kesz').textContent=ujvirag?'Tovább':'Kész';
  mutat('vege');if(jo||P.fold)mond((jo?'Mára megvolt a torna! ':'')+zaro);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('#esett button');if(!b)return;
  const regi=szint(prog),uj=Math.max(legkisebb(prog),Math.min(1,regi+({konnyu:1,nehez:-1}[b.dataset.e]||0)));
  Naplo.esett(b.dataset.e);tar.set('szint',{...tar.get('szint',{}),[prog]:uj});
  const v=dupla(prog)&&regi===0&&uj===-1?'Köszönöm! Legközelebb csak egy kör lesz.':dupla(prog)&&regi===-1&&uj===0?'Köszönöm! Legközelebb újra két kör lesz.':uj>regi?'Köszönöm! Legközelebb egy kicsivel több ismétlés lesz.':uj<regi?'Köszönöm! Legközelebb kevesebb ismétlés lesz.':
    b.dataset.e==='nehez'?'Köszönöm! Ez már a legrövidebb változat. Ha elfáradsz, közben nyugodtan pihenj meg.':'Köszönöm! Legközelebb is ennyi ismétlés lesz.';
  $('esett').hidden=true;$('esettvalasz').textContent=v;mond(v);
});
$('kesz').onclick=()=>{csend();ujvirag?viragLap():home()};
// a nap első tornája után: a mai virág nagyban, a nevével és két érdekességgel; virágonként mindig a következő kettő jön
let ujvirag=null;
// regi: egy korábbi nap a kertből ('2026-12-01'); ott minden érdekesség látszik, amit arról a virágról eddig kapott
function viragLap(regi){
  const m=regi||ujvirag.nap,[e,h,n]=m.split('-').map(Number),napok=Viragok.tiszta(tar.get('napok',[])),f=Viragok.faj(e,h-1,n,napok),l=TUDAS[f]||[],
    gond=GONDOZAS[f]||[],hol=tar.get('teny',{}),i=hol[f]||0,mutatott=regi?l.slice(0,Math.max(2,i)):l.length?[l[i%l.length],l[(i+1)%l.length]]:[],
    tipp=regi?gond.slice(0,Math.max(1,Math.ceil(i/2))):gond.length?[gond[(i>>1)%gond.length]]:[]; // i: hány tényt látott már, naponta kettőt; tippből egyet
  $('viragcimke').textContent=regi?'Kinyílt: '+new Date(e,h-1,n,12).toLocaleDateString('hu-HU',{year:'numeric',month:'long',day:'numeric'}):'A mai virágod';
  $('viragkep').innerHTML=Viragok.nagy(f);$('viragnev').textContent=Viragok.nev(f).replace(/^./,c=>c.toUpperCase());
  $('viragjeles').textContent=!regi?ujvirag.jeles:Viragok.rang(f)?`${napok.indexOf(m)+1}. tornás napod`:'';
  $('viragteny').hidden=!l.length;$('viragteny').innerHTML='<h2>Tudtad?</h2>'+mutatott.map(t=>`<p>${t}</p>`).join('')+tipp.map((t,q)=>`<p class="tipp">${q?'':'<b>Ha van ilyen virágod:</b> '}${t}</p>`).join('');
  if(!regi&&l.length)tar.set('teny',{...hol,[f]:i+2});
  $('viragkesz').textContent=regi?'Vissza a kertbe':'Kész';$('viragkesz').onclick=regi?()=>mutat('kert'):home;
  HATAR.virag[0]=regi?.95:.58;ujvirag=null;mutat('virag'); // hosszú listánál inkább görgessen, mint hogy apró legyen a betű
}
$('kertlap').addEventListener('click',e=>{const b=e.target.closest('[data-nap]');if(b)viragLap(b.dataset.nap)});
/* Bemutató (a naplóból): a mai virág torna nélkül is kinyílik, aztán minden visszaáll. Valódi torna indításakor és másnap magától is véget ér. */
const Bemutato={
  megy:()=>!!tar.get('bemutato',null),
  indul(){
    const m=nap(new Date()),k=tar.get('napok',[]);if(k.includes(m)){Kert.rajzol($('kertlap'));viragLap(m);return}
    tar.set('bemutato',{nap:m,teny:tar.get('teny',{})});k.push(m);tar.set('napok',k);Viragok.rogzit();ujvirag={jeles:Kert.merfoldko(k),nap:m};viragLap();
  },
  vege(){
    const b=tar.get('bemutato',null);if(!b)return;
    tar.set('napok',tar.get('napok',[]).filter(d=>d!==b.nap));const v=tar.get('viragok',{});delete v[b.nap];tar.set('viragok',v);tar.set('teny',b.teny||{});
    localStorage.removeItem('bemutato');ujvirag=null;
  }
};
let voltSzunet;
// a napló rejtett ajtaja: öt gyors koppintás a köszönésre
let kopp=[];$('koszon').addEventListener('pointerdown',()=>{const m=performance.now();kopp=[...kopp.filter(x=>m-x<3000),m];if(kopp.length>=5){kopp=[];Naplo.rajzol($('naplolap'));mutat('naplo')}});
$('naplovissza').onclick=home;
$('kilep').onclick=()=>{voltSzunet=all;szunet(true);$('kerdes').showModal()};
$('folytat').onclick=()=>{$('kerdes').close();szunet(voltSzunet)};
$('megis').onclick=()=>{$('kerdes').close();if(megvolt.size){vege(true);return}Naplo.halad(megvolt.size,aktiv);leall();home()};
$('kerdes').oncancel=()=>szunet(voltSzunet);
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(fut&&!all)fazis==='elo'?csend():szunet(true)}else if(fut&&!all&&fazis==='elo'){ebren(true);beolvas()}else if(!fut&&$('home').classList.contains('on'))home();else if($('kert').classList.contains('on')){Kert.rajzol($('kertlap'));kitolt()}});

/* ---------- Indulás, offline ---------- */
// melyik változat fut most, és melyik van kint; null, ha nem tudható
const szamV=s=>+(/napi-torna-(\d+)/.exec(s)||[])[1]||null;
const futoV=fetch('verzio').then(r=>r.ok?r.text():'').then(szamV).catch(()=>null);
const Verzio={
  fut:async()=>await futoV||fetch('verzio').then(r=>r.ok?r.text():'').then(szamV).catch(()=>null),
  kint:()=>fetch('sw.js?'+Date.now(),{cache:'no-store',signal:AbortSignal.timeout?.(8000)}).then(r=>r.ok?r.text():'').then(szamV).catch(()=>null),
  // letölti az újat, és újraindul; false, ha nem sikerült
  async frissit(){
    try{
      const r=await navigator.serviceWorker.getRegistration();await r.update();
      const u=r.installing||r.waiting;
      if(u&&!await new Promise(k=>{const n=()=>{if(u.state==='activated')k(true);else if(u.state==='redundant')k(false)};u.addEventListener('statechange',n);n();setTimeout(()=>k(false),120000)}))return false;
      if($('naplo').classList.contains('on'))location.reload(); // ha közben továbblépett, nem szakítjuk félbe; a következő indulás már az új
      return true;
    }catch{return false}
  }
};
if('serviceWorker'in navigator&&location.protocol!=='file:'){
  navigator.serviceWorker.register('sw.js').catch(()=>{});
  // a pipa csak akkor látszik, ha a hangok is mind a telefonon vannak
  navigator.serviceWorker.ready.then(()=>Hang.kesz).then(async()=>{
    const l=await caches.match('hang/lista.json');if(!l)return;
    const van=await Promise.all([...new Set(Object.values(await l.json()).flat())].map(f=>caches.match('hang/'+f)));
    $('offline').hidden=!van.every(Boolean);
  }).catch(()=>{});
}
navigator.storage?.persist?.().catch(()=>{});
Viragok.rogzit();
tar.get('elfogadta2',false)?home():(hangGomb(),mutat('biz'));
