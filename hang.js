/* ---------- Felvett hang ----------
   hang/lista.json: { "pontos szöveg": "fájl.m4a" }, vagy több fájl egymás után: ["a.m4a","b.m4a"].
   Csak betűre egyező szöveghez szól klip, így megváltozott szövegnél sosem hallatszik régi felvétel.
   Egy klip cseréjéhez elég a fájlt vagy a táblát cserélni (és az sw.js-ben a számot növelni).
   Egyetlen <audio> elem játszik, mert az iPhone-on az a néma kapcsoló mellett is szól (a Web Audio nem).
   A klipek blob: címről mennek, így a Safari nem kér belőlük részletet (Range) a service workertől. */
const Hang=(()=>{
  const MAPPA='hang/',NEMA='data:audio/wav;base64,'+btoa('RIFF\x64\x06\0\0WAVEfmt \x10\0\0\0\x01\0\x01\0\x40\x1f\0\0\x80\x3e\0\0\x02\0\x10\0data\x40\x06\0\0'+'\0'.repeat(1600)); // 0,1 mp csend
  const a=new Audio();a.preload='auto';
  let tabla={},url={},sor=[],most=null,ora=0,nyitva=false;

  const kesz=fetch(MAPPA+'lista.json').then(r=>r.ok?r.json():{}).then(t=>{
    tabla=t&&typeof t==='object'?t:{};
    return Promise.all([...new Set(Object.values(tabla).flat())].map(f=>fetch(MAPPA+f).then(r=>r.ok?r.arrayBuffer():null)
      .then(b=>{if(b)url[f]=URL.createObjectURL(new Blob([b],{type:'audio/mp4'}))}).catch(()=>{})));
  }).catch(()=>{});

  // a szöveghez tartozó fájlok, vagy null, ha akár egy is hiányzik
  function klipek(s){
    if(!Object.hasOwn(tabla,s))return null;
    const l=[].concat(tabla[s]);return l.length&&l.every(f=>url[f])?l:null;
  }
  function vege(){clearTimeout(ora);most=null}
  function kov(){
    vege();const x=sor.shift();if(!x)return;
    if(!x.f){api.tartalek?.(x.s);return kov()}          // klip nélküli szöveg a sorban
    const m=most=x;
    // hiba: a hibás klipet többet nem próbáljuk, a mondatot a tartalék hang mondja el
    const hiba=rossz=>{if(most!==m)return;if(rossz)delete url[x.f];sor=sor.filter(y=>y.m!==x.m);vege();if(!x.i)api.tartalek?.(x.s);kov()};
    m.hiba=hiba;
    ora=setTimeout(()=>{if(most===m){a.pause();kov()}},30000);   // ha az „ended” elmaradna
    // az src-t minden lejátszás előtt újra beállítjuk: iOS 26-on enélkül újranyitás után néma maradhat
    try{a.src=url[x.f];const p=a.play();if(p)p.then(()=>{nyitva=true},e=>{if(e.name!=='AbortError')hiba(e.name==='NotSupportedError')})}catch{hiba()}
  }
  a.onended=()=>{if(most&&a.ended)kov()};
  a.onerror=()=>most?.hiba(true);
  a.onloadedmetadata=()=>{const m=most;if(m&&isFinite(a.duration)){clearTimeout(ora);ora=setTimeout(()=>{if(most===m){a.pause();kov()}},a.duration*1000+2500)}};
  // a rendszer állította meg (hívás, Siri, riasztás): nem folytatjuk később a mondat közepéről
  a.onpause=()=>{if(most&&a.paused&&!a.ended){sor=[];vege()}};

  const api={
    kesz,                       // Promise: a klipek betöltődtek (a hibásak is lezárultak)
    tartalek:null,              // függvény(szöveg): ezt hívjuk, ha egy klipet útközben mégsem lehet lejátszani
    /* Koppintáson belül kell hívni; utána koppintás nélkül is indulhat hang. */
    feloldas(){
      if(nyitva||most)return;
      try{a.src=NEMA;const p=a.play();if(p)p.then(()=>{nyitva=true},()=>{})}catch{}
    },
    /* vagj: elhallgattatja, ami szól; vagj=false: megvárja. false, ha nincs klip: szóljon a beszédszintézis. */
    mond(s,vagj=true){
      if(vagj)api.allj();
      const l=klipek(s),foglalt=!!most;
      if(!l&&!(foglalt&&api.tartalek))return false;
      if(!vagj&&!foglalt&&window.speechSynthesis?.speaking)return false;     // a gépi hang után a gépi hang folytassa
      const m={};sor.push(...(l?l.map((f,i)=>({f,i,s,m})):[{s,m}]));
      if(!foglalt)kov();return true;
    },
    allj(){sor=[];vege();if(!a.paused)a.pause()},
    beszel:()=>!!most
  };
  document.addEventListener('visibilitychange',()=>{if(document.hidden)api.allj()});
  addEventListener('pagehide',api.allj);
  return api;
})();
