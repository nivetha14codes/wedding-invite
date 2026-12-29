import Art from './Art';

export default function WeddingScene(){
  return(
<section className="scene" id="wed"><div className="stick">
  <h2>முகூர்த்தம்</h2><p>6:00 to 7:30 AM</p>
  <div className="stage"><svg id="wsvg" viewBox="0 0 400 500"></svg><Art name="arrive" /><Art name="garland" /><Art name="thaali" /><Art name="bless" /></div>
  <p className="cap" id="cap"></p><div id="knots"><i></i><i></i><i></i></div>
</div></section>
  );
}
