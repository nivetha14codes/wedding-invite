export const clamp=v=>Math.max(0,Math.min(1,v));
export const seg=(p,a,b)=>clamp((p-a)/(b-a));
export const mix=(a,b,t)=>a+(b-a)*t;
export const R=n=>Math.random()*n;
