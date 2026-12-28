import * as THREE from 'three';
import {WORLD} from '../data/world.js';
import {slide} from './Collision.js';
export class Player {
 constructor(scene){this.group=new THREE.Group();this.group.position.set(...[WORLD.spawn[0],0,WORLD.spawn[1]]);scene.add(this.group);
 const tex=new THREE.TextureLoader().load(import.meta.env.BASE_URL+'assets/sprites/traveler.png');tex.magFilter=tex.minFilter=THREE.NearestFilter;tex.colorSpace=THREE.SRGBColorSpace;tex.repeat.set(1/3,1/4);
 this.texture=tex;this.sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,alphaTest:.1,depthTest:false,depthWrite:false}));this.sprite.scale.set(1.45,1.94,1);this.sprite.position.y=.98;this.sprite.renderOrder=5;this.group.add(this.sprite);
 const shadow=new THREE.Mesh(new THREE.CircleGeometry(.43,16),new THREE.MeshBasicMaterial({color:0x09101a,transparent:true,opacity:.48,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.scale.y=.67;shadow.position.y=.055;this.group.add(shadow);this.row=0;this.elapsed=0;this.frame(0)}
 frame(col){this.texture.offset.set(col/3,(3-this.row)/4)}
 update(dx,dy,dt,reduced){const moving=!!(dx||dy);if(moving){const q=Math.SQRT1_2;const delta=slide(this.group.position.x,this.group.position.z,(dx+dy)*q*WORLD.speed*dt,(-dx+dy)*q*WORLD.speed*dt);this.group.position.x=delta.x;this.group.position.z=delta.z;this.row=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0);this.elapsed+=dt}else this.elapsed=0;this.frame(moving&&!reduced?1+Math.floor(this.elapsed*7)%2:0)}
 home(){this.group.position.set(WORLD.spawn[0],0,WORLD.spawn[1]);this.elapsed=0;this.row=0;this.frame(0)}
}
