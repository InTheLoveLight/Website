// The monthly calendar, the fasting of each day and the feasts and fasts of the year. It uses the words and tools of app.js (U, UN, T1, open, daySaint, dayName …), so it is only a set of functions.
// Fasting: the general rules used in Greece. In the fasts of Christmas and of the Apostles the stricter custom is followed in both calendars, at the wish of the owner: on Monday, Tuesday and Thursday oil, on Saturday and Sunday fish (before Christmas until 12 December).
// Fixed days that allow oil and wine, or fish, when they fall on a day of fasting (dates of the Church).
const F_OIL={1:[11,16,17,18,20,22,25,27,30],2:[8,10,17,24],3:[9],4:[23,25,30],5:[2,8,15,21,25],6:[8,11,30],7:[1,2,17,20,22,25,26,27],8:[31],9:[1,6,9,13,20,23,26],10:[6,18,23,26,28],11:[1,8,12,13,16,25,30],12:[4,5,6,9,12,15,17,20]},F_FISH={1:[7],2:[2],3:[25],6:[24,29],8:[6,15],9:[8],11:[14,21]};
const FT={n:['Αὐστηρὴ νηστεία, χωρὶς λάδι','Strict fast, without oil'],o:['Ἐπιτρέπονται λάδι καὶ κρασί','Oil and wine allowed'],f:['Ἐπιτρέπεται ψάρι','Fish allowed'],d:['Ἐπιτρέπονται γαλακτερά, αὐγὰ καὶ ψάρι, ὄχι κρέας','Dairy, eggs and fish allowed, no meat'],'':['Δὲν ὑπάρχει νηστεία','No fast']};
const FI={n:'<path d="M12 21V8M12 12c-4 0-6-2-6-5 4 0 6 2 6 5zM12 16c4 0 6-2 6-5-4 0-6 2-6 5zM12 8c-1.600-2-1.600-4 0-6 1.600 2 1.600 4 0 6z"/>',o:'<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>',f:'<path d="M2.500 12c3-5 10-6.500 15-1l4-3.500v9L17.500 13c-5 5.500-12 4-15-1z"/><circle cx="7.500" cy="11" r=".6"/>',d:'<path d="M3 13 20 6v12H3zM3 13h17M8 16h.01M14 15.500h.01"/>'};
const fIcon=(k,s=22)=>FI[k]?`<svg class="fi ${k}" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${FI[k]}</svg>`:'';
// [type, reason in Greek, reason in English]
function fastOf(t){const [m,d]=chDate(t),e=hwDay(t),w=new Date(t).getUTCDay(),x=m*100+d,we=w===0||w===6,wf=w===3||w===5,GL=['Μεγάλη Τεσσαρακοστή','Great Lent'],R=(k,r)=>[k,r[0],r[1]],WF=w===3?['Τετάρτη','Wednesday']:['Παρασκευή','Friday'];
 if(e>=-48&&e<0){
  if(e===-7)return x===325?R('f',['Κυριακὴ τῶν Βαΐων καὶ Εὐαγγελισμός','Palm Sunday and the Annunciation']):R('f',['Κυριακὴ τῶν Βαΐων','Palm Sunday']);
  if(e>-7)return x===325?R('o',['Εὐαγγελισμὸς στὴ Μεγάλη Ἑβδομάδα','Annunciation in Holy Week']):R('n',e===-1?['Μέγα Σάββατο','Holy Saturday']:['Μεγάλη Ἑβδομάδα','Holy Week']);
  if(x===325)return R('f',['Εὐαγγελισμὸς τῆς Θεοτόκου','Annunciation of the Theotokos']);
  if(x===309||x===326)return R('o',x===309?['Τῶν Ἁγίων Τεσσαράκοντα Μαρτύρων','The Forty Martyrs']:['Σύναξις τοῦ Ἀρχαγγέλου Γαβριήλ','Synaxis of the Archangel Gabriel']);
  return R(we?'o':'n',GL)}
 if(e>=-55&&e<=-49)return R('d',['Ἑβδομάδα τῆς Τυρινῆς','Cheesefare Week']);
 if(x>=1225||x<=104)return ['','Ἀπὸ τὰ Χριστούγεννα ἕως τὶς 4 Ἰανουαρίου','From Christmas to 4 January'];
 if(x===106)return R('',['Ἅγια Θεοφάνεια','Theophany']);
 if(e>=-70&&e<=-63)return R('',['Πρώτη ἑβδομάδα τοῦ Τριωδίου','First week of the Triodion']);
 if(e>=0&&e<=7)return R('',e?['Διακαινήσιμος Ἑβδομάδα','Bright Week']:['Ἅγιον Πάσχα','Holy Pascha']);
 if(e>=49&&e<=56)return R('',['Ἑβδομάδα μετὰ τὴν Πεντηκοστή','The week after Pentecost']);
 const DAYS4={105:['Παραμονὴ τῶν Θεοφανείων','Eve of Theophany'],829:['Ἀποτομὴ τῆς κεφαλῆς τοῦ Προδρόμου','Beheading of the Forerunner'],914:['Ὕψωσις τοῦ Τιμίου Σταυροῦ','Exaltation of the Holy Cross'],1224:['Παραμονὴ τῶν Χριστουγέννων','Christmas Eve']};
 if(DAYS4[x])return R(we?'o':'n',DAYS4[x]);
 if(e===24)return R('f',['Μεσοπεντηκοστή','Mid-Pentecost']);if(e===38)return R('f',['Ἀπόδοσις τοῦ Πάσχα','Leave-taking of Pascha']);
 const fish=(F_FISH[m]||[]).includes(d),oil=(F_OIL[m]||[]).includes(d);
 if(x>=801&&x<=814)return x===806?R('f',['Μεταμόρφωσις τοῦ Σωτῆρος','Transfiguration of the Saviour']):R(we?'o':'n',['Νηστεία τοῦ Δεκαπενταυγούστου','Fast of the Dormition']);
 if(x>=1115){const r=['Νηστεία τῶν Χριστουγέννων','Fast of Christmas'];if(x===1121)return R('f',['Εἰσόδια τῆς Θεοτόκου','Entrance of the Theotokos']);if(wf)return R(oil?'o':'n',r);return R(we&&x<=1212?'f':'o',r)}
 if(e>56&&x<629&&x>=500){const r=['Νηστεία τῶν Ἁγίων Ἀποστόλων','Fast of the Apostles'];return R(fish?'f':wf?(oil?'o':'n'):we?'f':'o',r)}
 if(!wf)return ['','',''];
 if(fish)return ['f',WF[0]+', μὲ κατάλυση γιὰ τὴν ἑορτή',WF[1]+', eased for the feast'];
 if(e>7&&e<49)return ['o',WF[0]+' μετὰ τὸ Πάσχα',WF[1]+' in the weeks after Pascha'];
 return oil?['o',WF[0]+', μὲ κατάλυση γιὰ τὴν ἑορτή',WF[1]+', eased for the feast']:R('n',WF)}
const fastLine=t=>{const f=fastOf(t);return `<p class="fast k${f[0]||'0'}">${fIcon(f[0],30)}<span>${U(`<b>${FT[f[0]][0]}</b>${f[1]?'<br>'+f[1]:''}`,`<b>${FT[f[0]][1]}</b>${f[2]?'<br>'+f[2]:''}`)}</span></p>`};
// Days that move with Pascha (days from it) and days of the Church year that the list of the saints does not name. f: a fast begins, s: a day for the departed.
const MOVD={'-70':['Ἀρχὴ τοῦ Τριωδίου','The Triodion begins'],'-59':['Τσικνοπέμπτη','Smoke Thursday (Tsiknopempti)'],'-57':['Σάββατο τῶν Ψυχῶν','Saturday of Souls','s'],'-56':['Κυριακὴ τῆς Ἀπόκρεω','Meatfare Sunday'],'-49':['Κυριακὴ τῆς Τυρινῆς','Cheesefare Sunday'],'-48':['Καθαρὰ Δευτέρα. Ἀρχὴ τῆς Μεγάλης Τεσσαρακοστῆς','Clean Monday. Great Lent begins','f'],'-44':['Αʹ Χαιρετισμοί','First Salutations'],'-43':['Σάββατο τῶν Ψυχῶν, τὸ θαῦμα τῶν κολλύβων','Saturday of Souls, the miracle of the kollyva','s'],'-42':['Κυριακὴ τῆς Ὀρθοδοξίας','Sunday of Orthodoxy'],'-37':['Βʹ Χαιρετισμοί','Second Salutations'],'-30':['Γʹ Χαιρετισμοί','Third Salutations'],'-28':['Κυριακὴ τῆς Σταυροπροσκυνήσεως','Sunday of the Cross'],'-23':['Δʹ Χαιρετισμοί','Fourth Salutations'],'-18':['Ὁ Μέγας Κανών, τὸ βράδυ','The Great Canon, in the evening'],'-16':['Ἀκάθιστος Ὕμνος','The Akathist Hymn'],'-8':['Σάββατο τοῦ Λαζάρου','Saturday of Lazarus'],'-7':['Κυριακὴ τῶν Βαΐων','Palm Sunday'],'-6':['Μεγάλη Δευτέρα','Holy Monday'],'-5':['Μεγάλη Τρίτη','Holy Tuesday'],'-4':['Μεγάλη Τετάρτη','Holy Wednesday'],'-3':['Μεγάλη Πέμπτη','Holy Thursday'],'-2':['Μεγάλη Παρασκευή','Good Friday'],'-1':['Μέγα Σάββατο','Holy Saturday'],0:['Τὸ Ἅγιον Πάσχα','Holy Pascha'],1:['Δευτέρα τοῦ Πάσχα','Bright Monday'],5:['Τῆς Ζωοδόχου Πηγῆς','The Life-giving Spring'],7:['Κυριακὴ τοῦ Θωμᾶ','Sunday of Thomas'],24:['Μεσοπεντηκοστή','Mid-Pentecost'],38:['Ἀπόδοσις τοῦ Πάσχα','Leave-taking of Pascha'],39:['Ἀνάληψις τοῦ Κυρίου','Ascension of the Lord'],48:['Σάββατο τῶν Ψυχῶν','Saturday of Souls','s'],49:['Ἁγία Πεντηκοστή','Holy Pentecost'],50:['Δευτέρα τοῦ Ἁγίου Πνεύματος','Monday of the Holy Spirit'],56:['Κυριακὴ τῶν Ἁγίων Πάντων','Sunday of All Saints']};
const FIXD={'1-5':['Παραμονὴ τῶν Θεοφανείων','Eve of Theophany','f'],'8-1':['Ἀρχὴ τῆς νηστείας τοῦ Δεκαπενταυγούστου','The fast of the Dormition begins','f'],'9-1':['Ἀρχὴ τῆς Ἰνδίκτου, τὸ νέο ἐκκλησιαστικὸ ἔτος','The Church New Year'],'11-15':['Ἀρχὴ τῆς νηστείας τῶν Χριστουγέννων','The fast of Christmas begins','f'],'12-24':['Παραμονὴ τῶν Χριστουγέννων','Christmas Eve','f']};
// Feasts printed in red, besides the Sundays and the great feasts.
const REDD=['1-1','1-6','1-7','1-30','2-2','3-25','5-21','6-24','6-29','6-30','8-6','8-15','8-29','9-8','9-14','10-26','11-8','11-21','11-30','12-6','12-25','12-26'],REDM=[-2,0,1,39,49,50];
// St George is kept on Bright Monday when 23 April falls before or on Pascha.
const isRed=t=>{const [m,d]=chDate(t);return !new Date(t).getUTCDay()||REDM.includes(hwDay(t))||REDD.includes(m+'-'+d)||isGeorge(t)};
const isGeorge=t=>{const y=yr(t),g=Cal.D(y,4,23)+(S.cal==='old'?y<2100?13*DAY:14*DAY:0),p=Cal.pascha(y);return t===(g<=p?p+DAY:g)};
const spec=t=>{const [m,d]=chDate(t),q=hwDay(t),o=[];if(MOVD[q])o.push(MOVD[q]);if(isGeorge(t))o.push(['Τοῦ Ἁγίου Γεωργίου τοῦ Τροπαιοφόρου','St George the Trophy-bearer']);if(FIXD[m+'-'+d])o.push(FIXD[m+'-'+d]);if(q===57&&m*100+d<629)o.push(['Ἀρχὴ τῆς νηστείας τῶν Ἁγίων Ἀποστόλων','The fast of the Apostles begins','f']);return o};
// The names of a day: what it is in the year, the Sunday, then the saint.
const dayTitles=t=>{const o=spec(t),sun=!new Date(t).getUTCDay(),has=n=>o.some(x=>x[0]===n[0]||x[1]===n[1]);if(sun){const r=Cal.sunday(t,S.cal==='old');if(!MOVD[hwDay(t)])o.push([r.gr,r.en]);if(r.feast&&!has(r.feast))o.push(r.feast)}else{const n=dayName(t);if(n&&!has(n)&&!o.length)o.push(n)}return o};
let MM=null,MYL=false,MSY=0; // MM: the first day of the month on the page; MYL: the list of the year is open, or the days of one kind of fast (n, o, f, d, all); MSY: where that list was left
const mStart=t=>{const x=new Date(t);return Cal.D(x.getUTCFullYear(),x.getUTCMonth()+1,1)},mAdd=(t,k)=>{const x=new Date(t);return Date.UTC(x.getUTCFullYear(),x.getUTCMonth()+k,1)};
const MMIN=Date.UTC(2026,11,1),MMAX=Date.UTC(2027,11,1),MGN=['Ἰανουάριος','Φεβρουάριος','Μάρτιος','Ἀπρίλιος','Μάϊος','Ἰούνιος','Ἰούλιος','Αὔγουστος','Σεπτέμβριος','Ὀκτώβριος','Νοέμβριος','Δεκέμβριος'];
const WD2=[['Δε','Mo'],['Τρ','Tu'],['Τε','We'],['Πε','Th'],['Πα','Fr'],['Σα','Sa'],['Κυ','Su']];
const legend=()=>`<div class="leg">${['n','o','f','d'].map(k=>`<p>${fIcon(k,26)}<span>${U(...FT[k])}</span></p>`).join('')}<p><i class="fqs"></i><span>${U('Ἡμέρα νηστείας','Fasting day')}</span></p><p><b class="lr">7</b><span>${U('Κυριακὴ ἢ μεγάλη ἑορτή','Sunday or great feast')}</span></p>${S.heb?`<p><i class="hd lg"></i><span>${U('Ἑβραϊκὴ ἑορτή','Hebrew holiday')}</span></p>`:''}</div>`;
const FNOTE=()=>UN('Οἱ νηστεῖες ἀκολουθοῦν τὴν αὐστηρότερη τάξη ποὺ κρατιέται στὴν Ἑλλάδα. Κατὰ τόπους ὑπάρχουν διαφορές. Ῥωτῆστε τὸν πνευματικό σας, καὶ τὸν γιατρό σας ἂν ἔχετε πρόβλημα ὑγείας.','The fasts follow the stricter order kept in Greece. Customs differ from place to place. Ask your priest, and your doctor if you have a health problem.','end');
// How many days of the year have each kind of fast.
const FCN={},fastCount=y=>{const k=S.cal+y,c=FCN[k]??=(()=>{const n={n:0,o:0,f:0,d:0,all:0};for(let t=Cal.D(y,1,1);yr(t)===y;t+=DAY){n.all++;const f=fastOf(t)[0];if(f)n[f]++}return n})(),s=c.n+c.o+c.f+c.d;
 return `<section class="fcn"><h2>${U('Ἡμέρες νηστείας τὸ '+y,'Fasting days in '+y)}</h2><button class="fct" data-myl="all"><b>${s}</b><span>${U('ἀπὸ τὶς '+c.all+' ἡμέρες τοῦ ἔτους','of the '+c.all+' days of the year')}</span><i class="go">›</i></button>${['n','o','f','d'].map(q=>`<button class="fcr" data-myl="${q}">${fIcon(q,26)}<span>${U(...FT[q])}</span><b>${c[q]}</b><i class="go">›</i></button>`).join('')}${UN('Πατῆστε ἕναν ἀριθμὸ γιὰ νὰ δεῖτε ποιές ἡμέρες εἶναι.','Press a number to see which days they are.')}</section>`};
// The days of one kind of fast in the year of MM, month by month (k: n, o, f, d, or all).
function fastList(k){const y=yr(MM),old=S.cal==='old',all=k==='all',ms=[];let sum=0;for(let m=1;m<=12;m++){const l=[];for(let t=Cal.D(y,m,1);t<mAdd(Cal.D(y,m,1),1);t+=DAY){const f=fastOf(t);if(all?f[0]:f[0]===k)l.push([t,f])}ms.push(l);sum+=l.length}
 const why=(s,day)=>{s=s.startsWith(day)?s.slice(day.length).replace(/^,? /,''):s;return s&&`<small class="fr">${s[0].toUpperCase()+s.slice(1)}</small>`}; // the name of the day is not said twice
 const n=x=>U(x+(x===1?' ἡμέρα':' ἡμέρες'),x+(x===1?' day':' days'));
 return `<button class="back" data-myl="0">${U('‹ Μηνιαῖο Ἡμερολόγιο','‹ Monthly calendar')}</button><div class="nav mon"><button data-mm="-12" aria-label="${T1('Προηγούμενο ἔτος','Previous year')}"${y<=2026?' disabled':''}>‹</button><h1>${y}</h1><button data-mm="12" aria-label="${T1('Ἑπόμενο ἔτος','Next year')}"${y>=2027?' disabled':''}>›</button></div>
<div class="flh">${all?'':fIcon(k,40)}<h2>${all?U('Ὅλες οἱ ἡμέρες νηστείας','All the fasting days'):U(...FT[k])}</h2></div><p class="flt">${n(sum)}</p>
<div class="flj">${ms.map((l,i)=>`<button data-jmp="fm${i}"${l.length?'':' disabled'}><span>${T1(MGN[i].slice(0,3),ME[i].slice(0,3))}</span><b>${l.length}</b></button>`).join('')}</div>`
 +ms.map((l,i)=>l.length?`<section class="flm" id="ancfm${i}"><h2>${U(MGN[i],ME[i])}</h2><p class="flc">${n(l.length)}</p>${l.map(([t,f])=>{const w=new Date(t).getUTCDay(),d=chDate(t);return `<button class="fld${t===today?' now':''}" data-mday="${t}"><b>${new Date(t).getUTCDate()}</b><span>${U(WG[w]+(old?` <small class="od">(Παλαιό: ${d[1]} ${MG[d[0]-1]})</small>`:'')+why(f[1],WG[w]),WD[w]+(old?` <small class="od">(Old: ${d[1]} ${ME[d[0]-1]})</small>`:'')+why(f[2],WD[w]))}</span>${all?fIcon(f[0],26):''}</button>`}).join('')}</section>`:'').join('')+FNOTE()}
// Under the month: what its pictures mean, each with its date.
const feLeg=end=>{let h='';for(let t=MM;t<end;t+=DAY)for(const k of feOf(t)){const n=FEN[k]||MOVD[hwDay(t)];h+=`<button class="fel" data-mday="${t}">${feIcon(k,34)}<span>${U(`<b>${n[0]}</b><small>${WG[new Date(t).getUTCDay()]} ${dfmtG(t)}</small>`,`<b>${n[1]}</b><small>${WD[new Date(t).getUTCDay()]} ${dfmt(t)}</small>`)}</span></button>`}return h};
function monthPage(){if(MM===null)MM=mStart(today);if(MYL)return MYL===true?yearList():fastList(MYL);const x=new Date(MM),y=x.getUTCFullYear(),m=x.getUTCMonth(),off=(x.getUTCDay()+6)%7,end=mAdd(MM,1),old=S.cal==='old';let g='<i></i>'.repeat(off);
 for(let t=MM;t<end;t+=DAY){const f=fastOf(t)[0],d=new Date(t).getUTCDate(),n=daySaint(t).n,ti=dayTitles(t)[0]||n;g+=`<button data-mday="${t}" class="${isRed(t)?'red':''}${f?' fq':''}${t===today?' now':''}" aria-label="${d} ${T1(MG[m]+', '+ti[0]+', '+FT[f][0],ME[m]+', '+ti[1]+', '+FT[f][1]).replace(/"/g,'')}"><b>${d}</b>${old?`<small>${chDate(t)[1]}</small>`:''}${feIcon(feOf(t)[0],30)}${fIcon(f,20)}${hebOn(t).length?'<i class="hd"></i>':''}</button>`}
 return `<div class="nav mon"><button data-mm="-1" aria-label="${T1('Προηγούμενος μήνας','Previous month')}"${MM<=MMIN?' disabled':''}>‹</button><h1>${U(MGN[m]+' '+y,ME[m]+' '+y)}</h1><button data-mm="1" aria-label="${T1('Ἑπόμενος μήνας','Next month')}"${MM>=MMAX?' disabled':''}>›</button></div>`
 +(mStart(today)!==MM?`<button class="hwl rd mt" data-mm="0">${U('Σήμερα','Today')}</button>`:'')
 +`<div class="mgrid"><div class="mw">${WD2.map((w,i)=>`<span${i===6?' class="red"':''}>${T1(w[0],w[1])}</span>`).join('')}</div><div class="md">${g}</div></div>`
 +UN('Πατῆστε μία ἡμέρα γιὰ νὰ δεῖτε τὸν Ἅγιο καὶ τὴ νηστεία.'+(old?' Ὁ μικρὸς ἀριθμὸς εἶναι ἡ ἡμερομηνία τοῦ Παλαιοῦ Ἡμερολογίου.':''),'Tap a day to see its saint and the fasting.'+(old?' The small number is the date on the Old Calendar.':''))
 +feLeg(end)+legend()+`<button class="hwl rd" data-myl="1">${U('Ἑορτὲς καὶ νηστεῖες τοῦ ἔτους '+y,'Feasts and fasts of the year '+y)}</button>`+fastCount(y)+FNOTE()}
const dayCard=t=>{const w=new Date(t).getUTCDay(),d=chDate(t),s=daySaint(t),l=dayTitles(t),same=l.some(x=>x[0]===s.n[0])||!!FDAYS[d[0]+'-'+d[1]];
 return `<h3 class="mdh">${feOf(t).map(k=>feIcon(k,52)).join('')}${U(WG[w]+' '+dfmtG(t),WD[w]+' '+dfmt(t))}</h3>`+(S.cal==='old'?UN('Παλαιὸ Ἡμερολόγιο: '+d[1]+' '+MG[d[0]-1],'Old Calendar: '+d[1]+' '+ME[d[0]-1]):'')
 +l.map(x=>`<p class="mdt${isRed(t)?' red':''}">${PN(x[0],x[1])}</p>`).join('')+(same?'':`<p class="mds">${PN(s.n[0],s.n[1])}</p>`)+fastLine(t)+hebIn(t)
 +(hasDay(t)?`<button class="cls" data-mgo="${t}">${U('Οἱ ἀκολουθίες τῆς ἡμέρας','The services of the day')}</button>`:'')+`<button class="cls" data-msd="${t}">${U('Ὁ Ἅγιος τῆς ἡμέρας','The saint of the day')}</button>`+CLOSE};
function yearList(){const y=yr(MM),old=S.cal==='old';let h=`<button class="back" data-myl="0">${U('‹ Μηνιαῖο Ἡμερολόγιο','‹ Monthly calendar')}</button><div class="nav mon"><button data-mm="-12" aria-label="${T1('Προηγούμενο ἔτος','Previous year')}"${y<=2027?' disabled':''}>‹</button><h1>${U('Ἑορτὲς καὶ νηστεῖες '+y,'Feasts and fasts '+y)}</h1><button data-mm="12" aria-label="${T1('Ἑπόμενο ἔτος','Next year')}"${y>=2027?' disabled':''}>›</button></div>`,ap=false;
 for(let t=Cal.D(y,1,1);yr(t)===y;t+=DAY){const l=spec(t),[m,d]=chDate(t),w=new Date(t).getUTCDay();if(REDD.includes(m+'-'+d)){const n=daySaint(t).n;if(!l.some(x=>x[1]===n[1])&&![39,49].includes(hwDay(t)))l.push(n)}if(l.some(x=>x[1].startsWith('The fast of the Apostles')))ap=true;
  for(const x of l)h+=`<button class="item yl${x[2]==='f'?' ff':x[2]==='s'?' ss':isRed(t)?' fe':''}" data-mday="${t}">${U(`<small>${WG[w]} ${dfmtG(t)}</small>${x[0]}`,`<small>${WD[w]} ${dfmt(t)}</small>${x[1]}`)}</button>`}
 return h+(ap?'':UN('Φέτος δὲν ὑπάρχει νηστεία τῶν Ἁγίων Ἀποστόλων, γιατὶ τὸ Πάσχα εἶναι ἀργά.','This year there is no fast of the Apostles, because Pascha is late.'))+FNOTE()}
// Taps of this section; true when one was handled.
function monthTap(d){
 if(d.mm!==undefined){const k=+d.mm;MM=k?Math.min(MMAX,Math.max(MMIN,mAdd(MM,k))):mStart(today);draw(Math.abs(k)===1)}
 else if(d.myl!==undefined){MYL=d.myl==='1'||d.myl!=='0'&&d.myl;if(MYL===true&&yr(MM)<2027)MM=Cal.D(2027,1,1);draw()}
 else if(d.mday)open(dayCard(+d.mday));
 else if(d.mgo){MSY=scrollY;close();TS=+d.mgo;MB=true;LF=false;S.svc='liturgy';S.tab='liturgy';draw()}
 else if(d.msd){MSY=scrollY;close();SD=+d.msd;MB=true;S.tab='saint';draw()}
 else return hebTap(d);return true}
let MB=false; // a service or a saint was opened from the month: Back returns to it
// ---------- The Hebrew holidays (hebrew.js) ----------
// The main date is that of the calendar in use today (Hillel II); the date by the visible Moon, from the Calendar project, stands under it when it differs. S.heb: shown or not (Settings).
let HYR=null;const hebOn=t=>{if(!S.heb)return [];const n=t/DAY;return HEBD.filter(x=>n>=x[1]&&n<x[1]+HEBF[x[0]].d)};
const hebYear=y=>HEBD.filter(x=>yr(x[1]*DAY)===y),HMG={Nisan:'Νισάν',Iyar:'Ἰγιάρ',Sivan:'Σιβάν',Tammuz:'Ταμμούζ',Av:'Ἄβ',Elul:'Ἐλούλ',Tishrei:'Τισρί',Cheshvan:'Χεσβάν',Kislev:'Κισλέβ',Tevet:'Τεβέτ',Shevat:'Σεβάτ',Adar:'Ἀδάρ','Adar I':'Ἀδὰρ Αʹ','Adar II':'Ἀδὰρ Βʹ'},hdG=s=>s.replace(/ (.+)$/,(_,m)=>' '+HMG[m]);
const hspan=(a,d,g)=>{const f=g?dfmtG:dfmt,W=g?WG:WD,z=a+(d-1)*DAY;return d>1?span(a,z)[g?0:1]+' '+yr(z):W[new Date(a).getUTCDay()]+' '+f(a)};
const moonLine=x=>x[1]===x[2]?'':UN('Κατὰ τὴ νέα Σελήνη: '+hspan(x[2]*DAY,HEBF[x[0]].d,1),'By the New Moon: '+hspan(x[2]*DAY,HEBF[x[0]].d,0),'hmo');
const HTXT=['Τί θυμίζει','What it remembers','Πῶς γίνεται','How it is kept','Ποῦ εἶναι γραμμένο','Where it is written'];
const hebCard=i=>{const x=HEBD[i],f=HEBF[x[0]];return `<h3 class="mdh hbt">${U(f.g,f.e)}</h3><p class="mds">${U(hspan(x[1]*DAY,f.d,1),hspan(x[1]*DAY,f.d,0))}</p>`+UN('Ἑβραϊκὴ ἡμερομηνία: '+hdG(x[4])+' '+x[3],'Hebrew date: '+x[4]+' '+x[3])+moonLine(x)+['w','h','r'].map((k,j)=>`<h4>${U(HTXT[2*j],HTXT[2*j+1])}</h4><p class="hp">${U(f[k][0],f[k][1])}</p>`).join('')+CLOSE};
const hebIn=t=>hebOn(t).map(x=>{const f=HEBF[x[0]],n=t/DAY-x[1]+1;return `<button class="hbi" data-hb="${HEBD.indexOf(x)}">${hebMark(24)}<span>${U(f.g+(f.d>1?', '+n+'η ἡμέρα':''),f.e+(f.d>1?', day '+n:''))}</span></button>`}).join('');
const hebMark=s=>`<svg class="fi hb" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><path d="M12 5v15M8 20h8M4 6c0 6 3 8 8 8s8-2 8-8M8 6c0 3 1 4.500 4 4.500S16 9 16 6"/></svg>`;
function hebPage(){if(HYR===null)HYR=Math.min(2027,Math.max(2027,yr(today)));const l=hebYear(HYR),nx=HEBD.find(x=>x[1]*DAY>=today);
 return `<div class="nav mon"><button data-hyr="-1" aria-label="${T1('Προηγούμενο ἔτος','Previous year')}"${HYR<=2027?' disabled':''}>‹</button><h1>${U('Ἑβραϊκὲς Ἑορτὲς '+HYR,'Hebrew holidays '+HYR)}</h1><button data-hyr="1" aria-label="${T1('Ἑπόμενο ἔτος','Next year')}"${HYR>=2027?' disabled':''}>›</button></div>`
 +UN('Δὲν εἶναι ἑορτὲς τῆς Ἐκκλησίας. Πατῆστε μία γιὰ νὰ διαβάσετε τί θυμίζει καὶ ποῦ εἶναι στὴ Βίβλο.','These are not feasts of the Church. Tap one to read what it remembers and where it is in the Bible.')
 +l.map(x=>{const f=HEBF[x[0]],a=x[1]*DAY;return `<button class="item yl hbl${x===nx?' now':''}" data-hb="${HEBD.indexOf(x)}">${U(`<small>${hspan(a,f.d,1)}</small>${f.g}`,`<small>${hspan(a,f.d,0)}</small>${f.e}`)}${x[1]===x[2]?'':`<span class="hmo">${U('Κατὰ τὴ νέα Σελήνη: '+hspan(x[2]*DAY,f.d,1),'By the New Moon: '+hspan(x[2]*DAY,f.d,0))}</span>`}</button>`}).join('')
 +UN('Οἱ ἡμερομηνίες εἶναι τοῦ ἑβραϊκοῦ ἡμερολογίου ποὺ ἰσχύει σήμερα (Χιλλὲλ Βʹ), ὅπως γιορτάζονται στὸ Ἰσραήλ. Κάθε ἑορτὴ ἀρχίζει μὲ τὴ δύση τοῦ ἥλιου τὴν προηγούμενη ἡμέρα. Οἱ μικρὲς νηστεῖες ἀρχίζουν τὴν αὐγή.','The dates are those of the Hebrew calendar in use today (Hillel II), as kept in Israel. Each holiday begins at sunset on the evening before. The minor fasts begin at dawn.')
 +UN('«Κατὰ τὴ νέα Σελήνη» εἶναι ἡ ἡμερομηνία ὅταν ὁ μήνας ἀρχίζει μὲ τὸ πρῶτο φεγγάρι ποὺ φαίνεται στὴν Ἱερουσαλήμ, ἀπὸ τὴν ἐφαρμογὴ «Hebrew Moon». Μερικὰ ἔτη διαφέρει ἕναν ὁλόκληρο μήνα.','“By the New Moon” is the date when the month begins with the first crescent seen from Jerusalem, from the app “Hebrew Moon”. In some years it differs by a whole month.','end')}
function hebTap(d){if(d.hyr){HYR+=+d.hyr;draw(true)}else if(d.hb!==undefined)open(hebCard(+d.hb));else return false;return true}
