export const WORLD={width:48,depth:40,spawn:[0,4],speed:4,radius:.35,range:1.6};
const place=(id,label,x,z,content,accent,icon,description)=>({id,label,x,z,content,accent,icon,description,width:9,depth:7,door:[x,z+Math.sign(-z)*3.5],interaction:[x,z+Math.sign(-z)*4.8]});
export const landmarks=[
place('hq','Player Headquarters',-15,-12,'about','#7ce6bd','⌂','Meet the developer'),
place('skills','Skill Academy',0,-12,'skills','#a59be8','✦','Explore the skill tree'),
place('research','Research Lab',15,-12,'research','#67bee8','◈','Discover future research'),
place('achievements','Achievement Hall',-15,12,'achievements','#ffd078','★','Inspect the milestones'),
place('games','Game Museum',0,12,'projects','#ffd078','▣','Play the published games'),
place('contact','Comms Tower',15,12,'contact','#67bee8','⌁','Connect with Uzair')];
export const colliders=landmarks.map(p=>({minX:p.x-p.width/2,maxX:p.x+p.width/2,minZ:p.z-p.depth/2,maxZ:p.z+p.depth/2}));
