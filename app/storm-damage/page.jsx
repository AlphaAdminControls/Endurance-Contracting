import Link from 'next/link';

export const metadata = {
  title: 'Storm Damage Roofing Atlanta | Endurance Contracting',
  description: 'Storm damage roofing specialists in Metro Atlanta. Insurance-grade documentation. We\'ve turned $8K denials into $34K approvals. 24/7 emergency response. Call 404.408.3317.',
  alternates: { canonical: 'https://www.endurancecontracting.com/storm-damage' },
};

export default function StormDamagePage() {
  return (
    <>
      <section className="sec-b" style={{paddingTop:'160px'}}>
        <div className="mx">
          <div className="tag" style={{color:'#ef4444',borderColor:'rgba(224,82,82,.2)',background:'rgba(224,82,82,.06)'}}>⚡ 24/7 Storm Emergency Response</div>
          <h1 style={{fontSize:'clamp(2.2rem,5vw,3.8rem)',lineHeight:'1',marginBottom:'20px'}}>The Storm Is Over.<br /><span className="g">Your Fight With Insurance Is Just Beginning.</span></h1>
          <p style={{color:'rgba(255,255,255,.5)',fontSize:'1.1rem',lineHeight:'1.7',maxWidth:'620px',marginBottom:'32px'}}>Insurance adjusters work for the insurance company. We work for you. We&apos;ve turned $8K denials into $34K approvals — same damage, better documentation. Don&apos;t touch that debris.</p>
          <div style={{display:'flex',gap:'16px',flexWrap:'wrap'}}>
            <a href="tel:4044083317" className="btn btn-g" style={{padding:'16px 40px',fontSize:'1rem'}}>🚨 Emergency: 404.408.3317</a>
            <Link href="/#upload" className="btn btn-o" style={{padding:'16px 32px'}}>📸 Upload Damage Photos</Link>
          </div>
        </div>
      </section>

      <section className="sec-d">
        <div className="mx">
          <h2 style={{fontSize:'clamp(1.8rem,4vw,2.8rem)',lineHeight:'1',marginBottom:'8px'}}>The Endurance<br /><span className="g">Storm Protocol</span></h2>
          <p style={{color:'rgba(255,255,255,.35)',fontSize:'.95rem',marginBottom:'40px'}}>Follow these 5 steps to protect your claim.</p>
          <div className="storm-box gl rv">
            {[
              {n:'01',text:<><strong>Don&apos;t touch debris.</strong> Moving it before documentation gives insurance ammunition to deny your claim.</>},
              {n:'02',text:<><strong>Call Endurance first.</strong> We photograph everything with timestamped, geo-tagged evidence BEFORE cleanup.</>},
              {n:'03',text:<><strong>We speak insurance.</strong> Estimates in the exact format adjusters require — most contractors don&apos;t know this format.</>},
              {n:'04',text:<><strong>Public adjuster connection.</strong> Denied? We connect you with adjusters who fight FOR you, not the insurance company.</>},
              {n:'05',text:<><strong>Documentation wins.</strong> $8K denials turned into $34K+ approvals. Same damage — better documentation. Every time.</>},
            ].map(item => (
              <div key={item.n} className="storm-item"><span style={{color:'var(--g)',flexShrink:'0',fontWeight:'700'}}>{item.n}</span><span>{item.text}</span></div>
            ))}
            <div style={{marginTop:'24px',display:'flex',gap:'14px',flexWrap:'wrap'}}>
              <a href="tel:4044083317" className="btn btn-g">🚨 Emergency: 404.408.3317</a>
              <Link href="/#upload" className="btn btn-o">📸 Upload Damage Photos</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec-b">
        <div className="mx">
          <h2 style={{fontSize:'clamp(1.8rem,4vw,2.8rem)',lineHeight:'1',marginBottom:'40px'}}>Why Our Documentation<br /><span className="g">Wins Claims</span></h2>
          <div className="cg">
            {[
              {ic:'📸',t:'12-Angle Photo Documentation',d:'Every visible surface photographed. Timestamped. Geo-tagged. Insurance adjusters can\'t dispute what they can see in 47 clear photos.'},
              {ic:'📋',t:'Insurance-Format Reports',d:'We generate estimates in the exact format that adjusters are trained to process. Most contractors don\'t know this format exists.'},
              {ic:'⚖️',t:'Public Adjuster Network',d:'Denied anyway? We connect you with licensed public adjusters who fight exclusively for policyholders — not the insurance company.'},
              {ic:'🗂️',t:'Pre-Existing vs. Storm Damage',d:'We document the clear line between pre-existing conditions and new storm damage. This distinction determines your claim outcome.'},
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

      <section className="sec-d">
        <div className="mx" style={{textAlign:'center'}}>
          <h2 style={{fontSize:'clamp(1.8rem,4vw,2.8rem)',lineHeight:'1',marginBottom:'16px'}}>Don&apos;t Let Insurance<br /><span className="g">Shortchange Your Claim</span></h2>
          <p style={{color:'rgba(255,255,255,.45)',fontSize:'1rem',lineHeight:'1.7',maxWidth:'520px',margin:'0 auto 32px'}}>Free second opinion on any existing insurance quote. We&apos;ll verify every line — at no cost. No pressure, no commitment.</p>
          <div style={{display:'flex',gap:'16px',justifyContent:'center',flexWrap:'wrap'}}>
            <a href="tel:4044083317" className="btn btn-g" style={{padding:'16px 44px',fontSize:'1rem'}}>🚨 Call Buddy Now: 404.408.3317</a>
            <Link href="/#upload" className="btn btn-o" style={{padding:'16px 32px'}}>Upload Photos</Link>
          </div>
        </div>
      </section>
    </>
  );
}
