import {test} from 'node:test';
import assert from 'node:assert/strict';

import {
 npcs,
 shards,
 exhibits,
 quests
} from '../src/data/realm.js';

import {landmarks} from '../src/data/world.js';

import {
 nearest,
 nearbyShard
} from '../src/engine/Interaction.js';

import {blocked} from '../src/engine/Collision.js';
import {Discovery} from '../src/systems/Discovery.js';

test(
 'all new NPCs and shards have reachable positions',
 ()=>{
  for(const n of npcs){
   assert.equal(blocked(n.x,n.z),false);
   assert.equal(nearest(n.x,n.z).id,n.id);
  }

  for(const s of shards){
   assert.equal(blocked(s.x,s.z),false);

   assert.equal(
    nearbyShard(s.x,s.z,new Set()).id,
    s.id
   );

   assert.equal(
    nearbyShard(s.x,s.z,new Set([s.id])),
    undefined
   );
  }
 }
);

test(
 'all optional quests save, count uniquely and reset without changing quality',
 ()=>{
  let value=JSON.stringify({
   ids:['hq'],
   quality:'low'
  });

  globalThis.localStorage={
   getItem:()=>value,
   setItem:(k,v)=>value=v
  };

  try{
   let d=new Discovery();

   assert.equal(d.count,1);
   assert.equal(d.quality,'low');
   assert.equal(d.talk('invalid'),false);

   for(const n of npcs){
    assert.equal(d.talk(n.id),true);
    assert.equal(d.talk(n.id),false);
   }

   for(const s of shards)d.collect(s.id);
   for(const p of exhibits)d.inspect(p.id);
   for(const l of landmarks)d.visit(l.id);

   assert.equal(d.completed,quests.length);

   d=new Discovery();

   assert.equal(d.completed,4);

   d.reset();

   assert.equal(d.completed,0);
   assert.equal(d.quality,'low');
  }
  finally{
   delete globalThis.localStorage;
  }
 }
);