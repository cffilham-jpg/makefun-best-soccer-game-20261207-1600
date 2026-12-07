export const PITCH={left:100,right:1180,top:185,bottom:635,cy:410,goalTop:350,goalBottom:470};
export const TEAMS=[{name:'Karang FC',short:'KAR',color:'#fa594f',dark:'#9c283c'},{name:'Pelita United',short:'PEL',color:'#54b9ed',dark:'#18628f'}];
export const HALF_SECONDS=90;
export const PHYSICS={speed:130,sprint:199,gravity:420,friction:0.65};
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function randomGenerator(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
