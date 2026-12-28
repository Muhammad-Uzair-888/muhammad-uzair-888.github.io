import './styles/main.css';
import './styles/portfolio.css';
import './styles/hud.css';
import {menu} from './ui/Menu.js';
import {quickPortfolio,sections} from './ui/QuickPortfolio.js';
import {adventure,updateDiscovery} from './ui/Hud.js';
import {content,bindContent,headings} from './ui/Panels.js';
import {mapContent} from './ui/Map.js';
import {landmarks,WORLD} from './data/world.js';
import {Discovery} from './systems/Discovery.js';
const app=document.querySelector('#app'),discovery=new Discovery();
let mode='',game=null,near=null,position={x:0,z:4},generation=0,previousFocus=null;
const canvas=()=>app.querySelector('canvas');
const dialog=()=>app.querySelector('dialog');
function cleanup(){generation++;if(game){game.dispose();game=null}near=null;document.body.classList.remove('in-game');previousFocus=null}
function hash(value=''){history.replaceState(null,'',location.pathname+location.search+(value?'#'+value:''))}
function showMenu(){cleanup();mode='menu';hash();app.innerHTML=menu();window.scrollTo(0,0)}
function showQuick(section='',notice=''){cleanup();mode='quick';hash(section||'about');app.innerHTML=quickPortfolio(notice);bindContent(app);if(section)requestAnimationFrame(()=>document.getElementById(section)?.scrollIntoView({block:'start'}));else window.scrollTo(0,0)}
async function showAdventure(){cleanup();let ticket=generation;mode='loading';hash('adventure');app.innerHTML='<main class="loading"><span class="portal-spinner" aria-hidden="true">◇</span><h1>Opening the portal…</h1><p>Loading the developer realm.</p><button class="button" data-action="quick">Open Quick Portfolio instead</button></main>';
 try{const {Game}=await import('./engine/Game.js');if(ticket!==generation)return;mode='adventure';document.body.classList.add('in-game');app.innerHTML=adventure();updateDiscovery(app,discovery);position={x:WORLD.spawn[0],z:WORLD.spawn[1]};
 dialog().addEventListener('cancel',e=>{e.preventDefault();closePanel()});dialog().addEventListener('click',e=>{if(e.target===dialog()){const r=dialog().getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel()}});
 game=new Game(app,{quality:discovery.quality,action:keyboard,proximity:showNear,position:showPosition,fail:msg=>showQuick('',msg)});canvas().focus({preventScroll:true});showPosition(position.x,position.z)
 }catch(e){console.warn('Adventure unavailable:',e);if(ticket===generation)showQuick('','3D graphics are unavailable on this device. The complete portfolio is available below.')}}
function showNear(p){near=p;app.querySelector('#interact-btn').hidden=!p;app.querySelector('#interaction-hint').textContent=p?'Enter '+p.label:'Walk to a landmark entrance, or open the map.';app.querySelector('#current-location').textContent=p?.label||'The Developer’s Realm';app.querySelector('#location-detail').textContent=p?.description||'Explore the six landmarks'}
function showPosition(x,z){position={x,z};const p=app.querySelector('#mini-player');if(p){p.style.left=(x+24)/48*100+'%';p.style.top=(z+20)/40*100+'%'}}
function openPanel(title,html,eyebrow='LANDMARK'){if(mode!=='adventure')return;const d=dialog();if(!d.open){previousFocus=document.activeElement;game?.pause(true)}d.querySelector('#dialog-title').textContent=title;d.querySelector('#dialog-eyebrow').textContent=eyebrow;const body=d.querySelector('#dialog-content');body.innerHTML=html;body.querySelectorAll('img').forEach(img=>img.loading='eager');body.scrollTop=0;bindContent(body,s=>{const p=landmarks.find(p=>p.content===s);if(p)openLandmark(p.id)});if(!d.open)d.showModal();d.querySelector('.close').focus()}
function closePanel(){const d=dialog();if(!d?.open)return;d.close();game?.pause(false);const target=previousFocus?.isConnected&&!previousFocus.hidden?previousFocus:canvas();target?.focus({preventScroll:true});previousFocus=null}
function openLandmark(id){const p=landmarks.find(p=>p.id===id);if(!p)return;openPanel(p.label,content(p.content),headings[p.content].toUpperCase());discovery.visit(id);updateDiscovery(app,discovery)}
function showMap(){openPanel('World map',mapContent(discovery,position),'NAVIGATION')}
function settings(){openPanel('Settings',`<div class="settings-form"><label for="quality">Graphics quality</label><select id="quality"><option value="normal" ${discovery.quality==='normal'?'selected':''}>Normal (up to 1.5× resolution)</option><option value="low" ${discovery.quality==='low'?'selected':''}>Low (1× resolution)</option></select><p>Reduced motion follows your device accessibility settings. Discovery progress is saved locally where storage is available.</p><button class="button" data-action="reset">Reset discovery progress</button><p id="reset-status" role="status"></p><button class="button" data-action="quick">Open Quick Portfolio</button><button class="button" data-action="menu">Return to main menu</button></div>`,'PREFERENCES');dialog().querySelector('#quality').addEventListener('change',e=>{discovery.setQuality(e.target.value);game?.setQuality(discovery.quality)})}
function keyboard(k){if(mode!=='adventure')return;if(k==='e'&&near)openLandmark(near.id);if(k==='m')showMap();if(k==='home'){game?.home();canvas()?.focus()}if(k==='escape')showMenu()}
app.addEventListener('click',e=>{const b=e.target.closest('[data-action],[data-landmark]');if(!b)return;e.preventDefault();if(b.dataset.landmark){openLandmark(b.dataset.landmark);return}switch(b.dataset.action){case 'menu':showMenu();break;case 'explore':showAdventure();break;case 'quick':showQuick(b.getAttribute('href')==='#contact'?'contact':'');break;case 'map':showMap();break;case 'home':game?.home();canvas()?.focus();break;case 'settings':settings();break;case 'close':closePanel();break;case 'interact':if(near)openLandmark(near.id);break;case 'reset':discovery.reset();updateDiscovery(app,discovery);app.querySelector('#reset-status').textContent='Discovery progress reset.';break}});
window.addEventListener('hashchange',()=>{const s=location.hash.slice(1);if(sections.includes(s)){if(mode!=='quick')showQuick(s)}else if(s==='adventure'&&mode!=='adventure'&&mode!=='loading')showAdventure();else if(!s&&mode!=='menu')showMenu()});
let initial=location.hash.slice(1);if(sections.includes(initial))showQuick(initial);else if(initial==='adventure')showAdventure();else showMenu();
