import Link from 'next/link';

export const metadata = {
  title: 'Residential Roofing Atlanta | Endurance Contracting',
  description: 'Expert residential roofing in Metro Atlanta. BBB A+ rated. Forensic inspections, transparent estimates, insurance-grade documentation. Free inspection. Call 404.408.3317.',
  alternates: { canonical: 'https://www.endurancecontracting.com/residential' },
};

export default function ResidentialPage() {
  return (
    <>
      <section className="sec-b" style={{paddingTop:'160px'}}>
        <div className="mx">
          <div className="tag">Residential Roofing</div>
          <h1 style={{fontSize:'clamp(2.2rem,5vw,3.8rem)',lineHeight:'1',marginBottom:'20px'}}>Your Home Deserves<br /><span className="g">More Than a Napkin Quote.</span></h1>
          <p style={{color:'rgba(255,255,255,.5)',fontSize:'1.1rem',lineHeight:'1.7',maxWidth:'620px',marginBottom:'32px'}}>Most homeowners don&apos;t know their roof is failing until water hits the ceiling. We catch what others miss — before it costs you everything. BBB A+ Rated. 100% referral-driven.</p>
          <div style={{display:'flex',gap:'16px',flexWrap:'wrap'}}>
            <Link href="/#estimator" className="btn btn-g" style={{padding:'16px 40px',fontSize:'1rem'}}>Get a Free Inspection →</Link>
            <a href="tel:4044083317" className="btn btn-o" style={{padding:'16px 32px'}}>Call 404.408.3317</a>
          </div>
        </div>
      </section>

      <section className="sec-d">
        <div className="mx">
          <div className="tag" style={{justifyContent:'center'}}>What We Do</div>
          <h2 style={{fontSize:'clamp(1.8rem,4vw,3rem)',lineHeight:'1',textAlign:'center',marginBottom:'48px'}}>Complete Residential<br /><span className="g">Roofing Services</span></h2>
          <div className="cg">
            {[
              {ic:'🔍',t:'Forensic Inspection',d:'12+ angle photo documentation. Timestamped, geo-tagged, insurance-grade. You see exactly what we see — no surprises, no hidden agendas.'},
              {ic:'🏠',t:'Full Roof Replacement',d:'From shingle selection to final inspection, every detail documented. Multiple material options with honest pros and cons for your specific roof.'},
              {ic:'🔧',t:'Targeted Repairs',d:"Flashing, valleys, ridge caps, pipe boots. We fix what's broken — not everything we can bill for. Honest assessment, honest invoice."},
              {ic:'⚡',t:'Storm Damage',d:'Insurance-grade documentation that turns denied claims into approvals. We speak the language adjusters require. $8K denials → $34K approvals.'},
              {ic:'💧',t:'Leak Detection',d:'Thermal imaging, moisture mapping, and visual inspection pinpoint the source — not just the symptom. Fix it once, fix it right.'},
              {ic:'📋',t:'Lifetime Archive',d:'Every photo, receipt, warranty, spec sheet stored permanently. Annual courtesy inspections. Your roof has a team for life.'},
            ].map((s, i) => (
              <div key={i} className="cd gl rv">
                <div className="ic">{s.ic}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-b">
        <div className="mx">
          <h2 style={{fontSize:'clamp(1.8rem,4vw,2.8rem)',lineHeight:'1',marginBottom:'40px'}}>The Endurance<br /><span className="g">Process</span></h2>
          <div style={{display:'grid',gap:'24px',maxWidth:'720px'}}>
            {[
              {n:'01',t:'Free Forensic Inspection',d:'We photograph every angle with timestamped, geo-tagged documentation. You get a complete picture of your roof\'s condition.'},
              {n:'02',t:'Transparent Line-Item Estimate',d:'Measured by satellite. Materials by SKU. Labor by task. Permits, disposal — everything itemized. You know where every dollar goes.'},
              {n:'03',t:'Build Day',d:'Crew arrives on schedule. Automated daily updates to your phone. Hidden damage? You get photos and options before we continue.'},
              {n:'04',t:'Final Inspection + Archive',d:'Complete digital package delivered. Warranty documentation registered. Annual courtesy inspection scheduled. Done right, forever.'},
            ].map(step => (
              <div key={step.n} style={{display:'flex',gap:'24px',alignItems:'flex-start',padding:'24px',borderRadius:'16px',background:'rgba(255,255,255,.02)',border:'1px solid rgba(255,255,255,.05)'}} className="rv">
                <div style={{flexShrink:'0',fontFamily:"'Oswald',sans-serif",fontSize:'2rem',fontWeight:'700',color:'var(--g)',lineHeight:'1'}}>{step.n}</div>
                <div><h3 style={{fontSize:'1.1rem',marginBottom:'8px'}}>{step.t}</h3><p style={{color:'rgba(255,255,255,.45)',fontSize:'.9rem',lineHeight:'1.6'}}>{step.d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-d">
        <div className="mx" style={{textAlign:'center'}}>
          <h2 style={{fontSize:'clamp(1.8rem,4vw,2.8rem)',lineHeight:'1',marginBottom:'16px'}}>Ready to Protect<br /><span className="g">Your Biggest Investment?</span></h2>
          <p style={{color:'rgba(255,255,255,.45)',fontSize:'1rem',lineHeight:'1.7',maxWidth:'520px',margin:'0 auto 32px'}}>Free forensic inspection. No pressure. No commitment. Just an honest assessment of your roof from Metro Atlanta&apos;s most documented roofing team.</p>
          <div style={{display:'flex',gap:'16px',justifyContent:'center',flexWrap:'wrap'}}>
            <Link href="/#estimator" className="btn btn-g" style={{padding:'16px 44px',fontSize:'1rem'}}>Book Free Inspection →</Link>
            <a href="tel:4044083317" className="btn btn-o" style={{padding:'16px 32px'}}>404.408.3317</a>
          </div>
        </div>
      </section>
    </>
  );
}
