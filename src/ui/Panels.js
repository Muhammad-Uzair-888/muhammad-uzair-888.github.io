import {
 author,projects,skills,research,
 achievements,links,asset
} from '../data/portfolio.js';

export const headings={
 about:'About me',
 projects:'Published games',
 skills:'Skill tree',
 research:'Research direction',
 achievements:'Milestones',
 contact:'Connect with me'
};

const external=(url,label,cls='')=>
 `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">
  ${label} <span aria-hidden="true">↗</span>
 </a>`;

export function content(key){
 switch(key){

 case 'about':
  return `
  <div class="about-grid">
   <div>
    <p class="eyebrow">PLAYER PROFILE</p>
    <h2>${author.name}</h2>
    <p class="lead">${author.title}</p>

    <p>
     I am a Computer Science undergraduate specializing in Gaming & Animation
     at ${author.university}. I build interactive games and 3D experiences
     using Unity, C# and Godot.
    </p>

    <p>
     My long-term interests are XR, spatial computing and computer vision,
     especially research and healthcare applications.
    </p>

    <dl class="facts">
     <div><dt>Education</dt><dd>${author.degree}</dd></div>
     <div><dt>Class</dt><dd>${author.graduation}</dd></div>
     <div><dt>Based in</dt><dd>${author.location}</dd></div>
    </dl>
   </div>

   <div class="profile-art">
    <img src="${asset('quest-player.png')}" alt="Original pixel-art player profile">
    <p><strong>300 XP</strong> · 3 published games</p>
    <small>Personal milestone tracker, not a skill rating.</small>
   </div>
  </div>`;

 case 'projects':
  return `
  <p class="lead">
   Playable projects and the work I contributed to each.
  </p>

  <div class="projects-grid">
   ${projects.map(p=>`
    <article class="project-card">
     <img loading="lazy" src="${asset(p.art)}"
      alt="Original pixel-art illustration for ${p.title}">

     <div class="project-body">
      <span class="tag">Published · ${p.type}</span>
      <h3>${p.title}</h3>
      <p class="role">${p.role}</p>
      <p>${p.summary}</p>

      <ul>
       ${p.contributions.map(c=>`<li>${c}</li>`).join('')}
      </ul>

      <div class="tech">
       ${p.tech.map(t=>`<span>${t}</span>`).join('')}
      </div>

      <div class="project-actions">
       ${external(p.demo,'Play game','button primary')}
       ${external(p.source,'Source code','button')}
      </div>

      <button class="button exhibit-btn" data-exhibit="${p.id}">
       Inspect exhibit →
      </button>
     </div>
    </article>
   `).join('')}
  </div>

  <p class="muted small">
   Illustrations are original mission art, not gameplay screenshots.
   Visit each game's page for gameplay and downloads.
  </p>`;

 case 'skills':
  return `
  <p class="lead">
   What I have applied in projects, what I am developing, and what comes next.
  </p>

  <div class="filter-row" aria-label="Filter skills">
   <button class="filter active" data-filter="all" aria-pressed="true">All</button>

   <button class="filter" data-filter="Applied in projects" aria-pressed="false">
    Applied
   </button>

   <button class="filter" data-filter="Developing" aria-pressed="false">
    Developing
   </button>

   <button class="filter" data-filter="future" aria-pressed="false">
    Future
   </button>
  </div>

  <div class="skill-grid">
   ${skills.map(([a,b,c])=>`
    <article class="skill-card" data-status="${c}">
     <span class="tag">${c}</span>
     <h3>${a}</h3>
     <p>${b}</p>

     ${c==='Applied in projects'
      ?'<a href="#projects" data-section="projects">See project evidence →</a>'
      :''}
    </article>
   `).join('')}
  </div>`;

 case 'research':
  return `
  <p class="lead">
   I want to transition from game development into spatial technology
   and research.
  </p>

  <div class="research-grid">
   ${research.map(([a,b])=>`
    <article class="skill-card">
     <span class="tag planned">Learning goal · planned</span>
     <h3>${a}</h3>
     <p>${b}</p>
    </article>
   `).join('')}
  </div>

  <p class="notice">
   These are research interests and future learning goals, not completed
   research publications or experiments. I am interested in research
   internships and opportunities to learn.
  </p>`;

 case 'achievements':
  return `
  <p class="lead">
   My real-world milestones, collaborations and learning experiences.
  </p>

  <div class="achievement-grid">
   ${achievements.map(([a,b])=>`
    <article class="skill-card">
     <span class="trophy" aria-hidden="true">✦</span>
     <h3>${a}</h3>
     <p>${b}</p>
    </article>
   `).join('')}
  </div>`;

 case 'contact':
  return `
  <p class="lead">
   Open to learning, collaboration, internships and research opportunities.
  </p>

  <div class="contact-grid">
   ${links.map(([a,b])=>external(b,a,'contact-link')).join('')}
  </div>`;

 default:
  return '';
 }
}

export function bindContent(root,onSection){
 root.querySelectorAll('.filter-row').forEach(row=>{
  row.addEventListener('click',e=>{
   let b=e.target.closest('[data-filter]');

   if(!b)return;

   row.querySelectorAll('button').forEach(x=>{
    x.classList.toggle('active',x===b);
    x.setAttribute('aria-pressed',String(x===b));
   });

   row.parentElement.querySelectorAll('[data-status]').forEach(el=>{
    let f=b.dataset.filter;

    el.hidden=f!=='all'&&!(
     f==='future'
      ?['Next quest','Future learning'].includes(el.dataset.status)
      :el.dataset.status===f
    );
   });
  });
 });

 root.querySelectorAll('[data-section]').forEach(a=>
  a.addEventListener('click',e=>{
   if(onSection){
    e.preventDefault();
    onSection(a.dataset.section);
   }
  })
 );
}