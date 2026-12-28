/* ---------- Gyakorlatok ---------- */
const T=(x,y)=>({t:[x,y]}),A=(a,b)=>({a:[a,b]});
const ul=o=>({csipo:[130,262],dol:0,lab:[A(90,0),A(90,0)],fej:[0,0],kar:[T(188,246),T(192,246)],szek:[92,1,1],...o});
const al=o=>({csipo:[135,188],dol:0,lab:[A(0,0),A(0,0)],fej:[0,0],kar:[T(204,162),T(208,162)],szek:[210,1,1],...o});
const ulS=o=>({csatt:0,all:0,dol:0,vall:0,fordul:0,kar:[[22,-28],[22,-28]],...o});
const alS=o=>({all:1,dol:0,vall:0,fordul:0,kar:[[8,4],[45,45]],lab:[2,2],...o});
const fk=o=>({vall:84,hid:0,derek:0,has:0,rov:1,csuklo:0,lab:[T(264,0),T(264,0)],fej:[0,0],kar:[A(83,83),A(83,83)],...o});
// oldalnézet a szemből nehezen látható mozdulatokhoz: ugyanazok az állomások, oldalról
const ON=(...k)=>k.map(([a,b])=>ul({kar:[A(a,b),A(a+5,b+4)]}));
const MAS={kesz:[14,128],nyit:[-22,70],taps:[42,96],fel:[158,168],le:[0,14],hat:[-34,40]};
// szo: a mozdulat két fele szóban, az első két ismétlésnél hangzik el, a légzésnél végig
// mas: az oldalnézet állomásai; poz: a mozdulat állomásai; ido: mennyi idő alatt ér oda; tart: megtartás mp; db: ismétlés; valt: oldalcsere
const GY={
 legzes:{szo:['Szívd be.','Fújd ki.'],nev:'Mély légzés',le:'Vegyél levegőt, és közben emeld fel oldalt a karodat, ameddig kényelmes. Kifújáskor lassan engedd le.',f:szembol,poz:[ulS({kar:[[14,8],[14,8]]}),ulS({kar:[[150,165],[150,165]]})],ido:[3],tart:.6,db:5},
 vall:{szo:['Fel.','Le.'],nev:'Vállemelés',le:'Ülj egyenesen. Húzd fel a két válladat, ameddig kényelmes, aztán lazán engedd le.',f:szembol,poz:[ulS({kar:[[12,4],[12,4]]}),ulS({vall:17,kar:[[12,4],[12,4]]})],ido:[1.2],tart:.8,db:8},
 fej:{szo:['Oldalra.','Vissza.'],nev:'Fejfordítás',le:'Fordítsd el a fejedet lassan az egyik oldalra, majd a másikra, ameddig kényelmes. Ha szédülsz, hagyd ki.',f:szembol,poz:[ulS(),ulS({fordul:1})],ido:[2.5],tart:2,db:6,valt:1},
 kar:{szo:['Fel.','Le.'],nev:'Karemelés oldalra',le:'Emeld fel oldalt a két karodat, legfeljebb vállmagasságig, aztán lassan engedd le.',f:szembol,poz:[ulS({kar:[[12,6],[12,6]]}),ulS({kar:[[90,90],[90,90]]})],ido:[1.6],tart:1,db:8},
 box:{nev:'Boxolás ülve',le:'Nyújtsd előre az egyik karodat, mintha boxolnál, majd húzd vissza. Aztán jöhet a másik.',f:oldalrol,poz:[ul({kar:[A(10,140),A(10,140)]}),ul({kar:[A(82,88),A(10,140)]})],ido:[.8],tart:.3,db:12,valt:1},
 menet:{szo:['Fel.','Le.'],nev:'Menetelés ülve',le:'Fogd meg a szék szélét, és emelgesd felváltva a térdedet, mintha menetelnél. Elég, ha csak kicsit emeled.',f:oldalrol,poz:[ul({kar:[T(122,264),T(126,264)]}),ul({lab:[A(106,4),A(90,0)],kar:[T(122,264),T(126,264)]})],ido:[1],tart:.3,db:12,valt:1},
 terd:{szo:['Ki.','Be.'],nev:'Térdnyújtás',le:'Nyújtsd ki előre az egyik lábadat, tartsd ott egy kicsit, majd lassan tedd le. Aztán jöhet a másik.',f:oldalrol,poz:[ul(),ul({lab:[A(92,84),A(90,0)],fej:[72,0]})],ido:[2.2],tart:1.5,db:10,valt:1},
 boka:{szo:['Fel.','Le.'],nev:'Lábfejemelés',le:'A sarkad maradjon a földön. Húzd fel mindkét lábfejedet, majd lassan engedd le.',f:oldalrol,poz:[ul(),ul({fej:[28,28]})],ido:[.9],tart:.7,db:10},
 felall:{szo:['Állj fel.','Ülj vissza.'],nev:'Felállás a székről',le:'Ülj előrébb. Támaszkodj a szék ülőkéjére vagy a lábadra, és lassan állj fel. Várj kicsit, majd lassan ülj vissza.',f:oldalrol,ket:1,
  poz:[ul({lab:[T(190,FOLD),T(196,FOLD)]}),ul({csipo:[152,244],dol:36,lab:[T(190,FOLD),T(196,FOLD)],kar:[T(188,246),T(192,246)]}),ul({csipo:[189,184.3],lab:[T(190,FOLD),T(196,FOLD)],kar:[T(198,190),T(204,190)]})],ido:[1.5,2],tart:3,db:5},
 sarok:{szo:['Fel.','Le.'],nev:'Sarokemelés',le:'Lassan állj fel, és kapaszkodj két kézzel a pultba vagy egy nehéz székbe. Emelkedj lábujjhegyre, majd ereszkedj vissza.',allva:1,f:oldalrol,poz:[al(),al({csipo:[142,172],fej:[-32,-32]})],ido:[2.5],tart:2,db:8},
 oldal:{szo:['Fel.','Le.'],nev:'Lábemelés oldalra',le:'Állj oldalt a pult vagy a szék mellé, és kapaszkodj. Emeld oldalra a külső lábadat, majd lassan tedd vissza.',allva:1,f:szembol,poz:[alS(),alS({lab:[24,2]})],ido:[2.5],tart:.7,db:8,fordulj:'Most lassan fordulj meg. Kapaszkodj közben is. Jöhet a másik lábad.'},
 hatra:{szo:['Fel.','Le.'],nev:'Térdhajlítás állva',le:'Kapaszkodj két kézzel. Hajlítsd be az egyik térdedet, emeld hátra a sarkadat, majd tedd le. Aztán jöhet a másik.',allva:1,f:oldalrol,poz:[al(),al({lab:[A(0,-78),A(0,0)],fej:[-60,0]})],ido:[2.2],tart:.6,db:10,valt:1},
 egyens:{nev:'Egyensúlyozás',le:'Kapaszkodj két kézzel. Tedd az egyik lábadat kicsit a másik elé. Ha biztosan állsz, teheted egy vonalba. Nézz előre.',allva:1,f:oldalrol,poz:[al(),al({csipo:[135,186],lab:[T(152,FOLD),T(112,FOLD)]})],ido:[1.8],tart:10,db:4,valt:1,mp:1},
 mell:{nev:'Mellkasnyitás',le:'Ülj egyenesen. Tárd szét a karodat, és finoman húzd össze a lapockáidat. Közben lélegezz nyugodtan.',f:szembol,poz:[ulS(),ulS({kar:[[72,100],[72,100]]})],ido:[2],tart:8,db:3,mp:1},
 dol:{szo:['Hajolj.','Vissza.'],nev:'Oldalra hajlás',le:'Ülj a szék közepére, a karodat engedd le. Hajolj lassan egy kicsit oldalra, majd vissza. Aztán a másik oldalra.',f:szembol,poz:[ulS({kar:[[10,4],[10,4]]}),ulS({dol:12,kar:[[2,2],[18,8]]})],ido:[2],tart:2,db:6,valt:1},
 comb:{nev:'Lábnyújtás ülve',le:'Ülj előrébb. Nyújtsd ki az egyik lábadat, a sarkad legyen a földön. Egyenes háttal, csípőből dőlj kicsit előre.',f:oldalrol,poz:[ul(),ul({dol:16,lab:[T(266,338),A(90,0)],fej:[62,0],kar:[T(186,268),T(194,246)]})],ido:[2],tart:12,db:4,valt:1,mp:1},
 vadli:{nev:'Vádlinyújtás',le:'Lassan állj fel, és kapaszkodj két kézzel. Lépj hátra az egyik lábaddal, a sarkad maradjon lent. Az elülső térded hajoljon be.',allva:1,f:oldalrol,poz:[al(),al({csipo:[142,200],dol:4,lab:[T(74,FOLD),T(162,FOLD)]})],ido:[2],tart:12,db:4,valt:1,mp:1},
 evez:{szo:['Húzd hátra.','Nyújtsd előre.'],nev:'Evezés ülve',le:'Nyújtsd előre a két karodat, aztán húzd hátra a könyöködet, mintha eveznél. Finoman húzd össze a lapockáidat.',f:oldalrol,poz:[ul({kar:[A(76,86),A(82,90)]}),ul({kar:[A(-38,88),A(-32,92)]})],ido:[1.6],tart:1,db:10},
 hajlit:{szo:['Be.','Ki.'],nev:'Karhajlítás',le:'Fogj két kis vizespalackot, vagy csináld üres kézzel. Hajlítsd be a könyöködet, majd lassan engedd le. A végén tedd le őket.',var:1,f:oldalrol,poz:[ul({pal:1,kar:[A(-4,14),A(4,22)]}),ul({pal:1,kar:[A(2,138),A(10,144)]})],ido:[1.7],tart:.6,db:10},
 nyul:{szo:['Fel.','Le.'],nev:'Magasra nyúlás',le:'Nyújtsd fel az egyik karodat, mintha a felső polcra nyúlnál, ameddig kényelmes. Engedd le, és jöhet a másik.',f:szembol,poz:[ulS({kar:[[12,6],[12,6]]}),ulS({dol:3,kar:[[164,174],[12,6]]})],ido:[2.2],tart:1.5,db:8,valt:1},
 guggol:{szo:['Le.','Fel.'],nev:'Kis guggolás',le:'Lassan állj fel, és kapaszkodj két kézzel a pultba vagy egy nehéz székbe. Kicsit hajlítsd be a térdedet, majd nyújtsd ki.',allva:1,f:oldalrol,poz:[al({lab:[T(135,344),T(135,344)]}),al({csipo:[113,206],dol:17,lab:[T(135,344),T(135,344)]})],ido:[2.2],tart:.6,db:6},
 hatul:{szo:['Fel.','Le.'],nev:'Lábemelés hátra',le:'Kapaszkodj két kézzel, és állj egyenesen. Emeld hátra az egyik lábadat nyújtva, majd tedd le. Aztán jöhet a másik.',allva:1,f:oldalrol,poz:[al(),al({dol:3,lab:[A(-22,-25),A(0,0)],fej:[-28,0]})],ido:[2.2],tart:1.5,db:10,valt:1},
 lep:{nev:'Oldallépés ülve',le:'Lépj ki oldalra az egyik lábaddal, és közben nyisd ki a karodat is. Lépj vissza, aztán jöhet a másik oldal.',f:szembol,poz:[ulS({lab:[[0,0],[0,0]]}),ulS({lab:[[0,0],[17,9]],kar:[[22,-28],[45,40]]}),ulS({lab:[[0,0],[34,0]],kar:[[22,-28],[72,98]]})],ido:[.6,.6],tart:.3,db:12,valt:1},
 taps:{nev:'Tapsolás',le:'Emeld a két kezedet a mellkasod elé, nyisd szét, aztán tapsolj egyet. Képzeld hozzá a kedvenc nótádat!',f:szembol,poz:[ulS({kar:[[46,-192],[46,-192]]}),ulS({csatt:1,kar:[[10,-138],[10,-138]]})],mas:ON(MAS.kesz,MAS.taps),ido:[.8],tart:.2,db:12},
 // hurok: a mozdulatsor állomásról állomásra megy, a végén vissza az elsőre
 leptaps:{nev:'Lépés tapssal',le:'Lépj ki oldalra, és tárd ki a karodat. Lépj vissza, és tapsolj egyet. Aztán jöhet a másik oldal.',f:szembol,hurok:1,poz:[ulS({lab:[[0,0],[0,0]],kar:[[46,-192],[46,-192]]}),ulS({lab:[[0,0],[17,9]],kar:[[57,-233],[57,-233]]}),ulS({lab:[[0,0],[34,0]],kar:[[72,-262],[72,-262]]}),ulS({lab:[[0,0],[17,9]],kar:[[57,-233],[57,-233]]}),ulS({lab:[[0,0],[0,0]],kar:[[46,-192],[46,-192]]}),ulS({lab:[[0,0],[0,0]],csatt:1,kar:[[10,-138],[10,-138]]})],lepes:['Lépj ki','Lépj ki','Vissza','Vissza','Taps','Taps'],ido:[.45,.45,.45,.45,.45,.45],tart:.2,db:12,valt:1},
 csardas:{nev:'Csárdáslépés',le:'Lépj ki oldalra kétszer egymás után, aztán tapsolj egyet. Utána ugyanígy a másik lábaddal.',f:szembol,hurok:1,poz:[ulS({lab:[[0,0],[0,0]],kar:[[46,-192],[46,-192]]}),ulS({lab:[[0,0],[17,9]],kar:[[46,-192],[46,-192]]}),ulS({lab:[[0,0],[34,0]],kar:[[46,-192],[46,-192]]}),ulS({lab:[[0,0],[17,9]],kar:[[46,-192],[46,-192]]}),ulS({lab:[[0,0],[0,0]],kar:[[46,-192],[46,-192]]}),ulS({lab:[[0,0],[17,9]],kar:[[46,-192],[46,-192]]}),ulS({lab:[[0,0],[34,0]],kar:[[46,-192],[46,-192]]}),ulS({lab:[[0,0],[17,9]],kar:[[46,-192],[46,-192]]}),ulS({lab:[[0,0],[0,0]],kar:[[46,-192],[46,-192]]}),ulS({lab:[[0,0],[0,0]],csatt:1,kar:[[10,-138],[10,-138]]})],mas:ON(MAS.kesz,MAS.kesz,MAS.kesz,MAS.kesz,MAS.kesz,MAS.kesz,MAS.kesz,MAS.kesz,MAS.kesz,MAS.taps),lepes:['Lépj ki','Lépj ki','Vissza','Vissza','Még egyszer','Még egyszer','Vissza','Vissza','Taps','Taps'],ido:[.4,.4,.4,.4,.4,.4,.4,.4,.45,.45],tart:.2,db:10,valt:1},
 ringat:{nev:'Ringatózás',le:'Emeld fel a két karodat, és ringasd magad lassan egyik oldalra, majd a másikra, mint egy keringőben.',f:szembol,poz:[ulS({kar:[[95,-200],[95,-200]]}),ulS({dol:8,kar:[[112,-185],[82,-222]]})],ido:[1.2],tart:.3,db:8,valt:1},
 nagytanc:{nev:'Nagy tánc',le:'Lépj ki tárt karral, és lépj vissza. Emeld magasba a karodat, és tapsolj egyet. Aztán jöhet a másik oldal.',f:szembol,hurok:1,poz:[ulS({lab:[[0,0],[0,0]],kar:[[46,-192],[46,-192]]}),ulS({lab:[[0,0],[17,9]],kar:[[57,-233],[57,-233]]}),ulS({lab:[[0,0],[34,0]],kar:[[72,-262],[72,-262]]}),ulS({lab:[[0,0],[17,9]],kar:[[57,-233],[57,-233]]}),ulS({lab:[[0,0],[0,0]],kar:[[46,-192],[46,-192]]}),ulS({lab:[[0,0],[0,0]],kar:[[166,-184],[166,-184]]}),ulS({lab:[[0,0],[0,0]],kar:[[46,-192],[46,-192]]}),ulS({lab:[[0,0],[0,0]],csatt:1,kar:[[10,-138],[10,-138]]})],lepes:['Lépj ki','Lépj ki','Vissza','Vissza','Karok fel','Karok le','Taps','Taps'],ido:[.5,.5,.5,.5,.9,.8,.45,.45],tart:.2,db:8,valt:1},
 koppint:{nev:'Sarokkoppintás',le:'Koppints előre az egyik sarkaddal, közben lendüljön a karod is. Húzd vissza a lábadat, és jöhet a másik.',f:oldalrol,poz:[ul({lab:[T(208,FOLD),T(208,FOLD)],kar:[A(8,96),A(8,96)]}),ul({lab:[T(252,338),T(208,FOLD)],fej:[34,0],kar:[A(-26,58),A(42,112)]})],ido:[.9],tart:.3,db:12,valt:1},
 fboka:{nev:'Lábfejmozgatás',le:'Feküdj hanyatt az ágyon, a telefon legyen melletted. Húzd magad felé mindkét lábfejedet, majd told el.',var:1,f:fekve,poz:[fk({lab:[T(335,0),T(335,0)],fej:[52,52]}),fk({lab:[T(335,0),T(335,0)],fej:[98,98]})],ido:[1.2],tart:.7,db:10},
 fcsuszo:{szo:['Húzd fel.','Vissza.'],nev:'Sarokcsúsztatás',le:'Csúsztasd a sarkadat lassan a feneked felé, ameddig kényelmes, majd csúsztasd vissza. Aztán jöhet a másik lábad.',f:fekve,poz:[fk({lab:[T(335,0),T(335,0)],fej:[76,76]}),fk({lab:[T(262,0),T(335,0)],fej:[8,76]})],ido:[2.4],tart:.6,db:10,valt:1},
 fderek:{szo:['Nyomd le.','Lazíts.'],nev:'Derékleszorítás',le:'Húzd fel a két térdedet, a talpad legyen lent. Finoman nyomd a derekadat az ágyhoz, aztán lazíts. Lélegezz nyugodtan.',f:fekve,poz:[fk({derek:-1.3,rov:.5,csuklo:24,kar:[A(80,118),A(80,118)]}),fk({derek:1,hid:3,rov:.5,csuklo:24,kar:[A(80,118),A(80,118)]})],ido:[1.6],tart:3,db:8},
 fhid:{szo:['Fel.','Le.'],nev:'Csípőemelés',le:'A két térded maradjon felhúzva. Lassan emeld meg a csípődet, majd engedd le. Közben lélegezz.',f:fekve,poz:[fk(),fk({hid:19})],ido:[2.2],tart:3,db:6},
 fterd:{szo:['Fel.','Le.'],nev:'Térdemelés fekve',le:'A két talpad legyen lent. Emeld meg az egyik lábadat hajlított térddel, majd lassan tedd le. Aztán jöhet a másik.',f:fekve,poz:[fk(),fk({lab:[T(247,46),T(264,0)],fej:[8,0]})],ido:[1.8],tart:.6,db:10,valt:1},
 fkar:{szo:['Fel.','Le.'],nev:'Karemelés fekve',le:'Emeld fel a két karodat a plafon felé, és vidd hátra a fejed mellé, ameddig kényelmes. Aztán lassan engedd le.',f:fekve,poz:[fk({kar:[A(83,83),A(83,83)]}),fk({kar:[A(205,212),A(197,204)]})],ido:[2.6],tart:.8,db:8},
 flegzes:{szo:['Szívd be.','Fújd ki.'],nev:'Légzés fekve',le:'Tedd a kezed a hasadra, és lélegezz lassan. A végén fordulj az oldaladra, ülj fel, és ülj egy percet, mielőtt felállsz.',f:fekve,poz:[fk({rov:.5,csuklo:24,kar:[A(80,118),A(80,118)]}),fk({has:1,rov:.5,csuklo:24,kar:[A(80,127),A(80,127)]})],ido:[3],tart:.6,db:5}
};
/* ---------- Kéz és láb: a kéz és a láb egyszerre mást csinál ---------- */
// L: láb szemből [oldalra, fel, térdemelés]; csucs: a kis képen látható pillanat; masvb: a betétkép kivágása
const KL=o=>ulS({kar:[[12,6],[12,6]],lab:[[0,0],[0,0]],...o}),
 KM=o=>ul({csatt:0,kar:[T(172,188),T(176,188)],...o}),KT={csatt:1,kar:[T(212,184),T(216,184)]},
 KSZ=ulS({kar:[[46,-192],[46,-192]]}),KSZT=ulS({csatt:1,kar:[[10,-138],[10,-138]]}),
 TF=[A(110,4),A(90,0)],TM=[A(90,0),A(110,4)],
 KS=o=>ul({lab:[T(208,FOLD),T(208,FOLD)],...o}),
 KH={kar:[A(-20,150),A(-20,150)]},
 KK=o=>ulS({kar:[[40,-190],[40,-190]],lab:[[0,0,0],[0,0,0]],...o});
Object.assign(GY,{
 kklep:{nev:'Láb ki, kar fel',le:'Lépj ki oldalra az egyik lábaddal, és közben emeld fel a másik oldali karodat. Engedd le, lépj vissza, és jöhet fordítva.',f:szembol,hurok:1,
  poz:[KL(),KL({lab:[[0,0],[17,9]],kar:[[88,90],[12,6]]}),KL({lab:[[0,0],[34,0]],kar:[[162,172],[12,6]]}),KL({lab:[[0,0],[34,0]],kar:[[162,172],[12,6]]}),KL({lab:[[0,0],[17,9]],kar:[[88,90],[12,6]]})],
  ido:[.6,.6,.5,.6,.6],lepes:['Láb ki, kar fel','Láb ki, kar fel','Láb ki, kar fel','Vissza','Vissza'],tart:.3,db:10,valt:1},
 kktaps:{nev:'Menetelés tapssal',le:'Menetelj ülve, és minden térdemelésnél tapsolj egyet a mellkasod előtt. Elég, ha csak kicsit emeled a térdedet.',f:oldalrol,hurok:1,
  poz:[KM(),KM({lab:TF,...KT}),KM({lab:TF,...KT})],mas:[KSZ,KSZT,KSZT],
  ido:[.8,.3,.8],lepes:['Térd fel, taps','Térd fel, taps','Térd le'],tart:.3,db:12,valt:1},
 kksarok:{nev:'Sarok és tárt kar',le:'Koppints előre az egyik sarkaddal, és közben tárd szét a két karodat. Aztán húzd vissza a lábadat és a karodat is.',f:szembol,hurok:1,
  poz:[KL({kar:[[46,-192],[46,-192]]}),KL({lab:[[0,-8],[0,0]],kar:[[72,-262],[72,-262]]}),KL({lab:[[0,-8],[0,0]],kar:[[72,-262],[72,-262]]})],
  mas:[KS(KH),KS({lab:[T(252,338),T(208,FOLD)],fej:[34,0],...KH}),KS({lab:[T(252,338),T(208,FOLD)],fej:[34,0],...KH})],masvb:'142 218 146 146',
  ido:[.9,.4,.9],lepes:['Sarok, karok szét','Sarok, karok szét','Vissza'],tart:.3,db:10,valt:1},
 kkbox:{nev:'Boxolás koppintással',le:'Nyújtsd előre az egyik karodat, mintha boxolnál, és közben a másik oldali sarkaddal koppints előre. Aztán fordítva.',f:oldalrol,hurok:1,
  poz:[KS({kar:[A(10,140),A(10,140)]}),KS({lab:[T(208,FOLD),T(252,338)],fej:[0,34],kar:[A(82,88),A(10,140)]}),KS({lab:[T(208,FOLD),T(252,338)],fej:[0,34],kar:[A(82,88),A(10,140)]})],
  ido:[.9,.4,.9],lepes:['Ököl és sarok','Ököl és sarok','Vissza'],tart:.3,db:12,valt:1},
 kkterd:{nev:'Kéz a másik térdre',le:'Emeld meg az egyik térdedet, és érintsd meg a másik oldali kezeddel. Maradj egyenes háttal, a térded jöjjön a kezedhez.',f:szembol,hurok:1,csucs:1.2,
  poz:[KK(),KK({lab:[[0,0,0],[0,0,30]],kar:[[-12,-63],[40,-190]]}),KK({lab:[[0,0,0],[0,0,30]],kar:[[-12,-63],[40,-190]]})],
  ido:[1.1,.5,1.1],lepes:['Kéz a térdre','Kéz a térdre','Vissza'],tart:.4,db:10,valt:1},
 kkcsere:{nev:'Egyik fel, másik ki',le:'Az egyik karodat emeld fel, a másikat nyújtsd oldalra. Cseréld meg a kettőt, aztán engedd le mindkettőt.',f:szembol,hurok:1,
  poz:[KL(),KL({kar:[[162,172],[90,90]]}),KL({kar:[[162,172],[90,90]]}),KL({kar:[[90,90],[162,172]]}),KL({kar:[[90,90],[162,172]]})],
  ido:[1.4,.7,1.3,.7,1.4],lepes:['Egyik fel, másik ki','Egyik fel, másik ki','Csere','Csere','Engedd le'],tart:.6,db:8,valt:1},
 kkharom:{nev:'Harmadikra taps',le:'Menetelj ülve. Két térdemelés taps nélkül, a harmadiknál tapsolj egyet. Így a taps mindig másik lábra jut.',f:oldalrol,hurok:1,
  poz:[KM(),KM({lab:TF}),KM(),KM({lab:TM}),KM(),KM({lab:TF,...KT}),KM({lab:TF,...KT})],mas:[KSZ,KSZ,KSZ,KSZ,KSZ,KSZT,KSZT],
  ido:[.75,.7,.75,.7,.75,.3,.75],lepes:['Egy','Egy','Kettő','Kettő','Három, taps!','Három, taps!','Térd le'],szol:1,tart:.2,db:8,valt:1}
});
/* ---------- Mozdulatsor: négy mozdulat, amik egymásra épülnek; hetente másik sor jön ---------- */
// egy mozdulat: a neve, az állomásai [póz, mp] párokban, és a visszatérés ideje; a le a részek magyarázata; mindig az alaphelyzetbe tér vissza
const SA=o=>ulS({kar:[[12,6],[12,6]],lab:[[0,0],[0,0]],...o}),SO=o=>ul({kar:[A(12,40),A(16,44)],...o});
const SOROK=[
 {nev:'Nagy nyújtózás',f:szembol,alap:SA(),
  le:['Emeld magasra a két karodat, ameddig kényelmes, majd engedd le.',
   'Emeld magasra a két karodat, engedd le, aztán tárd ki őket oldalra.',
   'Emeld fel a két karodat, tárd ki őket oldalra, aztán hajolj egy kicsit oldalra.',
   'Emeld fel a két karodat, tárd ki őket oldalra, hajolj egy kicsit oldalra, és a végén tapsolj egyet.',
   'Emeld fel a két karodat, tárd ki őket oldalra, hajolj egy kicsit oldalra, és tapsolj egyet.'],
  m:[
  ['Karok fel',[[SA({kar:[[158,168],[158,168]]}),1.5]],1.4],
  ['Karok oldalra',[[SA({kar:[[90,90],[90,90]]}),1.2]],1.1],
  ['Hajolj oldalra',[[SA({dol:10,kar:[[2,2],[18,8]]}),1.3]],1.2],
  ['Taps',[[SA({csatt:1,kar:[[10,-138],[10,-138]]}),.8]],.8]]},
 {nev:'Lépés és taps',f:szembol,alap:SA(),
  le:['Lépj ki oldalra az egyik lábaddal, majd lépj vissza.',
   'Lépj ki oldalra az egyik lábaddal, lépj vissza, aztán emeld fel a másik oldali karodat.',
   'Lépj ki az egyik lábaddal, emeld fel a másik oldali karodat, aztán húzd fel mindkét válladat.',
   'Lépj ki, emeld fel a másik oldali karodat, húzd fel a válladat, és a végén tapsolj egyet.',
   'Kilépsz az egyik lábaddal, felemeled a másik oldali karodat, felhúzod a válladat, és tapsolsz egyet.'],
  m:[
  ['Lépj ki',[[SA({lab:[[0,0],[17,9]]}),.5],[SA({lab:[[0,0],[34,0]]}),.5],[SA({lab:[[0,0],[17,9]]}),.5]],.5],
  ['Másik kar fel',[[SA({dol:3,kar:[[162,172],[12,6]]}),1.4]],1.2],
  ['Vállak fel',[[SA({vall:17}),.9]],.9],
  ['Taps',[[SA({csatt:1,kar:[[10,-138],[10,-138]]}),.8]],.8]]},
 {nev:'Evezős',f:oldalrol,alap:SO(),
  le:['Emeld előre a két karodat, majd húzd hátra a könyöködet, mintha eveznél.',
   'Evezz egyet a két karoddal, aztán emeld előre az egyik lábadat, és tedd le.',
   'Evezz egyet, emeld előre az egyik lábadat, aztán üss előre az egyik karoddal, mintha boxolnál.',
   'Evezz egyet, emeld előre a lábadat, üss előre, és a végén emeld meg az egyik térdedet.',
   'Evezel egyet, előre emeled az egyik lábadat, előre ütsz az egyik karoddal, és megemeled a térdedet.'],
  m:[
  ['Evezz',[[SO({kar:[A(76,86),A(82,90)]}),1],[SO({kar:[A(-38,88),A(-32,92)]}),1.2]],.8],
  ['Láb előre',[[SO({lab:[A(92,84),A(90,0)],fej:[72,0]}),1.6]],1.6],
  ['Üss előre',[[SO({kar:[A(10,140),A(10,140)]}),.7],[SO({kar:[A(82,88),A(10,140)]}),.7],[SO({kar:[A(10,140),A(10,140)]}),.6]],.6],
  ['Térd fel',[[SO({lab:[A(106,4),A(90,0)]}),1]],1]]},
 {nev:'Nagy séta',f:oldalrol,alap:SO(),
  le:['Emeld meg az egyik térdedet, és lendítsd a karodat, mintha sétálnál.',
   'Emeld meg az egyik térdedet, tedd le, aztán emeld előre ugyanazt a lábadat.',
   'Emeld meg a térdedet, emeld előre a lábadat, aztán emeld magasra a két karodat.',
   'Térd fel, láb előre, karok fel, és a végén evezz egyet a két karoddal.',
   'Megemeled a térdedet, előre emeled a lábadat, magasra emeled a két karodat, és evezel egyet.'],
  m:[
  ['Térd fel',[[SO({lab:[A(106,4),A(90,0)],kar:[A(-26,58),A(42,112)]}),1]],1],
  ['Láb előre',[[SO({lab:[A(92,84),A(90,0)],fej:[72,0]}),1.6]],1.6],
  ['Karok fel',[[SO({kar:[A(82,92),A(87,97)]}),.8],[SO({kar:[A(158,168),A(163,172)]}),.9],[SO({kar:[A(82,92),A(87,97)]}),.8]],.7],
  ['Evezz',[[SO({kar:[A(76,86),A(82,90)]}),1],[SO({kar:[A(-38,88),A(-32,92)]}),1.2]],.8]]}
];
SOROK.forEach((s,k)=>{for(let j=1;j<=5;j++){
  const m=s.m.slice(0,j),poz=[s.alap],ido=[],lepes=[];
  m.forEach((q,i)=>{for(const[p,mp]of q[1]){poz.push(p);ido.push(mp);lepes.push(i)}ido.push(q[2]);lepes.push(i);if(i<m.length-1)poz.push(s.alap)});
  GY[`sor${k}${j}`]={f:s.f,hurok:1,poz,ido,lepes:lepes.map(i=>m[i][0]),tart:.3,valt:1,szol:1,sor:s.m.map(q=>q[0]),kesz:j, // szol: a hang a lépések nevét mondja, nem a számolást
    db:[4,4,4,4,8][j-1],nev:['Első mozdulat','Második mozdulat','Harmadik mozdulat','Negyedik mozdulat','Egyben az egész'][j-1],le:s.le[j-1]};
}});
const hetSzam=(d=new Date())=>Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5+3)/7),hetSora=()=>hetSzam()%SOROK.length;
// ujra: a második kör gyakorlatai, a levezetés (az utolsó veg darab) előtt; ha nehéz volt a torna, csak egy kör van
const PR=[
 {nev:'Ülő torna',mi:'végig ülve',kep:'terd',gy:['vall','menet','fej','box','kar','terd','boka','legzes']},
 {nev:'Erő és egyensúly',mi:'ülve és állva',kep:'oldal',gy:['menet','boka','felall','sarok','hatra','oldal','egyens','legzes'],ujra:['felall','sarok','hatra'],veg:2},
 {nev:'Nyújtás',mi:'lassan, lazítva',kep:'mell',gy:['vall','menet','fej','mell','dol','comb','vadli','legzes']},
 {nev:'Kar és váll',mi:'végig ülve',kep:'hajlit',gy:['vall','menet','evez','hajlit','kar','box','mell','legzes'],ujra:['evez','hajlit','kar','box'],veg:2},
 {nev:'Láb és csípő',mi:'ülve és állva',kep:'guggol',gy:['menet','boka','terd','guggol','hatul','oldal','vadli','legzes'],ujra:['terd','guggol','hatul'],veg:2},
 {nev:'Derék és tartás',mi:'végig ülve',kep:'dol',gy:['vall','menet','nyul','evez','dol','mell','comb','legzes'],ujra:['nyul','evez','box','dol'],veg:3},
 {nev:'Tánc a széken',mi:'vidáman, ülve',kep:'lep',gy:['vall','menet','lep','leptaps','koppint','ringat','csardas','nagytanc','kar','legzes'],ujra:['leptaps','ringat','koppint','csardas','nagytanc'],veg:2},
 {nev:'Fekvő torna',mi:'az ágyon fekve',kep:'fhid',fold:1,gy:['fboka','fcsuszo','fderek','fhid','fterd','fkar','flegzes']},
 {nev:'Mozdulatsor',get mi(){return`ülve. Ezen a héten: ${SOROK[hetSora()].nev}`},get kep(){return['kar','lep','terd','nyul'][hetSora()]},get gy(){const k=hetSora();return['vall','menet',...[1,2,3,4,5].map(j=>`sor${k}${j}`),'mell','legzes']},get ujra(){return[`sor${hetSora()}5`]},veg:2},
 {nev:'Kéz és láb',mi:'végig ülve, figyelni kell',kep:'kkterd',gy:['vall','menet','kklep','kktaps','kksarok','kkbox','kkterd','kkcsere','kkharom','mell','legzes'],ujra:['kkbox','kkterd','kkcsere','kkharom'],veg:2}
];
// bemelegítés: a torna első két helyére minden nap más páros kerül, egy a karnak és egy a lábnak; olyat nem ad, ami aznap úgyis jön
const BE=[['vall','nyul','evez','kar','box'],['menet','koppint','boka','lep','terd']];
const bemelegit=(p,d=new Date())=>{
  if(p.fold)return p.gy;
  const n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)+1,tobbi=p.gy.slice(2),van=[...tobbi,...p.ujra||[]];
  const par=BE.map((l,q)=>{for(let j=0;;j++){const k=l[(n*(q+1)+j)%l.length];if(!van.includes(k))return k}});
  return[...(n%2?par:par.reverse()),...tobbi]};
// vasárnaptól szombatig, két hét váltakozik (kedd és szombat); láberősítés hétfőn, szerdán, pénteken; a fekvő tornát csak ő választhatja
const NAPI=[[2,1,5,4,8,1,6],[2,1,3,4,8,1,9]],napiTorna=d=>NAPI[hetSzam(d)%2][d.getDay()];
