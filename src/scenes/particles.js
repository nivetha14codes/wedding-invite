import {R} from '../utils/math';
import {fx} from './fxState';

export function startParticles(cv){
const x=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,P=[];
const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};size();addEventListener('resize',size);
const add=o=>{if(!still&&P.length<350)P.push({vx:0,vy:0,g:0,l:90,r:2,c:'#ffe29a',...o})};
const burst=(a,b,n,c="#ffe29a")=>{for(let i=0;i<n;i++){const d=R(7),s=1+R(4);add({x:a,y:b,vx:Math.cos(d)*s,vy:Math.sin(d)*s,g:.04,c})}};
const move=e=>add({x:e.clientX,y:e.clientY,vx:R(2)-1,vy:R(2)-1,l:40});
addEventListener('pointermove',move);
let raf;
(function loop(){
  x.clearRect(0,0,W,H);
  if(R(1)<.2)add({x:R(W),y:H,vy:-.5-R(1),l:400,r:1+R(2)});
  if(fx.shower)for(let i=0;i<3;i++)add({x:R(W),y:-8,vx:R(1)-.5,vy:2+R(2),l:400,r:3+R(4),c:['#ff6f9c','#ff9d00','#ffe873'][i]});
  if(fx.works&&R(1)<.03)burst(R(W),R(H*.4),45,`hsl(${R(360)},95%,70%)`);
  P=P.filter(o=>{o.x+=o.vx;o.y+=o.vy;o.vy+=o.g;x.globalAlpha=Math.min(1,o.l/40);x.fillStyle=o.c;x.beginPath();x.ellipse(o.x,o.y,o.r,o.r*.65,o.y/30,0,7);x.fill();return--o.l>0});
  raf=requestAnimationFrame(loop);
})();

return{burst:()=>burst(W/2,H/2,150),stop:()=>{cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('pointermove',move)}};
}
