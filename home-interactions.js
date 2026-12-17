(() => {
  const exploreContent = {
    build: {eyebrow:"01 / BUILD",title:"I like turning real problems into working systems.",body:"From healthcare and education platforms to AI-assisted experiments, I enjoy connecting the pieces that make an idea useful.",link:"See what I've built ↗",href:"projects.html"},
    teach: {eyebrow:"02 / TEACH",title:"Technology makes more sense when we make it understandable.",body:"Teaching Computer Science and guiding students has been a continuing part of my journey since 2022.",link:"Read about my journey ↗",href:"about.html"},
    explore: {eyebrow:"03 / EXPLORE",title:"Curiosity keeps the work moving.",body:"I keep learning across AI integration, computer vision, data, robotics and practical ways to help people learn.",link:"Explore my capabilities ↗",href:"skills.html"}
  };
  const choices = [...document.querySelectorAll("[data-explore]")];
  const detail = document.getElementById("explore-detail");
  choices.forEach(button => button.addEventListener("click", () => {
    const item = exploreContent[button.dataset.explore];
    if (!item || !detail) return;
    choices.forEach(choice => { const active = choice === button; choice.classList.toggle("is-selected", active); choice.setAttribute("aria-pressed", String(active)); });
    detail.innerHTML = "";
    const eyebrow = document.createElement("p"); eyebrow.className = "detail-eyebrow"; eyebrow.textContent = item.eyebrow;
    const title = document.createElement("h3"); title.textContent = item.title;
    const body = document.createElement("p"); body.textContent = item.body;
    const link = document.createElement("a"); link.href = item.href; link.textContent = item.link;
    detail.append(eyebrow,title,body,link);
  });

  const questions = [
    {q:"Which project area has been a major part of my work?",a:["Food delivery","Healthcare & education tech","Travel booking"],correct:1,why:"AutiSmart, ClinicOS, SchoolIEP and EduConnect reflect my work across healthcare and education."},
    {q:"What has been a continuing part of my journey since 2022?",a:["Teaching Computer Science","Running a restaurant","Professional gaming"],correct:0,why:"Alongside my studies and projects, I've taught Computer Science and supported students."},
    {q:"Which phrase best describes how I approach technology?",a:["Build only for the sake of code","Avoid learning new tools","Build with purpose, teach with clarity"],correct:2,why:"I enjoy creating useful things, explaining ideas and staying curious."}
  ];
  const question=document.getElementById("quiz-question"), options=document.getElementById("quiz-options"), feedback=document.getElementById("quiz-feedback"), progress=document.getElementById("quiz-progress"), scoreLabel=document.getElementById("quiz-score"), next=document.getElementById("quiz-next");
  if(!question||!options||!feedback||!progress||!scoreLabel||!next)return;
  let index=0,score=0,answered=false;
  function render(){
    const item=questions[index]; answered=false; progress.textContent=String(index+1).padStart(2,"0")+" / "+String(questions.length).padStart(2,"0");
    question.textContent=item.q; feedback.textContent="Pick an answer to see if you got it."; scoreLabel.textContent="SCORE "+score; next.disabled=true; next.textContent=index===questions.length-1?"See result ↗":"Next question →"; options.innerHTML="";
    item.a.forEach((answer,i)=>{const button=document.createElement("button");button.type="button";button.className="quiz-option";button.textContent=answer;button.addEventListener("click",()=>choose(i));options.append(button);});
  }
  function choose(selected){
    if(answered)return; answered=true; const item=questions[index]; const buttons=[...options.children];
    buttons.forEach((button,i)=>{button.disabled=true;if(i===item.correct)button.classList.add("is-correct");else if(i===selected)button.classList.add("is-wrong");});
    if(selected===item.correct)score++;
    feedback.textContent=(selected===item.correct?"That's right! ":"Not quite. ")+item.why;scoreLabel.textContent="SCORE "+score;next.disabled=false;
  }
  next.addEventListener("click",()=>{if(!answered)return;if(index<questions.length-1){index++;render();}else{question.textContent=score===3?"You got the full picture!":"Nice exploring — now you know a little more.";options.innerHTML="";feedback.textContent="You scored "+score+" out of 3. Explore the rest of the site to discover more.";progress.textContent="COMPLETE";next.disabled=false;next.textContent="Play again ↻";next.onclick=()=>{index=0;score=0;next.onclick=null;render();};}});
  render();
})();
