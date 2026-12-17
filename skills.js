(() => {
  const main=document.querySelector('.skills-main');
  const search=document.getElementById('skills-search');
  const filters=document.getElementById('skills-filters');
  const count=document.getElementById('skills-result-count');
  if(!main||!search||!filters||!count)return;
  const panels=[...main.querySelectorAll(':scope > .panel')];
  const groups=[
    {name:'All areas',match:()=>true},
    {name:'Core capabilities',match:t=>/how to read|capabilities & how/i.test(t)},
    {name:'AI & automation',match:t=>/ai-assisted|artificial intelligence|machine learning|computer vision/i.test(t)},
    {name:'Software & web',match:t=>/programming languages|web & full-stack|software engineering|developer tools/i.test(t)},
    {name:'Data & cloud',match:t=>/databases|data, bi|cloud, systems/i.test(t)},
    {name:'Systems & robotics',match:t=>/operating systems|robotics|compilers|academic foundations/i.test(t)},
    {name:'Teaching & people',match:t=>/teaching|learn by building/i.test(t)}
  ];
  const overview=document.createElement('div');
  overview.className='skills-overview';
  overview.innerHTML='<div class="skills-overview-item featured"><strong>Build with purpose</strong><span>Engineering mindset</span></div><div class="skills-overview-item"><strong>Full-stack</strong><span>Web & application systems</span></div><div class="skills-overview-item"><strong>AI-integrated</strong><span>Human-led workflows</span></div><div class="skills-overview-item"><strong>Cross-domain</strong><span>Data · systems · robotics</span></div>';
  const command=main.querySelector('.skills-command');
  command.insertAdjacentElement('afterend',overview);
  const empty=document.createElement('div');empty.className='skills-empty';empty.textContent='No matching skills found. Try another keyword or choose “All areas”.';overview.insertAdjacentElement('afterend',empty);
  panels.forEach((panel,i)=>{
    const h=panel.querySelector('h2');
    const title=h?h.textContent.trim():'Additional experience';
    panel.dataset.skillTitle=title;
    panel.dataset.skillSearch=(panel.innerText||'').toLowerCase();
    panel.dataset.skillGroups=groups.slice(1).filter(g=>g.match(title.toLowerCase())).map(g=>g.name).join('|');
    const label=document.createElement('p');label.className='skills-section-label';label.textContent='TECHNICAL DOMAIN '+String(i+1).padStart(2,'0');
    if(h)h.insertAdjacentElement('beforebegin',label);
  });
  let active='All areas';
  groups.forEach((g,i)=>{
    const btn=document.createElement('button');btn.type='button';btn.className='skills-filter';btn.textContent=g.name;btn.setAttribute('aria-pressed',i===0?'true':'false');
    btn.addEventListener('click',()=>{active=g.name;filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));apply();});
    filters.appendChild(btn);
  });
  function apply(){
    const q=search.value.trim().toLowerCase();let shown=0;
    panels.forEach(p=>{
      const group=groups.find(g=>g.name===active);
      const groupOk=active==='All areas'||(group&&group.match(p.dataset.skillTitle.toLowerCase()));
      const queryOk=!q||p.dataset.skillSearch.includes(q);
      const visible=groupOk&&queryOk;p.hidden=!visible;if(visible)shown++;
    });
    count.textContent=shown+' of '+panels.length+' sections · '+(active==='All areas'?'All skill areas':active);
    empty.classList.toggle('is-visible',shown===0);
  }
  search.addEventListener('input',apply);
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();search.focus();}});
  apply();
})();