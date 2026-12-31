// Language menu. A page that holds both languages (two <main lang>) changes language; the others show the note.
document.querySelectorAll(".lang").forEach(d=>{
  const note=d.querySelector("[role=status]"),pages=[...(d.closest("[data-page]")||document).querySelectorAll("main[lang]")],face=d.querySelector("summary"),btns=[...d.querySelectorAll("button")];
  btns.forEach(b=>b.onclick=()=>{
    if(pages.length<2){ if(b.dataset.l==="el") note.hidden=false; else d.open=false; return; }
    pages.forEach(m=>m.hidden=m.lang!==b.dataset.l);
    btns.forEach(x=>x===b?x.setAttribute("aria-current","true"):x.removeAttribute("aria-current"));
    face.replaceChildren(...[...b.childNodes].map(n=>n.cloneNode(true)));
    face.setAttribute("aria-label","Language: "+b.textContent.trim()); d.open=false; face.focus();
  });
  d.addEventListener("toggle",()=>{ if(!d.open) note.hidden=true; });
  d.addEventListener("keydown",e=>{ if(e.key==="Escape"&&d.open){ d.open=false; face.focus(); } });
  document.addEventListener("click",e=>{ if(!d.contains(e.target)) d.open=false; });
});
