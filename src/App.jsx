import {useEffect,useRef,useState} from 'react';
import Intro from './components/Intro';
import Hero from './components/Hero';
import WeddingScene from './components/WeddingScene';
import ReceptionScene from './components/ReceptionScene';
import Details from './components/Details';
import {useMusic} from './hooks/useMusic';
import {drawScenes} from './scenes/drawScenes';
import {startScrollStory} from './scenes/scrollStory';
import {startParticles} from './scenes/particles';


export default function App(){
  const [open,setOpen]=useState(false);
  const canvas=useRef(null),particles=useRef(null);
  const music=useMusic();

  useEffect(()=>{
    drawScenes();
    const stopStory=startScrollStory();
    particles.current=startParticles(canvas.current);
    return()=>{stopStory();particles.current.stop()};
  },[]);

  useEffect(()=>{
    document.body.classList.toggle('lock',!open);
    if(!open)return;
    const io=new IntersectionObserver(a=>a.forEach(e=>e.isIntersecting&&e.target.classList.add('in')));
    const id=setTimeout(()=>document.querySelectorAll('.magic').forEach(e=>io.observe(e)),1500);
    return()=>{clearTimeout(id);io.disconnect()};
  },[open]);

  const openInvite=()=>{music.play();particles.current.burst();setOpen(true)};

  return(
    <>
      <Intro open={open} onOpen={openInvite} />
      <canvas id="fx" ref={canvas} />
      <Hero />
      <WeddingScene />
      <ReceptionScene />
      <Details />
      <button id="mute" aria-label="Music on or off" onClick={music.toggle}>♫</button>
      <audio
  ref={music.ref}
  src="/music/wedding.mp3" autoPlay loop preload="auto"/>
    </>
  );
}
