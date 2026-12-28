const key='uzair-quest-v1';
export function load(){try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
export function save(value){try{localStorage.setItem(key,JSON.stringify(value))}catch{/* storage optional */}}
