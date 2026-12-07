const SCENE_STEPS={cover:20,attack:300,goal:14574,fulltime:14763};
export function settleShot(w,name,step){
 const steps=SCENE_STEPS[name];
 if(!steps)throw new Error('Unknown scene: '+name);
 w.autopilot=true;w.state='kickoff';w.stateTime=1.5;
 for(let i=0;i<steps;i++)step(w,1/60);
 w.shotSteps=steps;
}
