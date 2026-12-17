/* Real, navigable exhibitions powered by the existing project registry. */
(function(){
const registry=window.PROJECT_REGISTRY||[];
const root=document.querySelector("[data-digital-gallery]");
if(!root)return;
const pieces=registry.filter(p=>p.demo);
const categories=["All Exhibitions",...new Set(pieces.map(p=>p.category).filter(Boolean))];
let active="All Exhibitions",query="",serial=0,observer;
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const titleCase=s=>String(s||"Exhibition").replace(/\s*&\s*/g," & ");
function frameScale(preview){const iframe=preview.querySelector("iframe");if(!iframe)return;const scale=preview.clientWidth/1280;iframe.style.transform="scale("+scale+")";iframe.style.height=(900*scale)+"px";}
function observeFrames(){
if(observer)observer.disconnect();
observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
if(!entry.isIntersecting)return;
const iframe=entry.target;const src=iframe.dataset.src;
if(src&&!iframe.src){iframe.src=src;const preview=iframe.closest(".gallery-preview");if(preview){frameScale(preview);new ResizeObserver(()=>frameScale(preview)).observe(preview);}}
observer.unobserve(iframe);
}),{rootMargin:"260px 0px"});
root.querySelectorAll("iframe[data-src]").forEach(f=>observer.observe(f));
}
function makePiece(p){
const number=String(++serial).padStart(2,"0"),url="../"+p.demo;
return '<article class="gallery-piece" data-name="'+esc(p.name.toLowerCase())+'" data-category="'+esc(p.category)+'">'+
'<div class="gallery-piece-label"><span>'+esc(p.domain||p.category||"Selected work")+'</span><span>EXHIBIT '+number+'</span></div>'+
'<div class="gallery-artwork"><div class="gallery-artwork-inner"><div class="gallery-preview"><iframe data-src="'+esc(url)+'" title="'+esc(p.name)+' live gallery preview" loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="strict-origin-when-cross-origin"></iframe><div class="gallery-preview-shade"></div><span class="gallery-live-mark">LIVE WORK · INTERACTIVE PREVIEW</span></div></div></div>'+
'<div class="gallery-plaque"><div><h3>'+esc(p.name)+'</h3><p>'+esc(p.description)+'</p></div><span class="gallery-plaque-index">'+number+'</span></div>'+
'<div class="gallery-piece-actions"><button class="enter-piece" type="button" data-enter="'+esc(p.id)+'">Enter exhibition ↗</button>'+(p.case?'<a href="../'+esc(p.case)+'">Story & context ↗</a>':"")+'</div></article>';
}
function render(){
serial=0;
const groups=active==="All Exhibitions"?categories.slice(1):[active];
let html="";
groups.forEach((cat,index)=>{
const matches=pieces.filter(p=>(p.category||"Other")===cat&&(!query||(p.name+" "+p.description+" "+p.domain+" "+p.kind+" "+(p.tags||[]).join(" ")).toLowerCase().includes(query)));
if(!matches.length)return;
html+='<section class="gallery-room" data-room="'+esc(cat)+'"><div class="gallery-room-heading"><div><div class="gallery-eyebrow">ROOM '+String(index+1).padStart(2,"0")+'</div><h2>'+esc(titleCase(cat))+'</h2></div><p>'+matches.length+' works · curated collection</p></div><div class="gallery-room-grid">'+matches.map(makePiece).join("")+'</div></section>';
});
root.innerHTML=html||'<div class="gallery-empty">No exhibits match that search. Try another title or exhibition room.</div>';
root.querySelectorAll("[data-enter]").forEach(btn=>btn.addEventListener("click",()=>openPiece(btn.dataset.enter)));
observeFrames();
updateCount();
}
function updateCount(){const visible=root.querySelectorAll(".gallery-piece").length;const count=document.querySelector("[data-gallery-count]");if(count)count.textContent=visible+" EXHIBITS ON VIEW";}
function openPiece(id){
const p=pieces.find(x=>x.id===id);if(!p)return;
const modal=document.querySelector("#gallery-modal"),frame=modal.querySelector("iframe");
modal.querySelector("[data-modal-title]").textContent=p.name;
modal.querySelector("[data-modal-kind]").textContent=(p.category||"DIGITAL EXHIBIT")+" · FULL INTERACTIVE VIEW";
modal.querySelector("[data-modal-open]").href="../"+p.demo;
frame.src="../"+p.demo;frame.title=p.name+" full interactive exhibition";
modal.classList.add("is-open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
modal.querySelector("button").focus();
}
function closeModal(){
const modal=document.querySelector("#gallery-modal");if(!modal.classList.contains("is-open"))return;
modal.classList.remove("is-open");modal.setAttribute("aria-hidden","true");modal.querySelector("iframe").src="about:blank";document.body.style.overflow="";
}
const filterRoot=document.querySelector("[data-gallery-filters]");
filterRoot.innerHTML=categories.map(c=>'<button class="gallery-filter" type="button" data-filter="'+esc(c)+'" aria-pressed="'+(c===active)+'">'+(c==="All Exhibitions"?"All rooms":esc(c))+'</button>').join("");
filterRoot.addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;active=b.dataset.filter;filterRoot.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));render();});
const search=document.querySelector("[data-gallery-search]");
search.addEventListener("input",()=>{query=search.value.trim().toLowerCase();render();});
document.querySelector("[data-gallery-close]").addEventListener("click",closeModal);
document.querySelector("#gallery-modal").addEventListener("click",e=>{if(e.target.id==="gallery-modal")closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
document.querySelector("[data-gallery-enter]").addEventListener("click",()=>document.querySelector("#gallery-exhibitions").scrollIntoView({behavior:"smooth"}));
render();
})();