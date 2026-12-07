import {clamp,distance} from './config.js';
import {direction,movePlayer} from './players.js';
import {kick,shoot,passBall} from './ball.js';
export function updateAI(w,dt){const b=w.ball;for(const p of w.players){if(p===w.controlled&&!w.autopilot)continue;const d=direction(w,p.team),ownGoal=d>0?114:1166;let tx=p.x,ty=p.y;const has=b.owner?.team===p.team;const rivals=w.players.filter(q=>q.team!==p.team&&q.role!=='GK');const pals=w.players.filter(q=>q.team===p.team&&q.role!=='GK');const nearest=pals.reduce((a,c)=>distance(a,b)<distance(c,b)?a:c);
 if(p.role==='GK'){tx=ownGoal+(d>0?1:-1)*clamp(Math.abs(b.x-ownGoal)*.08,0,38);ty=clamp(b.y,365,455);const incoming=!b.owner&&b.vx*d<0&&Math.abs(b.x-p.x)<245;if(incoming){const t=(p.x-b.x)/(b.vx||1);const intercept=b.y+b.vy*t;ty=clamp(intercept,346,474);if(Math.abs(b.x-p.x)<145)p.dive=.4;}
 movePlayer(p,tx-p.x,ty-p.y,dt,false,incoming?1.25:.65);if(!b.owner&&distance(p,b)<(p.dive?25:18)&&b.z<30&&b.lock<.12){w.burst(b.x,b.y,17,'#f9d78a');kick(w,p,p.x+d*230,410+(w.random()-.5)*180,320,70);w.stats.saves++;p.dive=.5;}if(b.owner===p)passBall(w,p);continue;}
 if(b.owner===p){tx=p.x+d*120;ty=410+(p.id%2?45:-45);if(Math.abs(p.x-(d>0?1180:100))<350&&p.cooldown<=0){shoot(w,p,.45+w.random()*.45);}else if(p.cooldown===0&&rivals.some(q=>distance(p,q)<42)&&pals.some(q=>q!==p&&d*(q.x-p.x)>85)){passBall(w,p,null,w.random()>.5);}}
 else if(p===nearest&&!has){tx=b.x;ty=b.y;}
 else if(has){const offset=p.role==='ST'?150:p.role==='MID'?40:-160;tx=clamp(b.x+d*offset,175,1105);ty=clamp(410+(p.id%2?-115:115)+Math.sin(w.time*1.3+p.id)*35,220,600);}
 else{const target=rivals[p.id%rivals.length];tx=target.x-d*35;ty=target.y;const home=p.role==='DEF'?.26:p.role==='MID'?.44:.64;tx=tx*.55+(d>0?100+1080*home:1180-1080*home)*.45;}
 const mult=p.team===1?[.75,.94,1.12][w.difficulty]:.96;movePlayer(p,tx-p.x,ty-p.y,dt,p===nearest&&!has,mult);}}
