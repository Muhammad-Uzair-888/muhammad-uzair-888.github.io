import {load,save} from './Save.js';
import {landmarks} from '../data/world.js';
export class Discovery{
 constructor(){const s=load();this.ids=new Set(Array.isArray(s.ids)?s.ids.filter(id=>landmarks.some(p=>p.id===id)):[]);this.quality=s.quality==='low'?'low':'normal'}
 visit(id){if(landmarks.some(p=>p.id===id)){this.ids.add(id);this.persist()}}
 reset(){this.ids.clear();this.persist()}
 setQuality(q){this.quality=q==='low'?'low':'normal';this.persist()}
 persist(){save({ids:[...this.ids],quality:this.quality})}
 get count(){return this.ids.size}
}
