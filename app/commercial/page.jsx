import Link from 'next/link';

export const metadata = {
  title: 'Commercial Roofing Atlanta | Endurance Contracting',
  description: 'Commercial roofing for builders, GCs, and property managers in Metro Atlanta. On-time, fully documented, enterprise-grade systems. TPO, metal, flat roofs. Call 404.408.3317.',
  alternates: { canonical: 'https://www.endurancecontracting.com/commercial' },
};

export default function CommercialPage() {
  return (
    <>
      <section className="sec-b" style={{paddingTop:'160px'}}>
        <div className="mx">
          <div className="tag">Commercial Roofing</div>
          <h1 style={{fontSize:'clamp(2.2rem,5vw,3.8rem)',lineHeight:'1',marginBottom:'20px'}}>Your Building Doesn&apos;t Stop.<br /><span className="g">Neither Do We.</span></h1>
          <p style={{color:'rgba(255,255,255,.5)',fontSize:'1.1rem',lineHeight:'1.7',maxWidth:'620px',marginBottom:'32px'}}>Downtime is money. We deliver commercial roofing on your timeline, with documentation your property manager and insurer will actually respect. Preferred by GCs across Metro Atlanta.</p>
          <div style={{display:'flex',gap:'16px',flexWrap:'wrap'}}>
            <Link href="/#contact" className="btn btn-g" style={{padding:'16px 40px',fontSize:'1rem'}}>Talk to Our Commercial Team →</Link>
            <a href="tel:4044083317" className="btn btn-o" style={{padding:'16px 32px'}}>Call 404.408.3317</a>
          </div>
        </div>
      </section>

      <section className="sec-d">
        <div className="mx">
          <div className="cg">
            {[
              {ic:'⏰',t:'On Time. Every Time.',d:'Scheduling systems eliminate the "where\'s the roofer?" calls that kill your timeline. Automated crew dispatch and daily progress reports to your PM.'},
              {ic:'📊',t:'Real-Time Project Visibility',d:'Your PM gets portal access. Materials, crews, inspections — visible without phone tag. No more chasing subs at 7am.'},
              {ic:'📦',t:'Closeouts That Impress',d:'Invoices, lien waivers, warranties, inspections, as-builts. Complete. Professional. Your lender and inspector will approve on first submission.'},
              {ic:'🏢',t:'All Commercial Roof Types',d:'TPO, EPDM, modified bitumen, metal standing seam, built-up roofing. We install and repair every commercial system with manufacturer-certified crews.'},
              {ic:'📐',t:'New Construction',d:'Spec to completion. We integrate with your build schedule, handle all inspections, and deliver a roof that matches your plans exactly.'},
              {ic:'🤝',t:'Preferred Sub Program',d:'Volume builders: priority scheduling, dedicated crew, streamlined billing. Build the relationship once — benefit on every project.'},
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
          <h2 style={{fontSize:'clamp(1.8rem,4vw,2.8rem)',lineHeight:'1',marginBottom:'16px'}}>Ready to Work With<br /><span className="g">A Sub That Shows Up?</span></h2>
          <p style={{color:'rgba(255,255,255,.45)',fontSize:'1rem',lineHeight:'1.7',maxWidth:'520px',margin:'0 auto 32px'}}>Commercial quotes typically within 48 hours. Complete documentation package delivered with every job.</p>
          <div style={{display:'flex',gap:'16px',justifyContent:'center',flexWrap:'wrap'}}>
            <Link href="/#contact" className="btn btn-g" style={{padding:'16px 44px',fontSize:'1rem'}}>Request Commercial Quote →</Link>
            <a href="tel:4044083317" className="btn btn-o" style={{padding:'16px 32px'}}>404.408.3317</a>
          </div>
        </div>
      </section>
    </>
  );
}
