const keys={w:'up',arrowup:'up',s:'down',arrowdown:'down',a:'left',arrowleft:'left',d:'right',arrowright:'right'};
export class Input{
 constructor(root,onAction){this.root=root;this.keys=new Set();this.touch=new Map();this.enabled=true;this.abort=new AbortController();let signal=this.abort.signal;
 window.addEventListener('keydown',e=>{if(!this.enabled||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,select,textarea'))return;let k=e.key.toLowerCase();if(keys[k]){e.preventDefault();this.keys.add(keys[k])}else if(!e.repeat&&['e','m','home','escape'].includes(k)){e.preventDefault();onAction(k)}},{signal});
 window.addEventListener('keyup',e=>this.keys.delete(keys[e.key.toLowerCase()]),{signal});
 window.addEventListener('blur',()=>this.clear(),{signal});document.addEventListener('visibilitychange',()=>this.clear(),{signal});
 root.querySelectorAll('[data-move]').forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();if(!this.enabled)return;b.setPointerCapture(e.pointerId);this.touch.set(e.pointerId,b.dataset.move);b.classList.add('held')},{signal});for(const type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,e=>{this.touch.delete(e.pointerId);b.classList.remove('held')},{signal})})}
 clear(){this.keys.clear();this.touch.clear();this.root.querySelectorAll('.held').forEach(b=>b.classList.remove('held'))}
 vector(){let a=new Set([...this.keys,...this.touch.values()]);let x=Number(a.has('right'))-Number(a.has('left')),y=Number(a.has('down'))-Number(a.has('up'));let l=Math.hypot(x,y)||1;return [x/l,y/l]}
 dispose(){this.abort.abort();this.clear()}
}
