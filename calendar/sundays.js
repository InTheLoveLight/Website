// Sunday engine: Pascha, tone, eothinon and lectionary, New and Old Calendar.
(function(root){
const DAY=864e5, D=(y,m,d)=>Date.UTC(y,m-1,d);
function pascha(y){const a=y%4,b=y%7,c=y%19,e=(19*c+15)%30,f=(2*a+4*b-e+34)%7,k=e+f+114;
  return D(y,Math.floor(k/31),k%31+1)+(y<2100?13:14)*DAY;}
// The Old Calendar runs 13 days behind until 14 March 2100 (its 29 February, a day the New Calendar does not have that year), and 14 days behind from 15 March 2100. chd: the Church date as a Date (month and day; 29 February 2100 is given as that of 2096).
const LEAP=D(2100,3,14), offOf=t=>(t>LEAP?14:13)*DAY, chd=(t,old)=>old?t===LEAP?new Date(D(2096,2,29)):new Date(t-offOf(t)):new Date(t);
const GR=['','Αʹ','Βʹ','Γʹ','Δʹ','Εʹ','Ϛʹ','Ζʹ','Ηʹ','Θʹ','Ιʹ','ΙΑʹ','ΙΒʹ','ΙΓʹ','ΙΔʹ','ΙΕʹ','ΙϚʹ','ΙΖʹ','ΙΗʹ'];
const ord=n=>n+(n%100>10&&n%100<14?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th'));
const EO=['MAT 28:16-20','MRK 16:1-8','MRK 16:9-20','LUK 24:1-12','LUK 24:12-35','LUK 24:36-53','JHN 20:1-10','JHN 20:11-18','JHN 20:19-31','JHN 21:1-14','JHN 21:14-25'];
// Epistle by weeks after Pascha
const EP={8:'HEB 11:33-40,12:1-2',9:'ROM 2:10-16',10:'ROM 5:1-10',11:'ROM 6:18-23',12:'ROM 10:1-10',13:'ROM 12:6-14',14:'ROM 15:1-7',15:'1CO 1:10-17',16:'1CO 3:9-17',17:'1CO 4:9-16',18:'1CO 9:2-12',19:'1CO 15:1-11',20:'1CO 16:13-24',21:'2CO 1:21-24,2:1-4',22:'2CO 4:6-15',23:'2CO 6:1-10',24:'2CO 6:16-18,7:1',25:'2CO 9:6-11',26:'2CO 11:31-33,12:1-9',27:'GAL 1:11-19',28:'GAL 2:16-20',29:'GAL 6:11-18',30:'EPH 2:4-10',31:'EPH 2:14-22',32:'EPH 4:1-7',33:'EPH 5:8-19',34:'EPH 6:10-17',35:'COL 1:12-18',36:'COL 3:4-11',37:'COL 3:12-16'};
const MT=['','MAT 10:32-33,37-38,19:27-30','MAT 4:18-23','MAT 6:22-33','MAT 8:5-13','MAT 8:28-34,9:1','MAT 9:1-8','MAT 9:27-35','MAT 14:14-22','MAT 14:22-34','MAT 17:14-23','MAT 18:23-35','MAT 19:16-26','MAT 21:33-42','MAT 22:2-14','MAT 22:35-46','MAT 25:14-30','MAT 15:21-28'];
const LK=['','LUK 5:1-11','LUK 6:31-36','LUK 7:11-16','LUK 8:5-15','LUK 16:19-31','LUK 8:26-39','LUK 8:41-56','LUK 10:25-37','LUK 12:16-21','LUK 13:10-17','LUK 14:16-24','LUK 17:12-19','LUK 18:18-27','LUK 18:35-43','LUK 19:1-10'];
// Triodion and Pentecostarion: weeks from Pascha -> [epistle, gospel, key, Greek, English]
const MOV={
'-10':['2TI 3:10-15','LUK 18:10-14','publican','Κυριακὴ τοῦ Τελώνου καὶ τοῦ Φαρισαίου','Sunday of the Publican and the Pharisee'],
'-9':['1CO 6:12-20','LUK 15:11-32','prodigal','Κυριακὴ τοῦ Ἀσώτου','Sunday of the Prodigal Son'],
'-8':['1CO 8:8-13,9:1-2','MAT 25:31-46','meatfare','Κυριακὴ τῆς Ἀπόκρεω','Meatfare Sunday (the Last Judgement)'],
'-7':['ROM 13:11-14,14:1-4','MAT 6:14-21','cheesefare','Κυριακὴ τῆς Τυρινῆς','Cheesefare Sunday (Forgiveness)'],
'-6':['HEB 11:24-26,32-40','JHN 1:43-51','orthodoxy','Κυριακὴ Αʹ Νηστειῶν (τῆς Ὀρθοδοξίας)','1st Sunday of Lent (Sunday of Orthodoxy)'],
'-5':['HEB 1:10-14,2:1-3','MRK 2:1-12','palamas','Κυριακὴ Βʹ Νηστειῶν (Γρηγορίου τοῦ Παλαμᾶ)','2nd Sunday of Lent (St Gregory Palamas)'],
'-4':['HEB 4:14-16,5:1-6','MRK 8:34-38,9:1','cross','Κυριακὴ Γʹ Νηστειῶν (τῆς Σταυροπροσκυνήσεως)','3rd Sunday of Lent (Veneration of the Cross)'],
'-3':['HEB 6:13-20','MRK 9:17-31','climacus','Κυριακὴ Δʹ Νηστειῶν (Ἰωάννου τῆς Κλίμακος)','4th Sunday of Lent (St John of the Ladder)'],
'-2':['HEB 9:11-14','MRK 10:32-45','egypt','Κυριακὴ Εʹ Νηστειῶν (Μαρίας τῆς Αἰγυπτίας)','5th Sunday of Lent (St Mary of Egypt)'],
'-1':['PHP 4:4-9','JHN 12:1-18','palm','Κυριακὴ τῶν Βαΐων','Palm Sunday'],
'0':['ACT 1:1-8','JHN 1:1-17','pascha','Τὸ Ἅγιον Πάσχα','Holy Pascha'],
'1':['ACT 5:12-20','JHN 20:19-31','thomas','Κυριακὴ τοῦ Θωμᾶ (τοῦ Ἀντίπασχα)','Sunday of Thomas (Antipascha)'],
'2':['ACT 6:1-7','MRK 15:43-47,16:1-8','myrrh','Κυριακὴ τῶν Μυροφόρων','Sunday of the Myrrh-bearing Women'],
'3':['ACT 9:32-42','JHN 5:1-15','paralytic','Κυριακὴ τοῦ Παραλύτου','Sunday of the Paralytic'],
'4':['ACT 11:19-30','JHN 4:5-42','samaritan','Κυριακὴ τῆς Σαμαρείτιδος','Sunday of the Samaritan Woman'],
'5':['ACT 16:16-34','JHN 9:1-38','blind','Κυριακὴ τοῦ Τυφλοῦ','Sunday of the Blind Man'],
'6':['ACT 20:16-18,28-36','JHN 17:1-13','fathers1','Κυριακὴ τῶν Ἁγίων Πατέρων τῆς Αʹ Οἰκουμενικῆς Συνόδου','Sunday of the Fathers of the First Ecumenical Council'],
'7':['ACT 2:1-11','JHN 7:37-52,8:12','pentecost','Κυριακὴ τῆς Πεντηκοστῆς','Sunday of Pentecost'],
'8':['HEB 11:33-40,12:1-2','MAT 10:32-33,37-38,19:27-30','allsaints','Κυριακὴ τῶν Ἁγίων Πάντων','Sunday of All Saints']};
const MVEO={1:1,2:4,3:5,4:7,5:8,6:10};
// Fixed feasts that change a Sunday's reading (church date) -> [epistle, gospel]
const FX={'1-11':['2CO 4:6-15'],'1-17':['HEB 13:17-21'],'1-18':['HEB 13:7-16'],'1-20':['2CO 4:6-15'],'1-25':['HEB 7:26-28,8:1-2'],'1-27':['HEB 7:26-28,8:1-2'],'1-30':['HEB 13:7-16','MAT 5:14-19'],'2-1':['ROM 8:28-39'],'2-2':['HEB 7:7-17','LUK 2:22-40'],'2-6':['HEB 7:26-28,8:1-2'],'2-10':['2TI 2:1-10'],'2-24':['2CO 4:6-15'],'3-9':['HEB 12:1-10'],'3-25':['HEB 2:11-18','LUK 1:24-38'],'4-23':['ACT 12:1-11'],'5-8':['1JN 1:1-7'],'5-21':['ACT 26:1,12-20'],'5-25':['2CO 4:6-15'],'6-24':['ROM 13:11-14,14:1-4','LUK 1:1-25,57-68,76,80'],'6-29':['2CO 11:21-33,12:1-9','MAT 16:13-19'],'6-30':['1CO 4:9-16','MAT 9:36,10:1-8'],'7-1':['1CO 12:27-31,13:1-8'],'7-2':['HEB 9:1-7'],'7-5':['GAL 5:22-26,6:1-2'],'7-7':['GAL 3:23-29,4:1-5'],'7-11':['2CO 6:1-10'],'7-20':['JAS 5:10-20'],'7-25':['GAL 4:22-27'],'7-26':['GAL 3:23-29,4:1-5'],'7-27':['2TI 2:1-10'],'8-6':['2PE 1:10-19','MAT 17:1-9'],'8-15':['PHP 2:5-11','LUK 10:38-42,11:27-28'],'8-29':['ACT 13:25-33','MRK 6:14-30'],'8-31':['HEB 9:1-7'],'9-1':['1TI 2:1-7','LUK 4:16-22'],'9-23':['GAL 4:22-27'],'9-24':['2TI 3:10-15'],'9-26':['1JN 4:12-19','JHN 19:25-27,21:24-25'],'10-18':['COL 4:5-11,14-18','LUK 10:16-21'],'10-23':['GAL 1:11-19'],'10-26':['2TI 2:1-10'],'10-28':['HEB 9:1-7'],'11-1':['1CO 12:27-31,13:1-8'],'11-8':['HEB 2:2-10'],'11-11':['2CO 4:6-15'],'11-12':['2CO 9:6-11'],'11-13':['HEB 7:26-28,8:1-2','LUK 10:25-37'],'11-14':['1CO 4:9-16'],'11-16':['ROM 10:11-21,11:1-2','MAT 9:9-13'],'11-21':['HEB 9:1-7','LUK 10:38-42,11:27-28'],'11-25':['GAL 3:23-29,4:1-5'],'11-30':['1CO 4:9-16','JHN 1:35-51'],'12-4':['GAL 3:23-29,4:1-5'],'12-5':['GAL 5:22-26,6:1-2'],'12-6':['HEB 13:17-21'],'12-9':['GAL 4:22-27'],'12-12':['EPH 5:8-19'],'12-15':['2TI 1:8-18'],'12-27':['ACT 6:8-15,7:1-5,47-60']};
const FN={'1-1':['circumcision','Ἡ Περιτομὴ τοῦ Κυρίου · Βασιλείου τοῦ Μεγάλου','Circumcision of the Lord · St Basil the Great'],'1-6':['theophany','Τὰ Ἅγια Θεοφάνεια','Holy Theophany'],'1-7':['forerunner','Ἡ Σύναξις Ἰωάννου τοῦ Προδρόμου','Synaxis of St John the Forerunner'],'1-30':['','Τῶν Τριῶν Ἱεραρχῶν','The Three Hierarchs'],'2-2':['meeting','Ἡ Ὑπαπαντὴ τοῦ Κυρίου','Meeting of the Lord'],'3-25':['annunciation','Ὁ Εὐαγγελισμὸς τῆς Θεοτόκου','Annunciation of the Theotokos'],'4-23':['','Γεωργίου τοῦ Τροπαιοφόρου','St George the Trophy-bearer'],'5-21':['','Κωνσταντίνου καὶ Ἑλένης τῶν Ἰσαποστόλων','Sts Constantine and Helen'],'6-24':['','Τὸ Γενέσιον τοῦ Προδρόμου','Nativity of the Forerunner'],'6-29':['','Πέτρου καὶ Παύλου τῶν Ἀποστόλων','Sts Peter and Paul'],'6-30':['','Ἡ Σύναξις τῶν Δώδεκα Ἀποστόλων','Synaxis of the Twelve Apostles'],'8-6':['transfiguration','Ἡ Μεταμόρφωσις τοῦ Σωτῆρος','Transfiguration of the Saviour'],'8-15':['dormition','Ἡ Κοίμησις τῆς Θεοτόκου','Dormition of the Theotokos'],'8-29':['','Ἡ Ἀποτομὴ τῆς Κεφαλῆς τοῦ Προδρόμου','Beheading of the Forerunner'],'9-1':['','Ἀρχὴ τῆς Ἰνδίκτου','Church New Year'],'9-8':['nattheotokos','Τὸ Γενέσιον τῆς Θεοτόκου','Nativity of the Theotokos'],'9-14':['exaltation','Ἡ Ὕψωσις τοῦ Τιμίου Σταυροῦ','Exaltation of the Holy Cross'],'10-18':['','Λουκᾶ τοῦ Εὐαγγελιστοῦ','St Luke the Evangelist'],'10-26':['','Δημητρίου τοῦ Μυροβλύτου','St Demetrios the Myrrh-streamer'],'10-28':['','Ἡ Ἁγία Σκέπη τῆς Θεοτόκου','Holy Protection of the Theotokos'],'11-8':['','Ἡ Σύναξις τῶν Ἀρχαγγέλων','Synaxis of the Archangels'],'11-21':['entrance','Τὰ Εἰσόδια τῆς Θεοτόκου','Entrance of the Theotokos'],'11-30':['','Ἀνδρέου τοῦ Πρωτοκλήτου','St Andrew the First-called'],'12-6':['','Νικολάου τοῦ Θαυματουργοῦ','St Nicholas the Wonderworker'],'12-25':['nativity','Ἡ Γέννησις τοῦ Χριστοῦ','Nativity of Christ'],'12-27':['','Στεφάνου τοῦ Πρωτομάρτυρος','St Stephen the First Martyr']};
const FEO={'1-6':'MRK 1:9-11','2-2':'LUK 2:25-32','8-6':'LUK 9:28-36','8-15':'LUK 1:39-49,56','9-8':'LUK 1:39-49,56','11-21':'LUK 1:39-49,56','9-14':'JHN 12:28-36','3-25':'LUK 1:39-49,56','12-25':'MAT 1:18-25'};
function fixedOf(t,old){const d=chd(t,old);return{y:old&&t===LEAP?2100:d.getUTCFullYear(),m:d.getUTCMonth()+1,d:d.getUTCDate()};}
function firstSunday(t){return t+((7-new Date(t).getUTCDay())%7)*DAY;}
function lukan(y,off){ // church year's autumn: Sunday timestamp -> Luke number
  const F=(m,d)=>D(y,m,d)+off, WIN=[[10,11,10,17,4],[10,30,11,5,5],[11,24,11,30,13],[12,1,12,3,14],[12,4,12,10,10],[12,11,12,17,11]];
  const res=new Map(), used=new Set(), skip=new Set([4,5,13,14,10,11]);
  let after=firstSunday(F(9,15)), n=1; const last=firstSunday(F(12,11));
  for(let t=after+7*DAY;t<=last;t+=7*DAY){let k=(WIN.find(w=>t>=F(w[0],w[1])&&t<=F(w[2],w[3]))||[])[4];
    if(!k){while(skip.has(n))n++;k=n++;}
    res.set(t,k); const f=new Date(t-off),md=(f.getUTCMonth()+1)+'-'+f.getUTCDate();
    if(!['10-18','11-16','11-30'].includes(md))used.add(k);}
  return{after,last,res,used};}
function winter(t,y,off){ // Sundays between Theophany and the Triodion
  const F=(m,d)=>D(y,m,d)+off, a=firstSunday(F(1,8)), tri=pascha(y)-70*DAY;
  let n=(tri-(firstSunday(F(1,7))))/(7*DAY); if(new Date(F(1,14)).getUTCDay()===0)n--;
  if(t===pascha(y)-77*DAY)return n>=4?['M',17]:['L',15];
  const used=lukan(y-1,off).used;
  const pool=[['L',12],['L',15],['L',14],['M',16],['M',15]].filter(e=>e[0]==='M'||!used.has(e[1]))
    .slice(0,Math.max(n-2,0)).sort((p,q)=>p[0]<q[0]?-1:p[0]>q[0]?1:p[1]-q[1]);
  let i=(t-firstSunday(F(1,7)))/(7*DAY)-1; if(new Date(F(1,14)).getUTCDay()===0)i--;
  return pool[i]||['L',15];}
const WE={L12:'COL 3:4-11',L14:'1TI 1:15-17',L15:'1TI 4:9-15',M15:'2CO 4:6-15',M16:'2CO 6:1-10',M17:'2CO 6:16-18,7:1'};
function sunday(t,old){
  const off=old?offOf(t):0, f=fixedOf(t,old), md=f.m+'-'+f.d, v=f.m*100+f.d, cy=new Date(t).getUTCFullYear();
  let p=pascha(cy), w=Math.round((t-p)/(7*DAY));
  const pw=w>=1?w:Math.round((t-pascha(cy-1))/(7*DAY));
  const r={t,old:!!old,fixed:f,w,tone:(pw-1)%8+1,eo:(pw-8+110)%11+1,notes:[],keys:[]};
  let E,G,gr,en;
  const fx=FX[md]||[];
  if(w>=-10&&w<=8){const m=MOV[w];[E,G]=m;gr=m[3];en=m[4];r.key=m[2];
    if(MVEO[w])r.eo=MVEO[w]; r.eoRef=EO[r.eo-1];
    if(w===-1)r.eoRef='MAT 21:1-11,15-17',r.eo=0;
    if(w===7)r.eoRef='JHN 20:19-23',r.eo=0;
    if(w===0)r.eoRef='MRK 16:1-8',r.eo=0;
    if([-1,0,7].includes(w))r.tone=0; else if(w===1)r.tone=0;
    if(![0,-1,7].includes(w)){ if(fx[0]&&w!==8&&w!==-8&&w!==-7)E=fx[0]; if(fx[1]&&['3-25','2-2','6-24','6-29','6-30'].includes(md)&&(w<=-7||w===-2||w===8))G=fx[1]; }
  }else{
    r.eoRef=EO[r.eo-1];
    if(v>=1231||v<=105){ if(v===101){E='COL 2:8-12';G='LUK 2:20-21,40-52';gr='Κυριακὴ πρὸ τῶν Φώτων';en='Sunday before Theophany';}
      else{E='2TI 4:5-8';G='MRK 1:1-8';gr='Κυριακὴ πρὸ τῶν Φώτων';en='Sunday before Theophany';r.key='beforetheophany';} }
    else if(v===106){E='TIT 2:11-14,3:4-7';G='MAT 3:13-17';r.tone=0;}
    else if(v===107){E='ACT 19:1-8';G='JHN 1:29-34';gr='Κυριακὴ μετὰ τὰ Φῶτα';en='Sunday after Theophany';}
    else if(v<=114){E=fx[0]||'EPH 4:7-13';G='MAT 4:12-17';gr='Κυριακὴ μετὰ τὰ Φῶτα';en='Sunday after Theophany';r.key='aftertheophany';}
    else if(w<-10&&f.m<=3){const k=winter(t,cy,off),id=k[0]+k[1];E=fx[0]||WE[id];G=fx[1]||(k[0]==='L'?LK:MT)[k[1]];name(k[0],k[1]);
      if(id==='M17'){gr+=' (τῆς Χαναναίας)';en+=' (the Canaanite Woman)';} if(id==='L15'){gr+=' (τοῦ Ζακχαίου)';en+=' (Zacchaeus)';}}
    else{
      E=EP[Math.min(pw,37)];
      if(v>=1218&&v<=1224){E='HEB 11:9-10,32-40';G='MAT 1:1-25';gr='Κυριακὴ πρὸ τῆς Χριστοῦ Γεννήσεως';en='Sunday before the Nativity of Christ';r.key='beforenativity';}
      else if(v===1225){E='GAL 4:4-7';G='MAT 2:1-12';r.tone=0;}
      else if(v>=1226&&v<=1230){E=fx[0]||'GAL 1:11-19';G='MAT 2:13-23';gr='Κυριακὴ μετὰ τὴν Χριστοῦ Γέννησιν';en='Sunday after the Nativity of Christ';r.key='afternativity';}
      else if(v>=907&&v<=913){E='GAL 6:11-18';G='JHN 3:13-17';gr='Κυριακὴ πρὸ τῆς Ὑψώσεως';en='Sunday before the Exaltation of the Cross';r.key='beforeexaltation';}
      else if(v===914){E='1CO 1:18-24';G='JHN 19:6-11,13-20,25-28,30';r.tone=0;}
      else if(v>=915&&v<=921){E='GAL 2:16-20';G='MRK 8:34-38,9:1';gr='Κυριακὴ μετὰ τὴν Ὕψωσιν';en='Sunday after the Exaltation of the Cross';r.key='afterexaltation';}
      else if(v>=713&&v<=719){E='TIT 3:8-15';G='MAT 5:14-19';gr='Κυριακὴ τῶν Ἁγίων Πατέρων τῆς Δʹ Οἰκουμενικῆς Συνόδου';en='Sunday of the Fathers of the Fourth Ecumenical Council';r.key='fathers';}
      else if(v<907){const n=w-7;name('M',n);G=MT[n]||MT[17];E=fx[0]||E;G=fx[1]||G;if(md==='8-6')r.tone=0;}
      else{const L=lukan(f.y,off),n=L.res.get(t);name('L',n);G=fx[1]||LK[n];E=fx[0]||E;
        if(v>=1011&&v<=1017){E='TIT 3:8-15';gr+=' (τῶν Πατέρων τῆς Ζʹ Οἰκουμενικῆς Συνόδου)';en+=' (Fathers of the Seventh Ecumenical Council)';r.key='fathers';}
        if(v>=1211&&v<=1217){E=fx[0]||'COL 3:4-11';gr='Κυριακὴ τῶν Ἁγίων Προπατόρων (ΙΑʹ Λουκᾶ)';en='Sunday of the Holy Forefathers (11th of Luke)';r.key='forefathers';}
      }
    }
  }
  function name(b,n){const g=b==='L'?'Λουκᾶ':'Ματθαίου',e=b==='L'?'Luke':'Matthew';gr=`Κυριακὴ ${GR[n]} ${g}`;en=`${ord(n)} Sunday of ${e}`;}
  const fn=FN[md];
  if(fn){ if(!gr){gr=fn[1];en=fn[2];}else r.feast=[fn[1],fn[2]]; if(fn[0])r.fkey=fn[0]; }
  if(FEO[md]&&w!==0&&w!==-1){r.eoRef=FEO[md];r.eoW=r.eo;r.eo=0;}
  if(md==='8-6')r.tone=0; // the Transfiguration: nothing of the Resurrection is sung
  Object.assign(r,{E,G,gr,en});
  r.basil=(w>=-6&&w<=-2)||md==='1-1'||md==='1-6'||md==='12-25'; // when Christmas or Theophany is a Sunday, the Liturgy of the day itself is St Basil's
  return r;}
const api={DAY,D,offOf,chd,fixedOf,pascha,sunday,firstSunday,GR,ord};
if(typeof module!=='undefined')module.exports=api;else root.Cal=api;
})(this);
