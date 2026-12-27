/* ---------- Virágoskert: a hónap tornás napodi ---------- */
const Kert=(()=>{
  const HO='január február március április május június július augusztus szeptember október november december'.split(' ');
  const ban=h=>HO[h]+(h<8?'ban':'ben');
  const nagy=s=>s[0].toUpperCase()+s.slice(1);

  // a mai nap cserepe kék mázas, mint az ablakban
  const cserep=(id,[f,a,p,k])=>`<symbol id="${id}" viewBox="0 0 40 54"><path d="M10 42H30L27.500 54H12.500Z" fill="${f}"/><path d="M10 42H15L16 54H12.500Z" fill="${a}"/><path d="M8 37.500H32V43H8Z" fill="${p}"/><path d="M8 37.500H32V43H30L27.500 53.600H12.500L10 43H8Z" fill="none" stroke="${k}" stroke-width=".7"/></symbol>`;
  const CSEREP=cserep('kert-cserep',['#ad5a34','#8c4323','#c0693f','#6f341b'])+cserep('kert-cserep-ma',['#1d3678','#12235a','#2c4a9a','#0c1c48']);

  // csak valódi naptári napok, egyszer, időrendben
  const tiszta=t=>[...new Set((Array.isArray(t)?t:[]).filter(s=>{
    if(typeof s!=='string'||!/^20[2-9]\d-\d\d-\d\d$/.test(s))return false;
    const[e,h,n]=s.split('-').map(Number),d=new Date(e,h-1,n,12);return d.getMonth()===h-1&&d.getDate()===n}))].sort();

  let doboz,ev,ho;
  function fest(){
    const most=new Date(),ma=nap(most),napok=tiszta(tar.get('napok',[])).filter(s=>s<=ma);
    const ez=ma.slice(0,7),elso=(napok[0]||ma).slice(0,7),kulcs=nap(new Date(ev,ho,1,12)).slice(0,7),mostani=kulcs===ez;
    const nyilt=new Set(napok.filter(s=>s.startsWith(kulcs)).map(s=>+s.slice(8))),n=nyilt.size,faj=i=>Viragok.faj(ev,ho,i),fajok=[...new Set([...nyilt].map(faj))];
    const hossz=new Date(ev,ho+1,0,12).getDate(),eltol=(new Date(ev,ho,1,12).getDay()+6)%7,mai=mostani?most.getDate():0;
    const mondat=n?`${nagy(ban(ho))} ${mostani?'eddig ':''}${n>1?n:'egy'} napon tornáztál, ${n>1?'ennyi':'egy'} virág nyílt a kertedben.`:mostani?`${nagy(ban(ho))} minden tornás napodon új virág nyílik a kertedben.`:`${nagy(ban(ho))} pihent a kert.`;
    const viraga=nyilt.has(mai)?`Ma: <b>${Viragok.nev(faj(mai))}</b>`:fajok.length>1?`<b>${fajok.length}-féle</b> virág`:n?`Virága: <b>${Viragok.nev(fajok[0])}</b>`:'';
    let racs='';
    for(let i=1;i<=hossz;i++)racs+=`<div class="kert-nap${i===mai?' kert-ma':''}"${i===1?` style="grid-column:${eltol+1}"`:''}><div class="kert-hely">${nyilt.has(i)?`<svg viewBox="0 0 40 54"><use href="#kert-${faj(i)}"/><use href="#kert-cserep${i===mai?'-ma':''}"/></svg>`:''}</div><span>${i}</span></div>`;
    const cimke=`${ev}. ${HO[ho]}. `+(n?`Tornás napok: ${[...nyilt].map(i=>`${i}. ${Viragok.nev(faj(i))}`).join(', ')}. `:'')+(mai?`Ma ${HO[ho]} ${mai}. van.`:'');
    doboz.querySelector('.kert-lap').innerHTML=`<p class="kert-mondat">${mondat}</p>
<div class="kert-fej"><h2>${ev}. ${HO[ho]}</h2><span>${viraga}</span></div>
<svg class="kert-minta" aria-hidden="true">${CSEREP}${fajok.map(f=>`<symbol id="kert-${f}" viewBox="0 0 40 54">${Viragok.kert(f)}</symbol>`).join('')}</svg>
<div class="kert-agyas" role="img" aria-label="${cimke}"><div class="kert-hetfej">${'H K Sze Cs P Szo V'.split(' ').map(x=>`<span>${x}</span>`).join('')}</div><div class="kert-racs">${racs}</div></div>`;
    const[e,k]=doboz.querySelectorAll('.kert-lapoz button');
    e.disabled=kulcs<=elso;k.disabled=kulcs>=ez;
    e.parentNode.hidden=elso===ez;
  }
  function lapoz(d,gomb){
    const x=new Date(ev,ho+d,1,12);ev=x.getFullYear();ho=x.getMonth();fest();
    if(gomb.disabled)(gomb.nextElementSibling||gomb.previousElementSibling).focus({preventScroll:true});
  }
  function rajzol(container){
    doboz=container;doboz.classList.add('kert-oldal');
    const m=new Date();ev=m.getFullYear();ho=m.getMonth();
    doboz.innerHTML='<h1>Virágoskert</h1><div class="kert-lap" aria-live="polite"></div><div class="kert-lapoz"><button type="button">Előző hónap</button><button type="button">Következő hónap</button></div>';
    doboz.querySelectorAll('.kert-lapoz button').forEach((b,i)=>b.onclick=()=>lapoz(i?1:-1,b));
    fest();
  }

  const MF={1:'Ma nyílt ki a kerted első virága.',5:'Ez már az ötödik tornás napod, öt virág nyílt a kertedben.',10:'Ez már a tizedik tornás napod, szépen virágzik a kerted.',
    25:'Ez már a huszonötödik tornás napod, gyönyörű a kerted.',50:'Ez már az ötvenedik tornás napod, ötven virág nyílt a kertedben.',100:'Ez már a századik tornás napod, száz virág nyílt a kertedben.'};
  function merfoldko(napok){
    const n=tiszta(napok).length;
    if(MF[n]||!n||n%50)return MF[n]||'';
    // névelő: ötszáz…, ezer… előtt „az”
    return`Ez már ${/^5/.test(n)||(n>=1000&&n<2000)?'az':'a'} ${n}. tornás napod, csodaszép a kerted.`;
  }
  return{rajzol,merfoldko};
})();
