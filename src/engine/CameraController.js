import * as THREE from 'three';

export class CameraController{
 constructor(camera){
  this.camera=camera;
  this.target=new THREE.Vector3();
  this.offset=new THREE.Vector3(22,22,22);
 }

 resize(w,h){
  let aspect=w/h,span=aspect<.8?21:27;

  this.camera.left=-span*aspect/2;
  this.camera.right=span*aspect/2;
  this.camera.top=span/2;
  this.camera.bottom=-span/2;
  this.camera.updateProjectionMatrix();
 }

 update(pos,dt,snap=false){
  if(snap)this.target.copy(pos);
  else this.target.lerp(pos,1-Math.exp(-dt*7));

  this.camera.position.copy(this.target).add(this.offset);
  this.camera.lookAt(this.target);
 }
}