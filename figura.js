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
const vonal=(p,w,c)=>`<polyline points="${p.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const kor=(p,r,c)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="${c}"/>`;
const BOR='#f0c3a0',BOR2='#dba883',HAJ='#c9ccd6',FELSO='#c4212f',FELSO2='#98141f',NAD='#2c4a9a',NAD2='#1d3678',CIPO='#14213f',FA='#a8703f',FA2='#8a5730';
const padlo='<rect x="-600" y="350" width="1600" height="600" fill="#c8d3ef"/>';
const szekOldal=(x,d)=>vonal([[x,168],[x,348]],9,FA)+vonal([[x,278+8],[x+d*76,278+8]],12,FA)+vonal([[x+d*72,290],[x+d*72,348]],9,FA2)+vonal([[x,200],[x,235]],14,FA2);
const cipoOldal=(p,f)=>`<path transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${(-f).toFixed(1)})" d="M-11 -7H8Q28 -4 30 9H-11Z" fill="${CIPO}"/>`;

function oldalrol(p){
  const h=p.csipo,v=[h[0]+96*Math.sin(p.dol*R),h[1]-96*Math.cos(p.dol*R)],
    f=[v[0]+38*Math.sin(p.dol*.5*R)+3,v[1]-38*Math.cos(p.dol*.5*R)];
  const lab=(i,c)=>{const[k,b]=vegtag(h,p.lab[i],78,78,-1);return vonal([h,k],30,c)+vonal([k,b],23,c)+cipoOldal(b,p.fej[i])};
  const kar=(i,c,b)=>{const o=[v[0],v[1]+8],[k,z]=vegtag(o,p.kar[i],51,48,1);return vonal([o,k,z],18,c)+kor(z,10,b)};
  const szek=p.szek;
  return padlo+(szek[2]?szekOldal(szek[0],szek[1]):'')+lab(1,NAD2)+kar(1,FELSO2,BOR2)+
    vonal([h,[v[0],v[1]+8]],42,FELSO)+vonal([[v[0],v[1]],f],15,BOR2)+lab(0,NAD)+
    `<g transform="translate(${f[0].toFixed(1)} ${f[1].toFixed(1)}) rotate(${(p.dol*.4).toFixed(1)})">${kor([-24,-10],12,HAJ)+kor([-3,-3],26,HAJ)+kor([4,3],21,BOR)}<path d="M23 0l7 7-8 3z" fill="${BOR}"/><path d="M-10 -20Q12 -30 24 -8Q8 -12 -4 2Z" fill="${HAJ}"/>${kor([15,0],2.4,CIPO)}<path d="M12 13q5 4 9 1" stroke="${FELSO2}" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`+
    kar(0,'#d93a48',BOR);
}
function szembol(p){
  const all=p.all,hy=all?188:262,sy=hy-96+0,x=180;
  const dx=96*Math.sin(p.dol*R),dy=96*(1-Math.cos(p.dol*R)),ly=p.dol*.5,
    v=j=>[x+dx+j*33,sy+dy-p.vall+j*ly],f=[x+dx*1.38,sy-40+dy];
  const kar=(i,j)=>{const o=v(j),a=p.kar[i].map(q=>q*R),k=[o[0]+j*51*Math.sin(a[0]),o[1]+51*Math.cos(a[0])],z=[k[0]+j*48*Math.sin(a[1]),k[1]+48*Math.cos(a[1])];return vonal([o,k,z],18,'#d93a48')+kor(z,10,BOR)};
  const lab=(i,j)=>{const c=[x+j*17,hy];if(!all){const k=[x+j*27,288],b=[x+j*27,336];return vonal([c,k],31,NAD)+vonal([k,b],24,NAD2)+`<ellipse cx="${b[0]}" cy="343" rx="15" ry="9" fill="${CIPO}"/>`}
    const a=p.lab[i]*R,b=[c[0]+j*152*Math.sin(a),c[1]+152*Math.cos(a)];return vonal([c,b],26,NAD)+`<ellipse cx="${b[0].toFixed(1)}" cy="${(b[1]+4).toFixed(1)}" rx="15" ry="9" fill="${CIPO}"/>`};
  const szek=all?vonal([[262,170],[262,348]],9,FA)+vonal([[326,170],[326,348]],9,FA)+vonal([[262,174],[326,174]],13,FA)+vonal([[262,215],[326,215]],11,FA2)+vonal([[262,284],[326,284]],12,FA)
    :vonal([[132,190],[132,348]],9,FA2)+vonal([[228,190],[228,348]],9,FA2)+vonal([[132,196],[228,196]],14,FA)+vonal([[126,284],[234,284]],14,FA);
  const t=p.fordul*9;
  return padlo+szek+lab(0,-1)+lab(1,1)+vonal([[x+dx*.95,sy+dy+4],[f[0],f[1]+8]],16,BOR2)+
    `<path d="M${v(-1)} L${v(1)} L${x+19} ${hy} L${x-19} ${hy}Z" fill="${FELSO}" stroke="${FELSO}" stroke-width="20" stroke-linejoin="round"/>`+kar(0,-1)+kar(1,1)+
    `<g transform="translate(${f[0].toFixed(1)} ${f[1].toFixed(1)}) rotate(${(p.dol*.6).toFixed(1)})">${kor([-t*.8,-28],12,HAJ)+kor([-t*.3,-4],27,HAJ)+kor([t*.35,3],21,BOR)}<path d="M-21 -2Q-16 -26 4 -24Q22 -22 22 0Q12 -14 ${t*.6} -13Q-12 -13 -21 -2Z" fill="${HAJ}"/>${kor([t-8,2],2.5,CIPO)+kor([t+8,2],2.5,CIPO)}<path d="M${t-6} 12q6 5 12 0" stroke="${FELSO2}" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M${t*1.25} 4v4" stroke="${BOR2}" stroke-width="3" stroke-linecap="round"/></g>`;
}

