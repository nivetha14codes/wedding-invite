export default function Intro({open,onOpen}){
  return(
    <div id="intro" className={open?'open':''}>
      <div className="env"><button id="seal" aria-label="Open invitation" onClick={onOpen}>Y♥S</button></div>
      <p>Tap the seal to open your invitation</p>
    </div>
  );
}
