/* ---------- Gyakorlatok ---------- */
const T=(x,y)=>({t:[x,y]}),A=(a,b)=>({a:[a,b]});
const ul=o=>({csipo:[130,262],dol:0,lab:[A(90,0),A(90,0)],fej:[0,0],kar:[T(188,246),T(192,246)],szek:[92,1,1],...o});
const al=o=>({csipo:[135,188],dol:0,lab:[A(0,0),A(0,0)],fej:[0,0],kar:[T(204,162),T(208,162)],szek:[210,1,1],...o});
const ulS=o=>({all:0,dol:0,vall:0,fordul:0,kar:[[22,-28],[22,-28]],...o});
const alS=o=>({all:1,dol:0,vall:0,fordul:0,kar:[[8,4],[45,45]],lab:[2,2],...o});
// poz: a mozdulat állomásai; ido: mennyi idő alatt ér oda; tart: megtartás mp; db: ismétlés; valt: oldalcsere
const GY={
 legzes:{nev:'Mély légzés',le:'Vegyen levegőt, és közben emelje fel oldalt a karját, ameddig kényelmes. Kifújáskor lassan engedje le.',f:szembol,poz:[ulS({kar:[[14,8],[14,8]]}),ulS({kar:[[150,165],[150,165]]})],ido:[3],tart:.6,db:5},
 vall:{nev:'Vállemelés',le:'Üljön egyenesen. Húzza fel a két vállát a füle felé, aztán lazán engedje le.',f:szembol,poz:[ulS({kar:[[12,4],[12,4]]}),ulS({vall:17,kar:[[12,4],[12,4]]})],ido:[1.2],tart:.8,db:8},
 fej:{nev:'Fejfordítás',le:'Lassan fordítsa el a fejét az egyik oldalra, majd a másikra, ameddig kényelmes. Ha szédül, hagyja ki.',f:szembol,poz:[ulS(),ulS({fordul:1})],ido:[2.5],tart:2,db:6,valt:1},
 kar:{nev:'Karemelés oldalra',le:'Emelje fel oldalt a két karját, legfeljebb vállmagasságig, aztán lassan engedje le.',f:szembol,poz:[ulS({kar:[[12,6],[12,6]]}),ulS({kar:[[90,90],[90,90]]})],ido:[1.6],tart:1,db:8},
 box:{nev:'Boxolás ülve',le:'Nyújtsa előre az egyik karját, mintha boxolna, majd húzza vissza. Aztán jöhet a másik.',f:oldalrol,poz:[ul({kar:[A(10,140),A(10,140)]}),ul({kar:[A(82,88),A(10,140)]})],ido:[.8],tart:.3,db:12,valt:1},
 menet:{nev:'Menetelés ülve',le:'Fogja meg a szék szélét, és emelgesse felváltva a térdét, mintha menetelne. Elég, ha csak kicsit emeli.',f:oldalrol,poz:[ul({kar:[T(122,264),T(126,264)]}),ul({lab:[A(106,4),A(90,0)],kar:[T(122,264),T(126,264)]})],ido:[1],tart:.3,db:12,valt:1},
 terd:{nev:'Térdnyújtás',le:'Nyújtsa ki előre az egyik lábát, tartsa ott egy kicsit, majd lassan tegye le. Aztán jöhet a másik.',f:oldalrol,poz:[ul(),ul({lab:[A(92,84),A(90,0)],fej:[72,0]})],ido:[2.2],tart:1.5,db:10,valt:1},
 boka:{nev:'Lábfejemelés',le:'A sarka maradjon a földön. Húzza fel mindkét lábfejét, majd lassan engedje le.',f:oldalrol,poz:[ul(),ul({fej:[28,28]})],ido:[.9],tart:.7,db:10},
 felall:{nev:'Felállás a székről',le:'Üljön előrébb. Támaszkodjon a szék ülőkéjére vagy a combjára, és lassan álljon fel. Várjon kicsit, majd lassan üljön vissza.',f:oldalrol,ket:1,
  poz:[ul({lab:[T(190,FOLD),T(196,FOLD)]}),ul({csipo:[152,244],dol:36,lab:[T(190,FOLD),T(196,FOLD)],kar:[T(188,246),T(192,246)]}),ul({csipo:[189,184.3],lab:[T(190,FOLD),T(196,FOLD)],kar:[T(198,190),T(204,190)]})],ido:[1.5,2],tart:3,db:5},
 sarok:{nev:'Sarokemelés',le:'Lassan álljon fel, és kapaszkodjon két kézzel a pultba vagy egy nehéz székbe. Emelkedjen lábujjhegyre, majd ereszkedjen vissza.',allva:1,f:oldalrol,poz:[al(),al({csipo:[142,172],fej:[-32,-32]})],ido:[2.5],tart:2,db:8},
 oldal:{nev:'Lábemelés oldalra',le:'Álljon oldalt a pult vagy a szék mellé, és kapaszkodjon. Emelje oldalra a külső lábát, majd lassan tegye vissza.',allva:1,f:szembol,poz:[alS(),alS({lab:[24,2]})],ido:[2.5],tart:.7,db:8,fordulj:'Most lassan forduljon meg. Kapaszkodjon közben is. Jöhet a másik lába.'},
 hatra:{nev:'Térdhajlítás állva',le:'Kapaszkodjon két kézzel. Hajlítsa be az egyik térdét, emelje hátra a sarkát, majd tegye le. Aztán jöhet a másik.',allva:1,f:oldalrol,poz:[al(),al({lab:[A(0,-78),A(0,0)],fej:[-60,0]})],ido:[2.2],tart:.6,db:10,valt:1},
 egyens:{nev:'Egyensúlyozás',le:'Kapaszkodjon két kézzel. Tegye az egyik lábát kicsit a másik elé. Ha biztosan áll, teheti egy vonalba. Nézzen előre.',allva:1,f:oldalrol,poz:[al(),al({csipo:[135,186],lab:[T(152,FOLD),T(112,FOLD)]})],ido:[1.8],tart:10,db:4,valt:1,mp:1},
 mell:{nev:'Mellkasnyitás',le:'Üljön egyenesen. Tárja szét a karját, és finoman húzza össze a lapockáit. Közben lélegezzen nyugodtan.',f:szembol,poz:[ulS(),ulS({kar:[[72,100],[72,100]]})],ido:[2],tart:8,db:3,mp:1},
 dol:{nev:'Oldalra hajlás',le:'Üljön a szék közepére, a karját engedje le. Hajoljon lassan egy kicsit oldalra, majd vissza. Aztán a másik oldalra.',f:szembol,poz:[ulS({kar:[[10,4],[10,4]]}),ulS({dol:12,kar:[[2,2],[18,8]]})],ido:[2],tart:2,db:6,valt:1},
 comb:{nev:'Combnyújtás ülve',le:'Üljön előrébb. Nyújtsa ki az egyik lábát, a sarka legyen a földön. Egyenes háttal, csípőből dőljön kicsit előre.',f:oldalrol,poz:[ul(),ul({dol:16,lab:[T(266,338),A(90,0)],fej:[62,0],kar:[T(186,268),T(194,246)]})],ido:[2],tart:12,db:4,valt:1,mp:1},
 vadli:{nev:'Vádlinyújtás',le:'Lassan álljon fel, és kapaszkodjon két kézzel. Lépjen hátra az egyik lábával, a sarka maradjon lent. Az elülső térde hajoljon be.',allva:1,f:oldalrol,poz:[al(),al({csipo:[142,200],dol:4,lab:[T(74,FOLD),T(162,FOLD)]})],ido:[2],tart:12,db:4,valt:1,mp:1}
};
const PR=[
 {nev:'Ülő torna',gy:['vall','menet','fej','box','kar','terd','boka','legzes']},
 {nev:'Erő és egyensúly',gy:['menet','boka','felall','sarok','hatra','oldal','egyens','legzes']},
 {nev:'Nyújtás',gy:['vall','menet','fej','mell','dol','comb','vadli','legzes']}
];
const NAPI=[2,1,0,1,2,1,0]; // vasárnaptól szombatig; erő hétfőn, szerdán, pénteken, köztük könnyebb nap
