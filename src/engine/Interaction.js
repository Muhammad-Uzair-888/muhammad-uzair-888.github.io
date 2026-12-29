import {landmarks,WORLD} from '../data/world.js';
import {npcs,shards} from '../data/realm.js';

export function nearest(x,z){
 return [...landmarks,...npcs]
  .map(p=>({
   p,
   d:Math.hypot(
    x-p.interaction[0],
    z-p.interaction[1]
   )
  }))
  .filter(v=>v.d<=(v.p.range||WORLD.range))
  .sort((a,b)=>a.d-b.d)[0]?.p;
}

export function nearbyShard(x,z,collected){
 return shards.find(
  s=>!collected.has(s.id)&&Math.hypot(x-s.x,z-s.z)<1.05
 );
}