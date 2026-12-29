import * as T from 'three';
import {buildScene} from './SceneBuilder.js';
import {Player} from './Player.js';
import {CameraController} from './CameraController.js';
import {Input} from './Input.js';
import {nearest,nearbyShard} from './Interaction.js';
import {npcs} from '../data/realm.js';
import {landmarks} from '../data/world.js';

export class Game{
 constructor(root,{
  action,proximity,position,fail,quality,
  collected=new Set(),collect=()=>{}
 }){
  this.root=root;
  this.canvas=root.querySelector('canvas');
  this.labels=root.querySelector('.world-labels');
  this.callbacks={action,proximity,position,fail,collect};
  this.collected=collected;
  this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  this.abort=new AbortController();
  this.active=true;
  this.paused=false;
  this.lastNear=undefined;
  this.prev=0;
  this.time=0;
  this.lastReport=0;

  try{
   this.renderer=new T.WebGLRenderer({
    canvas:this.canvas,
    antialias:true,
    powerPreference:'low-power'
   });

   this.renderer.outputColorSpace=T.SRGBColorSpace;
   this.renderer.toneMapping=T.NoToneMapping;

   this.scene=new T.Scene();
   this.camera=new T.OrthographicCamera(-10,10,10,-10,.1,150);

   this.world=buildScene(this.scene,this.collected);
   this.player=new Player(this.scene);
   this.follow=new CameraController(this.camera);

   this.follow.update(this.player.group.position,0,true);

   this.labelNodes=landmarks.map(p=>{
    const el=document.createElement('span');

    el.className='world-label';
    el.textContent=p.label;
    el.style.setProperty('--accent',p.accent);

    this.labels.append(el);

    return {
     p,
     el,
     vec:new T.Vector3(
      p.x,
      p.id==='contact'?7.9:5.7,
      p.z+Math.sign(-p.z)*2.8
     )
    };
   });

   for(const p of npcs){
    const el=document.createElement('span');

    el.className='world-label guide-label';
    el.textContent=p.label;
    el.style.setProperty('--accent',p.accent);

    this.labels.append(el);

    this.labelNodes.push({
     p,el,vec:new T.Vector3(p.x,2.2,p.z)
    });
   }

   this.input=new Input(root,action);
   this.setQuality(quality);

   this.resizeObserver=new ResizeObserver(()=>this.resize());
   this.resizeObserver.observe(this.canvas);
   this.resize();

   this.canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();

    fail('The 3D graphics context was lost. Quick Portfolio is still available.');
   },{signal:this.abort.signal});

   document.addEventListener('visibilitychange',()=>{
    if(document.hidden){
     cancelAnimationFrame(this.raf);
     this.raf=0;
     this.prev=0;
     this.input.clear();
    }
    else this.start();
   },{signal:this.abort.signal});

   this.start();
  }
  catch(e){
   this.dispose();
   throw e;
  }
 }

 setQuality(q){
  this.quality=q;
  this.renderer.setPixelRatio(
   Math.min(devicePixelRatio,q==='low'?1:1.5)
  );

  this.resize();
 }

 resize(){
  let w=this.canvas.clientWidth;
  let h=this.canvas.clientHeight;

  if(!w||!h)return;

  this.renderer.setSize(w,h,false);
  this.follow.resize(w,h);

  if(this.paused&&this.scene){
   this.renderer.render(this.scene,this.camera);
   this.projectLabels();
  }
 }

 start(){
  if(this.active&&!this.paused&&!this.raf&&!document.hidden){
   this.raf=requestAnimationFrame(t=>this.tick(t));
  }
 }

 tick(now){
  this.raf=0;

  if(!this.active||document.hidden)return;

  const dt=this.prev?Math.min(.05,(now-this.prev)/1000):0;
  this.prev=now;

  try{
   if(!this.paused){
    let [x,y]=this.input.vector();

    this.player.update(x,y,dt,this.reduced);
    this.time+=dt;
    this.world.update(this.time,this.reduced);
   }

   this.follow.update(this.player.group.position,dt);
   this.renderer.render(this.scene,this.camera);

   const {x,z}=this.player.group.position;

   const shard=nearbyShard(x,z,this.collected);

   if(shard&&!this.paused){
    this.callbacks.collect(shard);
    this.world.syncShards();
   }

   const near=nearest(x,z);

   if(this.lastNear!==near?.id){
    this.lastNear=near?.id;
    this.callbacks.proximity(near);
   }

   this.projectLabels();

   if(now-this.lastReport>100){
    this.lastReport=now;

    this.canvas.dataset.drawCalls=this.renderer.info.render.calls;
    this.canvas.dataset.triangles=this.renderer.info.render.triangles;

    this.callbacks.position(x,z);
   }

   this.start();
  }
  catch(e){
   this.callbacks.fail(
    'The adventure encountered a graphics error. You can still explore every project in Quick Portfolio.'
   );
  }
 }

 projectLabels(){
  const w=this.canvas.clientWidth;
  const h=this.canvas.clientHeight;

  for(const {vec,el} of this.labelNodes){
   const v=vec.clone().project(this.camera);

   el.hidden=
    Math.abs(v.x)>1.02||
    Math.abs(v.y)>1.02||
    v.z>1;

   if(el.hidden)continue;

   const half=Math.min(w/2,el.offsetWidth/2+5);

   const x=Math.max(half,Math.min(w-half,(v.x+1)*w/2));
   const y=Math.max(16,Math.min(h-18,(1-v.y)*h/2));

   el.style.transform=
    'translate('+x+'px,'+y+'px) translate(-50%,-50%)';
  }
 }

 pause(v){
  this.world?.syncShards();

  this.paused=v;
  this.input.enabled=!v;
  this.input.clear();
  this.prev=0;

  if(v){
   cancelAnimationFrame(this.raf);
   this.raf=0;
  }
  else this.start();
 }

 home(){
  this.player.home();
  this.follow.update(this.player.group.position,0,true);
 }

 dispose(){
  this.active=false;

  cancelAnimationFrame(this.raf);

  this.abort?.abort();
  this.input?.dispose();
  this.resizeObserver?.disconnect();
  this.world?.dispose?.();

  if(this.scene){
   const disposables=new Set();

   this.scene.traverse(o=>{
    if(o.geometry)disposables.add(o.geometry);

    let mats=Array.isArray(o.material)
     ?o.material
     :[o.material];

    for(const m of mats){
     if(m){
      disposables.add(m);
      if(m.map)disposables.add(m.map);
     }
    }
   });

   for(const d of disposables)d.dispose();
  }

  this.renderer?.dispose();
  this.labels?.replaceChildren();
 }
}