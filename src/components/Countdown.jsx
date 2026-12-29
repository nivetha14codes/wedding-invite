import {useEffect,useState} from 'react';
import {WEDDING_DATE} from '../config';

export default function Countdown(){
  const [now,setNow]=useState(Date.now());
  useEffect(()=>{const id=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(id)},[]);
  const s=Math.floor((new Date(WEDDING_DATE)-now)/1000);
  return <p>{s>0?`${s/86400|0} days ${s%86400/3600|0} hours ${s%3600/60|0} minutes ${s%60} seconds to go`:'We are married!'}</p>;
}
