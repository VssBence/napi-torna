/* ---------- Muskátlis ablak ---------- */
function lada(id){
  const h=hetNapjai(),N=['H','K','Sze','Cs','P','Szo','V'],ma=(new Date().getDay()+6)%7,n=h.filter(Boolean).length;
  let s='<rect x="26" y="0" width="308" height="170" rx="6" fill="#fff"/><rect x="38" y="12" width="284" height="150" fill="#bfe0f5"/><circle cx="270" cy="50" r="22" fill="#ffd766"/><path d="M38 128Q110 84 186 122T322 104V162H38Z" fill="#8fbf7f"/><path d="M38 146Q130 116 322 142V162H38Z" fill="#6fa662"/><path d="M180 12V162M38 74H322" stroke="#fff" stroke-width="9"/>';
  h.forEach((v,i)=>{const x=45+i*45;
    s+=`<path d="M${x} 186V${v?112:150}" stroke="#2f7a3d" stroke-width="5"/>`+[[-13,166,15],[13,168,15],[0,158,14]].map(q=>`<circle cx="${x+q[0]}" cy="${q[1]}" r="${q[2]}" fill="${q[0]?'#3b8f4a':'#2f7a3d'}"/>`).join('');
    if(v)s+=[[0,-13],[12,-5],[9,9],[-9,9],[-12,-5],[0,0]].map((q,j)=>`<circle cx="${x+q[0]}" cy="${112+q[1]}" r="9.5" fill="${j%2?'#e2404e':'#c4212f'}"/>`).join('')+`<circle cx="${x}" cy="112" r="4" fill="#ffd1d5"/>`});
  s+='<path d="M12 178H348L338 236H22Z" fill="#a8703f"/><path d="M12 178H348V190H12Z" fill="#8a5730"/>';
  h.forEach((v,i)=>{const x=45+i*45;if(i===ma)s+=`<rect x="${x-21}" y="196" width="42" height="32" rx="9" fill="#fff"/>`;s+=`<text x="${x}" y="219" text-anchor="middle" font-size="20" font-weight="700" fill="${i===ma?'#1d3678':'#fff'}">${N[i]}</text>`});
  $(id).innerHTML=s;$(id).setAttribute('aria-label',`Ezen a héten ${n} napon tornázott`);return n;
}

