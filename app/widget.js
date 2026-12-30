// The Home Screen widgets of the Android app (src/…/Widgets.java): the app gives them the days, from the month before to 14 months ahead, in the language, calendar and colours of the Settings.
const wPair=(g,e)=>S.lang==='both'?[g,e]:[S.lang==='en'?e:g],wSay=(g,e,j=' · ')=>wPair(g,e).join(j);
function widgetDays(){const a=Math.max(mAdd(mStart(today),-1),MMIN),b=Math.min(mAdd(mStart(today),14),mAdd(MMAX,1)),old=S.cal==='old',months=[],days=[],gos={week:[wPair('Μεγάλη Ἑβδομάδα','Holy Week'),wPair('Πατῆστε γιὰ τὶς ἀκολουθίες καὶ τὰ Εὐαγγέλια τῆς ἡμέρας.','Press for the services and Gospels of the day.')],none:[wPair('Ἡμέρα χωρὶς Εὐαγγέλιο','A day without a Gospel'),wPair('Τὴν ἡμέρα αὐτὴ δὲν τελεῖται πλήρης Θεία Λειτουργία.','The full Divine Liturgy is not celebrated on this day.')]};
 for(let t=a;t<b;t=mAdd(t,1)){const x=new Date(t),m=x.getUTCMonth(),y=x.getUTCFullYear();months.push({t:t/DAY,n:(mAdd(t,1)-t)/DAY,off:(x.getUTCDay()+6)%7,title:S.lang==='both'?`${MGN[m]} ${y}\n${ME[m]} ${y}`:wSay(MGN[m]+' '+y,ME[m]+' '+y)})}
 for(let t=a;t<b;t+=DAY){const w=new Date(t).getUTCDay(),d=chDate(t),f=fastOf(t)[0],p=feOf(t)[0],l=saintLine(t),n=saintNames(t),o=!w||spec(t).length?dayTitles(t).filter(x=>!l[0].includes(x[0])):[],ti=dayTitles(t)[0]||daySaint(t).n,x={d:wSay(WG[w]+' '+dfmtG(t),WD[w]+' '+dfmt(t),'\n')+(old?'\n'+(S.lang==='en'?'Old: '+d[1]+' '+ME[d[0]-1]:(S.lang==='both'?'Παλαιὸ · Old: ':'Παλαιό: ')+d[1]+' '+MG[d[0]-1]):''),
   t:(o.length||n.length?o:dayTitles(t)).map(x=>wPair(...x)),s:n.map(x=>wPair(...x)),a:wSay(new Date(t).getUTCDate()+' '+MG[new Date(t).getUTCMonth()]+', '+ti[0]+', '+FT[f][0],new Date(t).getUTCDate()+' '+ME[new Date(t).getUTCMonth()]+', '+ti[1]+', '+FT[f][1])};
  x.q=hoursOf(t);const G=dayRead(t),gr=G&&G.g[0]&&G.g[0][0];if(gr){x.g=gr;gos[gr]??=gosText(gr)}else{const q=hwDay(t);x.g=q>=-6&&q<0?'week':'none'}
  if(f)x.f=f;if(p)x.p=p;if(isRed(t))x.r=1;if(old)x.o=''+d[1];if(hebOn(t).length)x.h=1;days.push(x)}
 const fast={};for(const k in FT)fast[k||'0']=wSay(...FT[k]);
 const pr={};for(const x of days)for(const q of x.q.split(',')){const k=q.slice(q.indexOf(' ')+1);pr[k]??=wPair(...hourName(k))}
 return {pr,gos,...feastDays(b),favs:FAVS().map(x=>[x[3],wPair(x[0],x[1])]),w:{now:wSay('Τώρα','Now'),next:wSay('Ἑπόμενη','Next'),feast:wSay('Ἑπόμενη ἑορτή','Next feast'),today:wPair('Σήμερα','Today'),tom:wPair('Αὔριο','Tomorrow'),days:wPair('Σὲ # ἡμέρες','In # days'),pas:wPair('Πάσχα','Pascha'),fav:wSay('Ἀγαπημένα','Favourites'),nofav:wSay('Πατῆστε τὸ ἀστέρι σὲ μιὰ προσευχὴ ἢ ἀκολουθία, γιὰ νὰ τὴ βρίσκετε ἐδῶ.','Press the star in a prayer or service, to find it here.','\n\n'),all:wSay('Ὅλα','All')},start:a/DAY,dark:S.theme==='dark',months,days,fast,wd:WD2.map(x=>T1(...x)),prev:T1('Προηγούμενος μήνας','Previous month'),next:T1('Ἑπόμενος μήνας','Next month')}}
// What is said at each hour of a day: "hour page,hour page…". Holy Week and the week of Pascha have their own services.
function hoursOf(t){const q=hwDay(t),w=new Date(t).getUTCDay(),o=[];if(q>=-7&&q<=0){for(let h=0;h<24;h++){const s=hwAt(t,h),k=s?'hw:'+s.id:q===0?(h<10?'sun:liturgy':'rit:hourp'):h<5?'rit:mid':h<7?'rit:morning':h<12?'sun:liturgy':'rit:hour6';if(!o.length||o[o.length-1][1]!==k)o.push([h,k])}}
 else if(q>0&&q<7)o.push([0,'rit:hourp']);
 else{const lent=q>=-48&&q<-7;o.push([0,'rit:'+(w===0?'midsun':w===6?'midsat':'mid')],[5,'rit:morning'],...(w?[[9,'rit:hour3']]:[[7,'sun:liturgy']]),[12,'rit:hour6'],[15,'rit:hour9'],[18,[-44,-37,-30,-23,-16].includes(q)?'rit:akathist':w===6?'sun:vespers':'rit:weekv'],[21,lent&&w>0&&w<5?'rit:greatcomp':'rit:compline'])}
 return o.map(x=>x.join(' ')).join()}
const hourName=k=>{const [a,id]=k.split(':');if(a==='sun')return SUNF[id];const x=a==='rit'?RIT[id]:HW.find(s=>s.id===id);return [x.g,x.e]};
// The Gospel for the widget: its reference and its beginning.
const gosText=r=>{const cut=s=>s.length<=420?s:s.slice(0,420).replace(/\s\S*$/,'')+'…',v=READ[r];return [wPair(citeG(r),cite(r)),wPair(cut(v.map(x=>x[1]).join(' ')),cut(v.map(x=>x[2]).join(' ')))]};
// The great feasts from today on, those that have a picture, and the next Paschas: [day, name, date, picture].
function feastDays(end){const feasts=[],pas=[],dt=t=>{const x=new Date(t),g=WG[x.getUTCDay()]+' '+x.getUTCDate()+' '+MG[x.getUTCMonth()],e=WD[x.getUTCDay()]+' '+x.getUTCDate()+' '+ME[x.getUTCMonth()];return wPair(g,e)};
 for(let t=mStart(today);t<end+60*DAY&&yr(t)<=2100;t+=DAY)for(const k of feOf(t))feasts.push([t/DAY,wPair(...(FEN[k]||MOVD[hwDay(t)])),dt(t),k]);
 for(let y=yr(today);y<=Math.min(2100,yr(today)+2);y++)pas.push([Cal.pascha(y)/DAY,dt(Cal.pascha(y))]);return {feasts,pas}}
let WKEY='';const widgetPut=()=>{if(!window.Days)return;const k=[today,S.cal,S.lang,S.theme,S.heb,S.fav].join();if(k===WKEY)return;WKEY=k;try{Days.put(JSON.stringify(widgetDays()))}catch(e){WKEY=''}};
let WT=0;const widgetSoon=()=>{if(!window.Days)return;clearTimeout(WT);WT=setTimeout(widgetPut,1200)};
// A widget was tapped: "month", "day:N" (the month with the card of that day) or "saint:N"; N = days since 1970.
window.appGo=s=>{const [k,n]=s.split(':'),t=+n*DAY,f=k==='fav',p=s.replace(/^fav:/,'').match(/^(rit|hw|sun):(.+)$/);newDay();close();SD=null;HB=RS=RB=PS=null;RF=PNB=FE=LF=MB=MYL=false;FU=null;
 if(p){const b=document.createElement('button'),id=p[2];if(p[1]==='rit'?!RIT[id]:p[1]==='hw'?!HW.some(x=>x.id===id):!SUNF[id])return;S.tab=f?'favs':'home';if(p[1]==='sun')b.dataset.fs=id;else b.dataset[p[1]]=id;if(p[1]==='hw'){if(f)b.dataset.rite=1;else b.dataset.hy=yr(today)}document.body.append(b);b.click();b.remove();if(p[1]==='sun'&&!f)LF=false;return}
 if(k==='favs'){S.tab='favs';draw();return}
 if(k==='read'){if(t!==today)SD=t;S.tab='saint';draw();const a=$('#anc9');if(a)a.scrollIntoView();return}
 if(k==='saint'){SD=t;S.tab='saint';draw()}else{MM=mStart(k==='day'?t:today);S.tab='month';draw();if(k==='day')open(dayCard(t))}};
// The app may stay in memory over midnight: when it is seen again, today is the new day.
const newDay=()=>{const d=new Date(),t=Cal.D(d.getFullYear(),d.getMonth()+1,d.getDate());if(t===today)return false;today=t;widgetSoon();return true};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&newDay()&&['home','month','saint'].includes(S.tab)&&$('#sheet').hidden)draw()});
window.widgetSoonW=widgetSoon;widgetSoon();
