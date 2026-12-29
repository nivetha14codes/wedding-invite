import {TEMPLE_ADDRESS} from '../config';

export default function Details(){
  return(
<main>
  <h2 className="magic">With our families’ blessings</h2>
  <div className="two">
    <div><h3>S. Yogaraj, B.E.</h3><p>Mastek Pvt. Ltd., Chennai<br />Son of Mr. J. Seenikumar and Mrs. S. Bhavani</p></div>
    <div><h3>S. Santhanalakshmi, B.Sc.</h3><p>Daughter of Mr. R. Saravanan and Mrs. Kalpana</p></div>
  </div>
  <article><h3>Muhurtham</h3><p>8 February 2027, 6:00 to 7:30 AM<br />Kanniyamman Temple</p>{TEMPLE_ADDRESS&&<a className="btn" target="_blank" rel="noopener" href={'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(TEMPLE_ADDRESS)}>Get directions</a>}</article>
  <article><h3>Reception</h3><p>8 February 2027, 6:00 PM onwards<br />KBJ Mahal, Arcot–Arni Road, Vilari Kootroad, Timiri</p><a className="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=KBJ+Mahal%2C+Arcot-Arni+Road%2C+Vilari+Kootroad%2C+Timiri%2C+Tamil+Nadu">Get directions</a></article>
  <a className="btn" href="tel:+918610009204">Call 86100 09204</a>
  <p style={{marginTop:30}}>With love and regards, family and friends</p>
</main>
  );
}
