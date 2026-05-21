import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="ft">
      <div className="mx">
        <div className="ftg">
          <div>
            <div className="nlogo" style={{fontSize:'1.3rem'}}>ENDURANCE<small>Contracting</small></div>
            <p style={{color:'rgba(255,255,255,.35)',fontSize:'.85rem',marginTop:'12px',lineHeight:'1.6'}}>Elite roofing across Metro Atlanta. BBB A+ Rated. The discipline of endurance sports meets the precision of professional roofing.</p>
            <p style={{marginTop:'10px'}}>
              <a href="tel:4044083317" style={{color:'var(--g)'}}>404.408.3317</a>
              {' · '}
              <a href="mailto:sales@endurancecontracting.com" style={{color:'var(--g)'}}>sales@endurancecontracting.com</a>
            </p>
          </div>
          <div>
            <h4>Navigation</h4>
            <ul className="ftl">
              <li><Link href="/#why">Why Endurance</Link></li>
              <li><Link href="/#process">Our Process</Link></li>
              <li><Link href="/#gallery">Gallery</Link></li>
              <li><Link href="/#estimator">Instant Estimate</Link></li>
              <li><Link href="/#team">Team</Link></li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul className="ftl">
              <li><Link href="/residential">Residential</Link></li>
              <li><Link href="/commercial">Commercial</Link></li>
              <li><Link href="/storm-damage">Storm Damage</Link></li>
              <li><Link href="/gutters">Gutters</Link></li>
              <li><Link href="/#contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Cities</h4>
            <ul className="ftl">
              <li><Link href="/lawrenceville">Lawrenceville</Link></li>
              <li><Link href="/gainesville">Gainesville</Link></li>
              <li><Link href="/alpharetta">Alpharetta</Link></li>
              <li><Link href="/winder">Winder</Link></li>
              <li><Link href="/#areas">All Areas</Link></li>
            </ul>
          </div>
        </div>
        <div className="ftb">
          <p>© 2026 Endurance Contracting. All rights reserved. Licensed &amp; Insured in Georgia.</p>
          <a href="https://www.facebook.com/people/Endurance-Contracting/61580465472208/" target="_blank" rel="noopener" style={{color:'rgba(255,255,255,.3)',fontSize:'1rem'}}>f</a>
        </div>
      </div>
    </footer>
  );
}
