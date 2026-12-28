/* ---------- Napló: mikor, mit, mennyit. Csak ezen a telefonon marad; öt gyors koppintás nyitja a köszönésen ---------- */
const Naplo=(()=>{
  let most=null;
  const ment=()=>{if(!most)return;const l=tar.get('naplo',[]);const i=l.findIndex(e=>e?.id===most.id);i<0?l.push(most):l[i]=most;tar.set('naplo',l.slice(-1500))};
  const indul=(p,n)=>{const d=new Date();most={id:+d,d:nap(d),o:`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`,p,n,m:0,mp:0};ment()};
  const halad=(m,mp,vege,n)=>{if(!most)return;if(n)most.n=n;most.m=m;most.mp=Math.round(mp);if(vege)most.v=1;ment()};
  const esett=e=>{if(most){most.e=e;ment()}};
  const kihagy=k=>{if(most&&!most.k?.includes(k)){(most.k??=[]).push(k);ment()}}; // a kihagyott gyakorlatok kulcsai
  const megtette=k=>{if(most?.k?.includes(k)){most.k=most.k.filter(x=>x!==k);ment()}}; // kihagyta, de aztán mégis megcsinálta
  const HO=['jan.','febr.','márc.','ápr.','máj.','jún.','júl.','aug.','szept.','okt.','nov.','dec.'],HET=['V','H','K','Sze','Cs','P','Szo'];
  const datum=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c,12)};
  const ir=d=>`${HO[d.getMonth()]} ${d.getDate()}.`;
  const E={konnyu:'könnyű volt',jo:'éppen jó volt',nehez:'nehéz volt'};
  /* Mentés: minden adat egy képben (mentes.js); a visszatöltés hozzáfésüli a telefonon lévőhöz, semmit nem töröl */
  const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
  let kepcim='';
  async function mentes(){
    Bemutato.vege(); // a bemutató virága ne kerüljön a mentésbe
    let b;try{b=await Mentes.kep()}catch{return'Nem sikerült a mentés.'}
    URL.revokeObjectURL(kepcim);$('mentkep').src=kepcim=URL.createObjectURL(b);$('mentkep').hidden=false; // ha a megosztás nem indul, innen is elmenthető
    const f=new File([b],`napi-torna-${nap(new Date())}.png`,{type:'image/png'});
    if(navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]});return'Kész. A mentés a képen van, őrizd meg!'}catch{}
    return'Tartsd az ujjad a képen, és mentsd el a fotók közé.';
  }
  function visszatolt(szoveg){
    Bemutato.vege();let m;try{m=obj(JSON.parse(szoveg))}catch{return'Ebben a képben nincs mentés.'}
    if(m.app!=='napi-torna'||!Array.isArray(m.napok))return'Ebben a képben nincs mentés.';
    const napok=Viragok.tiszta([...tar.get('napok',[]),...m.napok]),v={...obj(m.viragok),...tar.get('viragok',{})},szam=x=>Number.isFinite(x)?x:0;
    tar.set('viragok',Object.fromEntries(Object.entries(v).filter(([d,f])=>napok.includes(d)&&Viragok.mind.includes(f))));
    tar.set('napok',napok);Viragok.rogzit();
    const t=tar.get('teny',{});for(const[f,n]of Object.entries(obj(m.teny)))if(Viragok.mind.includes(f)&&Number.isInteger(n)&&n>=0)t[f]=Math.max(t[f]||0,n);tar.set('teny',t);
    const sz={};for(const[p,n]of Object.entries(obj(m.szint)))if(PR[p]&&Number.isInteger(n)&&n>=-3&&n<=1)sz[p]=n;
    // hét tornás nap alatt és fölött mást jelentenek a szintek (atvalt), ezért előbb közös alapra hozza őket
    const at=s=>Object.fromEntries(Object.entries(s).map(([p,n])=>[p,PR[p]?.ujra&&n?n-1:n])),mk=m.napok.length>=7,hk=tar.get('ketkor',false),helyi=tar.get('szint',{});
    tar.set('szint',{...(hk&&!mk?at(sz):sz),...(mk&&!hk?at(helyi):helyi)});if(mk)tar.set('ketkor',true);
    const l=new Map();for(const e of[...(Array.isArray(m.naplo)?m.naplo:[]),...tar.get('naplo',[])])
      if(e&&Number.isFinite(e.id)&&PR[e.p]&&/^\d{4}-\d\d-\d\d$/.test(e.d)&&/^\d{1,2}:\d\d$/.test(e.o))l.set(e.id,{id:e.id,d:e.d,o:e.o,p:+e.p,n:szam(e.n)||1,m:szam(e.m),mp:szam(e.mp),...(e.v&&{v:1}),...(Object.hasOwn(E,e.e||'')&&{e:e.e}),...(Array.isArray(e.k)&&{k:e.k.filter(k=>typeof k==='string'&&Object.hasOwn(GY,k))})});
    tar.set('naplo',[...l.values()].sort((a,b)=>a.id-b.id).slice(-1500));
    return`Visszatöltve. Összesen ${napok.length} tornás nap van meg.`;
  }
  function rajzol(hova,uzenet=''){
    // a véletlen, fél percnél rövidebb indításokat nem mutatja
    const l=tar.get('naplo',[]).filter(e=>e&&PR[e.p]&&(e.m||e.mp>=30)),kesz=new Set(tar.get('napok',[])),resz=new Set(l.map(e=>e.d));
    const ma=new Date();ma.setHours(12,0,0,0);const vissza=n=>{const d=new Date(ma);d.setDate(d.getDate()-n);return d};
    const napok=[...kesz].filter(d=>/^\d{4}-\d\d-\d\d$/.test(d)).sort(),elso=napok[0],utolso=napok[napok.length-1];
    const osszes=elso?Math.round((ma-datum(elso))/864e5)+1:0,ablak=Math.min(28,osszes),db=[...Array(ablak)].filter((_,i)=>kesz.has(nap(vissza(i)))).length;
    let szunet=0;for(let i=1;i<napok.length;i++)szunet=Math.max(szunet,Math.round((datum(napok[i])-datum(napok[i-1]))/864e5)-1);
    const ota=utolso?Math.round((ma-datum(utolso))/864e5):0;
    // az első tornáig visszamenőleg minden hét, legalább nyolc, legfeljebb két év
    const hetdb=Math.min(104,Math.max(8,elso?hetSzam(ma)-hetSzam(datum(elso))+1:0));
    const hetek=[...Array(hetdb)].map((_,h)=>{const e=vissza((ma.getDay()+6)%7+7*h);let n=0;
      const k=[...Array(7)].map((_,i)=>{const d=new Date(e);d.setDate(d.getDate()+i);const s=nap(d),j=kesz.has(s);if(j)n++;return`<i class="${d>ma?'jovo':j?'jo':resz.has(s)?'fel':''}">${HET[d.getDay()]}</i>`}).join('');
      return`<div class="nhet"><span>${ir(e)}</span>${k}<b>${n} nap</b></div>`});
    const honap={};for(const d of napok){const h=d.slice(0,7);honap[h]=(honap[h]||0)+1}
    const honapok=[];if(elso)for(let d=new Date(datum(elso).getFullYear(),datum(elso).getMonth(),1,12);d<=ma;d.setMonth(d.getMonth()+1)){const h=nap(d).slice(0,7),u=new Date(d.getFullYear(),d.getMonth()+1,0).getDate(),e=h===elso.slice(0,7)?datum(elso).getDate():1,v=h===nap(ma).slice(0,7)?ma.getDate():u;honapok.unshift(`<li><b>${d.getFullYear()}. ${HO[d.getMonth()]}</b> ${v-e+1} napból ${honap[h]||0} napon</li>`)}
    const tobb=(t,n,cim,k=x=>x)=>k(t.slice(0,n).join(''))+(t.length>n?`<details><summary>${cim}</summary>${k(t.slice(n).join(''))}</details>`:''),ul=x=>`<ul>${x}</ul>`;
    const torna=PR.map((p,i)=>{const t=l.filter(e=>e.p===i);if(!t.length)return'';
      const sz=Math.round(100*t.reduce((a,e)=>a+e.m/e.n,0)/t.length),v=Object.keys(E).map(k=>[k,t.filter(e=>e.e===k).length]).filter(x=>x[1]).map(([k,n])=>`${n}× ${E[k]}`).join(', ');
      return`<li><b>${p.nev}</b>: ${t.length} alkalom, átlagosan ${sz}% kész${v?`. ${v}`:''}</li>`}).join('');
    const kih=e=>Array.isArray(e.k)?e.k.filter(k=>Object.hasOwn(GY,k)):[];
    const lista=l.slice().reverse().map(e=>`<li><b>${ir(datum(e.d))} ${e.o}</b> ${PR[e.p].nev}<br>${e.m}/${e.n} gyakorlat, ${e.mp<60?'1 percnél rövidebb':Math.round(e.mp/60)+' perc'}${e.v?'':', abbahagyta'}${e.e?', '+E[e.e]:''}${kih(e).length?`<br>Kihagyta: ${kih(e).map(k=>GY[k].nev).join(', ')}`:''}</li>`);
    const db2={};for(const e of l)for(const k of kih(e))db2[k]=(db2[k]||0)+1;
    const kihagyott=Object.entries(db2).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<li><b>${GY[k].nev}</b>: ${n} alkalommal</li>`);
    hova.innerHTML=`<h1>Napló</h1>${elso?`<p>Az utolsó ${ablak} napból <b>${db} napon</b> tornázott. Utoljára: <b>${ota?ota===1?'tegnap':ota+' napja':'ma'}</b>. Leghosszabb kihagyás: <b>${szunet} nap</b>. Összesen <b>${napok.length} nap</b>, ${ir(datum(elso))} óta.</p>`:'<p>Még nincs befejezett torna.</p>'}
${honapok.length?`<h2>Hónapok</h2>${tobb(honapok,6,'Korábbi hónapok',ul)}`:''}<h2>Hetek</h2><div>${tobb(hetek,12,'Korábbi hetek')}</div><p class="njel"><i class="jo"></i> megvolt <i class="fel"></i> elkezdte, de a felénél kevesebb</p>
${torna?`<h2>Tornák</h2><ul>${torna}</ul>`:''}${kihagyott.length?`<h2>Amit kihagyott</h2>${tobb(kihagyott,5,'A többi',ul)}`:''}${lista.length?`<h2>Alkalmak</h2>${tobb(lista,20,'Korábbi alkalmak',ul)}`:''}
<h2>Bemutató</h2><p>${Bemutato.megy()?'A bemutató megy: a mai virág torna nélkül nyílt ki.':'Ha meg akarod mutatni valakinek: kinyílik a mai virág torna nélkül, és utána visszaállíthatod.'}</p><button id="bemutato">${Bemutato.megy()?'Visszaállítás':'Mai virág kinyitása'}</button>
<h2>Verzió</h2><p id="verzio" role="status">Megnézem…</p><button id="frissit" hidden>Frissítés most</button>
<h2>Biztonsági mentés</h2><p>Ha új telefon lesz, vagy törlődik az app, ebből a képből minden visszatölthető.</p><p id="mentuzenet" role="status">${uzenet}</p><img id="mentkep" alt="A mentés képe" hidden><button id="mentes">Mentés képbe</button><button id="visszatolt">Visszatöltés képből</button><input id="mentfajl" type="file" accept="image/*" hidden>`;
    $('bemutato').onclick=()=>{if(Bemutato.megy()){Bemutato.vege();rajzol(hova);$('bemutato').scrollIntoView({block:'center'})}else Bemutato.indul()};
    const v=(t,gomb)=>{if($('verzio')){$('verzio').textContent=t;$('frissit').hidden=!gomb}};
    Promise.all([Verzio.fut(),Verzio.kint()]).then(([f,k])=>v(!f?'Most nem tudom megállapítani.':!k?`${f}. verzió. Nincs internet, ezért nem tudom, van-e újabb.`:k>f?`${f}. verzió fut, de már van újabb: ${k}.`:`${f}. verzió. Ez a legfrissebb.`,f&&k>f));
    $('frissit').onclick=async()=>{v('Frissítek, pár másodperc…');if(!await Verzio.frissit())v('Nem sikerült. Próbáld újra, amikor jó az internet.',true)};
    const u=t=>{$('mentuzenet').textContent=t};
    $('mentes').onclick=async()=>{if(Bemutato.megy()){Bemutato.vege();rajzol(hova);$('mentuzenet').scrollIntoView({block:'center'})}u(await mentes())};$('visszatolt').onclick=()=>$('mentfajl').click();
    $('mentfajl').onchange=async e=>{const f=e.target.files[0];if(!f)return;const m=await Mentes.olvas(f);e.target.value='';if(!m)return u('Ebben a képben nincs mentés. Az eredeti képet válaszd, ne képernyőfotót.');const t=visszatolt(m);rajzol(hova,t);$('mentuzenet').scrollIntoView({block:'center'})};
  }
  return{indul,halad,esett,kihagy,megtette,rajzol,visszatolt};
})();
