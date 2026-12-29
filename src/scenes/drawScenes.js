import {groom,bride,arms,chain,flame} from './figures';
import {R} from '../utils/math';

export function drawScenes(){
const $=s=>document.querySelector(s);
// Temple: tiered gopuram, pillars, sanctum and lamps
let t='<rect y="470" width="400" height="30" fill="#7a2e1d"/>';
['#c0392b','#1f6f9f','#d35400','#8e44ad','#c2185b','#e0a100'].forEach((c,i)=>{
  const w=330-i*38,y=250-i*35,x=200-w/2;
  t+=`<rect x="${x}" y="${y}" width="${w}" height="31" fill="${c}"/><rect x="${x-7}" y="${y-4}" width="${w+14}" height="7" rx="3" fill="#ffd978"/>`;
  for(let a=x+8;a<x+w-18;a+=22)t+=`<path d="M${a} ${y+31}v-16q7-12 14 0v16z" fill="#3b0d18" stroke="#ffd978"/><circle cx="${a+7}" cy="${y+19}" r="4" fill="#ffe3b0"/>`;
});
for(let k=-2;k<=2;k++)t+=`<path d="M${200+k*24} 71v-22c-10 12-10 22 0 22s10-10 0-22" fill="#ffd978" stroke="#ffd978" stroke-width="2"/>`;
t+='<rect x="25" y="280" width="350" height="190" fill="#d59b62"/>';
for(let a=25;a<370;a+=35)t+=`<rect x="${a}" y="432" width="17" height="38" fill="#b3261e"/>`;
[35,95,291,351].forEach(a=>t+=`<path d="M${a-6} 288h26v10h-6v134h-14V298h-6z" fill="#9c5a24"/>`);
t+='<path d="M135 470V370q65-70 130 0v100z" fill="#3b0d18" stroke="#f0c36a" stroke-width="7"/><circle cx="200" cy="385" r="30" fill="#ffb30055" class="lit"/><rect x="105" y="10" width="190" height="28" rx="6" fill="#a3122f"/><text x="200" y="29" text-anchor="middle" fill="#ffe7ad" font-size="15">கன்னியம்மன் கோவில்</text><path d="M25 325q44 42 88 0t87 0t87 0t88 0" fill="none" stroke="#ff9d00" stroke-width="11" stroke-linecap="round" stroke-dasharray="0 9"/>';
[70,330].forEach(a=>t+=`<path d="M${a-4} 415h8v48h10v7h-28v-7h10z" fill="#f0c36a"/>`+flame(a,415));
$('#wsvg').innerHTML=t+`<g id="g">${groom('#fff8e8','#fffdf5')}</g><g id="b">${bride('#b80f2e','#f0c36a')}</g>${arms('ba','#d89a6c')}${chain('g1','#fff')}${chain('g2','#ff8a1e')}<g id="th"><path d="M-14 0Q-12 30 0 34Q12 30 14 0" fill="none" stroke="#ffd400" stroke-width="4"/><circle cx="-6" cy="37" r="6" fill="#ffd400"/><circle cx="6" cy="37" r="6" fill="#ffd400"/></g>${arms('ga','#b8754a')}`;

// Mahal with domes, lit arches and string lights
const dome=(x,r)=>`<path d="M${x-r} 232C${x-r*1.4} ${232-r} ${x} ${232-r} ${x} ${232-r*1.8}C${x} ${232-r} ${x+r*1.4} ${232-r} ${x+r} 232Z" fill="#f0c36a"/>`;
let m=dome(200,62)+dome(65,34)+dome(335,34)+'<rect x="15" y="230" width="370" height="240" fill="#4a2a70"/><rect y="470" width="400" height="30" fill="#7d1230"/>';
[240,320,400].forEach(y=>{for(let x=28;x<360;x+=44)m+=`<path class="lit" style="animation-delay:-${R(2)}s" d="M${x} ${y+62}v-38q16-28 32 0v38z" fill="#ffd98a"/>`;m+=`<rect x="10" y="${y-8}" width="380" height="6" fill="#f0c36a"/>`});
m+='<rect x="120" y="30" width="160" height="30" rx="8" fill="#100a2e"/><text x="200" y="52" text-anchor="middle" fill="#ffe7ad" font-size="21">KBJ Mahal</text><path class="lit" d="M0 120q100 80 200 0t200 0" fill="none" stroke="#fff2b0" stroke-width="7" stroke-linecap="round" stroke-dasharray="0 17"/>';
$('#rsvg').innerHTML=m+`<g id="rg">${groom('#0d0b12','#17141f',1)}</g><g id="rb">${bride('#00775c','#f0c36a')}</g>${arms('ra','#17141f')}`;

}
