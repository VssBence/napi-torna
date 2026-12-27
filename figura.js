/* ---------- Figura ---------- */
const R=Math.PI/180, FOLD=340;
const lerp=(a,b,k)=>typeof a==='number'?a+(b-a)*k:Array.isArray(a)?a.map((v,i)=>lerp(v,b[i],k)):Object.fromEntries(Object.keys(a).map(q=>[q,lerp(a[q],b[q],k)]));
// végtag: {a:[szög1,szög2]} szabadon mozog, {t:[x,y]} rögzített pontra ér
function vegtag(o,s,l1,l2,irany){
  if(s.a){const k=[o[0]+l1*Math.sin(s.a[0]*R),o[1]+l1*Math.cos(s.a[0]*R)];return[k,[k[0]+l2*Math.sin(s.a[1]*R),k[1]+l2*Math.cos(s.a[1]*R)]]}
  const dx=s.t[0]-o[0],dy=s.t[1]-o[1],d=Math.min(Math.hypot(dx,dy),l1+l2-.01),al=Math.atan2(dy,dx),
    b=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))))*irany;
  return[[o[0]+l1*Math.cos(al+b),o[1]+l1*Math.sin(al+b)],[o[0]+d*Math.cos(al),o[1]+d*Math.sin(al)]]
}

/* A testrészek kézzel rajzolt darabok, mindegyik a saját csontja mentén (y lefelé a csont, x+ a test eleje).
   A fény jobb felülről jön: az árnyék mindig a hátsó, alsó élen van. */
const{oldalrol,szembol,fekve}=(()=>{
const n=v=>Math.round(v*10)/10,kozt=(v,a,b)=>Math.max(a,Math.min(b,v)),
  ut=(d,c)=>`<path d="${d}" fill="${c}"/>`,
  von=(d,c,w=1.2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o&&` opacity="${o}"`}/>`,
  kor=(x,y,r,c)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${c}"/>`,
  ell=(x,y,a,b,c,o='')=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="${c}"${o&&` opacity="${o}"`}/>`,
  cs=(p,sz,t,j=1)=>`<g transform="translate(${n(p[0])} ${n(p[1])})${j<0?' scale(-1 1)':''}${sz?` rotate(${n(-sz)})`:''}">${t}</g>`,
  szog=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1])/R,
  // görbe, amelynek minden pontját egy függvény viszi a helyére
  minta=d=>d.split(/(-?[\d.]+ -?[\d.]+)/).map((s,i)=>i%2?s.split(' ').map(Number):s),
  hajlit=(m,f)=>m.map((s,i)=>{if(i%2){const q=f(s[0],s[1]);return n(q[0])+' '+n(q[1])}return s}).join('');

const BOR='#eebf9f',BORA='#cf9473',TINTA='#14213f',PIROS='#b8202e',PIROSA='#8c1422',FEHER='#fbf8f2',FEHERA='#dcd3c4',
  HAJ='#b7bac3',HAJA='#8d92a0',HAJF='#e2e3e7',FA='#94602f',FAF='#b27a43',FAA='#683f1f',PADLO='#dcc39b',PADLOA='#b99a6d';
// közeli és távoli oldal színei
const K={n:'#2b4b94',na:'#1d3678',nf:'#4766ab',p:'#c62d3a',pa:'#971827',pf:'#dc5058',b:BOR,ba:BORA,c:'#1b2a4d',t:FEHER},
  T2={n:'#172b5e',na:'#112149',nf:'#20376f',p:'#8c1523',pa:'#6d0e1a',pf:'#8c1523',b:'#cb9170',ba:'#a97052',c:'#0e1730',t:'#cfc5b4'};

/* --- Szoba --- */
const kep=ut('M18 34H66V96H18Z','#e0d6c3')+ut('M16 30H64V92H16Z',FA)+ut('M19 33H61V89H19Z',FEHER)+ut('M25 39H55V83H25Z','#1d3678')+
  von('M40 77C40 68 40 62 40 56M40 74C35 73 31 69 30.500 63C36 64 39 68 40 74C41 68 44 64 49.500 63C49 69 45 73 40 74',FEHER,1.3)+
  ut('M40 58C34 56 33 50 34 45C36 46 37 47 38 49C38.500 47 39 45 40 43C41 45 41.500 47 42 49C43 47 44 46 46 45C47 50 46 56 40 58Z',FEHER);
const szoba=ut('M-900 -900H1300V320H-900Z','#f1eadc')+'<g class="falikep">'+kep+'</g>'+ut('M-900 299H1300V319H-900Z',FEHER)+ut('M-900 298H1300V299.500H-900Z','#d8cdb9')+
  ut('M-900 318H1300V1300H-900Z',PADLO)+ut('M-900 318H1300V321H-900Z','#c2a477')+
  von('M-900 334H1300M-900 359H1300M-900 398H1300M-900 456H1300M-900 540H1300M-40 321V334M210 321V334M84 334V359M330 334V359M-60 359V398M196 359V398M20 398V456M300 398V456','#cbb088',1);

/* --- Székek --- */
const szekOldal=cs([0,0],0,
  ell(34,350,52,4.5,PADLOA)+
  ut('M6 288H12L11 349H7.500Z',FAA)+ut('M60 288H66L64 349H61Z',FAA)+
  ut('M3 318H72V322H3Z',FAA)+ut('M2 286H74V295H2Z',FAA)+
  ut('M-10 170C-10 165 -2 164 -1 169C1 200 4 240 4 280L2 350H-3.500L-5 280C-5 240 -8 205 -10 170Z',FA)+
  ut('M-4 167C-2 166 -1 167 -1 169C1 200 4 240 4 280L2 350H0L1 280C1 240 -2 200 -4 167Z',FAF)+
  ut('M66 288H75L72.500 350H68Z',FA)+ut('M72 288H75L72.500 350H71Z',FAF)+
  ut('M-6 281C-6 279 -4 278.500 -2 278.500H76C80 278.500 81 281 80.500 284C80 287 78 288 75 288H-6Z',FA)+ut('M-4 278.500H76C79 278.500 80.500 280 80.700 282H-5Z',FAF));
const sziv=(x,y)=>`M${x} ${y+9}C${x-10} ${y+2} ${x-8} ${y-6} ${x-3.500} ${y-6}C${x-1.500} ${y-6} ${x} ${y-4} ${x} ${y-2.500}C${x} ${y-4} ${x+1.500} ${y-6} ${x+3.500} ${y-6}C${x+8} ${y-6} ${x+10} ${y+2} ${x} ${y+9}Z`;
// szemből: x a közép, f a fél szélesség, y a támla teteje
const szekSzembol=(x,f,y,g)=>ell(x,351,f+14,5,PADLOA)+
  ut(`M${x-f+5} 288H${x-f+11}V340H${x-f+7}ZM${x+f-11} 288H${x+f-5}L${x+f-7} 340H${x+f-11}Z`,FAA)+
  `<path fill-rule="evenodd" d="M${x-14} ${y+8}H${x+14}C${x+11} ${y+40} ${x+17} ${y+62} ${x+13} 282H${x-13}C${x-17} ${y+62} ${x-11} ${y+40} ${x-14} ${y+8}Z${sziv(x,y+36)}" fill="${FA}"/>`+
  ut(`M${x-f-4} ${y+6}L${x-f+4} ${y+6}L${x-f+5} 282H${x-f-2}ZM${x+f-4} ${y+6}H${x+f+4}L${x+f+2} 282H${x+f-5}Z`,FA)+
  ut(`M${x-f-6} ${y+3}C${x-f+6} ${y-3} ${x+f-6} ${y-3} ${x+f+6} ${y+3}L${x+f+5} ${y+15}C${x+f-8} ${y+11} ${x-f+8} ${y+11} ${x-f-5} ${y+15}Z`,FA)+
  von(`M${x-f-4} ${y+3.500}C${x-f+6} ${y-1.500} ${x+f-6} ${y-1.500} ${x+f+4} ${y+3.500}`,FAF,2)+
  ut(`M${x-f-1} 275H${x+f+1}L${x+f+g} 284H${x-f-g}Z`,FAF)+
  ut(`M${x-f-g+3} 290H${x+f+g-3}V298H${x-f-g+3}Z`,FAA)+
  ut(`M${x-f-g+1} 288H${x-f-g+10}L${x-f-g+7} 351H${x-f-g+3}ZM${x+f+g-10} 288H${x+f+g-1}L${x+f+g-3} 351H${x+f+g-7}Z`,FA)+
  ut(`M${x-f-g} 283.500H${x+f+g}V288C${x+f+g} 290 ${x+f+g-1} 291 ${x+f+g-3} 291H${x-f-g+3}C${x-f-g+1} 291 ${x-f-g} 290 ${x-f-g} 288Z`,FA);
const szekUlo=szekSzembol(180,48,190,6),szekMellett=szekSzembol(294,31,168,5);

/* --- Láb oldalról --- */
const comb=c=>ut('M-19 0A19 19 0 0 1 19 0C20 24 16 52 13.500 78A13.500 13.500 0 0 1 -13.500 78C-14 58 -19 34 -19 0Z',c.n)+
  ut('M-18 6C-18 36 -14 58 -13.500 80C-11 72 -8.500 62 -8.500 48C-9 34 -9 20 -7 8Z',c.na)+von('M12 24C11.500 40 9 56 7 70',c.nf,1.4),
 szar=c=>ut('M-4.500 58H4.500L5.500 78H-6Z',c.b)+ut('M-4.500 60H-1L-1.500 78H-6Z',c.ba)+
  ut('M-13.500 0A13.500 13.500 0 0 1 13.500 0C13.500 22 11.500 46 11 66.500C4 69 -5 69.500 -11.500 68C-12 52 -17.500 28 -13.500 0Z',c.n)+
  ut('M-13.500 0C-17.500 28 -12 52 -11.500 68C-9 68.700 -7 69 -4.500 69C-5 52 -10 30 -9 4Z',c.na)+von('M7 6C7 26 6 46 5.500 62',c.nf,1.4)+von('M-11 63.500C-4 65 4 64.500 10.800 62.500',c.na,1.1),
 cipo=c=>ut('M-9 -8C-10.500 -3 -11.500 1 -11 6H29.500C30 1 25 -1 19 -2.500C13.500 -4 9 -7 7.500 -11C2 -8.500 -4 -8 -9 -8Z',c.c)+
  ut('M-11.500 4.500C2 5.500 16 5 29.700 3.500C31 6 29.500 8 25 9H-6C-10 9 -12 7.500 -11.500 4.500Z',c.t)+von('M9 -5L12.500 -7M12 -3.300L15.500 -5.200',c.t,1.3),
 LAB=[K,T2].map(c=>[comb(c),szar(c),cipo(c)]);

/* --- Kar és kézfej --- */
const felkar=c=>ut('M-11 0A11 9 0 0 1 11 0C11.500 16 10 34 9 51A9 9 0 0 1 -9 51C-10 36 -12 18 -11 0Z',c.p)+
  ut('M-11 2C-12 18 -10 36 -9 53C-7 47 -4.500 40 -4.500 30C-5 18 -7 10 -11 2Z',c.pa),
 alkar=c=>ut('M-9 0A9 9 0 0 1 9 0C9.500 12 8 26 7 38H-7C-8 26 -10.500 12 -9 0Z',c.p)+ut('M-9 0C-10.500 12 -8 26 -7 38H-2.500C-3 24 -5.500 10 -9 -2Z',c.pa)+
  ut('M-7.300 33C-2 34.500 3 34.500 7.500 33L7 39.500C2 41 -2 41 -7 39.500Z',c.pa)+von('M4 -4C5 0 5 3 3.500 6',c.pa,1.1),
 csuklo=c=>von('M0 34L0 46',c.b,9.5),
 nyitott=c=>ut('M-5 36C-6.500 42 -7.500 47 -6.500 52C-6 57 -4 62.500 -.500 63C3.500 63.500 6 58 6.300 52C6.600 46 5.500 41 5 36Z',c.b)+
  ut('M-5 36C-6.500 42 -7.500 47 -6.500 52C-6 57 -4 62.500 -.500 63C-3 58 -4 50 -2.500 40Z',c.ba)+von('M.500 54L.800 61M3.500 53.500L3.300 59.500',c.ba,.9),
 huvelyk=c=>ut('M2 39C7 40.500 10.500 45 10.500 50.500C10.500 53.500 7.500 54 6.700 51.500C6 49 4 47.500 1 47Z',c.b)+von('M3 47.200C5 48 6 49.500 6.700 51.500',c.ba,.9),
 okol=c=>ut('M-5 36C-8 39 -9.500 44 -9 50C-8.700 55 -6 57.500 -1 57.500C5 57.500 8.500 55 8.700 49C8.800 43 7 38 5 36Z',c.b)+ut('M-5 36C-8 39 -9.500 44 -9 50C-8.700 55 -6 57.500 -1 57.500C-5 53 -6 45 -3 37Z',c.ba)+
  von('M-4.500 50.500H1.500M-4.500 46H.500M2 55.500C3.500 52 3.500 48 1.500 45',c.ba,1)+ut('M3 38C8 38 11 42 10 47C9.500 51 6 52.500 4.500 50C4 47 4 43 3 38Z',c.b)+von('M4.500 50C4 47 4.500 44 6 42.500',c.ba,.9),
 markol=c=>ut('M-10 -4C-8 -9 -1 -10 5 -8C11 -6 13.500 -1 13 5C13 11 11 15 8 14.500C5 14 5.500 8 4 5C0 3.500 -4 4 -5.500 8C-6.500 11.500 -10 11.500 -10.500 8C-11 4 -11.500 0 -10 -4Z',c.b)+
  von('M4 5C5.500 1 8.500 -1 12 0M-5.500 8C-5.500 5 -7 3 -8.500 2',c.ba,1),
 // kis vizespalack az ököl mögött
 palack=ut('M-21 40.500C-23 40.500 -24 42 -24 44V50C-24 52 -23 53.500 -21 53.500H11C15 53.500 17 51 20 50V44C17 43 15 40.500 11 40.500Z','#8fc0dc')+ut('M-24 49V50C-24 52 -23 53.500 -21 53.500H11C15 53.500 17 51 20 50V49Z','#6ba3c4')+von('M-11.500 43V51M22 45.500V48.500','#1d3678',4),
 KAR=[K,T2,{...K,p:PIROS,pa:PIROSA}].map(c=>({f:felkar(c),a:alkar(c),cs:csuklo(c),ny:nyitott(c),h:huvelyk(c),o:okol(c),m:markol(c)})),
 markolSzembol=ut('M-9 -4C-6 -9 5 -10 9 -4C11 0 11 6 10 11C9.500 14 6 14 5.500 12C5 15 1.500 15 .800 12.500C0 15 -3.500 15 -4 12C-5 14 -8 13.500 -8.500 11C-10 6 -10.500 0 -9 -4Z',BOR)+
  von('M5.500 12L5 4M.800 12.500L.500 3.500M-4 12L-4 4',BORA,1);

/* --- Törzs oldalról (csípő a 0,0; váll a 0,-96) --- */
const torzsOldal=ut('M-9 -106C-17 -101 -21 -88 -20.500 -72C-20 -56 -15 -44 -15.500 -34C-16 -24 -22 -14 -21.300 5C-21 10 -19 12 -15 12.500C-5 14.500 8 14.500 20.500 11C21.500 -4 20 -16 17 -30C16 -40 21 -54 20.500 -66C20 -80 13 -98 7 -106Z',PIROS)+
  ut('M-9 -106C-17 -101 -21 -88 -20.500 -72C-20 -56 -15 -44 -15.500 -34C-16 -24 -22 -14 -21.300 5C-21 10 -19 12 -15 12.500L-10 13.300C-13 -8 -7 -24 -8 -38C-9 -56 -15 -74 -9 -106Z',PIROSA)+
  ut('M3 -107L8.500 -106C13 -99 18 -88 19.700 -77C14 -82 7 -92 3 -107Z',FEHER)+
  von('M0 -107C4 -92 11 -80 17 -75C17.500 -60 12.500 -46 13 -34C14 -20 17 -10 16.500 10',PIROSA,1.6)+
  kor(17.300,-62,1.5,FEHER)+kor(14.800,-44,1.5,FEHER)+kor(16,-24,1.5,FEHER)+kor(18.300,-6,1.5,FEHER)+
  ut('M-21.300 5.500C-8 9.500 8 9.500 20.900 6L20.500 11.500C8 15 -5 15 -15 13C-19 12.300 -21 10 -21.300 5.500Z',PIROSA)+
  ut('M-11 -107C-6 -113 4 -114 10 -111C11.500 -106 13 -101 14.500 -96.500C9 -97.500 4 -101.500 1 -107C-3 -104 -8 -104 -11 -107Z',FEHER)+von('M1 -107C4 -101.500 9 -97.500 14.500 -96.500',FEHERA,1.2);

/* --- Fej oldalról --- */
const fejOldal=ut('M8 -22C16 -19 19.500 -13 19.300 -7C19.200 -4.500 18.800 -3.500 19.600 -1.500C21 1.500 24.300 4 24.800 6.200C25.100 8 23 8.800 20.600 8.800C20.200 10 21.900 11 21.700 12.400C21.500 13.300 20.500 13.600 19.900 13.900C20.800 14.500 21 15.400 20.500 16.400C20 17.300 19 17.500 19 18.600C19.700 20.700 18.900 23.300 16 24.200C10 25.500 2 22 -5 15L-10 -4Z',BOR)+
  ut('M16 24.200C10 25.500 2 22 -5 15L-6 8C0 16 8 21.500 16 24.200Z',BORA)+
  ell(11.500,8.500,4.500,3.200,'#d9604f','.28')+
  von('M12 -3.200C13.500 -5 16 -5 17.600 -3.600',TINTA,1.3)+ell(15.600,-2.200,1.35,1.9,TINTA)+von('M10.500 -8.600C13 -10.800 16 -10.800 18.300 -9.300',HAJA,1.5)+
  von('M16 13.300C17.500 14.300 19 14.300 20.500 13.700',PIROSA,1.7)+von('M14.300 10.500C13.800 12 14 13.500 14.800 14.600',BORA,.9)+von('M21 8.300C20.300 7.800 20.300 7 20.900 6.500',BORA,.9)+
  ut('M-1 1C2 0 4 2 3.500 5C3 8 1.500 10.500 -.500 10.500C-3 10 -3 3 -1 1Z',BOR)+von('M0 3C1.800 3 1.800 5.500 .500 7',BORA,.9)+kor(.300,12.300,1.7,FEHER)+
  ut('M17.500 -15.500C16 -24 7 -31 -5 -31C-19 -31 -28 -21 -28 -7C-28 3 -27 10 -21 16C-17 19.500 -11 20 -8 17C-5 13 -5 6 -2.500 2C1 -3 4 -3 6 -7C8 -11 12 -13 17.500 -15.500Z',HAJ)+
  ut('M-28 -7C-28 3 -27 10 -21 16C-17 19.500 -11 20 -8 17C-14 15 -19 8 -20 0C-21 -8 -19 -16 -14 -23C-22 -21 -28 -15 -28 -7Z',HAJA)+
  von('M14 -18C6 -20 -3 -17 -8 -9C-11 -4 -11 4 -14 10M7 -26C-3 -27 -12 -20 -14 -11',HAJF,1.8)+von('M11 -14.500C4 -14 -1 -10 -3 -5C-5 0 -7 6 -9 12',HAJA,1.3);

const arny=(x,y,m=22)=>{const h=kozt((348-y)/60,0,1);return h<1?ell(x+8,350.500,m*(1-h*.5),3.200*(1-h*.4),PADLOA):''};

function oldalrol(p){
  const h=p.csipo,d=p.dol*R,v=[h[0]+96*Math.sin(d),h[1]-96*Math.cos(d)],f=[v[0]+38*Math.sin(d/2)+3,v[1]-40*Math.cos(d/2)],
    fog=p.szek[0]>150,l=[0,1].map(i=>vegtag(h,p.lab[i],78,78,-1));
  const lab=i=>{const[k,b]=l[i];return cs(k,szog(k,b),LAB[i][1])+cs(b,p.fej[i],LAB[i][2])+cs(h,szog(h,k),LAB[i][0])};
  // oldalcserekor a két kéz pár pontnyi eltérése ne ugorjon: a közeli kéz mindig a hátsó
  let ka=p.kar;const[A0,B0]=[ka[0].t,ka[1].t];
  if(A0&&B0){const e=[0,1].map(i=>A0[i]-B0[i]),s=kozt((Math.hypot(...e)-4.100)/5,0,1);
    ka=[-1,1].map(j=>({t:[0,1].map(i=>(A0[i]+B0[i])/2-j*(e[i]/2*s-(i?0:2)*(1-s)))}))}
  const kar=i=>{const o=[v[0],v[1]+8],[k,z]=vegtag(o,ka[i],51,48,1),a=szog(k,z),q=KAR[i];
    // a kézfej: támlán markol, bokszolásnál ököl, máskor nyitott és kissé hátrahajlik a csuklóban
    const kez=fog?q.cs:p.kar[i].a?(p.pal?palack:'')+q.o:`<g transform="rotate(${n(-kozt(a*.45,0,22))} 0 38)"><g transform="translate(-2.500 0)">${q.h}</g>${q.ny}</g>`;
    return cs(k,a,kez+q.a)+cs(o,szog(o,k),q.f)+(fog?cs(z,0,q.m):'')};
  const nyak=`M${n(f[0]-12)} ${n(f[1]+6)}L${n(v[0]-9)} ${n(v[1]-4)}L${n(v[0]+9)} ${n(v[1]-2)}C${n(v[0]+7)} ${n(v[1]-10)} ${n(f[0]+4)} ${n(f[1]+26)} ${n(f[0]+8)} ${n(f[1]+18)}Z`;
  return szoba+(p.szek[2]?cs([p.szek[0],0],0,szekOldal,p.szek[1]):'')+arny(...l[1][1])+arny(...l[0][1])+
    kar(1)+lab(1)+ut(nyak,BORA)+lab(0)+cs(h,-p.dol,torzsOldal)+cs(f,-p.dol*.4,fejOldal)+kar(0)+(p.csatt?csattan(p.csatt,ka[0].t[0]+6,ka[0].t[1]-8):'');
}

/* --- Szemből --- */
const labNyers=[-1,1].map(j=>
    ut('M22 328H32L33 342H21Z',BOR)+ut('M20 338C22 335 32 335 34 338C37 343 39 347 38 351C37 354 17 354 16 351C15.500 347 17.500 343 20 338Z',K.c)+ut('M15.700 349C22 351 32 351 38.300 349C39 353 37 355 33 355H21C17 355 15 353 15.700 349Z',FEHER)+von('M23.500 341H30.500M23 344.500H31',FEHER,1.2)+
    ut('M1 258C8 252 28 252 34 262C40 270 44 278 43 289C42 304 38.500 316 37.500 329C32 331.500 22 331.500 16.500 329C16 314 12 304 10.500 291C8 282 2 278 1 268Z',K.n)+
    ut(j>0?'M10.500 290C12 304 16 314 16.500 329C19 330.200 21 330.700 23 331C22 316 16 304 15.500 292C15 282 8 272 2 268C3 278 9 282 10.500 290Z':'M43 289C42 304 38.500 316 37.500 329C35 330.200 33 330.700 31 331C32 316 37 304 37.500 292C38 282 36 272 31 262C40 268 44 278 43 289Z',K.na)+
    von('M17 283C22 278 32 278 37 284',K.nf,1.4)+von('M27 296C27.500 306 27.300 316 27 326',K.nf,1.3)+von('M16.800 325C22 327 32 327 37.700 325',K.na,1.1)),
  labUlve=labNyers.map((t,i)=>cs([180,0],0,t,i?1:-1)).join(''),
  // lépés ülve: [oldalra, fel]; a cipő mereven mozdul, a térd kisebb utat tesz meg
  labMinta=labNyers.map(t=>minta(t.replace(/(-?[\d.]+) (-?[\d.]+)H(-?[\d.]+)/g,'$1 $2L$3 $2'))),
  // harmadik szám, ha van: térdemelés, ilyenkor az egész lábszár felemelkedik
  labLep=l=>l.map(([ki,fel,terd=0],i)=>cs([180,0],0,hajlit(labMinta[i],(a,b)=>{const q=Math.pow(kozt((b-256)/72,0,1),.7);return[a+ki*q,b-fel*q-terd]}),i?1:-1)).join('');
// tapsnál sugarak a két tenyér körül
const csattan=(e,x,y)=>e>.75?`<g opacity="${n(kozt((e-.75)*5,0,1))}">`+von([-150,-122,-58,-30,0,180].map(q=>`M${n(x+27*Math.cos(q*R))} ${n(y+27*Math.sin(q*R))}L${n(x+39*Math.cos(q*R))} ${n(y+39*Math.sin(q*R))}`).join(''),'#ffd97a',4)+'</g>':'';
const labAllva=[-1,1].map(j=>
    ut('M-5 138H5L6 154H-6Z',BOR)+ut('M-7 149C-5 146 5 146 7 149C10 154 12 158 11.500 162C10 165 -10 165 -11.500 162C-12 158 -10 154 -7 149Z',K.c)+ut('M-11.700 160C-5 162 5 162 11.700 160C12.500 163.500 11 165.500 7 165.500H-7C-11 165.500 -12.500 163.500 -11.700 160Z',FEHER)+von('M-3.500 152H3.500M-4 155.500H4',FEHER,1.2)+
    ut('M-16 -6C-10 -14 12 -14 15 0C17 26 13 52 12.500 78C13.500 98 11.500 120 11 141C5 143.500 -5 143.500 -11 141C-11.500 120 -13.500 98 -13 78C-14 52 -17 26 -16 -6Z',K.n)+
    ut('M-16 -6C-17 26 -14 52 -13 78C-13.500 98 -11.500 120 -11 141C-8.500 142 -6.500 142.500 -4.500 142.700C-5 120 -8 98 -7.500 78C-7 50 -10 20 -9 -4Z'.replace(/(-?[\d.]+) (-?[\d.]+)/g,(m,x,y)=>j*x+' '+y),K.na)+
    von('M2 20C2.500 60 1.500 100 .500 134',K.nf,1.3)+von('M-11 137C-5 139 5 139 11 137',K.na,1.1)+von('M-6 80C-3 82 3 82 7 79',K.na,1.1));
const M=o=>Object.fromEntries(Object.entries(o).map(([k,d])=>[k,minta(d)]));
const torzs=M({
  t:'M-9 -113C-14 -108.500 -26 -107.500 -34 -103.500C-37 -101 -37 -99 -37 -96C-37 -88 -34.500 -80 -32 -70C-30 -58 -26 -48 -26 -38C-26 -24 -33 -14 -32 12C-14 17 14 17 32 12C33 -14 26 -24 26 -38C26 -48 30 -58 32 -70C34 -80 37 -90 37 -96C37 -99 37 -101 34 -103.500C26 -107.500 14 -108.500 9 -113Z',
  a:'M-36 -100C-37 -90 -34 -80 -32 -70C-30 -58 -26 -48 -26 -38C-26 -24 -33 -14 -32 12C-28 13.200 -24 14 -20 14.600C-22 -8 -15 -22 -16 -38C-17 -56 -25 -70 -25 -88Z',
  s:'M-32.200 7C-14 12 14 12 32.200 7L32 12.500C14 17.500 -14 17.500 -32 12.500Z',
  i:'M-11 -114C-10 -92 -5 -78 0 -68C5 -78 10 -92 11 -114Z',
  b:'M-9 -115C-6 -103 -2 -96 0 -92C2 -96 6 -103 9 -115Z',
  g:'M-9 -113C-14 -108 -15 -102 -13 -96C-8 -96 -3 -94 0 -91C-3 -98 -6 -106 -9 -113ZM9 -113C14 -108 15 -102 13 -96C8 -96 3 -94 0 -91C3 -98 6 -106 9 -113Z',
  e:'M-12 -108C-11 -92 -6 -78 0 -67C6 -78 11 -92 12 -108M-1.500 -66C-1 -40 -2 -14 -1.500 14',
  z:'M-24 -10C-20 -9 -15 -9 -11 -10M24 -10C20 -9 15 -9 11 -10'});
const fejs=M({
  h:'M0 -31C17 -32 28 -20 27 -3C27 9 26 17 18 20C8 23 -8 23 -18 20C-26 17 -27 9 -27 -3C-28 -20 -17 -32 0 -31Z',
  a:'M-19.500 -8C-20 3 -18 11 -12 17C-7 21.500 -4 23 0 23C4 23 7 21.500 12 17C18 11 20 3 19.500 -8C18 -24 -18 -24 -19.500 -8Z',
  f:'M8 -30C-6 -36 -25 -26 -27 -6C-28 4 -27 13 -21 18C-17 16 -17.500 8 -18 2C-18 -5 -14 -8 -8 -11C0 -14 6 -18 8 -23C10 -15 16 -11 17.500 -4C18.500 3 17 12 21 18C27 13 28 4 27 -6C26 -20 18 -30 8 -30Z',
  l:'M5 -26C-6 -26 -19 -18 -22.500 -3C-23.500 3 -23 8 -22 12',
  m:'M12 -25C19 -20 23 -12 23 -2',
  d:'M3 -18.500C-3 -14 -12 -13 -17 -7',
  c:'M11.500 -16.500C14 -13 19 -9 20 -1'});

function szembol(p){
  const all=p.all,hy=all?188:262,sy=hy-96,x=180,dx=96*Math.sin(p.dol*R),dy=96*(1-Math.cos(p.dol*R)),ly=p.dol*.5,
    v=j=>[x+dx+j*33,sy+dy-p.vall+j*ly],f=[x+dx*1.38,sy-43+dy];
  // a törzs pontjai a dőléssel és a vállal együtt mozognak
  const w=(a,b)=>{const q=Math.max(0,-b/96),u=kozt((-b-45)/51,0,1);return[x+a+dx*Math.pow(q,1.3),hy+b+dy*q+a/33*ly*q-p.vall*u*u*(3-2*u)*Math.min(1,Math.abs(a)/28)]};
  const t=(k,c)=>ut(hajlit(torzs[k],w),c),gomb=(a,b)=>kor(...w(a,b),1.7,FEHER);
  const kar=(i,j)=>{const o=v(j),[a,b]=p.kar[i],k=[o[0]+j*51*Math.sin(a*R),o[1]+51*Math.cos(a*R)],z=[k[0]+j*48*Math.sin(b*R),k[1]+48*Math.cos(b*R)],q=KAR[2],fog=all&&i===1,
      s=b<-90?1:n(kozt((b-35)/25,-1,1)); // a hüvelykujj leengedett karnál befelé, emeltnél felfelé néz
    const al=cs(k,b,(fog?q.cs:q.ny+`<g transform="scale(${s} 1)">${q.h}</g>`)+q.a,j),fe=cs(o,a,q.f,j);return(b<-90?fe+al:al+fe)+(fog?cs(z,0,markolSzembol):'')};
  const lab=all?ut(`M${x-31} ${hy-8}H${x+31}L${x+28} ${hy+14}Q${x} ${hy+24} ${x-28} ${hy+14}Z`,K.na)+[0,1].map(i=>{const j=i?1:-1;return cs([x+j*17,hy],p.lab[i],labAllva[i],j)}).join(''):p.lab?labLep(p.lab):labUlve,
    elol=!all&&p.lab&&p.lab[0].length>2; // emelt térdnél a láb a pulóver előtt van
  // fej: az arc pontjai gömbön fordulnak, a haj külső széle alig mozdul
  const s=p.fordul,g=(a,r=21)=>r*Math.sin(Math.asin(kozt(a/r,-1,1))+s*40*R),
    hj=(a,b)=>{const m=kozt((b+29)/9,0,1),k=a-2.500*s;return[Math.abs(a)<21?k+(g(a)+(a*s>0?4*s:0)-k)*m:k,b]},ar=(a,b)=>[a*(1-.06*Math.abs(s))+s*(2+(b+8)*.12),b], kj=(a,b)=>[a-2.500*s,b],
    szem=j=>{const q=g(j*8.300),m=Math.abs(g(j*8.300+3.600)-g(j*8.300-3.600))/2;return von(`M${n(q-m)} -1.300Q${n(q)} -5.300 ${n(q+m)} -1.300`,TINTA,1.3)+ell(q,-1.500,1.6*(.5+m/7.200),2,TINTA)+
      von(`M${n(g(j*4.800))} -8.500Q${n(g(j*9))} -11.500 ${n(g(j*13))} -7.800`,HAJA,1.5)+ell(g(j*12),8,4.200*(.4+m/6),3.200,'#d9604f','.26')};
  const orr=g(0,25),ob=g(0,20),sz=[g(-5.500),g(0,22),g(5.500)];
  const fej=ut(hajlit(fejs.a,ar),BOR)+szem(-1)+szem(1)+
    von(`M${n(ob-1.200)} -1C${n(ob-1.500)} 3 ${n(orr-3)} 4 ${n(orr-2.600)} 6.300Q${n(orr)} 8.300 ${n(orr+2.400)} 6.300`,BORA,1.2)+
    ut(`M${n(sz[0])} 11.800Q${n(sz[1])} 13 ${n(sz[2])} 11.800Q${n(sz[1])} 18 ${n(sz[0])} 11.800Z`,PIROS)+
    von(`M${n(g(-8.500))} 9Q${n(g(-9.500))} 11 ${n(g(-8.500))} 13M${n(g(8.500))} 9Q${n(g(9.500))} 11 ${n(g(8.500))} 13`,BORA,.9)+
    ut(hajlit(fejs.f,hj),HAJ)+[['d',hj,HAJA,1.3,-1],['l',kj,HAJF,1.8,-1],['c',hj,HAJA,1.3,1],['m',kj,HAJF,1.8,1]].map(([k,fn,c,v,j])=>von(hajlit(fejs[k],fn),c,v,Math.max(0,1-Math.max(0,s*j)*2).toFixed(2))).join('');
  const ny=[x+dx,sy+dy];
  return szoba+(all?szekMellett+[0,1].map(i=>{const j=i?1:-1;return arny(x+j*17-8+j*152*Math.sin(p.lab[i]*R),hy+152*Math.cos(p.lab[i]*R)+8)}).join(''):szekUlo+ell(x,353,52,4,PADLOA))+(elol?'':lab)+
    cs(f,-p.dol*.6,ut(hajlit(fejs.h,hj),HAJA))+
    ut(`M${n(f[0]-8)} ${n(f[1]+12)}L${n(ny[0]-10)} ${n(ny[1]-8)}L${n(ny[0]+10)} ${n(ny[1]-8)}L${n(f[0]+8)} ${n(f[1]+12)}Z`,BORA)+
    t('t',PIROS)+t('a',PIROSA)+t('i',FEHER)+t('b',BOR)+t('g',FEHER)+von(hajlit(torzs.g,w),FEHERA,.9)+von(hajlit(torzs.e,w),PIROSA,2)+von(hajlit(torzs.z,w),PIROSA,1.5)+t('s',PIROSA)+
    gomb(2,-58)+gomb(2,-40)+gomb(2,-22)+gomb(2,-4)+(elol?lab:'')+
    cs(f,-p.dol*.6,fej)+kar(0,-1)+kar(1,1)+
    csattan(p.csatt,x,sy+18);
}

/* --- Fekve, oldalról (fej balra, a váll a párna mellett az ágyon marad) --- */
const AGY=274,
  agy=ell(180,351,172,5,PADLOA)+ut('M10 300H20V350H12ZM340 300H350L348 350H340Z',FA)+ut('M12 300H15L15 350H12ZM340 300H343V350H340Z',FAA)+
    ut('M4 238C4 235 12 235 12 238V318H4Z',FA)+ut('M9.500 236.500C11 236.500 12 237 12 238V318H9.500Z',FAF)+ut('M6 300H354V315H6Z',FA)+ut('M6 300H354V303.500H6Z',FAA)+ut('M6 313H354V315H6Z',FAF)+
    ut('M16 274H346C352 274 354 277 354 281V295C354 299 352 301 348 301H14C11 301 10 299 10 296V280C10 276 12 274 16 274Z',FEHER)+
    ut('M10 293C120 296 250 296 354 293V295C354 299 352 301 348 301H14C11 301 10 299 10 296Z',FEHERA)+von('M11 286H353.500',K.n,2.2)+von('M11 290H353.500',PIROS,1.1),
  parna=ut('M13 262C13 255 22 253 34 255C50 257 64 256 71 260C77 264 76 273 70 274.500H20C14 274.500 13 268 13 262Z',FEHER)+
    ut('M13.200 266C30 271 60 271 75.500 267C75 271 73 274 70 274.500H20C15 274.500 13.300 270 13.200 266Z',FEHERA)+von('M18 259C20 261 21 263 21 266M69 262C67 264 66 266 66 268',FEHERA,1.1),
  torzsMinta=minta(torzsOldal),TALP=[[-11.5,7.5],[-9,9],[25,9],[30,5],[-9.5,-7]];
// váll: a váll helye; hid: a törzs emelkedése fokban; derek: 0 természetes ív, 1 lent, negatív ívben; has: a has emelkedése
// lab: a boka [x, magasság az ágy fölött]; rov: ennyire látszik rövidülve a felkar
function fekve(p){
  const e=p.hid*R,v=[p.vall,AGY-20.5],irany=(a,b)=>[v[0]+(b+96)*Math.cos(e)+a*-Math.sin(e),v[1]-(b+96)*Math.sin(e)-a*Math.cos(e)],h=irany(0,0),
    l=[0,1].map(i=>{const a=p.fej[i]*R,le=Math.max(...TALP.map(([x,y])=>y*Math.cos(a)-x*Math.sin(a)));return vegtag(h,{t:[p.lab[i].t[0],AGY-le-p.lab[i].t[1]]},78,78,-1)});
  const lab=i=>{const[k,b]=l[i];return cs(k,szog(k,b),LAB[i][1])+cs(b,p.fej[i],LAB[i][2])+cs(h,szog(h,k),LAB[i][0])};
  const kar=i=>{const o=irany(0,-88),[a,b]=p.kar[i].a,q=KAR[i],k=[o[0]+51*p.rov*Math.sin(a*R),o[1]+51*p.rov*Math.cos(a*R)];
    return cs(k,b,`<g transform="rotate(${n(p.csuklo)} 0 38)">${q.h+q.ny}</g>`+q.a)+cs(o,a,p.rov<1?`<g transform="scale(1 ${n(p.rov*10)/10})">${q.f}</g>`:q.f)};
  const f=[v[0]-39,AGY-39],haj=(b,k,m)=>Math.exp(-Math.pow((b-k)/m,2)),
    torzs=hajlit(torzsMinta,(a,b)=>[a+(a<-6?-6.300*p.derek*haj(b,-36,17):a>9?10*p.has*haj(b,-36,24):0),b]),
    nyak=`M${n(f[0]+6)} ${n(f[1]+13)}L${n(v[0]-2)} ${n(v[1]+10)}L${n(v[0]+4)} ${n(v[1]-9)}C${n(v[0]-6)} ${n(v[1]-9)} ${n(f[0]+24)} ${n(f[1]-2)} ${n(f[0]+18)} ${n(f[1]-9)}Z`;
  return szoba+agy+parna+ell(p.vall+70,AGY+2,96,2.4,FEHERA)+kar(1)+lab(1)+ut(nyak,BORA)+lab(0)+cs(h,90+p.hid,torzs)+cs(f,80,fejOldal)+kar(0);
}
return{oldalrol,szembol,fekve}
})();
