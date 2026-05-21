'use client';
import { useState } from 'react';

const FAQS = [
  ['How long does a typical roof take?', 'Most residential: 1-3 days. We provide exact timelines during your estimate and keep you updated with automated daily reports.'],
  ['Do you handle insurance claims?', "We provide insurance-grade documentation. Timestamped, photo-documented reports have helped turn denied claims into five-figure approvals. We also connect you with public adjusters."],
  ['Where in Georgia do you work?', 'All of Metro Atlanta and beyond: Alpharetta, Roswell, Smyrna, Cumming, Buford, Gainesville, Winder, Athens, Lawrenceville, Monroe, Lilburn, Snellville, Stone Mountain, Decatur, Covington, Stockbridge, Newnan, Union City, College Park, East Point, Douglasville, Powder Springs.'],
  ['What materials do you use?', 'Top manufacturers with honest pros/cons. Estimates list exact SKUs. We install what makes sense for your roof, not what pads our margin.'],
  ['Do you offer warranties?', 'Craftsmanship warranty in writing + manufacturer warranties. Everything archived permanently in the cloud. One call = complete project history.'],
  ['How does the estimate process work?', 'Use our built-in estimator for a quick ballpark, or schedule a free documented inspection for a detailed line-item quote with exact measurements, materials, labor, permits, and disposal.'],
  ['Do you do gutters?', 'Yes — seamless gutter installation, gutter guards, repairs, and downspout routing. Same documentation standards as our roofing work.'],
  ['Do you do drywall, painting, and general repairs?', 'Yes. Buddy is a licensed general contractor. We handle drywall repair, interior and exterior painting, storm damage restoration, and other home repairs. One contractor for everything.'],
  ['Are there programs to help pay for my roof?', 'Yes — several Georgia programs offer $10K-$50K in assistance. USDA Section 504, Gwinnett County Housing Rehab, FHA 203(k) loans, and more. Ask Lia or call us for details.'],
  ['What makes you different from other roofers?', 'Enterprise-grade project management, 12+ angle forensic documentation, insurance-grade reports, lifetime digital archive, and a team led by an endurance athlete who finishes what he starts. 100% referral-driven.'],
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section className="sec-d" id="faq">
      <div className="mx">
        <div className="rv">
          <div className="tag">FAQ</div>
          <h2 style={{fontSize:'clamp(2rem,4.5vw,3.2rem)',lineHeight:'1'}}>Straight Answers.<br /><span className="g">No Hype.</span></h2>
        </div>
        <div className="fql">
          {FAQS.map(([q, a], i) => (
            <div key={i} className={`fqi${openIdx === i ? ' op' : ''}`}>
              <button className="fqq" onClick={() => setOpenIdx(openIdx === i ? null : i)}>
                {q}<span className="fic">+</span>
              </button>
              <div className="fqa">
                <div className="fqa-i">{a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
