import {quests,npcs,exhibits,shards} from '../data/realm.js';
import {projects,asset} from '../data/portfolio.js';

export function updateRealm(root,d){
 const progress=root.querySelector('#quest-progress');

 if(progress)progress.textContent=d.completed+' / 4';

 const shard=root.querySelector('#shard-count');

 if(shard)shard.textContent=d.shards.size+' / 4';
}

export function journal(d){
 return `
 <p class="lead">
  Explore at your own pace. All portfolio content remains accessible
  without completing any quests.
 </p>

 <div class="quest-grid">
  ${quests.map(q=>{
   let n=d[q.key].size;

   return `
   <article class="quest-card">
    <div class="quest-icon">${q.icon}</div>

    <div>
     <span class="tag">
      ${n>=q.total?'Completed':'Optional quest'}
     </span>

     <h3>${q.name}</h3>
     <p>${q.description}</p>

     <div class="quest-meter"
      role="progressbar"
      aria-label="${q.name}"
      aria-valuemin="0"
      aria-valuemax="${q.total}"
      aria-valuenow="${n}">

      <i style="width:${n/q.total*100}%"></i>
     </div>

     <small>${n} / ${q.total}</small>
    </div>
   </article>`;
  }).join('')}
 </div>

 ${d.completed===quests.length
  ?'<p class="notice">★ Living Realm Champion — all optional quests completed!</p>'
  :''}

 <p class="muted small">
  Shard hint: look along the paths west and east of Portal Plaza,
  both north and south.
 </p>

 <div class="journal-links">
  <button class="button primary" data-action="map">
   Open world map
  </button>

  <button class="button" data-action="guide">
   Talk to Orin
  </button>

  <button class="button" data-landmark="games">
   Visit Game Museum
  </button>
 </div>

 <p class="muted small">
  Progress belongs to this visitor and is saved locally.
  It is separate from Uzair’s developer milestones.
 </p>`;
}

export function npcContent(n,d){
 return `
 <div class="npc-dialog">
  <div class="npc-portrait" style="--portrait-accent:${n.accent}">
   <span aria-hidden="true">
    ${n.id==='guide'?'◇':n.id==='curator'?'▣':'◈'}
   </span>
  </div>

  <div>
   <span class="tag">${n.role}</span>
   <h3>${n.label}</h3>
   <p>${n.dialog}</p>
  </div>
 </div>

 <div class="journal-links">
  <button class="button primary" data-landmark="${n.target}">
   Visit related landmark
  </button>

  <button class="button" data-action="journal">
   Quest journal
  </button>

  <button class="button" data-action="close">
   Continue exploring
  </button>
 </div>

 <p class="muted small">
  Fictional realm character · ${d.talked.size} / 3 guides met.
 </p>`;
}

export function exhibitContent(id){
 const x=exhibits.find(v=>v.id===id);
 const p=projects.find(v=>v.id===id);

 if(!x||!p)return '';

 return `
 <div class="exhibit-detail">
  <img src="${asset(p.art)}"
   alt="Illustrative mission artwork for ${p.title}">

  <div>
   <span class="tag">
    Published · ${p.tech.join(' · ')}
   </span>

   <h3>${p.title}</h3>
   <p class="role">${p.role}</p>
   <p>${p.summary}</p>

   <h4>${x.focus}</h4>

   <ul>
    ${x.details.map(s=>`<li>${s}</li>`).join('')}
   </ul>

   <p><strong>Learning focus:</strong> ${x.lesson}</p>

   <div class="project-actions">
    <a class="button primary"
     href="${p.demo}"
     target="_blank"
     rel="noopener noreferrer">
     Play game ↗
    </a>

    <a class="button"
     href="${p.source}"
     target="_blank"
     rel="noopener noreferrer">
     Source code ↗
    </a>
   </div>

   <p class="muted small">
    Illustrative artwork, not a gameplay capture.
    View the published game page for media and downloads.
   </p>
  </div>
 </div>

 <div class="journal-links">
  <button class="button" data-landmark="games">
   Back to museum
  </button>
 </div>`;
}