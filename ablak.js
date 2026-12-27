/* ---------- Muskátlis ablak ---------- */
const kerek=v=>+v.toFixed(1);
// muskátlilevél: kerek, csipkés szélű, a tövénél bevágott, sötétebb gyűrűvel; (0,0) a levélnyél vége
function level(x,y,r,szog,szin,er){
  const N=9,pt=i=>{const a=(-148+296*i/N)*Math.PI/180;return kerek(r*Math.sin(a))+' '+kerek(-r*.3-r*.92*Math.cos(a))},b=kerek(r*.24);
  let d='M0 0L'+pt(0);for(let i=1;i<=N;i++)d+=`A${b} ${b} 0 0 1 ${pt(i)}`;
  const e=[-100,-52,0,52,100].map(q=>{const a=q*Math.PI/180;return`M0 ${kerek(-r*.1)}L${kerek(r*.74*Math.sin(a))} ${kerek(-r*.28-r*.72*Math.cos(a))}`}).join('');
  return`<g transform="translate(${x} ${y}) rotate(${szog})"><path d="${d}Z" fill="${szin}" stroke="#234c2d" stroke-width=".9" stroke-linejoin="round"/><circle cy="${kerek(-r*.3)}" r="${kerek(r*.55)}" fill="none" stroke="#234c2d" stroke-width="${kerek(r*.17)}" opacity=".38"/><path d="${e}" fill="none" stroke="${er}" stroke-width="1" stroke-linecap="round"/></g>`;
}
// szirmos kis virágok három árnyalatban; p az azonosítók előtagja
const szirmok=p=>['#8f1722','#b8202e','#d03c47'].map((c,i)=>`<g id="${p}v${i}">`+[0,72,144,216,288].map(a=>`<path d="M0 0C-3.4-2.4-4.6-7.6-1.7-8.9Q0-9.5 1.7-8.9C4.6-7.6 3.4-2.4 0 0Z" fill="${c}" stroke="#6f0f19" stroke-width=".5" transform="rotate(${a})"/>`).join('')+'<circle r="1.3" fill="#f6d9cf"/></g>').join('');
function viragzat(p,x,y,r){
  const n=17;let s=`<ellipse cx="${x}" cy="${y}" rx="${kerek(r*.76)}" ry="${kerek(r*.67)}" fill="#7d121d"/>`;
  for(let i=n-1;i>=0;i--){const q=r*.84*Math.sqrt(i/n),a=i*2.39996+x,u=q*Math.cos(a),v=q*Math.sin(a)*.88,f=(u*.45+v)/r;
    s+=`<use href="#${p}v${f+i%3*.22-.22>.3?0:f+i%3*.22-.22>-.25?1:2}" transform="translate(${kerek(x+u)} ${kerek(y+v)}) rotate(${i*47%72}) scale(${(r/29).toFixed(2)})"/>`}
  return s;
}
// lecsüngő bimbók
const bimbok=(x,y,k)=>[[-8,8],[8,7],[-4,12],[4,13]].map(([a,b])=>`<path d="M${x} ${y}Q${x+a*k} ${y-5*k} ${x+a*k} ${y+(b-4)*k}" fill="none" stroke="#5b9560" stroke-width="1.5"/><ellipse cx="${x+a*k}" cy="${y+b*k}" rx="${2.6*k}" ry="${4.6*k}" fill="#5b9560"/><path d="M${x+(a-2.3)*k} ${y+(b+2)*k}q${2.3*k} ${5.5*k} ${4.6*k} 0z" fill="#d03c47"/>`).join('');
function lada(id){
  const h=hetNapjai(),N=['H','K','Sze','Cs','P','Szo','V'],ma=(new Date().getDay()+6)%7,n=h.filter(Boolean).length;
  const X=i=>45+i*50,M=[88,70,92,66,90,72,86],Z=['#2f6239','#3f7a4a','#4f8a56'];
  let s=`<defs>${szirmok(id)}</defs>`;
  // üveg, kékfestő vitrázsfüggöny redőkkel, karnis, ablakkeret; a mező mintáját a CSS adja (--vaszon)
  const T=[[13,102],[125,140],[275,102]];
  T.forEach(([x,w])=>{const m=Math.round(w/17),q=w/m;let d=`M${x} 12V37`;for(let i=0;i<m;i++)d+=`q${kerek(q/2)} 7 ${kerek(q)} 0`;
    s+=`<path d="${d}V12Z" fill="#d5dfe6"/>`;
    for(let i=0;i<=m;i++){const u=kerek(x+i*q);if(i&&i<m)s+=`<path d="M${u} 37l4 180h-8z" fill="#0c1c48" opacity=".34"/>`;s+=`<circle cx="${u}" cy="33.5" r="3.4" fill="none" stroke="#8a6a2f" stroke-width="1.5"/>`}
    s+=`<path d="M${x} 31H${x+w}" stroke="#8a6a2f" stroke-width="2.6"/>`});
  s+='<path d="M0 0H390V13H0ZM0 13H13V282H0ZM377 13H390V282H377ZM115 13H125V240H115ZM265 13H275V240H265ZM8 212H382V282H8Z" fill="#fff"/><path d="M13 240V13H115V240M125 240V13H265V240M275 240V13H377V240" fill="none" stroke="#8d7f66" stroke-width="1.2"/><path d="M0 .8H390M5 214V6H385V214" fill="none" stroke="#8d7f66" stroke-width="1.2"/>';
  // hátsó levelek
  h.forEach((v,i)=>{const x=X(i),e=i*37%11-5;s+=level(x-11,192+e,19,-30+e*2,Z[0],'#4d8054')+level(x+10,188-e,18,28+e*3,Z[0],'#4d8054')});
  // szárak, virágok, bimbók
  h.forEach((v,i)=>{const x=X(i),y=M[i],d=i%2?4:-4;
    if(v)s+=`<g class="virag${i===ma?' mai':''}"><path d="M${x+d} 205Q${x-d} 150 ${x} ${y+12}" fill="none" stroke="#5b9560" stroke-width="3.6" stroke-linecap="round"/>${viragzat(id,x,y,25)}</g>`;
    else{const t=i===ma?118:140+i%3*5,k=i===ma?1.35:1;s+=`<path d="M${x+d} 205Q${x-d} 170 ${x} ${t}" fill="none" stroke="#5b9560" stroke-width="3" stroke-linecap="round"/>`+bimbok(x,t,k)}});
  // elülső levelek
  h.forEach((v,i)=>{const x=X(i),e=i%2?1:-1,f=i*29%9-4;s+=level(x+e*6,198+f,17+f/2,e*22,Z[1],'#86b184')+level(x-e*8,213,17-f/3,-e*(46+f*3),Z[2],'#9cc298');if(i%3!==1)s+=level(x+e*9,216+f/2,14,e*(70+f*4),Z[1],'#86b184')});
  // párkány és agyagcserepek; a mai nap cserepe kék mázas
  s+='<path d="M0 268H390V282H0Z" fill="#fbf8f2"/><path d="M0 268H390M0 280.6H390" stroke="#8d7f66" stroke-width="1.2"/>';
  h.forEach((v,i)=>{const x=X(i),m=i===ma,[f,a,p,k]=m?['#1d3678','#12235a','#2c4a9a','#0c1c48']:['#ad5a34','#8c4323','#c0693f','#6f341b'];
    s+=`<path d="M${x-20} 222H${x+20}L${x+16} 269H${x-16}Z" fill="${f}"/><path d="M${x-20} 222H${x-11}L${x-9} 269H${x-16}Z" fill="${a}"/><path d="M${x-20} 222H${x+20}L${x+19.5} 227H${x-19.5}Z" fill="${a}"/><path d="M${x-23} 212H${x+23}V223H${x-23}Z" fill="${p}"/><path d="M${x-23} 212H${x-13}V223H${x-23}Z" fill="${f}"/><path d="M${x-23} 212H${x+23}V223H${x+20}L${x+16} 269H${x-16}L${x-20} 223H${x-23}Z" fill="none" stroke="${k}" stroke-width="1"/>`;
    s+=`<text x="${x}" y="252" text-anchor="middle" font-size="${N[i].length>2?19:22}" font-weight="700" fill="#fff">${N[i]}</text>`});
  $(id).innerHTML=s;$(id).setAttribute('aria-label',`Ezen a héten ${n} napon tornáztál`);return n;
}
