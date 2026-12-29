import Art from './Art';
import Countdown from './Countdown';

export default function Hero(){
  return(
<header>
  <p>திருமண அழைப்பிதழ்</p>
  <Art name="hero" />
  <h1 className="magic">Yogaraj ♥<br />Santhanalakshmi</h1>
  <h3>Monday, 8 February 2027</h3>
  <Countdown />
  <p>Scroll to attend our wedding</p>
</header>
  );
}
