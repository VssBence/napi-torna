/* ---------- Virágoskert: a hónap tornás napodi ---------- */
const Kert=(()=>{
  const Z='#3f7a4a',SZ='#234c2d',V='#86b184';
  const HO='január február március április május június július augusztus szeptember október november december'.split(' ');
  const FAJ='téltemető hóvirág ibolya tulipán gyöngyvirág rózsa levendula napraforgó dália őszirózsa árvácska hunyor'.split(' ');
  const ban=h=>HO[h]+(h<8?'ban':'ben');
  const nagy=s=>s[0].toUpperCase()+s.slice(1);

  /* Rajzok: 40×40-es mező, a talaj y=40-nél, a szár x=20 körül */
  const ut=(d,f,s,w=.6,m='')=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`:''}${m&&` transform="${m}"`}/>`;
  const kor=(x,y,r,f,s)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s?` stroke="${s}" stroke-width=".7"`:''}/>`;
  const szar=(d,w=1.8)=>ut(d,'',Z,w);
  // n szirom körben az (x,y) pont körül; d a felfelé álló szirom
  const korben=(n,d,f,s,x,y,el=0,w=.6)=>[...Array(n)].map((_,i)=>ut(d,f,s,w,`translate(${x} ${y}) rotate(${+(el+i*360/n).toFixed(1)})`)).join('');
  const pottyok=(n,r,m,f,x,y)=>[...Array(n)].map((_,i)=>{const a=i*2*Math.PI/n;return kor(+(x+r*Math.sin(a)).toFixed(1),+(y-r*Math.cos(a)).toFixed(1),m,f)}).join('');
  const RAJZ=[
    // téltemető: sárga csésze szabdalt zöld gallérral
    ()=>szar('M20 40V20')+korben(11,'M0-6C-2.3-10-2-14 0-17.5 2-14 2.3-10 0-6Z',Z,SZ,20,18,16)
      +korben(6,'M0 0C-6.5-4-6-12 0-13 6-12 6.5-4 0 0Z','#f4c52e','#9a6c08',20,18,0,.8)+korben(6,'M0-4V-8.5','','#c9930f',20,18,0,.6)
      +pottyok(9,3.4,1,'#c98a0c',20,18)+kor(20,18,1.8,'#8fae3a'),
    // hóvirág: bókoló fehér harang, zöld foltos belső szirmokkal
    ()=>ut('M15 40C10 33 6 26 3 16 10 22 15 30 18 40Z',Z,SZ)+ut('M19 40C22 34 28 29 35 27 31 33 26 37 22 40Z','#5b9560',SZ)
      +szar('M18 40C15 26 13 9 19 4 22 2 25 4 25 8',1.7)+ut('M17 7C18 3 22 0 27 1 25 4 21 6 17 7Z',V,SZ,.5)
      +ut('M21.5 14H28.5L29.5 24C27 26 23 26 20.5 24Z','#fff','#4f6f5a')+ut('M22.3 24.3Q25 19.5 27.7 24.3','',Z,1.7)
      +ut('M24.5 11.5C17 13 11 20 12.5 29.5 19.5 27.5 24 20 24.5 11.5ZM25.5 11.5C33 13 39 20 37.5 29.5 30.5 27.5 26 20 25.5 11.5Z','#fff','#4f6f5a',.9)
      +ut('M22 15C18 18 15 22.5 14.3 27M28 15C32 18 35 22.5 35.7 27M23 17C21 21 18.5 24 16.5 26M27 17C29 21 31.5 24 33.5 26','','#b3c6b9',.6)
      +ut('M25 6.5C27.8 6.5 28 11.5 25 12.5 22 11.5 22.2 6.5 25 6.5Z',Z,SZ),
    // ibolya: öt szirom, szív alakú levelek
    ()=>szar('M20 40C21 33 20 28 20 18')+ut('M18 40C8 41 3 36 5 29 8 28 10 29 11 31 12 28 15 27 17 29 20 33 19 37 18 40Z',Z,SZ)+ut('M22 40C32 41 37 36 35 29 32 28 30 29 29 31 28 28 25 27 23 29 20 33 21 37 22 40Z','#5b9560',SZ)
      +ut('M19.5 16C12 16 9 9 11.5 4.5 16 1 20 6 20 14ZM20.5 16C28 16 31 9 28.5 4.5 24 1 20 6 20 14Z','#6a45a3','#35205f')
      +ut('M20 16C15 12 8 12.5 6.5 17 7 22.5 14 23 20 17ZM20 16C25 12 32 12.5 33.5 17 33 22.5 26 23 20 17Z','#7d57b5','#35205f')
      +ut('M20 15C14 19 13 26 17 28 18.5 28.5 19.5 28 20 27 20.5 28 21.5 28.5 23 28 27 26 26 19 20 15Z','#7d57b5','#35205f')
      +ut('M20 18V24M18 18.5L16.8 23M22 18.5L23.2 23','','#35205f',.6)+ut('M17 16.5Q20 13 23 16.5 21.5 19.5 20 19.5 18.5 19.5 17 16.5Z','#fff')+kor(20,16.3,1.3,'#eda71c'),
    // tulipán
    ()=>szar('M20 40V20',2.2)+ut('M19 40C11 37 7 28 8 19 14 24 19 31 20 40Z',Z,SZ)+ut('M21 40C29 38 33 31 33 23 27 27 21 33 20 40Z','#5b9560',SZ)
      +ut('M13 4C16 5 18 7 20 10 22 7 24 5 27 4L26 20H14Z','#8f1722','#6f0f19')
      +ut('M20 24.5C12 25 8.5 19 9.5 12 10 8 11 5 11.5 2.5 16 6 20 13 20 24.5ZM20 24.5C28 25 31.5 19 30.5 12 30 8 29 5 28.5 2.5 24 6 20 13 20 24.5Z','#b8202e','#6f0f19')
      +ut('M20 25C14 23 13.5 13 20 5.5 26.5 13 26 23 20 25Z','#d03c47','#6f0f19')+ut('M20 11V20M12 10C11.5 14 12.5 18 14 20','','#f0a3a0',.7),
    // gyöngyvirág: ívelt száron csüngő fehér harangok a levelek előtt
    ()=>ut('M13 40C2 34-1 20 5 8 13 15 17 28 16 40Z',Z,SZ)+ut('M13.5 38C10 28 8 19 5.5 12','',V,.6)
      +ut('M14 40C16 27 25 17 39 15 40 28 30 39 17 40Z',Z,SZ)+ut('M17 38.5C23 33 31 25 37.5 17','',V,.6)
      +szar('M14.5 40C13 24 13 6 24 4 30 3 34 5 36 9',1.4)
      +[[36,8.5,.8],[29.5,7.5,.95],[22.5,9,1.1],[23,22,1.35]].map(([x,y,m],i)=>
        szar(['M0 0','M27 3.8Q29.5 4 29.5 7.5','M19.5 5.5Q22.5 6 22.5 9','M13.9 19Q20 15 23 22'][i],1)
        +ut('M0 0C-3.2 0-3.6 2.8-3.7 4.8L-4.6 6.8-2.3 6.3 0 7.6 2.3 6.3 4.6 6.8 3.7 4.8C3.6 2.8 3.2 0 0 0Z','#fff','#3d5c48',.7,`translate(${x} ${y}) scale(${m})`)).join(''),
    // rózsa
    ()=>szar('M20 40V22',2)+ut('M20 36C13 38 8 35 6 30 12 27 18 30 20 36ZM20 33C26 35 32 32 34 27 28 25 22 27 20 33Z',Z,SZ)+ut('M9 31.5L18 35M31 28.5L22 32','',V,.7)
      +ut('M20 28C13 30 6 26 6.5 19 4 13 8 7 14 6 18 1 25 2 27 6 33 7 36 13 33.5 19 34 26 27 30 20 28Z','#a82549','#6d1230')
      +ut('M8 14C9 24 16 27 21 26 28 26 33 20 32 12 29 20 24 22 19 21 13 21 10 18 8 14Z','#d4567a','#6d1230',.7)
      +ut('M11 11C10 18 15 22 20 21 27 21 30 15 28 9 25 4 14 4 11 11Z','#c23a60','#6d1230',.7)
      +ut('M14 11C13 16 17 19 21 18 25 17 27 13 25 9 22 5.5 15 6.5 14 11Z','#d4567a','#6d1230',.7)
      +ut('M23 10C20 7.5 16.5 9.5 17 12.5 18 15.5 22.5 15 22.5 12.3 22 10.8 19.8 11 20 12.6','','#6d1230',.9),
    // levendula: három illatos füzér
    ()=>ut('M20 40C16 36 11 33 6 32 10 36 14 39 20 40ZM20 40C24 36 29 33 34 32 30 36 26 39 20 40Z','#6d9a72',SZ,.6)
      +[[20,1,0,.95],[20,5,-25,.85],[20,5,25,.85]].map(([x,y,a,m])=>`<g transform="rotate(${a} 20 40)">`+szar(`M20 40V${y+4}`,1.2)
        +[0,1,2,3,4,5].map(i=>{const v=y+3+i*3.6*m,r=(1.6+Math.min(i,3)*.25)*m;return`<ellipse cx="${x-r}" cy="${v+1}" rx="${r}" ry="${2.1*m}" fill="#6b4fa8" stroke="#3d2a73" stroke-width=".5"/><ellipse cx="${x+r}" cy="${v+1}" rx="${r}" ry="${2.1*m}" fill="#7f64bb" stroke="#3d2a73" stroke-width=".5"/><ellipse cx="${x}" cy="${v}" rx="${r*.8}" ry="${2.2*m}" fill="#a48fd6" stroke="#3d2a73" stroke-width=".5"/>`}).join('')+'</g>').join(''),
    // napraforgó
    ()=>szar('M20 40V22',2.4)+ut('M20 38C13 40 7 37 5 31 12 29 18 32 20 38ZM20 36C27 38 33 35 35 29 28 27 22 30 20 36Z',Z,SZ)
      +korben(13,'M0-5C-3.4-9-2.6-13 0-16 2.6-13 3.4-9 0-5Z','#d9930f','#8a5a06',20,16.5,14)+korben(13,'M0-5C-3-9-2.4-12 0-15 2.4-12 3-9 0-5Z','#f6c22d','#8a5a06',20,16.5)
      +kor(20,16.5,7,'#5a3516','#33200d')+pottyok(12,5,.7,'#b07a34',20,16.5)+pottyok(7,2.6,.7,'#b07a34',20,16.5)+kor(20,16.5,.8,'#b07a34'),
    // dália: sűrű, sorokba rendezett szirmok
    ()=>szar('M20 40V24',2)+ut('M20 38C13 40 7 37 5 32 12 29 18 32 20 38ZM20 36C27 38 33 35 35 30 28 27 22 30 20 36Z',Z,SZ)
      +[[13,16,'#b23a17'],[12,12.5,'#d1512a'],[10,9,'#e0703f'],[7,5.5,'#ec9464']].map(([n,h,f],i)=>korben(n,`M0 0C-${(h*.3).toFixed(1)}-${(h*.45).toFixed(1)}-${(h*.24).toFixed(1)}-${(h*.85).toFixed(1)} 0-${h} ${(h*.24).toFixed(1)}-${(h*.85).toFixed(1)} ${(h*.3).toFixed(1)}-${(h*.45).toFixed(1)} 0 0Z`,f,'#7a2208',20,17,i%2*14)).join('')+kor(20,17,1.6,'#b23a17'),
    // őszirózsa: keskeny lila sugarak, sárga közép
    ()=>szar('M20 40V22')+ut('M20 38C14 38 9 35 6 30 13 30 18 33 20 38ZM20 35C26 35 31 32 34 28 27 27 22 30 20 35Z',Z,SZ)
      +korben(17,'M0-3C-1.9-8-1.7-14.5 0-15.5 1.7-14.5 1.9-8 0-3Z','#8c4a92','#4f2256',20,16.5,10,.5)+korben(17,'M0-3C-1.7-7-1.5-12.5 0-13.3 1.5-12.5 1.7-7 0-3Z','#c383c4','#4f2256',20,16.5,0,.5)
      +kor(20,16.5,4.8,'#f0b92a','#8a5a06')+pottyok(9,3.2,.6,'#a86f0a',20,16.5)+pottyok(4,1.3,.6,'#a86f0a',20,16.5),
    // árvácska: sötét felső, sárga alsó szirmok, „arccal”
    ()=>szar('M20 40V24')+ut('M20 39C13 41 7 38 5 33 8 33 9 32 10 30 15 31 19 34 20 39ZM20 38C27 40 33 37 35 32 32 32 31 31 30 29 25 30 21 33 20 38Z',Z,SZ)
      +ut('M20 16C11 17 7 10 10 5 14 0 21 3 21 12ZM20 16C29 17 33 10 30 5 26 0 19 3 19 12Z','#57307f','#2f1550')
      +ut('M20 17C16 10 8 10 6 15 5 22 13 26 20 18ZM20 17C24 10 32 10 34 15 35 22 27 26 20 18Z','#f4c52e','#8a5a06')
      +ut('M20 16C12 18 9 25 13 29 16 31.5 18.5 30.5 20 29.5 21.5 30.5 24 31.5 27 29 31 25 28 18 20 16Z','#f8d352','#8a5a06')
      +ut('M19 17.5C15 14.5 12 15 10.5 17 13 19.5 16 19.5 19 17.5ZM21 17.5C25 14.5 28 15 29.5 17 27 19.5 24 19.5 21 17.5ZM20 18C16 20 15 23 16 25.5L18 24 20 26.5 22 24 24 25.5C25 23 24 20 20 18Z','#3d1c60')
      +kor(20,17.3,1.5,'#f08a1c'),
    // hunyor: öt széles fehér szirom, porzókoszorú
    ()=>szar('M20 40V24',2)+ut('M20 39C15 41 8 40 3 35 9 33 17 34 20 39ZM20 38C14 37 9 33 7 27 14 28 19 32 20 38ZM20 39C25 41 32 40 37 35 31 33 23 34 20 39ZM20 38C26 37 31 33 33 27 26 28 21 32 20 38Z','#2f6239',SZ)
      +korben(5,'M0 0C-9-4-10-12-5-15-3-16.3-1-16 0-15 1-16 3-16.3 5-15 10-12 9-4 0 0Z','#fff','#7a5a66',20,16.5,0,.9)
      +korben(5,'M0-6V-12M-1.5-6L-4-11M1.5-6L4-11','','#d9a9b6',20,16.5,0,.7)
      +korben(14,'M0-2V-5','','#a8882a',20,16.5,0,.5)+pottyok(14,5.2,1.1,'#e3a81c',20,16.5)+kor(20,16.5,2.5,'#8fae3a','#4d6b1c')
  ];

  // csak valódi naptári napok, egyszer, időrendben
  const tiszta=t=>[...new Set((Array.isArray(t)?t:[]).filter(s=>{
    if(typeof s!=='string'||!/^20[2-9]\d-\d\d-\d\d$/.test(s))return false;
    const[e,h,n]=s.split('-').map(Number),d=new Date(e,h-1,n,12);return d.getMonth()===h-1&&d.getDate()===n}))].sort();

  let doboz,ev,ho;
  function fest(){
    const most=new Date(),ma=nap(most),napok=tiszta(tar.get('napok',[])).filter(s=>s<=ma);
    const ez=ma.slice(0,7),elso=(napok[0]||ma).slice(0,7),kulcs=nap(new Date(ev,ho,1,12)).slice(0,7),mostani=kulcs===ez;
    const nyilt=new Set(napok.filter(s=>s.startsWith(kulcs)).map(s=>+s.slice(8))),n=nyilt.size,faj=FAJ[ho];
    const hossz=new Date(ev,ho+1,0,12).getDate(),eltol=(new Date(ev,ho,1,12).getDay()+6)%7,mai=mostani?most.getDate():0;
    const mondat=n?`${nagy(ban(ho))} ${mostani?'eddig ':''}${n>1?n:'egy'} napon tornáztál, ${n>1?'ennyi':'egy'} ${faj} nyílt a kertedben.`:mostani?`${nagy(ban(ho))} ${faj} nyílik a kertedben.`:`${nagy(ban(ho))} pihent a kert.`;
    let racs='';
    for(let i=1;i<=hossz;i++)racs+=`<div class="kert-nap${i===mai?' kert-ma':''}"${i===1?` style="grid-column:${eltol+1}"`:''}><div class="kert-hely">${nyilt.has(i)?'<svg viewBox="0 0 40 54"><use href="#kert-virag"/></svg>':''}</div><span>${i}</span></div>`;
    const cimke=`${ev}. ${HO[ho]}. `+(n?`Tornás napok: ${[...nyilt].map(i=>i+'.').join(', ')} `:'')+(mai?`Ma ${HO[ho]} ${mai}. van.`:'');
    doboz.querySelector('.kert-lap').innerHTML=`<p class="kert-mondat">${mondat}</p>
<div class="kert-fej"><h2>${ev}. ${HO[ho]}</h2><span>Virága: <b>${faj}</b></span></div>
<svg class="kert-minta" aria-hidden="true"><symbol id="kert-virag" viewBox="0 0 40 54">${RAJZ[ho]()}<path d="M10 42H30L27.500 54H12.500Z" fill="#ad5a34"/><path d="M10 42H15L16 54H12.500Z" fill="#8c4323"/><path d="M8 37.500H32V43H8Z" fill="#c0693f"/><path d="M8 37.500H32V43H30L27.500 54H12.500L10 43H8Z" fill="none" stroke="#6f341b" stroke-width=".7"/></symbol></svg>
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
