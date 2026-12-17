(function(){
"use strict";
const root=document.querySelector("[data-project-archive]");
const items=window.PROJECT_REGISTRY||[];
if(!root)return;

const iconPaths={spark:'<path d="m12 3 2 6 6 3-6 2-2 6-2-6-6-2 6-3 2-6Z"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',brain:'<path d="M12 18V5a3 3 0 0 0-6-1 4 4 0 0 0-2 7 4 4 0 0 0 2 7 3 3 0 0 0 6 0Zm0-10a3 3 0 0 1 6-1 4 4 0 0 1 2 7 4 4 0 0 1-2 7 3 3 0 0 1-6-1"/>',heart:'<path d="M20 8c0 5-8 10-8 10S4 13 4 8a4 4 0 0 1 8-2 4 4 0 0 1 8 2Z"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2V5Z"/><path d="M4 17a2 2 0 0 1 2-2h14"/>',code:'<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-11-4 14"/>',cpu:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 9h6v6H9zM9 1v5m6-5v5M9 18v5m6-5v5M1 9h5m-5 6h5m12-6h5m-5 6h5"/>',flask:'<path d="M9 3h6m-5 0v7l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 16h8"/>',graduation:'<path d="m2 10 10-5 10 5-10 5-10-5Z"/><path d="M6 12v5c4 3 8 3 12 0v-5m4-2v6"/>',layers:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',play:'<path d="m8 5 12 7-12 7V5Z"/>',github:'<path d="M9 19c-4 1-4-2-6-3m12 6v-4a4 4 0 0 0-1-3c3 0 6-2 6-7a5 5 0 0 0-1-4 5 5 0 0 0 0-4s-2 0-4 2a13 13 0 0 0-7 0C6 0 4 0 4 0a5 5 0 0 0 0 4 5 5 0 0 0-1 4c0 5 3 7 6 7a4 4 0 0 0-1 3v4"/>',file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8m-8 4h8"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/>',external:'<path d="M14 3h7v7m0-7-9 9"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',filter:'<path d="M4 7h16M7 12h10m-7 5h4"/>',list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',arrow:'<path d="M12 3v18m-7-7 7 7 7-7M5 7l7-4 7 4"/>',check:'<path d="m5 12 4 4L19 6"/>',folder:'<path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z"/>'};
function ico(n){return '<svg class="archive-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(iconPaths[n]||iconPaths.spark)+'</svg>';}
function categoryIcon(c){return c==="AI & Intelligent Systems"?"brain":c==="Healthcare & Human Impact"?"heart":c==="Education & Learning"?"book":c==="Web & Full-Stack Experiences"?"globe":c==="Engineering & University Lab"?"cpu":c==="Experiments & Creative Builds"?"flask":"layers";}
function tagIcon(t){const s=String(t).toLowerCase();return /ai|agent|automation/.test(s)?"brain":/health|accessibility|biology/.test(s)?"heart":/education|learning|spanish|student|vocabulary|quiz/.test(s)?"book":/react|node|web|frontend|api|backend|javascript|html|authentication/.test(s)?"code":/python|opencv|computer vision|yolo|compiler|sql|database|socket/.test(s)?"cpu":/network|peer|realtime/.test(s)?"globe":"spark";}

const categories=["All","AI & Intelligent Systems","Healthcare & Human Impact","Education & Learning","Web & Full-Stack Experiences","Engineering & University Lab","Experiments & Creative Builds"];
const groups=[
{id:"university",title:"University & coursework",desc:"Course projects, lab work and academic builds.",test:p=>/university|coursework|academic|student project/i.test(p.kind||"")||p.category==="Engineering & University Lab"},
{id:"learning",title:"Learning hubs & education",desc:"Learning resources, student-facing tools and education initiatives.",test:p=>/learning hub|learning initiative|resource project|teaching|student learning/i.test((p.kind||"")+" "+(p.domain||""))||p.category==="Education & Learning"},
{id:"builds",title:"Applications & AI builds",desc:"Software projects, platforms and applied AI work.",test:p=>p.category==="AI & Intelligent Systems"||p.category==="Healthcare & Human Impact"||p.category==="Web & Full-Stack Experiences"},
{id:"experiments",title:"Experiments & smaller builds",desc:"Practice projects, prototypes and smaller explorations.",test:p=>true}
];
let query="",category="All",kind="All",sort="relevant";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const link=(url,label,primary=false)=>url?'<a '+(primary?'class="archive-link-primary" ':'')+'href="'+esc(url)+'"'+(/^https?:/i.test(url)?' target="_blank" rel="noopener noreferrer"':'')+'>'+ico(label==="Source code"?"github":label==="Try demo"?"play":label==="Details"?"file":"external")+'<span>'+label+'</span></a>':"";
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
return '<article class="archive-card archive-card--'+artType(p)+(lead?' archive-card--lead':'')+'"><div class="archive-card-visual">'+visual+'<span class="archive-file-index">'+ico("file")+' RECORD / '+number+'</span><span class="archive-visual-type">'+ico(categoryIcon(p.category))+' '+esc(p.kind||"PROJECT")+'</span></div><div class="archive-card-body"><div class="archive-card-meta"><span>'+ico(categoryIcon(p.category))+esc(p.category||"COLLECTION")+'</span>'+(p.featured?'<span class="archive-featured">'+ico("spark")+' SELECTED</span>':"")+'</div><h3>'+esc(p.name)+'</h3><p class="archive-card-desc">'+esc(p.description)+'</p><div class="archive-contribution"><small>'+ico("user")+' CONTRIBUTION</small><b>'+esc(p.role||"")+'</b></div>'+(p.tags&&p.tags.length?'<div class="archive-tags">'+p.tags.map(t=>'<span>'+ico(tagIcon(t))+esc(t)+'</span>').join("")+'</div>':"")+'<div class="archive-links">'+(links||'<span class="archive-no-links">No public link currently listed</span>')+'</div></div></article>';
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
const html='<section class="archive-intro"><div class="archive-intro-copy"><div class="archive-eyebrow">'+ico("spark")+' THE COMPLETE COLLECTION · '+String(total).padStart(2,"0")+' RECORDS</div><h2>Everything I’ve built.<br><em>All in one place.</em></h2><p>A growing collection of software, learning projects, experiments and university work. Find something by name, category or technology — then explore its details.</p><div class="archive-stats"><div><b>'+ico("layers")+total+'</b><span>Projects</span></div><div><b>'+ico("play")+items.filter(p=>p.demo||p.live).length+'</b><span>Live / demo</span></div><div><b>'+ico("github")+items.filter(p=>p.source).length+'</b><span>Source links</span></div></div></div><div class="archive-hero-art" aria-hidden="true"><div class="archive-hero-orbit orbit-one"></div><div class="archive-hero-orbit orbit-two"></div><div class="archive-hero-core">A<span>/</span>01</div><div class="archive-hero-label">IDEAS → BUILDS → EXPERIENCE</div></div></section>'+
'<section class="archive-controls" aria-label="Filter project archive"><div class="archive-search-wrap"><label class="archive-search-label" for="archive-search">'+ico("search")+' Explore the collection</label><div class="archive-search-field"><span aria-hidden="true">'+ico("search")+'</span><input id="archive-search" type="search" placeholder="Search projects, topics, tools or technologies…" value="'+esc(query)+'"></div></div><div class="archive-control-row"><div class="archive-chip-list" aria-label="Collection type">'+[['All','Everything','layers'],['university','University','graduation'],['learning','Education','book'],['builds','Apps & AI','brain'],['experiments','Experiments','flask']].map(([v,l,i])=>'<button type="button" data-kind="'+v+'" aria-pressed="'+(kind===v)+'">'+ico(i)+l+'</button>').join("")+'</div><div class="archive-selects"><label>'+ico("filter")+'<select id="archive-category" aria-label="Filter by category">'+categories.map(c=>'<option value="'+esc(c)+'" '+(category===c?'selected':'')+'>'+esc(c==="All"?"All categories":c)+'</option>').join("")+'</select></label><label>'+ico("arrow")+'<select id="archive-sort" aria-label="Sort projects"><option value="relevant" '+(sort==="relevant"?'selected':'')+'>Recommended</option><option value="az" '+(sort==="az"?'selected':'')+'>Name: A–Z</option><option value="za" '+(sort==="za"?'selected':'')+'>Name: Z–A</option></select></label></div></div><p class="archive-result-count" aria-live="polite">'+ico("list")+' Showing <b>'+found.length+'</b> of '+total+' projects</p></section>'+
'<div class="archive-groups">'+(found.length?visibleGroups.map(g=>{const subset=found.filter(p=>bucket(p)===g.id);return '<section class="archive-group" id="archive-'+g.id+'"><div class="archive-group-heading"><div><span class="archive-eyebrow">'+ico(g.id==="university"?"graduation":g.id==="learning"?"book":g.id==="builds"?"code":"flask")+String(visibleGroups.indexOf(g)+1).padStart(2,"0")+' / COLLECTION</span><h2>'+g.title+'</h2><p>'+g.desc+'</p></div><span class="archive-group-count">'+ico("layers")+String(subset.length).padStart(2,"0")+' projects</span></div><div class="archive-grid">'+subset.map((p,i)=>card(p,i,i===0&&p.featured)).join("")+'</div></section>'}).join(""):'<div class="archive-empty"><b>No matching projects found.</b><p>Try a broader search or reset one of the filters.</p><button type="button" id="archive-reset">Clear filters</button></div>')+'</div>';
root.innerHTML=html;
root.querySelector("#archive-search").addEventListener("input",e=>{query=e.target.value;const pos=e.target.selectionStart;render();const el=root.querySelector("#archive-search");el.focus();el.setSelectionRange(pos,pos)});
root.querySelector("#archive-category").addEventListener("change",e=>{category=e.target.value;render()});
root.querySelector("#archive-sort").addEventListener("change",e=>{sort=e.target.value;render()});
root.querySelectorAll("[data-kind]").forEach(b=>b.addEventListener("click",()=>{kind=b.dataset.kind;render()}));
const reset=root.querySelector("#archive-reset");if(reset)reset.addEventListener("click",()=>{query="";category="All";kind="All";sort="relevant";render()});
}
render();
})();