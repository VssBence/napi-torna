/* ---------- Gyakorlatok ---------- */
const T=(x,y)=>({t:[x,y]}),A=(a,b)=>({a:[a,b]});
const ul=o=>({csipo:[130,262],dol:0,lab:[A(90,0),A(90,0)],fej:[0,0],kar:[T(188,246),T(192,246)],szek:[92,1,1],...o});
const al=o=>({csipo:[135,188],dol:0,lab:[A(0,0),A(0,0)],fej:[0,0],kar:[T(204,162),T(208,162)],szek:[210,1,1],...o});
const ulS=o=>({all:0,dol:0,vall:0,fordul:0,kar:[[22,-28],[22,-28]],...o});
const alS=o=>({all:1,dol:0,vall:0,fordul:0,kar:[[8,4],[45,45]],lab:[2,2],...o});
// poz: a mozdulat állomásai; ido: mennyi idő alatt ér oda; tart: megtartás mp; db: ismétlés; valt: oldalcsere
const GY={
 legzes:{nev:'Mély légzés',le:'Üljön egyenesen. Belégzéskor emelje fel oldalt a karját, kilégzéskor engedje le.',f:szembol,poz:[ulS({kar:[[14,8],[14,8]]}),ulS({kar:[[150,165],[150,165]]})],ido:[3],tart:.6,db:5},
 vall:{nev:'Vállemelés',le:'Húzza fel mindkét vállát a füle felé, majd lazán engedje le.',f:szembol,poz:[ulS({kar:[[12,4],[12,4]]}),ulS({vall:17,kar:[[12,4],[12,4]]})],ido:[1.2],tart:.8,db:8},
 fej:{nev:'Fejfordítás',le:'Lassan nézzen el az egyik oldalra, aztán a másikra. A válla maradjon nyugodtan.',f:szembol,poz:[ulS(),ulS({fordul:1})],ido:[1.6],tart:1,db:8,valt:1},
 kar:{nev:'Karemelés oldalra',le:'Emelje fel oldalt mindkét karját vállmagasságig, aztán lassan engedje le.',f:szembol,poz:[ulS({kar:[[12,6],[12,6]]}),ulS({kar:[[90,90],[90,90]]})],ido:[1.6],tart:.6,db:8},
 box:{nev:'Boxolás ülve',le:'Nyújtsa előre az egyik karját, húzza vissza, aztán jöjjön a másik.',f:oldalrol,poz:[ul({kar:[A(10,140),A(10,140)]}),ul({kar:[A(82,88),A(10,140)]})],ido:[.8],tart:.3,db:12,valt:1},
 menet:{nev:'Menetelés ülve',le:'Emelje fel felváltva a térdét, mintha menetelne. Kapaszkodjon a székbe.',f:oldalrol,poz:[ul({kar:[T(122,264),T(126,264)]}),ul({lab:[A(114,8),A(90,0)],kar:[T(122,264),T(126,264)]})],ido:[.9],tart:.3,db:12,valt:1},
 terd:{nev:'Térdnyújtás',le:'Nyújtsa ki előre az egyik lábát, tartsa meg egy kicsit, majd tegye le. Aztán a másikat.',f:oldalrol,poz:[ul(),ul({lab:[A(92,84),A(90,0)],fej:[72,0]})],ido:[1.5],tart:1.5,db:10,valt:1},
 boka:{nev:'Lábujjemelés',le:'A sarka maradjon a földön. Emelje fel a lábujjait, majd tegye le.',f:oldalrol,poz:[ul(),ul({fej:[28,28]})],ido:[.9],tart:.7,db:10},
 felall:{nev:'Felállás a székről',le:'Üljön előrébb. Dőljön kicsit előre, és álljon fel lassan. Segíthet a kezével is. Aztán lassan üljön vissza.',f:oldalrol,ket:1,
  poz:[ul({lab:[T(190,FOLD),T(196,FOLD)]}),ul({csipo:[152,244],dol:36,lab:[T(190,FOLD),T(196,FOLD)],kar:[T(222,236),T(226,236)]}),ul({csipo:[189,184.3],lab:[T(190,FOLD),T(196,FOLD)],kar:[T(198,190),T(204,190)]})],ido:[1.2,1.6],tart:1,db:6},
 sarok:{nev:'Sarokemelés',le:'Álljon a szék mögé, fogja a támláját. Emelkedjen lábujjhegyre, majd lassan ereszkedjen le.',f:oldalrol,poz:[al(),al({csipo:[142,172],fej:[-32,-32]})],ido:[1.4],tart:1,db:8},
 oldal:{nev:'Lábemelés oldalra',le:'Fogja a szék támláját. Emelje ki oldalra a külső lábát, majd tegye vissza. A törzse maradjon egyenes.',f:szembol,poz:[alS(),alS({lab:[24,2]})],ido:[1.4],tart:.7,db:8,fordulj:'Félidő. Most forduljon meg, és jöhet a másik lába.'},
 hatra:{nev:'Sarok hátra',le:'Fogja a szék támláját. Hajlítsa be a térdét, a sarkát emelje hátra, majd tegye le. Aztán a másikat.',f:oldalrol,poz:[al(),al({lab:[A(0,-78),A(0,0)],fej:[-60,0]})],ido:[1.3],tart:.6,db:10,valt:1},
 allomenet:{nev:'Menetelés állva',le:'Fogja a szék támláját. Emelje fel felváltva a térdét, csak amennyire kényelmes.',f:oldalrol,poz:[al(),al({lab:[A(42,-14),A(0,0)]})],ido:[1],tart:.3,db:12,valt:1},
 egyens:{nev:'Egyensúly',le:'Fogja a szék támláját. Tegye az egyik lábát a másik elé, egy vonalba. Nézzen előre, és maradjon így.',f:oldalrol,poz:[al(),al({csipo:[135,186],lab:[T(152,FOLD),T(112,FOLD)]})],ido:[1.8],tart:10,db:2,valt:1,mp:1},
 mell:{nev:'Mellkasnyitás',le:'Tárja szét a karját, és finoman húzza össze a lapockáit. Lélegezzen nyugodtan.',f:szembol,poz:[ulS(),ulS({kar:[[72,100],[72,100]]})],ido:[2],tart:10,db:2,mp:1},
 dol:{nev:'Oldalra hajlás',le:'Üljön stabilan a széken. Lógassa le a karját, és hajoljon lassan, csak kicsit oldalra.',f:szembol,poz:[ulS({kar:[[10,4],[10,4]]}),ulS({dol:15,kar:[[2,2],[18,8]]})],ido:[2],tart:4,db:4,valt:1,mp:1},
 comb:{nev:'Combnyújtás ülve',le:'Üljön előrébb. Nyújtsa előre az egyik lábát, sarka a földön. Egyenes háttal dőljön kicsit előre.',f:oldalrol,poz:[ul(),ul({dol:16,lab:[A(64,64),A(90,0)],fej:[62,0],kar:[T(212,250),T(204,240)]})],ido:[2],tart:12,db:2,valt:1,mp:1},
 vadli:{nev:'Vádlinyújtás',le:'Fogja a szék támláját. Lépjen hátra az egyik lábával, a sarka maradjon a földön. Az elülső térdét hajlítsa be kicsit.',f:oldalrol,poz:[al(),al({csipo:[142,200],dol:4,lab:[T(74,FOLD),T(162,FOLD)]})],ido:[2],tart:12,db:2,valt:1,mp:1}
};
const PR=[
 {nev:'Ülő torna',gy:['legzes','vall','fej','kar','box','menet','terd','boka']},
 {nev:'Erő és egyensúly',gy:['menet','felall','sarok','oldal','hatra','allomenet','egyens','legzes']},
 {nev:'Nyújtás',gy:['legzes','vall','fej','mell','dol','comb','vadli','legzes']}
];
const NAPI=[0,0,1,2,0,1,2]; // vasárnaptól szombatig
