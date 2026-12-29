import {useEffect,useRef} from 'react';
import {asset} from '../config';

// Shows public/assets/NAME.mp4, else NAME.jpg, else keeps the drawing
export default function Art({name,on}){
  const ref=useRef(null);
  useEffect(()=>{
    const el=ref.current,v=document.createElement('video');
    let alive=true,node;
    const show=n=>{if(!alive)return;node=n;el.append(n);el.classList.add('has');window.dispatchEvent(new Event('scroll'))};
    v.muted=v.loop=v.playsInline=true;v.preload='auto';
    v.autoplay=name==='hero'||name==='reception';
    v.onloadedmetadata=()=>show(v);
    v.onerror=()=>{const i=new Image();i.alt='';i.onload=()=>show(i);i.src=asset(`assets/${name}.jpg`)};
    v.src=asset(`assets/${name}.mp4`);
    return()=>{alive=false;node?.remove();el.classList.remove('has')};
  },[name]);
  return <div ref={ref} className={on?'art on':'art'} />;
}
