import Art from './Art';

export default function ReceptionScene(){
  return(
<section className="scene" id="rec"><div className="stick">
  <h2 className="magic">Evening reception</h2>
  <div className="stage"><svg id="rsvg" viewBox="0 0 400 500"></svg><Art name="reception" on /></div>
  <p className="cap">6:00 PM onwards at KBJ Mahal</p>
</div></section>
  );
}
