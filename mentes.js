/* ---------- Biztonsági mentés képben: egy kártya, az alján fekete-fehér kódolt mezővel ----------
   A kód a kép méretéhez képest mindig ugyanott van (szél: a kódmező 1/18-a), ezért átméretezve és JPEG-ként is olvasható. */
const Mentes=(()=>{
  const MERET=[48,64,80,96,128,160,192,224,256,320,384,448],E=['','konnyu','jo','nehez'],FEJ=11; // fejléc: 'NT1', tömörített-e, hossz (3), CRC32 (4)
  const crc=b=>{let c=-1;for(const x of b){c^=x;for(let i=0;i<8;i++)c=c>>>1^(c&1?0xEDB88320:0)}return~c>>>0};
  const at=async(b,s)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer());
  const maszk=i=>(i*7919+(i>>5)*31)%251; // hogy ne legyenek nagy egyszínű foltok
  const napSzam=s=>Math.round(Date.parse(s+'T00:00Z')/864e5),napNev=n=>new Date(n*864e5).toISOString().slice(0,10);

  // rövid alak: a napok és az időpontok különbségként, a virágok sorszámként
  function rovid(naplobol){
    const k=[...new Set(Object.values(tar.get('viragok',{})))],v=tar.get('viragok',{}),n=Viragok.tiszta(tar.get('napok',[]));let e=0,i=0;
    return JSON.stringify({n:n.map(s=>{const x=napSzam(s),d=x-e;e=x;return d}),k,v:n.map(s=>k.indexOf(v[s])),t:tar.get('teny',{}),s:tar.get('szint',{}),
      l:tar.get('naplo',[]).slice(-naplobol).map(x=>{const d=x.id-i;i=x.id;return[d.toString(36),x.p,x.n,x.m,x.mp,(x.v?4:0)+Math.max(0,E.indexOf(x.e||'')),...(x.k?.length?[x.k.join('.')]:[])].join()}).join(';')});
  }
  function hosszu(s){
    const r=JSON.parse(s);let e=0,i=0;const napok=r.n.map(d=>napNev(e+=d)),viragok={};napok.forEach((d,j)=>{if(r.k[r.v[j]])viragok[d]=r.k[r.v[j]]});
    return JSON.stringify({app:'napi-torna',napok,viragok,teny:r.t,szint:r.s,naplo:r.l?r.l.split(';').map(x=>{const[a,p,n,m,mp,j,k]=x.split(',');i+=parseInt(a,36);const d=new Date(i);
      return{id:i,d:nap(d),o:`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`,p:+p,n:+n,m:+m,mp:+mp,...(j&4&&{v:1}),...(E[j&3]&&{e:E[j&3]}),...(k&&{k:k.split('.')})}}):[]});
  }
  async function csomag(){
    for(let db=1500;;db=db>>1){ // ha túl nagy lenne, a legrégebbi naplóbejegyzések maradnak ki, a napok és a virágok soha
      let b=new TextEncoder().encode(rovid(db)),z=0;if(typeof CompressionStream!=='undefined'){b=await at(b,new CompressionStream('deflate'));z=1}
      const c=crc(b),x=new Uint8Array(FEJ+b.length);x.set([78,84,49,z,b.length>>16,b.length>>8&255,b.length&255,c>>>24,c>>>16&255,c>>>8&255,c&255]);x.set(b,FEJ);
      const N=MERET.find(n=>n*n/8>=x.length);if(N)return[x,N];if(!db)throw Error('túl nagy');
    }
  }
  async function kep(){
    const[x,N]=await csomag(),c=Math.max(4,Math.round(1080/N)),S=N*c,sz=Math.round(S/18),W=S+2*sz,F=Math.round(S*.42),v=document.createElement('canvas'),g=v.getContext('2d');
    v.width=W;v.height=F+S+sz;g.fillStyle='#fbf8f2';g.fillRect(0,0,W,v.height);g.fillStyle='#b8202e';g.fillRect(0,0,W,sz*.35);
    const napok=Viragok.tiszta(tar.get('napok',[])),f=tar.get('viragok',{})[napok[napok.length-1]]||'frezia',u=F/250;
    const im=new Image();im.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -175 140 250" width="${Math.round(126*u)}" height="${Math.round(225*u)}">${Viragok.nagy(f)}</svg>`);
    try{await im.decode();g.drawImage(im,W-sz-126*u,F*.07)}catch{}
    g.fillStyle='#1d3678';g.font=`700 ${S*.085}px Vollkorn,Georgia,serif`;g.fillText('Napi torna',sz,F*.36);
    g.fillStyle='#14213f';g.font=`${S*.04}px Atkinson,sans-serif`;g.fillText(`Mentés: ${new Date().toLocaleDateString('hu-HU',{year:'numeric',month:'long',day:'numeric'})}`,sz,F*.56);g.fillText(`${napok.length} tornás nap és virág`,sz,F*.7);
    g.fillStyle='#fff';g.fillRect(sz,F,S,S);g.fillStyle='#14213f';
    for(let i=0;i<N*N;i++){const j=i>>3,b=(j<x.length?x[j]:0)^maszk(j);if(b>>(7-(i&7))&1)g.fillRect(sz+i%N*c,F+(i/N|0)*c,c,c)}
    return new Promise((r,j)=>v.toBlob(b=>b?r(b):j(Error('kép')),'image/png'));
  }
  // képből szöveg; null, ha nincs benne ép kód
  async function olvas(fajl){
    const im=new Image(),url=URL.createObjectURL(fajl);let d,W,H;
    try{im.src=url;await im.decode();W=im.naturalWidth;H=im.naturalHeight;if(W*H>4e7)return null;const v=document.createElement('canvas');v.width=W;v.height=H;const g=v.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);d=g.getImageData(0,0,W,H).data}catch{return null}finally{URL.revokeObjectURL(url)}
    const S=W*.9,sz=W*.05,F=H-S-sz;if(F<0)return null;
    const feny=(x,y)=>{const i=((y|0)*W+(x|0))*4;return d[i]+d[i+1]*2+d[i+2]};
    for(const N of MERET){
      const c=S/N,q=c*.2,bajt=j=>{let b=0;for(let k=0;k<8;k++){const i=j*8+k,x=sz+(i%N+.5)*c,y=F+((i/N|0)+.5)*c;b=b<<1|(feny(x,y)*2+feny(x-q,y)+feny(x+q,y)+feny(x,y-q)+feny(x,y+q)<6*510?1:0)}return b^maszk(j)};
      if(bajt(0)!==78||bajt(1)!==84||bajt(2)!==49)continue;
      const h=[...Array(FEJ)].map((_,j)=>bajt(j)),n=h[4]<<16|h[5]<<8|h[6];if(FEJ+n>N*N/8)continue;
      const b=new Uint8Array(n);for(let j=0;j<n;j++)b[j]=bajt(FEJ+j);
      if(crc(b)!==(h[7]<<24|h[8]<<16|h[9]<<8|h[10])>>>0)continue;
      try{return hosszu(new TextDecoder().decode(h[3]?await at(b,new DecompressionStream('deflate')):b))}catch{return null}
    }
    return null;
  }
  return{kep,olvas};
})();
