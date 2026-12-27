/* ---------- Gyakorlatok ---------- */
const T=(x,y)=>({t:[x,y]}),A=(a,b)=>({a:[a,b]});
const ul=o=>({csipo:[130,262],dol:0,lab:[A(90,0),A(90,0)],fej:[0,0],kar:[T(188,246),T(192,246)],szek:[92,1,1],...o});
const al=o=>({csipo:[135,188],dol:0,lab:[A(0,0),A(0,0)],fej:[0,0],kar:[T(204,162),T(208,162)],szek:[210,1,1],...o});
const ulS=o=>({all:0,dol:0,vall:0,fordul:0,kar:[[22,-28],[22,-28]],...o});
const alS=o=>({all:1,dol:0,vall:0,fordul:0,kar:[[8,4],[45,45]],lab:[2,2],...o});
const fk=o=>({vall:84,hid:0,derek:0,has:0,rov:1,csuklo:0,lab:[T(264,0),T(264,0)],fej:[0,0],kar:[A(83,83),A(83,83)],...o});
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
 vadli:{nev:'Vádlinyújtás',le:'Lassan állj fel, és kapaszkodj két kézzel. Lépj hátra az egyik lábaddal, a sarkad maradjon lent. Az elülső térded hajoljon be.',allva:1,f:oldalrol,poz:[al(),al({csipo:[142,200],dol:4,lab:[T(74,FOLD),T(162,FOLD)]})],ido:[2],tart:12,db:4,valt:1,mp:1},
 evez:{nev:'Evezés ülve',le:'Nyújtsd előre a két karodat, aztán húzd hátra a könyöködet, mintha eveznél. Finoman húzd össze a lapockáidat.',f:oldalrol,poz:[ul({kar:[A(76,86),A(82,90)]}),ul({kar:[A(-38,88),A(-32,92)]})],ido:[1.6],tart:1,db:10},
 hajlit:{nev:'Karhajlítás',le:'Fogj két kis vizespalackot, vagy csináld üres kézzel. Hajlítsd be a könyöködet, majd lassan engedd le. A végén tedd le őket.',var:1,f:oldalrol,poz:[ul({pal:1,kar:[A(-4,14),A(4,22)]}),ul({pal:1,kar:[A(2,138),A(10,144)]})],ido:[1.7],tart:.6,db:10},
 nyul:{nev:'Magasra nyúlás',le:'Nyújtsd fel az egyik karodat, mintha a felső polcra nyúlnál, ameddig kényelmes. Engedd le, és jöhet a másik.',f:szembol,poz:[ulS({kar:[[12,6],[12,6]]}),ulS({dol:3,kar:[[164,174],[12,6]]})],ido:[2.2],tart:1.5,db:8,valt:1},
 guggol:{nev:'Kis guggolás',le:'Lassan állj fel, és kapaszkodj két kézzel a pultba vagy egy nehéz székbe. Kicsit hajlítsd be a térdedet, majd nyújtsd ki.',allva:1,f:oldalrol,poz:[al({lab:[T(135,344),T(135,344)]}),al({csipo:[113,206],dol:17,lab:[T(135,344),T(135,344)]})],ido:[2.2],tart:.6,db:6},
 hatul:{nev:'Lábemelés hátra',le:'Kapaszkodj két kézzel, és állj egyenesen. Emeld hátra az egyik lábadat nyújtva, majd tedd le. Aztán jöhet a másik.',allva:1,f:oldalrol,poz:[al(),al({dol:3,lab:[A(-22,-25),A(0,0)],fej:[-28,0]})],ido:[2.2],tart:1.5,db:10,valt:1},
 lep:{nev:'Oldallépés ülve',le:'Lépj ki oldalra az egyik lábaddal, és közben nyisd ki a karodat is. Lépj vissza, aztán jöhet a másik oldal.',f:szembol,poz:[ulS({lab:[[0,0],[0,0]]}),ulS({lab:[[0,0],[17,9]],kar:[[22,-28],[45,40]]}),ulS({lab:[[0,0],[34,0]],kar:[[22,-28],[72,98]]})],ido:[.6,.6],tart:.3,db:12,valt:1},
 taps:{nev:'Tapsolás',le:'Emeld fel a két kezedet, és tapsolj egyet magad előtt. Képzeld hozzá a kedvenc nótádat!',f:szembol,poz:[ulS({kar:[[42,-205],[42,-205]]}),ulS({kar:[[5,-144.5],[5,-144.5]]})],ido:[.8],tart:.2,db:12},
 koppint:{nev:'Sarokkoppintás',le:'Koppints előre az egyik sarkaddal, közben lendüljön a karod is. Húzd vissza a lábadat, és jöhet a másik.',f:oldalrol,poz:[ul({lab:[T(208,FOLD),T(208,FOLD)],kar:[A(8,96),A(8,96)]}),ul({lab:[T(252,338),T(208,FOLD)],fej:[34,0],kar:[A(-26,58),A(42,112)]})],ido:[.9],tart:.3,db:12,valt:1},
 fboka:{nev:'Lábfejmozgatás',le:'Feküdj hanyatt az ágyon, a telefon legyen melletted. Húzd magad felé mindkét lábfejedet, majd told el.',var:1,f:fekve,poz:[fk({lab:[T(335,0),T(335,0)],fej:[52,52]}),fk({lab:[T(335,0),T(335,0)],fej:[98,98]})],ido:[1.2],tart:.7,db:10},
 fcsuszo:{nev:'Sarokcsúsztatás',le:'Csúsztasd a sarkadat lassan a feneked felé, ameddig kényelmes, majd csúsztasd vissza. Aztán jöhet a másik lábad.',f:fekve,poz:[fk({lab:[T(335,0),T(335,0)],fej:[76,76]}),fk({lab:[T(262,0),T(335,0)],fej:[8,76]})],ido:[2.4],tart:.6,db:10,valt:1},
 fderek:{nev:'Derékleszorítás',le:'Húzd fel a két térdedet, a talpad legyen lent. Finoman nyomd a derekadat az ágyhoz, aztán lazíts. Lélegezz nyugodtan.',f:fekve,poz:[fk({derek:-1.3,rov:.5,csuklo:24,kar:[A(80,118),A(80,118)]}),fk({derek:1,hid:3,rov:.5,csuklo:24,kar:[A(80,118),A(80,118)]})],ido:[1.6],tart:3,db:8},
 fhid:{nev:'Csípőemelés',le:'A két térded maradjon felhúzva. Lassan emeld meg a csípődet, majd engedd le. Közben lélegezz.',f:fekve,poz:[fk(),fk({hid:19})],ido:[2.2],tart:3,db:6},
 fterd:{nev:'Térdemelés fekve',le:'A két talpad legyen lent. Emeld meg az egyik lábadat hajlított térddel, majd lassan tedd le. Aztán jöhet a másik.',f:fekve,poz:[fk(),fk({lab:[T(247,46),T(264,0)],fej:[8,0]})],ido:[1.8],tart:.6,db:10,valt:1},
 fkar:{nev:'Karemelés fekve',le:'Emeld fel a két karodat a plafon felé, és vidd hátra a fejed mellé, ameddig kényelmes. Aztán lassan engedd le.',f:fekve,poz:[fk({kar:[A(83,83),A(83,83)]}),fk({kar:[A(205,212),A(197,204)]})],ido:[2.6],tart:.8,db:8},
 flegzes:{nev:'Légzés fekve',le:'Tedd a kezed a hasadra, és lélegezz lassan. A végén fordulj az oldaladra, ülj fel, és ülj egy percet, mielőtt felállsz.',f:fekve,poz:[fk({rov:.5,csuklo:24,kar:[A(80,118),A(80,118)]}),fk({has:1,rov:.5,csuklo:24,kar:[A(80,127),A(80,127)]})],ido:[3],tart:.6,db:5}
};
const PR=[
 {nev:'Ülő torna',mi:'végig ülve',kep:'terd',gy:['vall','menet','fej','box','kar','terd','boka','legzes']},
 {nev:'Erő és egyensúly',mi:'állva',kep:'oldal',gy:['menet','boka','felall','sarok','hatra','oldal','egyens','legzes']},
 {nev:'Nyújtás',mi:'lassan, lazítva',kep:'mell',gy:['vall','menet','fej','mell','dol','comb','vadli','legzes']},
 {nev:'Kar és váll',mi:'végig ülve',kep:'hajlit',gy:['vall','menet','evez','hajlit','kar','box','mell','legzes']},
 {nev:'Láb és csípő',mi:'ülve és állva',kep:'guggol',gy:['menet','boka','terd','guggol','hatul','oldal','vadli','legzes']},
 {nev:'Derék és tartás',mi:'végig ülve',kep:'dol',gy:['vall','menet','nyul','evez','dol','mell','comb','legzes']},
 {nev:'Tánc a széken',mi:'vidáman, ülve',kep:'lep',gy:['vall','menet','lep','box','taps','koppint','kar','legzes']},
 {nev:'Fekvő torna',mi:'az ágyon fekve',kep:'fhid',fold:1,gy:['fboka','fcsuszo','fderek','fhid','fterd','fkar','flegzes']}
];
const NAPI=[2,1,5,4,3,1,6]; // vasárnaptól szombatig; láberősítés hétfőn, szerdán, pénteken; a fekvő tornát csak ő választhatja
