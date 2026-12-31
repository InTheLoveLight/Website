const NEWCFG={me:"lampstand",key:"lampstand.list",kept:()=>KEPT,built:"65c0e7d085d1",rem:false};
// The newest Books and Apps pages, for the web editions of all the apps. Made in the repository "common" (web/newest.js); correct it there and copy it.
// Each app calls NEWEST(root,name) after it has drawn the page "books" or "apps"; root holds one <main lang> for each language.
//   Read online: the newest list comes from the website by itself.  Kept on the device: it comes only when the reader presses "Update this list".
// NEWCFG={me: the data-app of this app, key: name in localStorage, kept: ()=>…, built: mark of the pages inside the app, rem: true when sizes follow the app's own text size}
const NEWEST=(()=>{const C=NEWCFG;let list=null,said='';
const T={up:['Update this list','Νὰ ἀνανεωθεῖ ὁ κατάλογος'],busy:['Please wait…','Παρακαλῶ περιμένετε…'],same:['This is the newest list.','Αὐτὸς εἶναι ὁ νεότερος κατάλογος.'],done:['The list is now up to date.','Ὁ κατάλογος ἀνανεώθηκε.'],fail:['There is no connection. Try again when you are online.','Δὲν ὑπάρχει σύνδεση. Δοκιμάστε πάλι ὅταν συνδεθεῖτε στὸ διαδίκτυο.'],me:['You are using this app','Χρησιμοποιεῖτε αὐτὴ τὴν ἐφαρμογή']};
try{if(C.kept())list=JSON.parse(localStorage.getItem(C.key));if(list&&list.built!==C.built)list=null}catch(e){list=null} // a new version of the app brings its own list
const ok=l=>l&&typeof l.mark==='string'&&['books','apps'].every(k=>l[k]&&typeof l[k].en==='string'),mark=()=>ok(list)?list.mark:C.built;
async function get(){const r=await fetch('../common/list.json',{cache:'no-cache'});if(!r.ok)throw 0;const l=await r.json();if(!ok(l))throw 0;return l}
// kept on the device: the pictures are saved with the words, so that the page is whole without the internet
async function pics(l){l.pics={};for(const f of new Set(['books','apps'].flatMap(k=>Object.values(l[k])).flatMap(h=>[...h.matchAll(/src="img\/([^"]+)"/g)].map(m=>m[1])))){const r=await fetch('../common/img/'+f);if(!r.ok)throw 0;const b=await r.blob();l.pics[f]=await new Promise((y,n)=>{const q=new FileReader();q.onload=()=>y(q.result);q.onerror=n;q.readAsDataURL(b)})}}
function put(root,name){for(const m of root.querySelectorAll('main')){const g=m.lang==='el'?1:0;
  if(ok(list)&&list.mark!==(m.dataset.mark||C.built)){const net=m.querySelector('.net');let h=list[name][m.lang]||list[name].en;h=h.replace(/src="img\/([^"]+)"/g,(_,f)=>'src="'+(list.pics&&list.pics[f]||'../common/img/'+f)+'"');if(C.rem)h=h.replace(/(^|[^\w.])(\d*\.?\d+)rem\b/g,'$1calc($2*var(--r))');m.innerHTML=h;m.dataset.mark=list.mark;
   const me=m.querySelector('[data-app='+C.me+']');if(me){const d=document.createElement('div');d.className=me.className;d.append(...me.childNodes);const s=document.createElement('small');s.textContent=T.me[g];d.querySelector('u').replaceWith(s);me.replaceWith(d)}
   if(net)m.querySelector('.books').after(net);for(const a of m.querySelectorAll('a[href^=http]')){a.target='_blank';a.rel='noopener'}}
  m.querySelectorAll('.newest').forEach(x=>x.remove()); // the button of the Android apps, which cannot use the internet
  let b=m.querySelector('.upd');if(!C.kept()){if(b)b.remove();continue}
  if(!b){b=document.createElement('p');b.className='upd';b.innerHTML='<button type="button" class="btn o" style="font:inherit;font-weight:700;background:none;cursor:pointer"></button> <span role="status"></span>';(m.querySelector('.net')||m.querySelector('.books')).after(b);b.style.cssText='display:flex;flex-wrap:wrap;gap:.8em;align-items:center;margin:1.4em 0 0';b.firstChild.onclick=()=>update(root,name)}
  b.firstChild.textContent=T.up[g];b.firstChild.disabled=said==='busy';b.lastChild.textContent=said?T[said][g]:''}}
async function update(root,name){said='busy';put(root,name);try{const l=await get();if(l.mark===mark())said='same';else{const app=l.mark===C.built;if(!app)await pics(l);l.built=C.built;try{app?localStorage.removeItem(C.key):localStorage.setItem(C.key,JSON.stringify(l))}catch(e){}list=l;said='done'}}catch(e){said='fail'}put(root,name)}
return(root,name)=>{if(name!=='books'&&name!=='apps')return;if(said!=='busy')said='';put(root,name);if(!C.kept())get().then(l=>{if(l.mark!==mark()){list=l;put(root,name)}}).catch(()=>{})}})();
