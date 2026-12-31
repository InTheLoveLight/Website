// Language menu. When the Greek pages exist, send the "el" button to them instead of showing the note.
document.querySelectorAll(".lang").forEach(d=>{
  const note=d.querySelector("[role=status]");
  d.querySelectorAll("button").forEach(b=>b.onclick=()=>{ if(b.dataset.l==="el") note.hidden=false; else d.open=false; });
  d.addEventListener("toggle",()=>{ if(!d.open&&note) note.hidden=true; });
  d.addEventListener("keydown",e=>{ if(e.key==="Escape"&&d.open){ d.open=false; d.querySelector("summary").focus(); } });
  document.addEventListener("click",e=>{ if(!d.contains(e.target)) d.open=false; });
});
