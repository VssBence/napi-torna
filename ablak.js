/* ---------- Virágok: a közös készlet az ablakhoz és a Virágoskerthez ---------- */
const Viragok=(()=>{
  const S='#234c2d',V='#86b184',Z=['#2f6239','#3f7a4a','#4f8a56'],E=['#4b7560','#5f8c74','#78a189'];
  const k=v=>+v.toFixed(1),so=(n,f)=>[...Array(n)].map((_,i)=>f(i)).join('');
  const ut=(d,f,s,w=.6,m='')=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`:''}${m&&` transform="${m}"`}/>`;
  const kor=(x,y,r,f,s)=>`<circle cx="${k(x)}" cy="${k(y)}" r="${r}" fill="${f}"${s?` stroke="${s}" stroke-width=".7"`:''}/>`;
  const el=(x,y,a,b,f,s)=>`<ellipse cx="${k(x)}" cy="${k(y)}" rx="${k(a)}" ry="${k(b)}" fill="${f}" stroke="${s}" stroke-width=".5"/>`;
  const tol=(x,y,s,q=0,m=1)=>`<g transform="translate(${k(x)} ${k(y)}) rotate(${q}) scale(${m})">${s}</g>`;
  // n szirom körben; d a felfelé álló szirom
  const korben=(n,d,f,s,e=0,w=.6)=>so(n,i=>ut(d,f,s,w,`rotate(${k(e+i*360/n)})`));
  const pottyok=(n,r,m,f)=>so(n,i=>kor(r*Math.sin(i*2*Math.PI/n),-r*Math.cos(i*2*Math.PI/n),m,f));
  // kis virág egyetlen vonallal: n szirom, r sugár
  const kicsi=(x,y,n,r,q,c,s,w=.4)=>{const l=r*1.75,b=.72,p=a=>k(x+l*Math.sin(a))+' '+k(y-l*Math.cos(a)),o=k(x)+' '+k(y);
    return ut(`M${o}`+so(n,i=>{const a=q+i*2*Math.PI/n;return`C${p(a-b)} ${p(a+b)} ${o}`}),c,s,w)};
  // gömbölyű virágzat sok kis virágból
  const gomb=(n,r,m,sz,c,s,h,kp)=>el(0,0,r*.8,r*.7,h,h)+so(n,j=>{const i=n-1-j,q=r*.86*Math.sqrt(i/n),a=i*2.39996+1,u=q*Math.cos(a),v=q*Math.sin(a)*.88,f=(u*.45+v)/r+i%3*.22-.22;
    return kicsi(u,v,sz,m,i*.8,c[f>.3?0:f>-.25?1:2],s)+kor(u,v,m*.18,kp)});

  /* Levelek; (0,0) a levél töve */
  // muskátlilevél: kerek, csipkés szélű, a tövénél bevágott, sötétebb gyűrűvel
  function level(x,y,r,szog,szin,er){
    const N=9,pt=i=>{const a=(-148+296*i/N)*Math.PI/180;return k(r*Math.sin(a))+' '+k(-r*.3-r*.92*Math.cos(a))},b=k(r*.24);
    let d='M0 0L'+pt(0);for(let i=1;i<=N;i++)d+=`A${b} ${b} 0 0 1 ${pt(i)}`;
    const e=[-100,-52,0,52,100].map(q=>{const a=q*Math.PI/180;return`M0 ${k(-r*.1)}L${k(r*.74*Math.sin(a))} ${k(-r*.28-r*.72*Math.cos(a))}`}).join('');
    return tol(x,y,ut(d+'Z',szin,S,.9)+`<circle cy="${k(-r*.3)}" r="${k(r*.55)}" fill="none" stroke="${S}" stroke-width="${k(r*.17)}" opacity=".38"/>`+ut(e,'',er,.9),szog);
  }
  // hegyes levél: h hossz, w félszélesség, q dőlés, b a csúcs hajlása, n oldalér
  const lev=(x,y,h,w,q,f,b=0,n=0,er=V)=>tol(x,y,ut(`M0 0C${k(-w*1.3)} ${k(-h*.25)} ${k(b*.5-w*1.1)} ${k(-h*.7)} ${b} ${-h}C${k(b*.5+w*1.1)} ${k(-h*.7)} ${k(w*1.3)} ${k(-h*.25)} 0 0Z`,f,S,.8)
    +ut(`M0 ${k(-h*.08)}Q${k(b*.15)} ${k(-h*.5)} ${k(b*.8)} ${k(-h*.86)}`+so(n,i=>{const v=-h*(.2+.5*i/n),c=b*.35*(i/n);return`M${k(c-w*.55)} ${k(v-h*.13)}L${k(c)} ${k(v)} ${k(c+w*.55)} ${k(v-h*.13)}`}),'',er,.7),q);
  // szív alakú levél
  const sziv=(x,y,r,q,f)=>tol(x,y,ut(`M0 0C${k(-r*.5)} ${k(r*.5)} ${k(-r*1.3)} ${k(r*.1)} ${-r} ${k(-r*.6)}C${k(-r*.8)} ${k(-r*1.1)} ${k(-r*.3)} ${k(-r*1.2)} 0 ${k(-r*1.6)}C${k(r*.3)} ${k(-r*1.2)} ${k(r*.8)} ${k(-r*1.1)} ${r} ${k(-r*.6)}C${k(r*1.3)} ${k(r*.1)} ${k(r*.5)} ${k(r*.5)} 0 0Z`,f,S,.8)
    +ut(`M0 0V${k(-r*1.25)}M0 ${k(-r*.1)}L${k(-r*.65)} ${k(-r*.5)}M0 ${k(-r*.1)}L${k(r*.65)} ${k(-r*.5)}M0 ${k(-r*.5)}L${k(-r*.45)} ${k(-r*.9)}M0 ${k(-r*.5)}L${k(r*.45)} ${k(-r*.9)}`,'',V,.7),q);
  // szeldelt levél: kettős vonal, hogy körvonala legyen
  const szel=(x,y,h,q,f,m=1)=>{const d=`M0 0V${-h}`+so(4,i=>{const v=-h*(.24+i*.18),l=h*(.27-i*.035);return`M0 ${k(v)}q${k(-l*.4)} ${k(-l*.15)} ${k(-l)} ${k(-l*.75)}M0 ${k(v)}q${k(l*.4)} ${k(-l*.15)} ${k(l)} ${k(-l*.75)}`});
    return tol(x,y,ut(d,'',S,4.6*m)+ut(d,'',f,3.2*m),q)};

  /* Lombok: [hátsó, elülső] az ablakban (a cserép pereme y=0), [kicsi] a kertben (a talaj y=40) */
  const lomb=(L,H,F)=>[H,F].map((t,j)=>t.map(([x,h,w,q,b,n],i)=>lev(x,6,h,w,q,L[j?1+i%2:0],b,n)).join(''));
  const LOMB={
    kerek:()=>[level(-11,-22,19,-32,Z[0],V)+level(10,-26,18,26,Z[0],V)+level(0,-34,17,-4,Z[0],V),
      level(6,-12,18,24,Z[1],V)+level(-9,-4,16,-40,Z[2],'#9cc298')+level(12,-3,14,46,Z[1],V)+level(1,5,15,4,Z[2],'#9cc298'),level(13,35,9,-36,Z[0],V)+level(27,35,9,36,Z[1],V)],
    ovalis:()=>[...lomb(Z,[[-6,62,13,-25,-4,4],[6,58,13,27,4,4],[0,68,12,1,3,4]],[[-8,38,12,-55,-3,3],[8,39,12,53,3,3],[-4,42,11,-18,-2,3],[5,37,11,22,2,3]]),
      lev(20,40,17,6,-62,Z[1],-2,2)+lev(20,40,17,6,60,Z[0],2,2)],
    szeles:()=>[...lomb(Z,[[-7,68,15,-23,-6,0],[7,64,15,24,6,0],[0,74,13,1,-4,0]],[[-8,44,13,-44,-7,0],[9,42,13,42,7,0],[1,40,12,-4,3,0]]),
      lev(18,40,26,7,-32,Z[0],-4)+lev(22,40,24,7,34,Z[1],4)],
    szalag:()=>[...lomb(Z,[[-8,66,5.5,-19,-7,0],[8,63,5.5,20,7,0],[-3,78,5.5,-7,-4,0],[4,74,5.5,9,5,0]],[[-10,42,5,-36,-7,0],[10,40,5,37,7,0],[-4,54,5.5,-15,-5,0],[5,50,5.5,17,6,0],[0,42,5,1,2,0]]),
      lev(17,40,22,3,-36,Z[0],-4)+lev(23,40,22,3,36,Z[0],4)+lev(18,40,19,2.8,-14,Z[2],-2)+lev(22,40,18,2.8,16,Z[1],2)],
    keskeny:()=>[...lomb(E,[[-9,54,3.6,-26,-5,0],[9,52,3.6,27,5,0],[-5,64,3.6,-13,-3,0],[5,62,3.6,14,3,0],[0,68,3.6,0,2,0]],[[-11,36,3.6,-45,-5,0],[11,36,3.6,45,5,0],[-7,44,3.6,-24,-4,0],[7,42,3.6,25,4,0],[-2,40,3.6,-6,-2,0],[3,36,3.6,9,2,0]]),
      lev(18,40,19,2.2,-50,E[0],-3)+lev(22,40,19,2.2,50,E[0],3)+lev(19,40,18,2.2,-22,E[1],-2)+lev(21,40,18,2.2,24,E[2],2)],
    sziv:()=>[ut('M0 6L-12-28M0 6L13-26M0 6L1-34','',Z[2],2)+sziv(-12,-26,13,-20,Z[0])+sziv(13,-24,13,22,Z[0])+sziv(1,-33,13,0,Z[0]),
      sziv(-13,-2,12,-42,Z[1])+sziv(14,-1,12,44,Z[2])+sziv(1,-2,13,3,Z[1]),sziv(13,36,8,-42,Z[1])+sziv(27,36,8,42,Z[2])],
    szeldelt:()=>[szel(-6,4,58,-24,Z[0],1.2)+szel(6,4,56,25,Z[0],1.2)+szel(0,4,66,0,Z[0],1.2),
      szel(-9,4,40,-54,Z[1],1.15)+szel(9,4,40,54,Z[2],1.15)+szel(-3,4,42,-15,Z[2],1.15)+szel(4,4,38,20,Z[1],1.15),szel(19,40,18,-54,Z[1],.62)+szel(21,40,18,54,Z[2],.62)]
  };

  /* Virágfejek: a közép (0,0), a sugár kb. 16; r: részletes rajz az ablakhoz */
  const regi=s=>`<g transform="translate(-20-16.5)">${s}</g>`;
  const margo=(n,d,a,b)=>korben(n,d,a[0],b,180/n,.5)+korben(n,d,a[1],b,0,.5);
  // levendulafüzér: a csúcsa (0,0), n emelet
  const fuzer=n=>so(n,i=>{const v=3+i*3.5,r=1.7+Math.min(i,3)*.3;return el(-r,v+1,r,2.2,'#7350b0','#3f2874')+el(r,v+1,r,2.2,'#8a6ac6','#3f2874')+el(0,v,r*.8,2.3,'#b29ae0','#3f2874')});
  // szegfű: rojtos legyező
  const rojt=(r,a,n,y,c)=>{let d=`M0 ${y}`;for(let i=0;i<=n;i++){const q=(-a+2*a*i/n)*Math.PI/180,l=i%2?r:r*.86;d+=`L${k(l*Math.sin(q))} ${k(2-l*Math.cos(q))}`}return ut(d+'Z',c,'#93345a',.6)};

  // név, lomb, fej, ablakbeli elrendezés [x, y, méret, dőlés], szárvastagság
  const F={
    muskatli:['muskátli','kerek',r=>gomb(r?19:12,17,r?4.7:5.8,5,['#8f1722','#b8202e','#d8414c'],'#6f0f19','#7d121d','#f6d9cf'),[[-13,-90,.95,0],[4,-132,1.42,0]],3],
    tulipan:['tulipán','szeles',r=>regi(ut('M13 4C16 5 18 7 20 10 22 7 24 5 27 4L26 20H14Z','#8f1722','#6f0f19')
      +ut('M20 28C12 28 8.500 20 9.500 12 10 8 11 5 11.500 2.500 16 6 20 13 20 28ZM20 28C28 28 31.500 20 30.500 12 30 8 29 5 28.500 2.500 24 6 20 13 20 28Z','#b8202e','#6f0f19')
      +ut('M20 28.500C14 25 13.500 14 20 5.500 26.500 14 26 25 20 28.500Z','#d8414c','#6f0f19')+ut('M20 11V21M12 10C11.500 14 12.500 18 14 21'+(r?'M28 10C28.500 14 27.500 18 26 21M17.800 13C16.800 17 17 20 18 23M22.200 13C23.200 17 23 20 22 23':''),'','#f0a3a0',.7)),[[-13,-88,1.05,-9],[14,-98,1.1,9],[0,-134,1.35,0]],3],
    pipacs:['pipacs','szeldelt',r=>{const d='M0 0C-12-1-16-7-11.500-12.500-8.500-16-4-15.500 0-16.800 4-15.500 8.500-16 11.500-12.500 16-7 12-1 0 0Z',q='M0-7V-14M-4-7L-7-13M4-7L7-13';
      return[90,270,0,180].map((a,i)=>ut(d,i<2?'#c92a16':'#e5432a','#7d1509',.7,`rotate(${a}) scale(${i<2?.95:.9})`)+(r?ut(q,'','#a81f0e',.6,`rotate(${a})`):'')+ut('M0 0C-5-2-6-6-3-8Q0-9 3-8C6-6 5-2 0 0Z','#2b1118','','',`rotate(${a})`)).join('')
      +pottyok(r?16:10,5.6,.8,'#e9d9b0')+kor(0,0,3.4,'#8fae5a','#2b1118')+korben(3,'M0-2.800V2.800','','#2b1118',0,.7)},[[-12,-90,1,-8],[4,-134,1.4,6]],2.4],
    napraforgo:['napraforgó','ovalis',r=>margo(14,'M0-5C-3.400-9-2.700-13 0-16.500 2.700-13 3.400-9 0-5Z',['#dc970f','#f8c62f'],'#8a5a06')+(r?korben(14,'M0-8V-13','','#d9930f',0,.5):'')
      +kor(0,0,7.2,'#5a3516','#33200d')+pottyok(r?18:12,5.7,.7,'#b07a34')+(r?pottyok(12,3.9,.6,'#c99146'):'')+pottyok(7,r?2.1:2.8,.7,'#b07a34')+kor(0,0,.8,'#b07a34'),[[0,-138,1.7,0]],4],
    narcisz:['nárcisz','szalag',r=>korben(3,'M0 0C-7-4-7-11 0-16.500 7-11 7-4 0 0Z','#f3cb3a','#96700a',60,.7)+korben(3,'M0 0C-7-4-7-11 0-16.500 7-11 7-4 0 0Z','#fbe06a','#96700a',0,.7)+korben(6,'M0-7V-13','','#d9ab1e',0,.6)
      +korben(9,'M0 0C-3.500-3-3.200-7.500 0-7.500 3.200-7.500 3.500-3 0 0Z','#f2951c','#a3560a',0,.6)+kor(0,0,5.2,'#f2951c')+kor(0,0,3.7,'#c96a0c')+pottyok(r?6:5,1.9,.8,'#fbe06a')+kor(0,0,.8,'#fbe06a'),[[-13,-92,1.05,-10],[4,-134,1.4,6]],3],
    margareta:['margaréta','szeldelt',r=>margo(11,'M0-3C-2.800-7-3-13.500-1.500-16Q0-17 1.500-16C3-13.500 2.800-7 0-3Z',['#dfe5e8','#fff'],'#73818c')+(r?korben(11,'M-.7-7V-13M.7-7V-13','','#c3ccd2',0,.4):'')
      +kor(0,0,5.2,'#f2b822','#8a5a06')+pottyok(r?12:8,3.6,.6,'#b87a0c')+pottyok(5,1.6,.6,'#b87a0c'),[[-13,-84,.95,-8],[14,-96,1,8],[-1,-136,1.25,0]],2.4],
    liliom:['liliom','szalag',r=>[60,0].map((e,i)=>korben(3,'M0 0C-5-3-8.500-9-3.500-14.500Q-1-16 1-18.500 1.500-16 4-14C8-9 5-3 0 0Z',i?'#fff':'#eeeede','#566a55',e,.8)+korben(3,'M0-2V-13','','#c5d39a',e,1.3)+(r?korben(3,'M-2.500-5L-2.800-11M2.500-5L2.800-11','','#d5d9cc',e,.5):'')).join('')
      +korben(6,'M0-1Q1.500-5 .5-8.500','','#9bb560',28,.8)+korben(6,'M-1.700-8.600L2.500-9.600','','#c4682a',28,1.3)+kor(0,0,1.6,'#a9c46c','#6f7d3a'),[[-12,-92,1,-12],[3,-134,1.45,8]],3.2],
    levendula:['levendula','keskeny'],
    ibolya:['ibolya','sziv',r=>regi(ut('M19.500 16C12 16 9 9 11.500 4.500 16 1 20 6 20 14ZM20.500 16C28 16 31 9 28.500 4.500 24 1 20 6 20 14Z','#6a45a3','#35205f')
      +ut('M20 16C15 12 8 12.500 6.500 17 7 22.500 14 23 20 17ZM20 16C25 12 32 12.500 33.500 17 33 22.500 26 23 20 17Z','#8560c0','#35205f')
      +ut('M20 15C14 19 13 26 17 28 18.500 28.500 19.500 28 20 27 20.500 28 21.500 28.500 23 28 27 26 26 19 20 15Z','#8560c0','#35205f')
      +ut('M20 18V24M18 18.500L16.800 23M22 18.500L23.200 23','','#35205f',.6)+ut('M17 16.500Q20 13 23 16.500 21.500 19.500 20 19.500 18.500 19.500 17 16.500Z','#fff')+kor(20,16.3,1.3,'#eda71c')),[[-15,-66,.82,-12],[16,-70,.82,12],[1,-62,.8,0],[-9,-94,.85,-6],[11,-101,.88,7]],1.8],
    arvacska:['árvácska','ovalis',r=>regi(ut('M20 16C11 17 7 10 10 5 14 0 21 3 21 12ZM20 16C29 17 33 10 30 5 26 0 19 3 19 12Z','#6a3c9a','#2f1550')
      +ut('M20 17C16 10 8 10 6 15 5 22 13 26 20 18ZM20 17C24 10 32 10 34 15 35 22 27 26 20 18Z','#f4c52e','#8a5a06')+ut('M20 16C12 18 9 25 13 29 16 31.500 18.500 30.500 20 29.500 21.500 30.500 24 31.500 27 29 31 25 28 18 20 16Z','#f8d352','#8a5a06')
      +ut('M19 17.500C15 14.500 12 15 10.500 17 13 19.500 16 19.500 19 17.500ZM21 17.500C25 14.500 28 15 29.500 17 27 19.500 24 19.500 21 17.500ZM20 18C16 20 15 23 16 25.500L18 24 20 26.500 22 24 24 25.500C25 23 24 20 20 18Z','#3d1c60')
      +(r?ut('M14 6.500Q16 9 18 13M26 6.500Q24 9 22 13','','#a57fd0',.7):'')+kor(20,17.3,1.5,'#f08a1c')),[[-12,-76,1,-8],[13,-84,1.02,9],[-1,-118,1.15,0]],2.2],
    oszirozsa:['őszirózsa','ovalis',r=>margo(17,'M0-3C-1.900-8-1.700-14.500 0-16 1.700-14.500 1.900-8 0-3Z',['#94479a','#cf8fd0'],'#4f2256')+(r?korben(17,'M0-3C-1.600-5-1.500-9.500 0-10.500 1.500-9.500 1.600-5 0-3Z','#e2b3e2','#7a3f80',5,.4):'')
      +kor(0,0,4.8,'#f0b92a','#8a5a06')+pottyok(9,3.2,.6,'#a86f0a')+pottyok(4,1.3,.6,'#a86f0a'),[[-13,-86,.95,0],[14,-96,1,0],[-1,-134,1.25,0]],2.6],
    rozsa:['rózsa','ovalis',r=>regi(ut('M20 28C13 30 6 26 6.500 19 4 13 8 7 14 6 18 1 25 2 27 6 33 7 36 13 33.500 19 34 26 27 30 20 28Z','#b42c55','#6d1230')
      +ut('M8 14C9 24 16 27 21 26 28 26 33 20 32 12 29 20 24 22 19 21 13 21 10 18 8 14Z','#e06a8c','#6d1230',.7)+ut('M11 11C10 18 15 22 20 21 27 21 30 15 28 9 25 4 14 4 11 11Z','#cb4169','#6d1230',.7)
      +ut('M14 11C13 16 17 19 21 18 25 17 27 13 25 9 22 5.500 15 6.500 14 11Z','#e06a8c','#6d1230',.7)+ut('M23 10C20 7.500 16.500 9.500 17 12.500 18 15.500 22.500 15 22.500 12.300 22 10.800 19.800 11 20 12.600','','#6d1230',.9)
      +(r?ut('M11 21.500Q16 25 22 24M13.500 17.500Q17 20 21 19.500M8.500 10Q10.500 8 13.500 7.500M29 23.500Q31.500 21.500 32 18','','#f3a9bd',.7):'')),[[-13,-84,.95,-10],[3,-132,1.55,4]],3],
    szegfu:['szegfű','keskeny',r=>ut('M-3.200 5H3.200L2.300 15H-2.300Z',Z[1],S,.7)+rojt(18,84,26,8,'#f0a3bd')+rojt(14.5,72,20,7,'#e883a6')+rojt(11,58,14,6,'#f4b3c8')+rojt(7,40,8,5,'#e883a6')
      +(r?ut('M-9-2L-13.500-5M-6-7L-8.500-11.500M0-9V-14M6-7L8.500-11.500M9-2L13.500-5','','#c75683',.6):''),[[-14,-84,.95,-12],[14,-94,1,12],[0,-130,1.25,0]],2.4],
    petunia:['petúnia','ovalis',r=>korben(5,'M0 0C-7-3-12.500-9-9-14-6-17.500-2-15.500 0-16.500 2-15.500 6-17.500 9-14 12.500-9 7-3 0 0Z','#c2378a','#6a1149',0,.7)+kor(0,0,9.5,'#c2378a')+korben(5,'M0-3C-2.500-7-2-12 0-15 2-12 2.500-7 0-3Z','#f7d3e6','',0)
      +(r?korben(5,'M0-4V-12','','#d879ae',0,.5)+korben(10,'M0-5V-11','','#8c1b61',18,.5):'')+kor(0,0,3.6,'#5c0f42')+kor(0,.4,1.5,'#f3d469'),[[-14,-62,.92,-10],[15,-66,.92,14],[-6,-94,.98,20],[12,-104,.9,-6]],2.4],
    hortenzia:['hortenzia','ovalis',r=>gomb(r?18:12,18,r?5.9:6.6,4,['#5d86d2','#86a9e8','#b4cdf6'],'#33549a','#46699f','#fff6d8'),[[0,-124,1.6,0]],3.6],
    buzavirag:['búzavirág','keskeny',r=>[['#3f67cf',20,1],['#6d95f0',0,.94]].map(([c,e,m])=>so(9,i=>ut('M0-2L-4-12.500-2.400-12-1.600-15.500 0-12.800 1.600-15.500 2.400-12 4-12.500Z',c,'#1d3b8c',.6,`rotate(${e+i*40}) scale(${m})`))).join('')
      +korben(r?11:8,'M0 0L-1.300-6 0-5 1.300-6Z','#6a48b8','#2e1c6b',0,.5)+pottyok(6,2.2,.8,'#e4c9f2')+kor(0,0,1.8,'#3b2380'),[[-14,-86,.98,-10],[14,-96,1,10],[-1,-134,1.25,0]],2],
    nefelejcs:['nefelejcs','ovalis',r=>[[-9.5,3],[9.5,4],[0,7.5],[-6.5,-6.5],[7,-6],[0,-1],[.5,-12]].map(([x,y],i)=>kicsi(x,y,5,5.2,i*.5,i%2?'#7db9ee':'#a4d1f7','#2c659f',.6)+kor(x,y,1.5,'#fbd84b','#b98a12')).join(''),[[-14,-72,.95,-14],[15,-78,.95,14],[0,-112,1.15,0]],2],
    dalia:['dália','ovalis',r=>[[13,16.5,'#c65a12'],[13,13,'#e67c22'],[11,9.7,'#f39b45'],[8,6.3,'#f9bd7a'],...r?[[6,3.6,'#f39b45']]:[]].map(([n,h,f],i)=>korben(n,`M0 0C${k(-h*.32)} ${k(-h*.45)} ${k(-h*.25)} ${k(-h*.85)} 0 ${-h} ${k(h*.25)} ${k(-h*.85)} ${k(h*.32)} ${k(-h*.45)} 0 0Z`,f,'#80360a',i%2*14)).join('')+kor(0,0,1.4,'#c65a12'),[[0,-134,1.6,0]],3.4],
    koromvirag:['körömvirág','ovalis',r=>margo(13,'M0-3C-2.800-7-2.900-13-1.600-15.500L-.6-15 0-16 .6-15 1.600-15.500C2.900-13 2.800-7 0-3Z',['#dd7410','#f99a2c'],'#8a4206')+korben(13,'M0-3C-2-5-2-9.500 0-10.500 2-9.500 2-5 0-3Z','#fdb558','#8a4206',14,.5)
      +kor(0,0,4.4,'#8a4a14','#4f2606')+pottyok(r?10:7,3,.6,'#f0a23c')+kor(0,0,.9,'#f0a23c'),[[-13,-86,1,-8],[13,-94,1,8],[-1,-130,1.25,0]],2.8]
  };

  /* Melyik nap melyik virág: csak a dátumtól függ. Minden hét minden színből kap egyet, a sorrend és a fajták hetente váltanak. A sorokat ne rendezd át, mert a régi napok virága is megváltozna. */
  const SZIN=['muskatli pipacs tulipan','napraforgo narcisz','margareta liliom','levendula arvacska ibolya oszirozsa','rozsa szegfu petunia','hortenzia buzavirag nefelejcs','dalia koromvirag'].map(s=>s.split(' '));
  function faj(ev,ho,nap){ // ho: 0-11, mint a Date-ben
    const d=Math.round(Date.UTC(ev,ho,nap)/864e5)+3,h=Math.floor(d/7),c=SZIN[([1,3,2,5,4,6][h%6]*(d%7)+h*3)%7];
    return c[h%c.length];
  }
  // kerti rajz: 40×40-es mező, a talaj y=40-nél
  function kert(f){
    const[,l,fej,,w]=F[f],L=LOMB[l]()[2],Q=(q,m)=>tol(20,40,ut('M0 0V-26','',Z[1],1.3)+tol(0,-38*m,fuzer(6),0,.9),q);
    if(f==='levendula')return L+Q(-24,.9)+Q(24,.9)+Q(0,1);
    return ut('M20 40V18','',Z[1],w>3?2.2:1.8)+L+tol(20,17,fej(0),0,.93);
  }
  // ablakbeli növény: hátsó lomb, virág, elülső lomb; (0,0) a cserép peremének közepe, e: magasságeltérés
  function ablak(f,e){
    const[,l,fej,H,w]=F[f],[a,c]=LOMB[l]();let v;
    if(f==='levendula')v=[[-25,100],[25,104],[-13,122],[13,126],[0,140]].map(([q,h])=>tol(q*.2,4,ut(`M0 0V${-h+30}`,'',E[1],1.8)+tol(0,-h,fuzer(10),0,1.25),q*.75)).join('');
    // az egyfejű, magas száron két kis levél is ül
    else v=(H[1]?'':lev(0,-60,24,6,-48,Z[1],-3,2)+lev(0,-72,22,5.5,46,Z[2],3,2))+H.map(([x,y])=>ut(`M${k(x*.3)} 6Q${k(x*.2)} ${k(y*.5)} ${x} ${y+e}`,'','#5b9560',w)).join('')+H.map(([x,y,m,q])=>tol(x,y+e,fej(1),q,m)).join('');
    return[a,v,c];
  }
  return{faj,kert,ablak,nev:f=>F[f][0],mind:Object.keys(F)};
})();

/* ---------- Virágos ablak ---------- */
function lada(id){
  const h=hetNapjai(),N=['H','K','Sze','Cs','P','Szo','V'],most=new Date(),ma=(most.getDay()+6)%7,n=h.filter(Boolean).length,kerek=v=>+v.toFixed(1);
  const X=i=>45+i*50,M=[2,-13,5,-16,3,-12,0];
  let s='';
  // üveg, kékfestő vitrázsfüggöny redőkkel, karnis, ablakkeret; a mező mintáját a CSS adja (--vaszon)
  const T=[[13,102],[125,140],[275,102]];
  T.forEach(([x,w])=>{const m=Math.round(w/17),q=w/m;let d=`M${x} 12V37`;for(let i=0;i<m;i++)d+=`q${kerek(q/2)} 7 ${kerek(q)} 0`;
    s+=`<path d="${d}V12Z" fill="#d5dfe6"/>`;
    for(let i=0;i<=m;i++){const u=kerek(x+i*q);if(i&&i<m)s+=`<path d="M${u} 37l4 180h-8z" fill="#0c1c48" opacity=".34"/>`;s+=`<circle cx="${u}" cy="33.5" r="3.4" fill="none" stroke="#8a6a2f" stroke-width="1.5"/>`}
    s+=`<path d="M${x} 31H${x+w}" stroke="#8a6a2f" stroke-width="2.6"/>`});
  s+='<path d="M0 0H390V13H0ZM0 13H13V282H0ZM377 13H390V282H377ZM115 13H125V240H115ZM265 13H275V240H265ZM8 212H382V282H8Z" fill="#fff"/><path d="M13 240V13H115V240M125 240V13H265V240M275 240V13H377V240" fill="none" stroke="#8d7f66" stroke-width="1.2"/><path d="M0 .8H390M5 214V6H385V214" fill="none" stroke="#8d7f66" stroke-width="1.2"/>';
  // a hét növényei ugyanazokra a napokra, mint a hetNapjai(); torna nélkül csak friss lomb, a mai kicsit dúsabb
  const R=h.map((v,i)=>Viragok.ablak(Viragok.faj(most.getFullYear(),most.getMonth(),most.getDate()-ma+i),M[i]));
  const hely=(i,t)=>`<g transform="translate(${X(i)} 212)${!h[i]&&i===ma?' scale(1.14)':''}">${t}</g>`;
  s+=R.map((r,i)=>hely(i,r[0])).join('')+R.map((r,i)=>h[i]?hely(i,`<g class="virag${i===ma?' mai':''}">${r[1]}</g>`):'').join('')+R.map((r,i)=>hely(i,r[2])).join('');
  // párkány és agyagcserepek; a mai nap cserepe kék mázas
  s+='<path d="M0 268H390V282H0Z" fill="#fbf8f2"/><path d="M0 268H390M0 280.6H390" stroke="#8d7f66" stroke-width="1.2"/>';
  h.forEach((v,i)=>{const x=X(i),m=i===ma,[f,a,p,k]=m?['#1d3678','#12235a','#2c4a9a','#0c1c48']:['#ad5a34','#8c4323','#c0693f','#6f341b'];
    s+=`<path d="M${x-20} 222H${x+20}L${x+16} 269H${x-16}Z" fill="${f}"/><path d="M${x-20} 222H${x-11}L${x-9} 269H${x-16}Z" fill="${a}"/><path d="M${x-20} 222H${x+20}L${x+19.5} 227H${x-19.5}Z" fill="${a}"/><path d="M${x-23} 212H${x+23}V223H${x-23}Z" fill="${p}"/><path d="M${x-23} 212H${x-13}V223H${x-23}Z" fill="${f}"/><path d="M${x-23} 212H${x+23}V223H${x+20}L${x+16} 269H${x-16}L${x-20} 223H${x-23}Z" fill="none" stroke="${k}" stroke-width="1"/>`;
    s+=`<text x="${x}" y="252" text-anchor="middle" font-size="${N[i].length>2?19:22}" font-weight="700" fill="#fff">${N[i]}</text>`});
  $(id).innerHTML=s;$(id).setAttribute('aria-label',`Ezen a héten ${n} napon tornáztál`);return n;
}
