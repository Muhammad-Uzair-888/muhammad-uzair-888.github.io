import {load,save} from './Save.js';
import {landmarks} from '../data/world.js';
import {npcs,shards,exhibits,quests} from '../data/realm.js';

const valid=(a,items)=>new Set(
 Array.isArray(a)?a.filter(id=>items.some(p=>p.id===id)):[]
);

export class Discovery{
 constructor(){
  const s=load();
  this.ids=valid(s.ids,landmarks);
  this.talked=valid(s.talked,npcs);
  this.shards=valid(s.shards,shards);
  this.exhibits=valid(s.exhibits,exhibits);
  this.quality=s.quality==='low'?'low':'normal';
 }

 add(key,id,items){
  if(!items.some(p=>p.id===id)||this[key].has(id))return false;
  this[key].add(id);
  this.persist();
  return true;
 }

 visit(id){return this.add('ids',id,landmarks)}
 talk(id){return this.add('talked',id,npcs)}
 collect(id){return this.add('shards',id,shards)}
 inspect(id){return this.add('exhibits',id,exhibits)}

 reset(){
  for(const q of quests)this[q.key].clear();
  this.persist();
 }

 setQuality(q){
  this.quality=q==='low'?'low':'normal';
  this.persist();
 }

 persist(){
  save({
   ids:[...this.ids],
   talked:[...this.talked],
   shards:[...this.shards],
   exhibits:[...this.exhibits],
   quality:this.quality
  });
 }

 get count(){return this.ids.size}

 get completed(){
  return quests.filter(q=>this[q.key].size>=q.total).length;
 }
}