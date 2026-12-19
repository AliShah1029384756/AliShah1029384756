(() => {
  const path = window.location.pathname;
  const inProjects = path.includes("/projects/");
  const inDemos = path.includes("/demos/");
  const base = inProjects || inDemos ? "../" : "";
  const links = [
    ["index.html","Home"],["projects.html","Projects"],["sites.html","Sites"],["skills.html","Skills"],["cv.html","CV"]
  ];
  const explore = [
    ["demos/index.html","Digital Gallery"],["mentorship.html","Teaching & Mentorship"],["tools.html","Tools"],["about.html","About"],["about.html#contact","Contact"],
    ["workflows.html","How I Build"],["case-studies.html","Case Studies"],["project-archive.html","Project Archive"],
    ["https://github.com/AliShah1029384756","GitHub ↗"],
    ["https://www.linkedin.com/in/syed-muhammad-ali-naqvi-1a9576331/","LinkedIn ↗"]
  ];
  const href = (p) => /^https?:/.test(p) ? p : base + p;
  const current = path.split("/").pop() || "index.html";
  const nav = document.createElement("nav");
  nav.className = "global-nav";
  nav.setAttribute("aria-label","Main navigation");
  nav.innerHTML = '<div class="nav-container"><a class="nav-logo" href="'+href("index.html")+'">Syed Muhammad Ali Naqvi</a><button class="nav-toggle" type="button" aria-label="Open navigation" aria-expanded="false">☰</button><div class="nav-links">'+
    links.map(([p,label]) => '<a class="nav-link" href="'+href(p)+'">'+label+'</a>').join("")+
    '<details class="nav-explore"><summary class="nav-link">Explore <span aria-hidden="true">⌄</span></summary><div class="nav-explore-menu">'+
    explore.map(([p,label]) => '<a class="nav-link" href="'+href(p)+'"'+(/^https:/.test(p)?' target="_blank" rel="noopener noreferrer"':'')+'>'+label+'</a>').join("")+
    '</div></details><button class="theme-toggle" type="button" aria-label="Toggle color mode">Light Mode</button></div></div>';
  const old = document.querySelector("body > nav.global-nav, body > nav");
  if (old) old.replaceWith(nav); else document.body.insertBefore(nav,document.body.firstChild);
  const style = document.createElement("style");
  style.textContent = `
.global-nav{position:sticky;top:0;z-index:1200;width:100%;background:rgba(6,10,18,.86);border-bottom:1px solid rgba(124,183,255,.15);box-shadow:0 10px 30px rgba(0,0,0,.15);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
html[data-theme="light"] .global-nav{background:rgba(247,250,255,.92);border-color:rgba(15,23,42,.1)}
.global-nav .nav-container{width:min(1180px,94vw);min-height:70px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:14px;position:relative}
.global-nav .nav-logo{font-weight:800;letter-spacing:-.03em;color:var(--text,#eaf2ff);text-decoration:none;white-space:nowrap}
.global-nav .nav-links{display:flex;align-items:center;justify-content:flex-end;gap:4px;margin-left:auto}
.global-nav .nav-link,.global-nav .theme-toggle{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:8px 10px;border:1px solid transparent;border-radius:9px;background:transparent;color:var(--text-dim,#aab8cc);text-decoration:none;font-family:inherit;font-size:.78rem;line-height:1.2;font-weight:600;cursor:pointer}
.global-nav .nav-link:hover,.global-nav .nav-link.active,.global-nav .nav-link[aria-current="page"],.global-nav .theme-toggle:hover{color:var(--brand,#63e6d7);background:rgba(99,230,215,.08);border-color:rgba(99,230,215,.18)}
.global-nav .nav-explore{position:relative}.global-nav .nav-explore>summary{list-style:none;cursor:pointer}.global-nav .nav-explore>summary::-webkit-details-marker{display:none}
.global-nav .nav-explore-menu{position:absolute;right:0;top:calc(100% + 8px);min-width:210px;padding:8px;border:1px solid var(--line-soft,rgba(124,183,255,.2));border-radius:13px;background:var(--glass,rgba(10,18,32,.97));box-shadow:0 16px 40px rgba(0,0,0,.25)}
.global-nav .nav-explore-menu .nav-link{display:flex;width:100%;white-space:nowrap}
.global-nav .nav-toggle{display:none;min-width:44px;min-height:42px;border:1px solid var(--line,rgba(124,183,255,.25));border-radius:10px;background:transparent;color:var(--text,#eaf2ff);font-size:1.2rem}
@media(max-width:1000px){.global-nav .nav-links{gap:1px}.global-nav .nav-link,.global-nav .theme-toggle{padding-inline:7px;font-size:.72rem}}
@media(max-width:780px){.global-nav .nav-container{min-height:64px}.global-nav .nav-logo{max-width:calc(100% - 62px);overflow:hidden;text-overflow:ellipsis}.global-nav .nav-toggle{display:inline-flex;align-items:center;justify-content:center;order:2}.global-nav .nav-links{position:absolute;left:0;right:0;top:calc(100% + 7px);display:none;flex-direction:column;align-items:stretch;gap:4px;padding:10px;margin:0;border:1px solid var(--line-soft,rgba(124,183,255,.2));border-radius:15px;background:var(--glass,rgba(10,18,32,.98));box-shadow:0 18px 40px rgba(0,0,0,.3);max-height:calc(100vh - 90px);overflow:auto}.global-nav .nav-links.is-open{display:flex}.global-nav .nav-links .nav-link,.global-nav .theme-toggle{width:100%;justify-content:center;text-align:center;padding:12px}.global-nav .nav-explore{width:100%}.global-nav .nav-explore>summary{width:100%}.global-nav .nav-explore-menu{position:static;min-width:0;margin:4px 8px 8px;box-shadow:none}}
`;
  document.head.appendChild(style);
  const activeTarget = inProjects ? "projects.html" : inDemos ? "demos/index.html" : current;
  nav.querySelectorAll(".nav-link").forEach(a => {
    const raw = a.getAttribute("href") || "";
    const normalized = raw.replace(/^\.\.\//,"");
    const target = normalized.split("#")[0];
    const isActive = target === activeTarget || (target === "index.html" && (current === "" || current === "index.html"));
    if (isActive) { a.classList.add("active"); a.setAttribute("aria-current","page"); }
  });
  const menu = nav.querySelector(".nav-toggle"), menuLinks = nav.querySelector(".nav-links");
  const theme = nav.querySelector(".theme-toggle"), key = "ali-portfolio-theme";
  const applyTheme = value => { const v=value==="light"?"light":"dark"; document.documentElement.dataset.theme=v; theme.textContent=v==="light"?"Dark Mode":"Light Mode"; theme.setAttribute("aria-pressed",String(v==="light")); };
  const saved=localStorage.getItem(key);
  if(saved) applyTheme(saved);
  else if(!document.documentElement.dataset.theme) applyTheme(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");
  theme.addEventListener("click",()=>{const next=document.documentElement.dataset.theme==="light"?"dark":"light";applyTheme(next);localStorage.setItem(key,next);});
  const close=()=>{menuLinks.classList.remove("is-open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open navigation");document.body.style.overflow="";};
  menu.addEventListener("click",()=>{const open=menuLinks.classList.toggle("is-open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close navigation":"Open navigation");document.body.style.overflow=open?"hidden":"";});
  menuLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
  window.addEventListener("resize",()=>{if(innerWidth>780)close();});
})();