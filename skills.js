(() => {
  const search=document.getElementById('skills-search');
  const filters=document.getElementById('skills-filters');
  const count=document.getElementById('skills-result-count');
  const grid=document.getElementById('technology-grid');
  const empty=document.getElementById('skills-empty');
  if(!search||!filters||!count||!grid)return;
  const cards=[...grid.querySelectorAll('.tech-card')];
  const categories=['All tools',...new Set(cards.map(c=>c.dataset.category))];
  let active='All tools';
  categories.forEach((category,index)=>{
    const button=document.createElement('button');
    button.type='button';button.className='skills-filter';button.textContent=category;
    button.setAttribute('aria-pressed',String(index===0));
    button.addEventListener('click',()=>{
      active=category;
      filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      apply();
    });
    filters.appendChild(button);
  });
  const iconMap={
    c:'c',cplusplus:'cplusplus',java:'java',python:'python',javascript:'javascript',mysql:'mysql',r:'r',html5:'html5',css3:'css3',react:'react',bootstrap:'bootstrap',tailwindcss:'tailwindcss',jquery:'jquery',vite:'vitejs',npm:'npm',nodedotjs:'nodejs',express:'express',socketdotio:'socketio',git:'git',github:'github',visualstudiocode:'vscode',postman:'postman',mongodb:'mongodb',oracle:'oracle',sqlite:'sqlite',firebase:'firebase',dotnet:'dotnet',opencv:'opencv',mediapipe:'google',pytorch:'pytorch',langchain:'langchain',groq:'groq',yolo:'python',plantuml:'plantuml',junit5:'java',apachemaven:'maven',mocha:'mocha',jest:'jest',vitest:'vitest',selenium:'selenium',amazonwebservices:'amazonwebservices',docker:'docker',prometheus:'prometheus',grafana:'grafana',linux:'linux',ubuntu:'ubuntu',kalilinux:'kalilinux',wireshark:'wireshark',cisco:'cisco',powerbi:'powerbi',microsoft:'microsoft',numpy:'numpy',matlab:'mathworks',arduino:'arduino',proteus:'arduino',anaconda:'anaconda',pygame:'python',jira:'jira',trello:'trello'
  };
  const simpleIcons=new Set(['groq','langchain','powerbi','prometheus','grafana','kalilinux','wireshark','jira','trello','tailwindcss','vite','socketdotio','nodedotjs','express']);
  const simpleSlug={nodedotjs:'nodedotjs',socketdotio:'socketdotio',tailwindcss:'tailwindcss'};
  function iconUrl(key){
    if(!iconMap[key])return '';
    if(simpleIcons.has(key))return 'https://cdn.simpleicons.org/'+(simpleSlug[key]||key);
    const slug=iconMap[key];
    return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/'+slug+'/'+slug+'-original.svg';
  }
  document.querySelectorAll('.tool-chip[data-logo]').forEach(chip=>{
    const key=chip.dataset.logo;const url=iconUrl(key);
    if(!url)return;
    const img=document.createElement('img');img.src=url;img.alt='';img.loading='lazy';img.decoding='async';
    img.onerror=()=>{img.remove();const fallback=document.createElement('span');fallback.className='tool-fallback';fallback.textContent=chip.textContent.trim().slice(0,2);chip.prepend(fallback);};
    chip.prepend(img);
  });
  function apply(){
    const query=search.value.trim().toLowerCase();let visible=0;
    cards.forEach(card=>{
      const categoryMatch=active==='All tools'||card.dataset.category===active;
      const queryMatch=!query||(card.dataset.search+' '+card.innerText).toLowerCase().includes(query);
      const show=categoryMatch&&queryMatch;card.hidden=!show;if(show)visible++;
    });
    count.textContent=visible+' of '+cards.length+' technology collections · '+active;
    if(empty)empty.hidden=visible!==0;
  }
  search.addEventListener('input',apply);
  document.addEventListener('keydown',event=>{
    if(event.key==='/'&&!/input|textarea|select/i.test(document.activeElement.tagName)){
      event.preventDefault();search.focus();
    }
  });
  apply();
})();