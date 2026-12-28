import * as T from 'three';
import {landmarks,WORLD} from '../data/world.js';
const palette={ground:0x294940,stone:0x4a5e68,trim:0x9fac9d,wood:0x805941,roof:0x25394e,light:0xffcf78};
export function buildScene(scene){
 scene.background=new T.Color(0x101f32);scene.fog=new T.FogExp2(0x101f32,.012);
 scene.add(new T.HemisphereLight(0xc7eaff,0x52624a,2.25));let sun=new T.DirectionalLight(0xffe4b2,2.4);sun.position.set(-8,20,8);scene.add(sun);
 const batches=new Map(),temp=new T.Object3D();let seed=53;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 const geos={box:new T.BoxGeometry(1,1,1),cone:new T.ConeGeometry(1,1,4),cylinder:new T.CylinderGeometry(1,1,1,8),oct:new T.OctahedronGeometry(1),sphere:new T.SphereGeometry(1,10,6)};
 function add(shape,x,y,z,sx,sy,sz,color,rot=0,glow=false){const key=shape+'|'+glow;if(!batches.has(key))batches.set(key,[]);batches.get(key).push({x,y,z,sx,sy,sz,color,rot})}
 const box=(x,y,z,w,h,d,c,rot=0,glow=false)=>add('box',x,y,z,w,h,d,c,rot,glow);
 const cone=(x,y,z,w,h,d,c,rot=0)=>add('cone',x,y,z,w,h,d,c,rot);
 const cyl=(x,y,z,w,h,d,c,glow=false)=>add('cylinder',x,y,z,w,h,d,c,0,glow);
 const oct=(x,y,z,w,h,d,c,glow=false)=>add('oct',x,y,z,w,h,d,c,0,glow);
 // floating land slab, paved boulevard, individual grass and stone tiles.
 box(0,-.72,0,48,1.35,40,0x213a41);box(0,-1.55,0,46,.38,38,0x172b39);
 for(let x=-23.5;x<24;x++)for(let z=-19.5;z<20;z++){
 const road=Math.abs(z)<1.5||[-15,0,15].some(a=>Math.abs(x-a)<1.5&&Math.abs(z)<8.6);
 const plaza=Math.abs(x)<4&&Math.abs(z)<4;
 const edge=Math.abs(x)>22||Math.abs(z)>18;
 let colors=road||plaza?[0x6d7b77,0x677976,0x788682,0x65736d]:edge?[0x36534e,0x34544a]:[0x35594b,0x385c50,0x325348,0x3d6050,0x35594b];
 box(x,-.055,z,.98,.11,.98,colors[Math.floor(rnd()*colors.length)]);
 if(!road&&!plaza&&!edge&&rnd()<.045)box(x+.18,.035,z,.12,.12,.16,rnd()<.5?0x7c9b70:0xaaa86a);
 }
 function lantern(x,z){box(x,.15,z,.55,.3,.55,0x4d6263);box(x,.91,z,.16,1.55,.16,0x3e3033);box(x,1.69,z,.47,.43,.47,0xffc673,0,true);box(x,1.96,z,.58,.11,.58,0x253b46)}
 function tree(x,z,s=1){box(x,.6*s,z,.4*s,1.2*s,.4*s,0x685340);for(let i=0;i<3;i++)cone(x,(1.3+i*.48)*s,z,(.93-i*.21)*s,.99*s,(.93-i*.21)*s,[0x31594d,0x3e7963,0x5b9275][i],Math.PI/4)}
 for(let x=-22;x<=22;x+=2.7){tree(x,-18.8,.7+rnd()*.55);tree(x,18.8,.7+rnd()*.55)}
 for(let z=-15;z<=15;z+=3){tree(-22.5,z,.9+rnd()*.3);tree(22.5,z,.9+rnd()*.3)}
 for(let x of [-19,-11,-4,4,11,19])for(let z of [-2.2,2.2])lantern(x,z);
 for(const p of landmarks){
 let {x,z,id}=p,sg=-Math.sign(z),front=z+sg*3.5,accent=new T.Color(p.accent).getHex(),futuristic=['research','contact'].includes(id);
 box(x,.08,z,9.7,.16,7.7,0x465d62);
 // different silhouettes, all facades face the plaza
 let wall=futuristic?0x344e63:id==='skills'?0x785c48:id==='games'?0x5b4b6c:0x65777a;
 let h=id==='contact'?3.9:2.7;
 box(x,h/2+.16,z,8.9,h,6.9,wall);
 box(x,h+.26,z,9.3,.23,7.3,futuristic?0x526c83:0x334653);
 box(x,.33,z,9.1,.28,7.1,0x293c48);
 for(let side of [-1,1]){
 box(x+side*4.17,h/2+.18,front+sg*.03,.42,h,.35,futuristic?0x6c9da8:0x9eab9b);
 for(let k of [1.6,2.9]){box(x+side*k,1.75,front+sg*.05,.75,1.06,.14,0x1b303c);box(x+side*k,1.75,front+sg*.14,.53,.8,.09,accent,0,true);box(x+side*k,1.75,front+sg*.21,.10,.83,.10,wall)}
 box(x+side*1.16,1.37,front+sg*.18,.27,2.28,.28,0xb7b39a);
 lantern(x+side*3.5,front+sg*.9)
 }
 box(x,1.15,front+sg*.08,1.65,1.95,.17,0x13252d);box(x,2.28,front+sg*.18,2.58,.33,.35,accent,0,true);
 box(x,.2,front+sg*.5,2.55,.3,1.0,0x89928d);
 box(x,.06,p.interaction[1],1.6,.10,.9,accent,0,true);
 // side windows, visible from fixed camera
 for(let k of [-2,0,2]){box(x+4.48,1.55,z+k,.11,.82,.65,0x203645);box(x+4.55,1.55,z+k,.07,.58,.45,accent,0,true)}
 if(id==='hq'||id==='achievements'){
 for(let a of [-3.55,3.55]){box(x+a,3.12,z,1.65,1.7,6.4,wall);for(let b=-2.6;b<=2.6;b+=1.3){box(x+a,4.05,z+b,1.8,.42,.65,0x9baaa1)}}
 box(x,3.15,z,4.9,.6,6.5,0x354d58);
 if(id==='hq'){box(x,3.7,z, .13,1.6,.13,0xbca35b);box(x+.5,4.1,z,.95,.72,.12,0x3fae91)}
 else {cyl(x,3.8,z,.75,.25,.75,0x9e7e3a);oct(x,4.6,z,.85,.85,.85,0xffcf78,true)}
 }else if(id==='skills'){
 // stepped roof + glowing rune
 for(let n=0;n<5;n++)box(x,3.0+n*.35,z,9.5, .4,7.4-n*1.28,0x43516a);
 box(x,4.88,z,.8,.15,1.8,0xc6abe8,0,true);
 }else if(id==='games'){
 box(x,3.08,z,9.6,.48,7.5,0x332f55);box(x,3.58,z,7.6,.65,5.5,0x625780);box(x,4,z,5.4,.22,3.3,0xc5a5dd);
 for(let i=-2;i<=2;i++)box(x+i*.55,4.2,z,.3,.45,.8,i%2?0x7ce6bd:0xffd078,0,true);
 }else if(id==='research'){
 cyl(x,3.4,z,2.3,.7,2.3,0x607e8e);add('sphere',x,4.0,z,2.05,1.35,2.05,0x4e9bb0);for(let a of [-1.6,1.6])oct(x+a,4.7,z, .35,.7,.35,0x7ce6bd,true);box(x,5.1,z,.18,.65,.18,0x8ad2d9);
 }else if(id==='contact'){
 box(x,4.55,z,4.3,1.1,3.7,0x4b6a82);box(x,5.25,z,2.2,.45,2.2,0x688da0);box(x,6.1,z,.25,1.6,.25,0x9bb5bc);oct(x,7,z,.47,.65,.47,0x67bee8,true);
 for(let a of [-1,1])box(x+a*.9,6,z,1.7,.15,.25,0x8bb5cd,a*.6)
 }
 }
 // Portal plaza is walkable; ring lies flat, energy floats above.
 cyl(0,.10,0,2.8,.20,2.8,0x485d75);cyl(0,.22,0,2.48,.12,2.48,0x293e54);
 for(let i=0;i<12;i++){let a=i*Math.PI/6;box(Math.cos(a)*2.17,.32,Math.sin(a)*2.17,.33,.10,.6,0x7ce6bd,-a,true)}
 const portal=new T.Group();portal.position.set(0,1.6,0);scene.add(portal);
 let ring=new T.Mesh(new T.TorusGeometry(1.18,.15,5,12),new T.MeshBasicMaterial({color:0x7ce6bd}));ring.rotation.y=Math.PI/4;portal.add(ring);
 const inner=new T.Mesh(new T.TorusGeometry(.91,.035,4,16),new T.MeshBasicMaterial({color:0x67bee8,transparent:true,opacity:.7}));inner.rotation.y=Math.PI/4;portal.add(inner);
 const gem=new T.Mesh(new T.OctahedronGeometry(.48),new T.MeshStandardMaterial({color:0x7ce6bd,emissive:0x41a99a,emissiveIntensity:.7,flatShading:true}));portal.add(gem);
 // campfire and guide pedestal
 for(let i=0;i<8;i++){let a=i*Math.PI/4;box(8+Math.cos(a)*.65,.18,8+Math.sin(a)*.65,.34,.35,.34,0x87918a,a)}
 box(8,.22,8,1.2,.23,.25,0x7c5040,.6);box(8,.25,8,1.15,.23,.25,0x784d38,-.6);oct(8,.65,8,.38,.7,.38,0xffa352,true);oct(8,.58,8,.22,.45,.22,0xffe1a0,true);
 box(-3,.6,2,.6,1.2,.55,0x705e8f);box(-3,1.35,2,.5,.44,.5,0xe4b992);box(-3,1.62,2,.66,.13,.65,0x795b97);
 // crystal clusters away from road
 for(let i=0;i<16;i++){let x=(i%2?1:-1)*(19+rnd()*1.8),z=-16+rnd()*32;if(Math.abs(z)<3)continue;oct(x,.5,z,.35,.8,.35,0x67bee8,true)}
 for(const [key,items] of batches){const [shape,glow]=key.split('|');const mat=glow==='true'?new T.MeshBasicMaterial({color:0xffffff}):new T.MeshStandardMaterial({color:0xffffff,flatShading:true,roughness:1});const mesh=new T.InstancedMesh(geos[shape],mat,items.length);items.forEach((v,i)=>{temp.position.set(v.x,v.y,v.z);temp.scale.set(v.sx,v.sy,v.sz);temp.rotation.set(0,v.rot,0);temp.updateMatrix();mesh.setMatrixAt(i,temp.matrix);mesh.setColorAt(i,new T.Color(v.color))});mesh.computeBoundingSphere();scene.add(mesh)}
 for(const g of Object.values(geos))if(![...batches.keys()].some(k=>geos[k.split('|')[0]]===g))g.dispose();
 return {portal,ring,inner,gem,update(t,reduced){if(!reduced){gem.rotation.y=t*.75;gem.position.y=Math.sin(t*1.8)*.14;inner.rotation.z=t*.32;ring.scale.setScalar(1+Math.sin(t*1.8)*.04)}}}
}
