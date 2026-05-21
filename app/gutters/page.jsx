import Link from 'next/link';

export const metadata = {
  title: 'Gutter Installation Atlanta | Endurance Contracting',
  description: 'Seamless gutter installation, gutter guards, repairs, and downspout routing in Metro Atlanta. Same documentation standards as our roofing work. Call 404.408.3317.',
  alternates: { canonical: 'https://www.endurancecontracting.com/gutters' },
};

export default function GuttersPage() {
  return (
    <>
      <section className="sec-b" style={{paddingTop:'160px'}}>
        <div className="mx">
          <div className="tag">Gutters &amp; Drainage</div>
          <h1 style={{fontSize:'clamp(2.2rem,5vw,3.8rem)',lineHeight:'1',marginBottom:'20px'}}>The Last Thing Standing<br />Between Your Foundation<br /><span className="g">and a $40,000 Problem.</span></h1>
          <p style={{color:'rgba(255,255,255,.5)',fontSize:'1.1rem',lineHeight:'1.7',maxWidth:'620px',marginBottom:'32px'}}>Gutters aren&apos;t glamorous. Ignored ones are catastrophic. Seamless installation, clean lines, and systems that actually drain where they&apos;re supposed to.</p>
          <div style={{display:'flex',gap:'16px',flexWrap:'wrap'}}>
            <Link href="/#estimator" className="btn btn-g" style={{padding:'16px 40px',fontSize:'1rem'}}>Get a Gutter Quote →</Link>
            <a href="tel:4044083317" className="btn btn-o" style={{padding:'16px 32px'}}>Call 404.408.3317</a>
          </div>
        </div>
      </section>

      <section className="sec-d">
        <div className="mx">
          <div className="tag" style={{justifyContent:'center'}}>Services</div>
          <h2 style={{fontSize:'clamp(1.8rem,4vw,3rem)',lineHeight:'1',textAlign:'center',marginBottom:'48px'}}>Complete Gutter<br /><span className="g">Solutions</span></h2>
          <div className="cg">
            {[
              {ic:'💧',t:'Seamless Gutter Installation',d:'Custom-formed on-site from a single continuous piece. No seams = no leaks. Available in aluminum, copper, and steel in 30+ colors.'},
              {ic:'🛡️',t:'Gutter Guards',d:'Micro-mesh, reverse curve, and screen options. Stop cleaning gutters twice a year. Stop clogs, overflow, and foundation damage.'},
              {ic:'🔧',t:'Gutter Repairs',d:'Sagging sections, loose spikes, leaking seams, pulling fascia. We fix what\'s broken — with the same documentation standards as our roofing work.'},
              {ic:'↘️',t:'Downspout Routing',d:'Underground drainage, splash blocks, extension tubes. Water needs to go somewhere. We make sure it goes away from your foundation.'},
              {ic:'🏠',t:'Fascia & Soffit',d:'Rotted wood behind your gutters destroys the installation. We repair or replace fascia and soffit as part of a complete drainage solution.'},
              {ic:'📋',t:'Documented Inspection',d:'Same 12-angle documentation we use for roofing. Before and after photos. Full report delivered. Your gutters have a permanent record.'},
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
        <div className="mx" style={{textAlign:'center'}}>
          <h2 style={{fontSize:'clamp(1.8rem,4vw,2.8rem)',lineHeight:'1',marginBottom:'16px'}}>Stop the Damage<br /><span className="g">Before It Starts</span></h2>
          <p style={{color:'rgba(255,255,255,.45)',fontSize:'1rem',lineHeight:'1.7',maxWidth:'520px',margin:'0 auto 32px'}}>Free gutter inspection with any roofing project. Stand-alone gutter quotes available within 24 hours.</p>
          <div style={{display:'flex',gap:'16px',justifyContent:'center',flexWrap:'wrap'}}>
            <Link href="/#estimator" className="btn btn-g" style={{padding:'16px 44px',fontSize:'1rem'}}>Get Gutter Quote →</Link>
            <a href="tel:4044083317" className="btn btn-o" style={{padding:'16px 32px'}}>404.408.3317</a>
          </div>
        </div>
      </section>
    </>
  );
}
