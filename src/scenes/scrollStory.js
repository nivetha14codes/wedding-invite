import {clamp,seg,mix} from '../utils/math';
import {fx} from './fxState';

export function startScrollStory(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const at=(id,x,y)=>$(id).setAttribute('transform',`translate(${x},${y})`);
const reach=(id,x,l,r)=>[...$(id).children].forEach((a,i)=>{const s=x+(i?28:-28),h=i?r:l;a.setAttribute('d',`M${s} 295Q${(s+h[0])/2+(i?14:-14)} ${(295+h[1])/2+22} ${h[0]} ${h[1]}`)});
const caps=['The muhurtham morning at Kanniyamman temple','மாலை மாற்றுதல்<br>We exchange garlands','மாங்கல்ய தாரணம்<br>Three knots, one promise. கெட்டி மேளம்!','அட்சதை<br>Shower us with your blessings'];
const prog=el=>{const r=el.getBoundingClientRect();return{p:clamp(-r.top/(r.height-innerHeight)),on:r.top<innerHeight/2&&r.bottom>innerHeight/2}};
let last=-1;
function tick(){
  const w=prog($('#wed')),p=w.p,walk=seg(p,0,.2),gx=mix(-60,135,walk),bx=mix(460,265,walk),bob=walk>0&&walk<1?-Math.abs(Math.sin(walk*25))*7:0;
  at('#g',gx,245+bob);at('#b',bx,245+bob);
  const e=seg(p,.25,.45);
  at('#g1',mix(178,265,e),mix(335,272,e)-Math.sin(e*Math.PI)*70);
  at('#g2',mix(222,135,e),mix(335,272,e));
  $('#g1').style.opacity=$('#g2').style.opacity=p>.2?1:0;
  const k=seg(p,.52,.7),tx=mix(190,265,k),ty=mix(345,270,k),tying=p>.47&&p<.82;
  at('#th',tx,ty);$('#th').style.opacity=p>.47?1:0;
  const rest=[[gx-42,370],[gx+42,370]];
  const hold=tying?[[tx-15,ty],[tx+15,ty]]:p>.2&&e<1?[[gx+10,340],[mix(178,265,e),mix(335,272,e)]]:rest;
  reach('#ga',gx,...hold);reach('#ba',bx,[bx-6,355],[bx+6,355]);
  $$('#knots i').forEach((d,i)=>d.classList.toggle('on',p>.71+i*.035));
  $('#knots').style.visibility=tying||p>=.82?'visible':'hidden';
  const s=p<.22?0:p<.47?1:p<.82?2:3;
  if(s!==last){$('#cap').innerHTML=caps[s];last=s}
  $$('#wed .art').forEach((a,i)=>{a.classList.toggle('on',i===s);const v=a.querySelector('video');if(v)i===s&&w.on?v.play().catch(()=>{}):v.pause()});
  const c=prog($('#rec')),q=seg(c.p,0,.55),rx=mix(-60,155,q),sx=mix(460,248,q);
  at('#rg',rx,245);at('#rb',sx,245);
  reach('#ra',rx,[rx-42,370],[mix(rx+42,sx-26,q),350]);
  fx.shower=w.on&&s===3;fx.works=c.on;
}
addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);tick();

return()=>{removeEventListener('scroll',tick);removeEventListener('resize',tick)};
}
