(function(){
"use strict";
const root=document.querySelector("[data-project-archive]");
const items=window.PROJECT_REGISTRY||[];
if(!root)return;
const categories=["All","AI & Intelligent Systems","Healthcare & Human Impact","Education & Learning","Web & Full-Stack Experiences","Engineering & University Lab","Experiments & Creative Builds"];
const groups=[
{id:"university",title:"University & coursework",desc:"Course projects, lab work and academic builds.",test:p=>/university|coursework|academic|student project/i.test(p.kind||"")||p.category==="Engineering & University Lab"},
{id:"learning",title:"Learning hubs & education",desc:"Learning resources, student-facing tools and education initiatives.",test:p=>/learning hub|learning initiative|resource project|teaching|student learning/i.test((p.kind||"")+" "+(p.domain||""))||p.category==="Education & Learning"},
{id:"builds",title:"Applications & AI builds",desc:"Software projects, platforms and applied AI work.",test:p=>p.category==="AI & Intelligent Systems"||p.category==="Healthcare & Human Impact"||p.category==="Web & Full-Stack Experiences"},
{id:"experiments",title:"Experiments & smaller builds",desc:"Practice projects, prototypes and smaller explorations.",test:p=>true}
];
let query="",category="All",kind="All",sort="relevant";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const link=(url,label,primary=false)=>url?'<a '+(primary?'class="archive-link-primary" ':'')+'href="'+esc(url)+'"'+(/^https?:/i.test(url)?' target="_blank" rel="noopener noreferrer"':'')+'>'+label+' <span aria-hidden="true">↗</span></a>':"";
function bucket(p){
if(/university|coursework|academic|student project/i.test(p.kind||"")||p.category==="Engineering & University Lab")return "university";
if(/learning hub|learning initiative|resource project|teaching|student learning/i.test((p.kind||"")+" "+(p.domain||""))||p.category==="Education & Learning")return "learning";
if(p.category==="AI & Intelligent Systems"||p.category==="Healthcare & Human Impact"||p.category==="Web & Full-Stack Experiences")return "builds";
return "experiments";
}
function artType(p){
if(p.category==="AI & Intelligent Systems")return "ai";
if(p.category==="Healthcare & Human Impact")return "health";
if(p.category==="Education & Learning")return "education";
if(p.category==="Web & Full-Stack Experiences")return "web";
if(p.category==="Engineering & University Lab")return "engineering";
return "experiments";
}
function mark(name){return String(name||"").replace(/[^A-Za-z0-9 ]/g," ").trim().split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join("").toUpperCase()||"P";}
function card(p,index,lead){
const links=[link(p.live,"Live experience",true),link(p.demo,"Try demo"),link(p.source,"Source code"),link(p.case,"Details")].filter(Boolean).join("");
const number=String(items.indexOf(p)+1).padStart(3,"0");
const image=p.thumbnail||p.image||"";
const visual=image?'<img src="'+esc(image)+'" alt="'+esc(p.name)+' project preview" loading="lazy">':'<div class="archive-art-orbit" aria-hidden="true"></div><span class="archive-art-mark">'+esc(mark(p.name))+'</span><span class="archive-art-caption">'+esc(p.domain||p.category||"PROJECT")+'</span>';
return '<article class="archive-card archive-card--'+artType(p)+(lead?' archive-card--lead':'')+'"><div class="archive-card-visual">'+visual+'<span class="archive-file-index">RECORD / '+number+'</span><span class="archive-visual-type">'+esc(p.kind||"PROJECT")+'</span></div><div class="archive-card-body"><div class="archive-card-meta"><span>'+esc(p.category||"COLLECTION")+'</span>'+(p.featured?'<span class="archive-featured">SELECTED</span>':"")+'</div><h3>'+esc(p.name)+'</h3><p class="archive-card-desc">'+esc(p.description)+'</p><div class="archive-contribution"><small>CONTRIBUTION</small><b>'+esc(p.role||"")+'</b></div>'+(p.tags&&p.tags.length?'<div class="archive-tags">'+p.tags.map(t=>'<span>'+esc(t)+'</span>').join("")+'</div>':"")+'<div class="archive-links">'+(links||'<span class="archive-no-links">No public link currently listed</span>')+'</div></div></article>';
}
function render(){
let found=items.filter(matches);
function matches(p){
const hay=[p.name,p.description,p.category,p.domain,p.kind,p.role,...(p.tags||[])].join(" ").toLowerCase();
return (!query||hay.includes(query))&&(category==="All"||p.category===category)&&(kind==="All"||bucket(p)===kind);
}
if(sort==="az")found.sort((a,b)=>a.name.localeCompare(b.name));
else if(sort==="za")found.sort((a,b)=>b.name.localeCompare(a.name));
else found.sort((a,b)=>(a.rank||99)-(b.rank||99)||a.name.localeCompare(b.name));
const visibleGroups=groups.filter(g=>found.some(p=>bucket(p)===g.id));
const total=items.length;
const html='<section class="archive-intro"><div class="archive-intro-copy"><div class="archive-eyebrow">THE COMPLETE COLLECTION · '+String(total).padStart(2,"0")+' RECORDS</div><h2>Everything I’ve built.<br><em>All in one place.</em></h2><p>A growing collection of software, learning projects, experiments and university work. Find something by name, category or technology — then explore its details.</p><div class="archive-stats"><div><b>'+total+'</b><span>Projects</span></div><div><b>'+items.filter(p=>p.demo||p.live).length+'</b><span>Live / demo</span></div><div><b>'+items.filter(p=>p.source).length+'</b><span>Source links</span></div></div></div><div class="archive-hero-art" aria-hidden="true"><div class="archive-hero-orbit orbit-one"></div><div class="archive-hero-orbit orbit-two"></div><div class="archive-hero-core">A<span>/</span>01</div><div class="archive-hero-label">IDEAS → BUILDS → EXPERIENCE</div></div></section>'+
'<section class="archive-controls" aria-label="Filter project archive"><div class="archive-search-wrap"><label class="archive-search-label" for="archive-search">Explore the collection</label><div class="archive-search-field"><span aria-hidden="true">⌕</span><input id="archive-search" type="search" placeholder="Search projects, topics, tools or technologies…" value="'+esc(query)+'"></div></div><div class="archive-control-row"><div class="archive-chip-list" aria-label="Collection type">'+[['All','Everything'],['university','University'],['learning','Education'],['builds','Apps & AI'],['experiments','Experiments']].map(([v,l])=>'<button type="button" data-kind="'+v+'" aria-pressed="'+(kind===v)+'">'+l+'</button>').join("")+'</div><div class="archive-selects"><select id="archive-category" aria-label="Filter by category">'+categories.map(c=>'<option value="'+esc(c)+'" '+(category===c?'selected':'')+'>'+esc(c==="All"?"All categories":c)+'</option>').join("")+'</select><select id="archive-sort" aria-label="Sort projects"><option value="relevant" '+(sort==="relevant"?'selected':'')+'>Recommended</option><option value="az" '+(sort==="az"?'selected':'')+'>Name: A–Z</option><option value="za" '+(sort==="za"?'selected':'')+'>Name: Z–A</option></select></div></div><p class="archive-result-count" aria-live="polite">Showing <b>'+found.length+'</b> of '+total+' projects</p></section>'+
'<div class="archive-groups">'+(found.length?visibleGroups.map(g=>{const subset=found.filter(p=>bucket(p)===g.id);return '<section class="archive-group" id="archive-'+g.id+'"><div class="archive-group-heading"><div><span class="archive-eyebrow">'+String(visibleGroups.indexOf(g)+1).padStart(2,"0")+' / COLLECTION</span><h2>'+g.title+'</h2><p>'+g.desc+'</p></div><span class="archive-group-count">'+String(subset.length).padStart(2,"0")+' projects</span></div><div class="archive-grid">'+subset.map((p,i)=>card(p,i,i===0&&p.featured)).join("")+'</div></section>'}).join(""):'<div class="archive-empty"><b>No matching projects found.</b><p>Try a broader search or reset one of the filters.</p><button type="button" id="archive-reset">Clear filters</button></div>')+'</div>';
root.innerHTML=html;
root.querySelector("#archive-search").addEventListener("input",e=>{query=e.target.value;const pos=e.target.selectionStart;render();const el=root.querySelector("#archive-search");el.focus();el.setSelectionRange(pos,pos)});
root.querySelector("#archive-category").addEventListener("change",e=>{category=e.target.value;render()});
root.querySelector("#archive-sort").addEventListener("change",e=>{sort=e.target.value;render()});
root.querySelectorAll("[data-kind]").forEach(b=>b.addEventListener("click",()=>{kind=b.dataset.kind;render()}));
const reset=root.querySelector("#archive-reset");if(reset)reset.addEventListener("click",()=>{query="";category="All";kind="All";sort="relevant";render()});
}
render();
})();