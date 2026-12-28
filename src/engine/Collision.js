import {WORLD,colliders} from '../data/world.js';
export function blocked(x,z,r=WORLD.radius){if(Math.abs(x)>WORLD.width/2-r||Math.abs(z)>WORLD.depth/2-r)return true;
return colliders.some(b=>{const dx=x-Math.max(b.minX,Math.min(x,b.maxX)),dz=z-Math.max(b.minZ,Math.min(z,b.maxZ));return dx*dx+dz*dz<r*r})}
export function slide(x,z,dx,dz){if(!blocked(x+dx,z))x+=dx;if(!blocked(x,z+dz))z+=dz;return {x,z}}
