// Catholic and Orthodox (Church of Greece) holidays and fasts for any Gregorian year from 1583 to 2799. Days are Julian Day Numbers.
{
const f=Math.floor;
const jd=(y,m,d,g=1)=>{const a=f((14-m)/12),Y=y+4800-a,M=m+12*a-3;return d+f((153*M+2)/5)+365*Y+f(Y/4)+(g?-f(Y/100)+f(Y/400)-32045:-32083)};
const md=(J,g=1)=>{let b=0,c;if(g){const a=J+32044;b=f((4*a+3)/146097);c=a-f(146097*b/4)}else c=J+32082;const d=f((4*c+3)/1461),e=c-f(1461*d/4),m=f((5*e+2)/153);return[100*b+d-4800+f(m/10),m+3-12*f(m/10),e-f((153*m+2)/5)+1]};
const wd=J=>(J+1)%7; // 0 = Sunday
const easterC=y=>{const a=y%19,b=f(y/100),c=y%100,h=(19*a+b-f(b/4)-f((b-f((b+8)/25)+1)/3)+15)%30,l=(32+2*(b%4)+2*f(c/4)-h-c%4)%7,m=f((a+11*h+22*l)/451),q=h+l-7*m+114;return jd(y,f(q/31),q%31+1)};
const easterO=y=>{const d=(19*(y%19)+15)%30,q=d+(2*(y%4)+4*(y%7)-d+34)%7+114;return jd(y,f(q/31),q%31+1,0)};
// the Church of Greece moved its fixed feasts from the Julian calendar on 10/23 March 1924
const NEW=jd(1924,3,23),church=J=>md(J,J>=NEW?1:0);
const fixO=(y,m,d)=>{const o=[];for(const J of[jd(y,m,d),jd(y,m,d,0),jd(y-1,m,d,0)])if(md(J)[0]==y&&!o.includes(J)){const c=church(J);if(c[1]==m&&c[2]==d)o.push(J)}return o.sort((a,b)=>a-b)};
const advent=y=>{const c=jd(y,12,25);return c-(wd(c)||7)-21};
// Catholic solemnities that move aside for Holy Week, Easter Week, or a Sunday of Lent or Advent
const joseph=(y,E)=>{const J=jd(y,3,19);return J>=E-7&&J<=E?E-8:wd(J)==0&&J>E-46&&J<E?J+1:J};
const annun=(y,E)=>{const J=jd(y,3,25);return J>=E-7&&J<=E+7?E+8:wd(J)==0&&J<E?J+1:J};
const immac=y=>{const J=jd(y,12,8);return wd(J)?J:J+1};
const john=(y,E)=>E+68==jd(y,6,24)?jd(y,6,23):jd(y,6,24);
const family=y=>{const c=jd(y,12,25);return wd(c)?c+7-wd(c):c+5};
const baptism=y=>{const J=jd(y,1,6);return J+7-wd(J)};
const george=(y,c,E)=>fixO(y,4,23).map(J=>J<=E&&J>E-49?E+1:J);
// name | Catholic day | Orthodox days | k: 1 main holiday
const F=(m,d)=>[y=>jd(y,m,d),y=>fixO(y,m,d)],M=n=>[(y,c)=>c+n,(y,c,o)=>o+n],N=null;
const ROWS=[
['Mary, the Holy Mother of God',F(1,1)[0],N],['Circumcision of Christ and St Basil the Great',N,F(1,1)[1]],
['Epiphany (Theophany)',...F(1,6),1],['St John the Baptist (Synaxis)',N,F(1,7)[1]],['Baptism of the Lord',baptism,N],
['Conversion of St Paul',F(1,25)[0],N],['The Three Hierarchs',N,F(1,30)[1]],['Presentation of the Lord (Candlemas)',...F(2,2)],
['Triodion begins',N,M(-70)[1]],['First Saturday of Souls',N,M(-57)[1]],['Meatfare Sunday',N,M(-56)[1]],['Cheesefare Sunday',N,M(-49)[1]],
['Lent begins',M(-46)[0],M(-48)[1],1,'Ash Wednesday','Clean Monday'],['Sunday of Orthodoxy',N,M(-42)[1]],
['St Joseph',joseph,N],['Annunciation',annun,F(3,25)[1],1],['Saturday of Lazarus',N,M(-8)[1]],['Palm Sunday',...M(-7),1],['Holy Thursday',...M(-3)],['Good Friday',...M(-2),1],['Holy Saturday',...M(-1)],
['Easter (Pascha)',...M(0),2],['Easter Monday',...M(1)],['Life-giving Spring',N,M(5)[1]],['Sunday after Easter',...M(7),0,'Divine Mercy Sunday','Sunday of Thomas'],['St George',N,george],['Mid-Pentecost',N,M(24)[1]],
['Ascension',...M(39),1],['Second Saturday of Souls',N,M(48)[1]],['Pentecost',...M(49),1],['Monday of the Holy Spirit',N,M(50)[1]],['Holy Trinity',M(56)[0],N],['Corpus Christi',M(60)[0],N],['Sacred Heart of Jesus',M(68)[0],N],
['Fast of the Apostles begins',N,(y,c,o)=>fixO(y,6,29).filter(J=>o+57<J).map(()=>o+57)],
['Birth of St John the Baptist',john,F(6,24)[1]],['Saints Peter and Paul',...F(6,29),1],['The Holy Apostles (Synaxis)',N,F(6,30)[1]],
['Fast of the Dormition begins',N,F(8,1)[1]],['Transfiguration',...F(8,6),1],['Assumption (Dormition) of Mary',...F(8,15),1],['Beheading of St John the Baptist',...F(8,29)],
['Church New Year',N,F(9,1)[1]],['Birth of Mary',...F(9,8)],['Exaltation of the Holy Cross',...F(9,14),1],['Archangels Michael and Gabriel',F(9,29)[0],F(11,8)[1]],
['St Demetrius',N,F(10,26)[1]],['All Saints',F(11,1)[0],M(56)[1],1],['All Souls',F(11,2)[0],N],['Fast of Christmas begins',N,F(11,15)[1]],['Presentation (Entry) of Mary',...F(11,21)],
['Christ the King',y=>advent(y)-7,N],['Advent begins',advent,N],['St Andrew',...F(11,30)],['St Nicholas',...F(12,6)],['Immaculate Conception',immac,N],['Conception of Mary by St Anne',N,F(12,9)[1]],
['Christmas',...F(12,25),2],['Synaxis of the Mother of God',N,F(12,26)[1]],['St Stephen',F(12,26)[0],F(12,27)[1]],['Holy Family',family,N],['Holy Innocents',F(12,28)[0],F(12,29)[1]]];
const mem={};
// one Gregorian year: rows [name, Catholic days, Orthodox days, k, Catholic name, Orthodox name]
const year=y=>mem[y]??=(()=>{const c=easterC(y),o=easterO(y),A=v=>v==null?[]:[].concat(v);
 const rows=ROWS.map(([n,a,b,k=0,cn,on])=>({n,c:A(a&&a(y,c,o)),o:A(b&&b(y,c,o)).filter(J=>md(J)[0]==y),k,cn,on})).filter(r=>{if(r.n=='Fast of the Apostles begins'&&!r.o.length)r.no='No fast this year, because Easter is late';return r.c.length||r.o.length||r.no});
 rows.forEach((r,i)=>{r.i=i;r.t=r.no?fixO(y,6,29)[0]-1:Math.min(...r.c,...r.o)});rows.sort((a,b)=>a.t-b.t||a.i-b.i);return{c,o,rows}})();
// ---------- fasts ----------
// The page takes the Orthodox fasts from church.js (the stricter order). fastO, the more common order, stays here for comparison only.
// Orthodox feasts that allow wine and oil, or fish, when they fall on a Wednesday or Friday
const OIL={1:[11,16,17,18,20,22,25,27,30],2:[8,10,11,17,24],3:[9],4:[23,25,30],5:[2,8,15,21,25],6:[8,11,30],7:[1,2,17,20,22,25,26,27],8:[31],9:[1,6,9,13,20,23,26],10:[6,18,23,26],11:[1,8,12,13,16,25,30],12:[4,5,6,9,12,15,17,20]},FISH={1:[7],2:[2],3:[25],6:[24,29],8:[6,15],9:[8],11:[14,21]};
// result: [type, reason]; types n neither oil nor fish, o oil and wine, f fish, d dairy but no meat; '' no fast
const fastO=J=>{const y=md(J)[0],o=easterO(y),e=J-o,[,m,d]=church(J),w=wd(J),we=w==0||w==6,wf=w==3||w==5,x=m*100+d,R=(t,r)=>[t,r];
 if(e>=-48&&e<0){const L=e>-7?'Holy Week':'Great Lent';if(e==-7)return R('f','Palm Sunday');if(e>-7)return x==325?R('o','Annunciation in Holy Week'):R('n',e==-1?'Holy Saturday':L);
  if(x==325)return R('f','Annunciation');if(x==309||x==326)return R('o',x==309?'The Forty Martyrs':'Archangel Gabriel');return R(we?'o':'n',L)}
 if(e>=-55&&e<=-49)return R('d','Cheesefare Week');
 if(e>=-69&&e<=-63||e>=0&&e<=7||e>=49&&e<=56||x>=1225||x<=104||x==106)return R('','');
 if(x==105||x==829||x==914||x==1224)return R(we?'o':'n',{105:'Eve of Theophany',829:'Beheading of St John the Baptist',914:'Exaltation of the Holy Cross',1224:'Christmas Eve'}[x]);
 if(e==24)return R('f','Mid-Pentecost');if(e==38)return R('f','Last day of the Easter season');
 const fish=FISH[m]?.includes(d),oil=OIL[m]?.includes(d);
 if(x>=801&&x<=814)return R(x==806?'f':we?'o':'n',x==806?'Transfiguration':'Fast of the Dormition');
 if(x>=1115){const r='Fast of Christmas';if(x==1121)return R('f','Entry of Mary');if(wf)return R(oil?'o':'n',r);return R(x<=1217?'f':'o',r)}
 if(e>56&&x>=601&&x<629||e>56&&x<601&&x>=500){const r='Fast of the Apostles';return R(!wf||fish?'f':oil?'o':'n',r)}
 if(!wf)return R('','');const r=w==3?'Wednesday':'Friday';
 if(fish)return R('f',r+', eased for the feast');if(e>7&&e<49)return R('o',r+' in the Easter season');return R(oil?'o':'n',oil?r+', eased for the feast':r)};
// Catholic law (canons 1251-1253): F fast and no meat, a no meat; '' none
const fastC=J=>{const y=md(J)[0],E=easterC(y),e=J-E;if(e==-46)return['F','Ash Wednesday'];if(e==-2)return['F','Good Friday'];if(wd(J)!=5)return['',''];
 const sol=[jd(y,1,1),jd(y,1,6),joseph(y,E),annun(y,E),E+5,E+68,john(y,E),jd(y,6,29),jd(y,8,15),jd(y,11,1),immac(y),jd(y,12,25)];return sol.includes(J)?['','']:['a',e>-46&&e<0?'Friday in Lent':'Friday']};
// number of days of each fast type in a Gregorian year
const cm={},count=(y,c)=>cm[c+y]??=(()=>{const n={};for(let J=jd(y,1,1),e=jd(y+1,1,1);J<e;J++){const[t]=c=='c'?fastC(J):fastO(J);if(t)n[t]=(n[t]||0)+1}return n})();
// ---------- Greek and US holidays ----------
// g Greece, u USA: 1 day off, 2 well-known day; r = the same holiday in ROWS, so it is never listed twice; note = extra line
// Each starts in the year it was first kept in this form. Greek days start in 1925, after Greece and its Church had changed calendar.
const nth=(y,m,w,n)=>{const a=jd(y,m,1);return a+(w-wd(a)+7)%7+7*(n-1)},last=(y,m,w)=>{const e=(m==12?jd(y+1,1,1):jd(y,m+1,1))-1;return e-(wd(e)-w+7)%7};
const thanks=y=>y>=1942?nth(y,11,4,4):y>=1939?last(y,11,4)-7:last(y,11,4); // 1939-1941: one week before the last Thursday
const off=J=>wd(J)==6?J-1:wd(J)==0?J+1:0;
const vm={},civil=y=>vm[y]??=(()=>{const o=easterO(y),L=[],G=y>=1925,add=(J,n,g,u,r,note)=>{if(g||u)L.push({J,n,g:g||0,u:u||0,r:r||'',note:note||''})},U=(from,k=1)=>y>=from?k:0,E=(from,k=1)=>G&&y>=from?k:0;
 // a fixed US holiday on a weekend: most government offices close on the Friday before or the Monday after
 const W=J=>{const x=off(J);if(!x||y<1971)return'';const[Y,m,d]=md(x);return'US day off: '+(wd(x)==1?'Monday ':'Friday ')+d+' '+MON[m]+(Y!=y?' '+Y:'')};
 const may=jd(y,5,1);
 add(jd(y,1,1),'New Year’s Day',E(0),U(1870),'',U(1870)?W(jd(y,1,1)):'');add(jd(y,1,6),'Epiphany',E(0),0,'Epiphany (Theophany)');
 add(o-48,'Clean Monday',E(0),0,'Lent begins');add(jd(y,3,25),'Greek Independence Day',E(0));add(o-2,'Good Friday (Orthodox)',E(0),0,'Good Friday');add(o,'Easter (Orthodox)',E(0),0,'Easter (Pascha)');add(o+1,'Easter Monday (Orthodox)',E(0),0,'Easter Monday');
 add(may,'Labor Day, May Day',E(1936),0,'',E(1936)&&(wd(may)==0||may>=o-6&&may<=o+1)?'The Greek government can move the day off':'');add(o+50,'Monday of the Holy Spirit',E(0),0,'Monday of the Holy Spirit');add(jd(y,8,15),'Assumption (Dormition) of Mary',E(0),0,'Assumption (Dormition) of Mary');add(jd(y,10,28),'Ohi Day',E(1944));
 add(jd(y,12,25),'Christmas',E(0),U(1870),'Christmas',U(1870)?W(jd(y,12,25)):'');add(jd(y,12,26),'Synaxis of the Mother of God',E(0),0,'Synaxis of the Mother of God');
 add(nth(y,1,1,3),'Martin Luther King Jr. Day',0,U(1986));add(y>=1971?nth(y,2,1,3):jd(y,2,22),'Washington’s Birthday (Presidents’ Day)',0,U(1879));add(y>=1971?last(y,5,1):jd(y,5,30),'Memorial Day',0,U(1888));
 add(jd(y,6,19),'Juneteenth',0,U(2021),'',W(jd(y,6,19)));add(jd(y,7,4),'Independence Day',0,U(1777),'',W(jd(y,7,4)));add(nth(y,9,1,1),'Labor Day',0,U(1894));add(nth(y,10,1,2),'Columbus Day',0,U(1971));
 const v=y>=1971&&y<=1977?nth(y,10,1,4):jd(y,11,11);add(v,y<1954?'Armistice Day':'Veterans Day',0,U(1938),'',W(v));add(thanks(y),'Thanksgiving',0,U(1870));
 const ny=jd(y+1,1,1);if(y>=1971&&wd(ny)==6)add(ny-1,'Day off for New Year’s Day '+(y+1),0,1);
 // well-known days that are not a general day off
 add(jd(y,2,14),'Valentine’s Day',E(1980,2),U(1925,2));add(o-59,'Tsiknopempti (Smoke Thursday)',E(0,2));add(jd(y,3,17),'St Patrick’s Day',0,U(1925,2));add(nth(y,5,0,2),'Mother’s Day',E(1980,2),U(1914,2));add(jd(y,6,14),'Flag Day',0,U(1949,2));add(nth(y,6,0,3),'Father’s Day',E(1980,2),U(1972,2));
 add(jd(y,10,31),'Halloween',0,U(1925,2));add(jd(y,11,17),'Polytechnio',E(1974,2));add(jd(y,12,24),'Christmas Eve',E(0,2),U(1925,2));add(jd(y,12,31),'New Year’s Eve',E(0,2),U(1925,2));
 return L.sort((a,b)=>a.J-b.J||a.g+a.u*0-b.g)})();
const MON=['','January','February','March','April','May','June','July','August','September','October','November','December'];
window.HOLY={civil,count,jd,md,wd,easterC,easterO,church,year,fast:(J,c)=>c=='c'?fastC(J):fastO(J),first:1583,last:2799,NEW};
}
