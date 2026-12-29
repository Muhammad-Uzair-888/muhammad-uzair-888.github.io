import {landmarks} from '../data/world.js';
import {npcs} from '../data/realm.js';

export function mapContent(discovery,position){
 return `
 <p class="lead">
  Select any landmark to open its portfolio content directly.
 </p>

 <div class="map-layout">
  <div class="map-board" role="img" aria-label="Map showing six landmarks around Portal Plaza">
   <div class="map-road horizontal"></div>

   ${[-15,0,15].map(x=>`
    <div class="map-road vertical"
         style="left:${(x+24)/48*100}%"></div>
   `).join('')}

   <div class="map-portal">
    ◇<small>Portal</small>
   </div>

   ${landmarks.map(p=>`
    <span class="map-building"
     style="left:${(p.x+24)/48*100}%;top:${(p.z+20)/40*100}%;--accent:${p.accent}"
     aria-hidden="true">

     <b>${p.icon}</b>
     <small>${p.label}</small>
    </span>
   `).join('')}

   <span class="map-player"
    style="left:${(position.x+24)/48*100}%;top:${(position.z+20)/40*100}%">
    ●
   </span>
  </div>

  <div class="map-list">
   ${landmarks.map(p=>`
    <button class="map-link" data-landmark="${p.id}">
     <span style="color:${p.accent}">${p.icon}</span>

     <span>
      <b>${p.label}</b>
      <small>${p.description}</small>
     </span>

     <span title="${discovery.ids.has(p.id)?'Discovered':'Not yet discovered'}">
      ${discovery.ids.has(p.id)?'✓':'→'}
     </span>
    </button>
   `).join('')}
  </div>
 </div>

 <div class="journal-links">
  ${npcs.map(n=>`
   <button class="button" data-npc="${n.id}">
    ${n.label} ${discovery.talked.has(n.id)?'✓':'→'}
   </button>
  `).join('')}
 </div>`;
}