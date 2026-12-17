(function(){
"use strict";
const root=document.querySelector("[data-project-archive]");
const items=window.PROJECT_REGISTRY||[];
if(!root)return;
const categories=["All","AI & Intelligent Systems","Healthcare & Human Impact","Education & Learning","Web & Full-Stack Experiences","Engineering & University Lab","Experiments & Creative Builds"];
const groups=[
{id:"university",title:"University & coursework",desc:"Course projects, lab work and academic builds.",test:p=>/university|coursework|academic|student project/i.test(p.kind||"")||p.category==="Engineering & University Lab"},
{id:"learning",title:"Learning hubs & education",desc:"Learning resources, student-facing tools and education initiatives.",test:p=>/learning hub|learning initiative|resource project|teaching|student learning/i.test((p.kind||"")+" "+(p.domain||""))||p.category==="Education & Learning"},
{id:"builds",title:"Applications & AI builds",desc:"Larger software projects, platforms and applied AI work.",test:p=>p.category==="AI & Intelligent Systems"||p.category==="Healthcare & Human Impact"||p.category==="Web & Full-Stack Experiences"},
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
function matches(p){
const hay=[p.name,p.description,p.category,p.domain,p.kind,p.role,...(p.tags||[])].join(" ").toLowerCase();
return (!query||hay.includes(query))&&(category==="All"||p.category===category)&&(kind==="All"||bucket(p)===kind);
}
function card(p,index){
const links=[link(p.live,"Live site",true),link(p.demo,"Interactive demo"),link(p.source,"Source code"),link(p.case,"Project story")].filter(Boolean).join("");
const initials=String(p.name||"").split(/\\s+/).slice(0,2).map(x=>x[0]||"").join("").toUpperCase();
const number=String(index+1).padStart(2,"0");
return '<article class="archive-card archive-card-'+(index%4+1)+'"><div class="archive-card-visual"><span class="archive-card-number">ENTRY / '+number+'</span><strong aria-hidden="true">'+esc(initials)+'</strong><span class="archive-card-stamp">'+esc((p.kind||"PROJECT").toUpperCase())+'</span></div><div class="archive-card-body"><div class="archive-card-top"><span>'+esc(p.kind||"Project")+'</span><span>'+esc(p.category||"")+'</span></div><h3>'+esc(p.name)+'</h3><p class="archive-card-desc">'+esc(p.description)+'</p><div class="archive-contribution"><small>MY CONTRIBUTION</small><b>'+esc(p.role||"")+'</b></div>'+(p.tags&&p.tags.length?'<div class="archive-tags">'+p.tags.map(t=>'<span>'+esc(t)+'</span>').join("")+'</div>':"")+'<div class="archive-links">'+(links||'<span class="archive-no-links">No public link currently listed</span>')+'</div></div></article>';
}
function render(){
let found=items.filter(matches);
if(sort==="az")found.sort((a,b)=>a.name.localeCompare(b.name));
else if(sort==="za")found.sort((a,b)=>b.name.localeCompare(a.name));
else found.sort((a,b)=>(a.rank||99)-(b.rank||99)||a.name.localeCompare(b.name));
const visibleGroups=groups.filter(g=>found.some(p=>bucket(p)===g.id));
const total=items.length;
const html='<section class="archive-intro"><div class="archive-eyebrow">THE FULL COLLECTION</div><h2>More than the highlights.</h2><p>A broader record of things built, explored and learned — from university coursework and student projects to learning hubs, applications and small experiments.</p><div class="archive-stats"><div><b>'+total+'</b><span>catalogued projects</span></div><div><b>'+items.filter(p=>p.demo||p.live).length+'</b><span>with a live experience</span></div><div><b>'+items.filter(p=>p.source).length+'</b><span>with source links</span></div></div></section>'+
'<section class="archive-controls" aria-label="Filter project archive"><label class="archive-search-label" for="archive-search">Find something</label><input id="archive-search" type="search" placeholder="Search names, topics, tools or technologies…" value="'+esc(query)+'"><div class="archive-control-row"><div class="archive-chip-list" aria-label="Collection type">'+[['All','All collections'],['university','University'],['learning','Learning'],['builds','Applications & AI'],['experiments','Experiments']].map(([v,l])=>'<button type="button" data-kind="'+v+'" aria-pressed="'+(kind===v)+'">'+l+'</button>').join("")+'</div><select id="archive-category" aria-label="Filter by category">'+categories.map(c=>'<option value="'+esc(c)+'" '+(category===c?'selected':'')+'>'+esc(c==="All"?"All categories":c)+'</option>').join("")+'</select><select id="archive-sort" aria-label="Sort projects"><option value="relevant" '+(sort==="relevant"?'selected':'')+'>Recommended order</option><option value="az" '+(sort==="az"?'selected':'')+'>Name: A to Z</option><option value="za" '+(sort==="za"?'selected':'')+'>Name: Z to A</option></select></div><p class="archive-result-count" aria-live="polite">Showing <b>'+found.length+'</b> of '+total+' projects</p></section>'+
'<div class="archive-groups">'+(found.length?visibleGroups.map(g=>{const subset=found.filter(p=>bucket(p)===g.id);return '<section class="archive-group" id="archive-'+g.id+'"><div class="archive-group-heading"><div><span class="archive-eyebrow">'+String(visibleGroups.indexOf(g)+1).padStart(2,"0")+' / COLLECTION</span><h2>'+g.title+'</h2><p>'+g.desc+'</p></div><span class="archive-group-count">'+subset.length+' items</span></div><div class="archive-grid">'+subset.map((p,i)=>card(p,i)).join("")+'</div></section>'}).join(""):'<div class="archive-empty"><b>No matching projects found.</b><p>Try a broader search or reset one of the filters.</p><button type="button" id="archive-reset">Clear filters</button></div>')+'</div>';
root.innerHTML=html;
root.querySelector("#archive-search").addEventListener("input",e=>{query=e.target.value;const pos=e.target.selectionStart;render();const el=root.querySelector("#archive-search");el.focus();el.setSelectionRange(pos,pos)});
root.querySelector("#archive-category").addEventListener("change",e=>{category=e.target.value;render()});
root.querySelector("#archive-sort").addEventListener("change",e=>{sort=e.target.value;render()});
root.querySelectorAll("[data-kind]").forEach(b=>b.addEventListener("click",()=>{kind=b.dataset.kind;render()}));
const reset=root.querySelector("#archive-reset");if(reset)reset.addEventListener("click",()=>{query="";category="All";kind="All";sort="relevant";render()});
}
render();
})();