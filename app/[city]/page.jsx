import Link from 'next/link';
import { notFound } from 'next/navigation';

const CITIES = {
  lawrenceville: {
    name: 'Lawrenceville',
    county: 'Gwinnett County',
    state: 'GA',
    heroImg: '/images/website/buddy-residential-hero.jpg',
    headline: 'Lawrenceville\'s Most Documented Roofing Team.',
    sub: 'BBB A+ Rated. 100% referral-driven. Serving Lawrenceville and all of Gwinnett County with forensic-grade roofing and insurance documentation that wins claims.',
    highlight: 'Gwinnett County Rehab Program — Up to $20K for eligible homeowners. Ask us if you qualify.',
    zip: ['30043', '30044', '30045', '30046'],
  },
  gainesville: {
    name: 'Gainesville',
    county: 'Hall County',
    state: 'GA',
    heroImg: '/images/website/storm-damaged.jpg',
    headline: 'Gainesville\'s Storm Damage Specialists.',
    sub: 'Hall County storms are no joke. We\'ve turned $8K denials into $34K approvals for Gainesville homeowners — same damage, better documentation. 24/7 emergency response.',
    highlight: 'USDA Section 504 loans available for eligible rural Hall County homeowners. Up to $50K.',
    zip: ['30501', '30503', '30504', '30507'],
  },
  alpharetta: {
    name: 'Alpharetta',
    county: 'Fulton County',
    state: 'GA',
    heroImg: '/images/website/commercial-hero-section.jpg',
    headline: 'Alpharetta\'s Premium Roofing Contractor.',
    sub: 'Alpharetta homeowners expect the best. We deliver enterprise-grade documentation, transparent pricing, and the same accountability your tech company demands from its vendors.',
    highlight: 'Fulton County HRP assistance available for eligible Alpharetta homeowners.',
    zip: ['30004', '30005', '30009', '30022'],
  },
  winder: {
    name: 'Winder',
    county: 'Barrow County',
    state: 'GA',
    heroImg: '/images/website/new-roof-construction-hero.jpg',
    headline: 'Winder\'s Trusted Roofing Contractor.',
    sub: 'Barrow County\'s growing fast. Endurance has been keeping up with it — residential, commercial, storm damage, new construction. One team. One call. Done right.',
    highlight: 'USDA Section 504 available for eligible rural Barrow County homeowners. Up to $50K.',
    zip: ['30680'],
  },
};

export async function generateStaticParams() {
  return Object.keys(CITIES).map(city => ({ city }));
}

export async function generateMetadata({ params }) {
  const city = CITIES[params.city];
  if (!city) return {};
  return {
    title: `Roofing Contractor ${city.name} GA | Endurance Contracting`,
    description: `BBB A+ Rated roofing in ${city.name}, ${city.county}, GA. Storm damage, residential, commercial. Free inspection. Insurance-grade documentation. Call 404.408.3317.`,
    alternates: { canonical: `https://www.endurancecontracting.com/${params.city}` },
  };
}

export default function CityPage({ params }) {
  const city = CITIES[params.city];
  if (!city) notFound();

  return (
    <>
      <section className="sec-b" style={{paddingTop:'160px',backgroundImage:`url('${city.heroImg}')`,backgroundSize:'cover',backgroundPosition:'center',position:'relative'}}>
        <div style={{position:'absolute',inset:'0',background:'rgba(0,0,0,.75)'}} />
        <div className="mx" style={{position:'relative',zIndex:'1'}}>
          <div className="tag">Roofing in {city.name}, {city.state}</div>
          <h1 style={{fontSize:'clamp(2rem,5vw,3.8rem)',lineHeight:'1',marginBottom:'20px'}}>{city.headline.split('.')[0]}.<br /><span className="g">{city.headline.split('.').slice(1).join('.').trim()}</span></h1>
          <p style={{color:'rgba(255,255,255,.6)',fontSize:'1.05rem',lineHeight:'1.7',maxWidth:'600px',marginBottom:'32px'}}>{city.sub}</p>
          <div style={{padding:'16px 24px',borderRadius:'12px',background:'rgba(184,151,90,.08)',border:'1px solid rgba(184,151,90,.2)',marginBottom:'32px',maxWidth:'560px'}}>
            <p style={{color:'var(--g)',fontSize:'.88rem',fontWeight:'600'}}>💰 {city.highlight}</p>
          </div>
          <div style={{display:'flex',gap:'16px',flexWrap:'wrap'}}>
            <Link href="/#estimator" className="btn btn-g" style={{padding:'16px 40px',fontSize:'1rem'}}>Free Inspection in {city.name} →</Link>
            <a href="tel:4044083317" className="btn btn-o" style={{padding:'16px 32px'}}>404.408.3317</a>
          </div>
        </div>
      </section>

      <section className="sec-d">
        <div className="mx">
          <div className="tag" style={{justifyContent:'center'}}>Serving {city.name}</div>
          <h2 style={{fontSize:'clamp(1.8rem,4vw,3rem)',lineHeight:'1',textAlign:'center',marginBottom:'16px'}}>Everything Your Roof Needs<br /><span className="g">Right Here in {city.county}</span></h2>
          <p style={{color:'rgba(255,255,255,.35)',textAlign:'center',marginBottom:'48px'}}>ZIP codes served: {city.zip.join(', ')}</p>
          <div className="cg">
            {[
              {ic:'🔍',t:`Free Forensic Inspection in ${city.name}`,d:`12+ angle photo documentation of your ${city.name} property. Timestamped, geo-tagged, insurance-grade. You see exactly what we see.`},
              {ic:'⚡',t:'Storm Damage & Insurance',d:`We've turned denied ${city.county} claims into five-figure approvals. Same damage — better documentation. We speak the language adjusters require.`},
              {ic:'🏠',t:'Residential Replacement',d:`Full roof replacement for ${city.name} homes. Multiple material options with honest pros and cons. Every SKU on your invoice.`},
              {ic:'🏢',t:'Commercial Roofing',d:`${city.county} builders and GCs rely on us for on-time delivery, real-time visibility, and complete closeout packages.`},
              {ic:'💧',t:'Gutter Installation',d:`Seamless gutters installed right the first time. Guards, downspout routing, fascia repair — complete drainage solutions for ${city.name} homes.`},
              {ic:'📋',t:'Lifetime Digital Archive',d:`Every ${city.name} project fully documented: photos, warranties, specs, permits. One call, five years from now — we pull it all up.`},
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
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'48px',alignItems:'center'}}>
            <div>
              <div className="tag">Why Endurance</div>
              <h2 style={{fontSize:'clamp(1.8rem,4vw,2.8rem)',lineHeight:'1',marginBottom:'20px'}}>Why {city.name}<br /><span className="g">Homeowners Call Us</span></h2>
              <div style={{display:'flex',flexDirection:'column',gap:'16px'}}>
                {[
                  'BBB A+ Rated — Verifiable, not just claimed',
                  '100% referral-driven — Real names, real neighbors',
                  '12-angle forensic inspection — Insurance-grade from day one',
                  'No surprise costs — SKU-level estimates, every time',
                  'Same-day response — We answer the phone',
                  '24/7 storm emergency — We don\'t wait for Monday',
                ].map((item, i) => (
                  <div key={i} style={{display:'flex',gap:'12px',alignItems:'flex-start'}}>
                    <span style={{color:'var(--g)',fontWeight:'700',flexShrink:'0'}}>✓</span>
                    <span style={{color:'rgba(255,255,255,.6)',fontSize:'.95rem'}}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{padding:'40px',borderRadius:'20px',background:'rgba(184,151,90,.04)',border:'1px solid rgba(184,151,90,.15)',textAlign:'center'}}>
              <div style={{fontSize:'3rem',marginBottom:'12px'}}>📞</div>
              <h3 style={{fontSize:'1.4rem',marginBottom:'8px'}}>Call Buddy Direct</h3>
              <p style={{color:'rgba(255,255,255,.45)',fontSize:'.9rem',marginBottom:'20px'}}>He answers. Same-day response for {city.name} homeowners.</p>
              <a href="tel:4044083317" className="btn btn-g" style={{width:'100%',justifyContent:'center',marginBottom:'12px'}}>404.408.3317</a>
              <Link href="/#estimator" className="btn btn-o" style={{width:'100%',justifyContent:'center'}}>Get Instant Estimate</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec-d">
        <div className="mx" style={{textAlign:'center'}}>
          <h2 style={{fontSize:'clamp(1.8rem,4vw,2.8rem)',lineHeight:'1',marginBottom:'16px'}}>Ready to Protect Your<br /><span className="g">{city.name} Home?</span></h2>
          <p style={{color:'rgba(255,255,255,.45)',fontSize:'1rem',lineHeight:'1.7',maxWidth:'520px',margin:'0 auto 32px'}}>Free forensic inspection in {city.name}. No pressure. No commitment. Just an honest assessment from Metro Atlanta&apos;s most documented roofing team.</p>
          <div style={{display:'flex',gap:'16px',justifyContent:'center',flexWrap:'wrap'}}>
            <Link href="/#estimator" className="btn btn-g" style={{padding:'16px 44px',fontSize:'1rem'}}>Book Free Inspection in {city.name} →</Link>
            <a href="tel:4044083317" className="btn btn-o" style={{padding:'16px 32px'}}>404.408.3317</a>
          </div>
        </div>
      </section>
    </>
  );
}
