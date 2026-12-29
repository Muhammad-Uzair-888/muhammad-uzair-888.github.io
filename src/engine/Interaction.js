import {landmarks,WORLD} from '../data/world.js';
export function nearest(x,z){return landmarks.map(p=>({p,d:Math.hypot(x-p.interaction[0],z-p.interaction[1])})).filter(v=>v.d<=WORLD.range).sort((a,b)=>a.d-b.d)[0]?.p}
