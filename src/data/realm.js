// Fictional characters and visitor-only collectibles.
// Not developer credentials.

export const npcs=[
 {id:'guide',label:'Orin the Guide',kind:'npc',x:-2.6,z:2.6,interaction:[-2.6,2.6],range:2.1,accent:'#a59be8',role:'Realm guide',dialog:'Welcome, traveler! Six landmarks tell the story of Muhammad Uzair. Visit them at your own pace, inspect the three game exhibits, and discover the four glowing realm shards. Nothing is locked behind a quest.',target:'hq',hint:'Talk to Orin'},
 {id:'curator',label:'Mira the Curator',kind:'npc',x:3.8,z:5.6,interaction:[3.8,5.6],range:2.1,accent:'#ffd078',role:'Museum curator',dialog:'The Game Museum holds three published games. Learn about the mechanics Uzair built, the tools he used, and his role in each project. You can jump straight to source code or the playable game.',target:'games',hint:'Talk to Mira'},
 {id:'researcher',label:'Nova the Research Guide',kind:'npc',x:11.5,z:-4.7,interaction:[11.5,-4.7],range:2.1,accent:'#67bee8',role:'Research guide',dialog:'From game development to spatial computing, the next questions are about XR, computer vision and 3D reconstruction. These are learning goals, not completed research claims. Visit the lab to learn more.',target:'research',hint:'Talk to Nova'}
];

export const shards=[
 {id:'amber',label:'Amber shard',x:-8,z:3.8,color:0xffd078},
 {id:'mint',label:'Mint shard',x:7.5,z:-4.6,color:0x7ce6bd},
 {id:'violet',label:'Violet shard',x:-12,z:-4.2,color:0xa59be8},
 {id:'cyan',label:'Cyan shard',x:11,z:5.5,color:0x67bee8}
];

export const exhibits=[
 {id:'forgotten-temple',title:'The Forgotten Temple',focus:'Puzzle systems & timed escape',details:['Relic placement on matching pedestals and lever puzzle states.','Event-driven doors, a guardian chase and a timed escape finale.','Gameplay HUD, pause/settings and audio management.'],lesson:'Connect gameplay events, state changes and readable player feedback.'},
 {id:'silent-exit',title:'The Silent Exit',focus:'Atmosphere & team leadership',details:['Led the team and contributed to mechanics, game design and level design.','Implemented player and enemy movement.','Used sound effects to support atmosphere and tension.'],lesson:'Create suspense through movement, level pacing and sound.'},
 {id:'dragon-princess',title:'Last Dragon Princess',focus:'2D platforming foundations',details:['First Godot project using GDScript.','Collectables, obstacles, enemies and a retro platforming loop.'],lesson:'Practice basic 2D interaction, platforming and scene structure.'}
];

export const quests=[
 {id:'explorer',name:'Realm Explorer',icon:'◇',description:'Discover every landmark.',key:'ids',total:6},
 {id:'ambassador',name:'Realm Ambassador',icon:'✦',description:'Talk to all three guides.',key:'talked',total:3},
 {id:'collector',name:'Shard Hunter',icon:'◆',description:'Find four glowing shards in the world.',key:'shards',total:4},
 {id:'archivist',name:'Game Archivist',icon:'▣',description:'Inspect the three project exhibits.',key:'exhibits',total:3}
];