/* ---------- Gyakorlatok ---------- */
const T=(x,y)=>({t:[x,y]}),A=(a,b)=>({a:[a,b]});
const ul=o=>({csipo:[130,262],dol:0,lab:[A(90,0),A(90,0)],fej:[0,0],kar:[T(188,246),T(192,246)],szek:[92,1,1],...o});
const al=o=>({csipo:[135,188],dol:0,lab:[A(0,0),A(0,0)],fej:[0,0],kar:[T(204,162),T(208,162)],szek:[210,1,1],...o});
const ulS=o=>({all:0,dol:0,vall:0,fordul:0,kar:[[22,-28],[22,-28]],...o});
const alS=o=>({all:1,dol:0,vall:0,fordul:0,kar:[[8,4],[45,45]],lab:[2,2],...o});
// poz: a mozdulat állomásai; ido: mennyi idő alatt ér oda; tart: megtartás mp; db: ismétlés; valt: oldalcsere
const GY={
 legzes:{nev:'Mély légzés',le:'Vegyél levegőt, és közben emeld fel oldalt a karodat, ameddig kényelmes. Kifújáskor lassan engedd le.',f:szembol,poz:[ulS({kar:[[14,8],[14,8]]}),ulS({kar:[[150,165],[150,165]]})],ido:[3],tart:.6,db:5},
 vall:{nev:'Vállemelés',le:'Ülj egyenesen. Húzd fel a két válladat a füled felé, aztán lazán engedd le.',f:szembol,poz:[ulS({kar:[[12,4],[12,4]]}),ulS({vall:17,kar:[[12,4],[12,4]]})],ido:[1.2],tart:.8,db:8},
 fej:{nev:'Fejfordítás',le:'Lassan fordítsd el a fejedet az egyik oldalra, majd a másikra, ameddig kényelmes. Ha szédülsz, hagyd ki.',f:szembol,poz:[ulS(),ulS({fordul:1})],ido:[2.5],tart:2,db:6,valt:1},
 kar:{nev:'Karemelés oldalra',le:'Emeld fel oldalt a két karodat, legfeljebb vállmagasságig, aztán lassan engedd le.',f:szembol,poz:[ulS({kar:[[12,6],[12,6]]}),ulS({kar:[[90,90],[90,90]]})],ido:[1.6],tart:1,db:8},
 box:{nev:'Boxolás ülve',le:'Nyújtsd előre az egyik karodat, mintha boxolnál, majd húzd vissza. Aztán jöhet a másik.',f:oldalrol,poz:[ul({kar:[A(10,140),A(10,140)]}),ul({kar:[A(82,88),A(10,140)]})],ido:[.8],tart:.3,db:12,valt:1},
 menet:{nev:'Menetelés ülve',le:'Fogd meg a szék szélét, és emelgesd felváltva a térdedet, mintha menetelnél. Elég, ha csak kicsit emeled.',f:oldalrol,poz:[ul({kar:[T(122,264),T(126,264)]}),ul({lab:[A(106,4),A(90,0)],kar:[T(122,264),T(126,264)]})],ido:[1],tart:.3,db:12,valt:1},
 terd:{nev:'Térdnyújtás',le:'Nyújtsd ki előre az egyik lábadat, tartsd ott egy kicsit, majd lassan tedd le. Aztán jöhet a másik.',f:oldalrol,poz:[ul(),ul({lab:[A(92,84),A(90,0)],fej:[72,0]})],ido:[2.2],tart:1.5,db:10,valt:1},
 boka:{nev:'Lábfejemelés',le:'A sarkad maradjon a földön. Húzd fel mindkét lábfejedet, majd lassan engedd le.',f:oldalrol,poz:[ul(),ul({fej:[28,28]})],ido:[.9],tart:.7,db:10},
 felall:{nev:'Felállás a székről',le:'Ülj előrébb. Támaszkodj a szék ülőkéjére vagy a combodra, és lassan állj fel. Várj kicsit, majd lassan ülj vissza.',f:oldalrol,ket:1,
  poz:[ul({lab:[T(190,FOLD),T(196,FOLD)]}),ul({csipo:[152,244],dol:36,lab:[T(190,FOLD),T(196,FOLD)],kar:[T(188,246),T(192,246)]}),ul({csipo:[189,184.3],lab:[T(190,FOLD),T(196,FOLD)],kar:[T(198,190),T(204,190)]})],ido:[1.5,2],tart:3,db:5},
 sarok:{nev:'Sarokemelés',le:'Lassan állj fel, és kapaszkodj két kézzel a pultba vagy egy nehéz székbe. Emelkedj lábujjhegyre, majd ereszkedj vissza.',allva:1,f:oldalrol,poz:[al(),al({csipo:[142,172],fej:[-32,-32]})],ido:[2.5],tart:2,db:8},
 oldal:{nev:'Lábemelés oldalra',le:'Állj oldalt a pult vagy a szék mellé, és kapaszkodj. Emeld oldalra a külső lábadat, majd lassan tedd vissza.',allva:1,f:szembol,poz:[alS(),alS({lab:[24,2]})],ido:[2.5],tart:.7,db:8,fordulj:'Most lassan fordulj meg. Kapaszkodj közben is. Jöhet a másik lábad.'},
 hatra:{nev:'Térdhajlítás állva',le:'Kapaszkodj két kézzel. Hajlítsd be az egyik térdedet, emeld hátra a sarkadat, majd tedd le. Aztán jöhet a másik.',allva:1,f:oldalrol,poz:[al(),al({lab:[A(0,-78),A(0,0)],fej:[-60,0]})],ido:[2.2],tart:.6,db:10,valt:1},
 egyens:{nev:'Egyensúlyozás',le:'Kapaszkodj két kézzel. Tedd az egyik lábadat kicsit a másik elé. Ha biztosan állsz, teheted egy vonalba. Nézz előre.',allva:1,f:oldalrol,poz:[al(),al({csipo:[135,186],lab:[T(152,FOLD),T(112,FOLD)]})],ido:[1.8],tart:10,db:4,valt:1,mp:1},
 mell:{nev:'Mellkasnyitás',le:'Ülj egyenesen. Tárd szét a karodat, és finoman húzd össze a lapockáidat. Közben lélegezz nyugodtan.',f:szembol,poz:[ulS(),ulS({kar:[[72,100],[72,100]]})],ido:[2],tart:8,db:3,mp:1},
 dol:{nev:'Oldalra hajlás',le:'Ülj a szék közepére, a karodat engedd le. Hajolj lassan egy kicsit oldalra, majd vissza. Aztán a másik oldalra.',f:szembol,poz:[ulS({kar:[[10,4],[10,4]]}),ulS({dol:12,kar:[[2,2],[18,8]]})],ido:[2],tart:2,db:6,valt:1},
 comb:{nev:'Combnyújtás ülve',le:'Ülj előrébb. Nyújtsd ki az egyik lábadat, a sarkad legyen a földön. Egyenes háttal, csípőből dőlj kicsit előre.',f:oldalrol,poz:[ul(),ul({dol:16,lab:[T(266,338),A(90,0)],fej:[62,0],kar:[T(186,268),T(194,246)]})],ido:[2],tart:12,db:4,valt:1,mp:1},
 vadli:{nev:'Vádlinyújtás',le:'Lassan állj fel, és kapaszkodj két kézzel. Lépj hátra az egyik lábaddal, a sarkad maradjon lent. Az elülső térded hajoljon be.',allva:1,f:oldalrol,poz:[al(),al({csipo:[142,200],dol:4,lab:[T(74,FOLD),T(162,FOLD)]})],ido:[2],tart:12,db:4,valt:1,mp:1}
};
const PR=[
 {nev:'Ülő torna',mi:'végig ülve',kep:'terd',gy:['vall','menet','fej','box','kar','terd','boka','legzes']},
 {nev:'Erő és egyensúly',mi:'állva',kep:'oldal',gy:['menet','boka','felall','sarok','hatra','oldal','egyens','legzes']},
 {nev:'Nyújtás',mi:'lassan, lazítva',kep:'mell',gy:['vall','menet','fej','mell','dol','comb','vadli','legzes']}
];
const NAPI=[2,1,0,1,2,1,0]; // vasárnaptól szombatig; erő hétfőn, szerdán, pénteken, köztük könnyebb nap
