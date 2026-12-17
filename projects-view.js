(function(){
const items=window.PROJECT_REGISTRY||[];
const root=document.querySelector("[data-project-view]");
if(!root)return;
const view=root.dataset.projectView;
const cats=["All","AI & Intelligent Systems","Healthcare & Human Impact","Education & Learning","Web & Full-Stack Experiences","Engineering & University Lab","Experiments & Creative Builds"];
let active="All",query="";
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const action=(url,label,primary)=>url?'<a '+(primary?'class="primary" ':'')+'href="'+esc(url)+'">'+label+' <span aria-hidden="true">↗</span></a>':"";
function card(p,i){

const featured=view==="projects";
const initials=p.name.split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase();
const role=esc(p.role);
return '<article class="project-card '+(featured?'project-showcase ':'')+(p.featured&&featured?'project-showcase--lead ':'')+'project-'+esc(p.id)+'" data-project-id="'+esc(p.id)+'">'+
(featured?'<div class="project-preview"><div class="project-preview-bar"><span></span><span></span><span></span><b>'+esc(p.name)+' · '+(p.demo?"Interactive demo":"Live website")+'</b></div>'+(p.demo||p.live?'<iframe src="'+esc(p.demo||p.live)+'" title="'+esc(p.name)+' live preview" loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="strict-origin-when-cross-origin"></iframe><a class="project-preview-open" href="'+esc(p.demo||p.live)+'" target="_blank" rel="noopener noreferrer">Open full experience ↗</a>':'<div class="project-preview-empty">A browser preview is not available for this project.</div>')+'</div>':'')+
'<div class="project-card-content"><div class="project-meta"><span>'+esc(p.kind)+'</span><span class="project-meta-dot">•</span><span>'+esc(p.category)+'</span></div>'+
'<h3>'+esc(p.name)+'</h3><p class="project-description">'+esc(p.description)+'</p>'+
'<div class="project-role"><span>CONTRIBUTION</span><b>'+role+'</b></div>'+
'<div class="project-tags">'+(p.tags||[]).map(t=>'<span>'+esc(t)+'</span>').join("")+'</div>'+
'<div class="project-actions">'+action(p.case,"Explore Project Story",true)+action(p.live,"Open Live Site")+action(p.demo,"Try Interactive Demo")+action(p.source,"Source Code")+'</div></div></article>';
}
function filtered(){return items.filter(p=>{const q=(p.name+" "+p.description+" "+p.category+" "+p.kind+" "+p.role+" "+(p.tags||[]).join(" ")).toLowerCase();return(active==="All"||p.category===active)&&(!query||q.includes(query))&&(view!=="projects"||p.featured)&&(view!=="gallery"||(p.demo||p.live))&&(view!=="archive"||!p.featured)&&(view!=="case-studies"||!!p.case)})}
function render(){
const found=filtered().sort((a,b)=>(a.rank||99)-(b.rank||99)||a.name.localeCompare(b.name));
const isProjects=view==="projects";
const heading=isProjects?"Selected work":view==="gallery"?"Interactive Digital Gallery":view==="case-studies"?"Project stories":"More projects & coursework";
const intro=isProjects?"A closer look at the ideas, systems and experiences I’ve helped bring to life.":"Explore the work by category, topic or technology.";
let html='<div class="project-toolbar"><input id="project-search" type="search" placeholder="Search projects, topics, technologies…" value="'+esc(query)+'" aria-label="Search projects"><div class="project-filters">'+cats.map(c=>'<button type="button" data-category="'+esc(c)+'" aria-pressed="'+(active===c)+'">'+(c==="All"?"All categories":esc(c))+'</button>').join("")+'</div><div class="project-count">'+found.length+' projects shown</div></div>'+
'<section class="project-section '+(isProjects?'project-section--showcase':'')+'"><div class="project-section-head"><div><div class="project-meta">'+(isProjects?"A FEW THINGS I’VE BUILT":"BROWSE THE COLLECTION")+'</div><h2>'+heading+'</h2><p class="project-section-intro">'+intro+'</p></div></div><div class="project-grid '+(isProjects?'project-grid--showcase':'')+'">'+(found.length?found.map(card).join(""):'<div class="project-empty">No projects match this filter. Try another category or search term.</div>')+'</div></section>';
root.innerHTML=html;
root.querySelector("#project-search").addEventListener("input",e=>{query=e.target.value;render();const el=root.querySelector("#project-search");el.focus();el.setSelectionRange(query.length,query.length)});
root.querySelectorAll("[data-category]").forEach(b=>b.addEventListener("click",()=>{active=b.dataset.category;render()}));
}
render();
})();