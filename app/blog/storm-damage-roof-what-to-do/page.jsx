import Link from 'next/link';

export const metadata = {
  title: "Storm Hit Your Roof? What to Do in the First 48 Hours | Endurance Contracting",
  description: "Step-by-step protocol after storm damage. Insurance documentation, what NOT to do, Georgia-specific legal protections. 24hr response: 404-408-3317.",
  metadataBase: new URL('https://www.endurancecontracting.com'),
  alternates: { canonical: 'https://www.endurancecontracting.com/blog/storm-damage-roof-what-to-do/' },
  openGraph: {
    title: "Storm Hit Your Roof? What to Do in the First 48 Hours | Endurance Contracting",
    description: "Step-by-step protocol after storm damage. Insurance documentation, what NOT to do, Georgia-specific legal protections.",
    url: 'https://www.endurancecontracting.com/blog/storm-damage-roof-what-to-do/',
    type: 'article',
  },
};

export default function BlogPost2() {
  return (
    <article className="blog-article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: 'Storm Hit Your Roof? Here\'s What to Do in the First 48 Hours',
            author: { '@type': 'Organization', name: 'Endurance Contracting' },
            publisher: { '@type': 'Organization', name: 'Endurance Contracting', url: 'https://www.endurancecontracting.com' },
            datePublished: '2026-05-21',
            description: 'Step-by-step protocol for homeowners after storm damage to their roof.',
            mainEntityOfPage: 'https://www.endurancecontracting.com/blog/storm-damage-roof-what-to-do/',
          }),
        }}
      />

      <div className="blog-header">
        <span className="blog-date">May 2026</span>
        <h1>Storm Hit Your Roof? Here&apos;s What to Do in the First 48 Hours</h1>
        <p className="blog-intro">The storm passed. You heard something hit the roof. Maybe there&apos;s water dripping. Maybe the shingles are scattered across the yard. Here&apos;s the step-by-step protocol — the same one we follow on every storm response call.</p>
      </div>

      <div className="blog-body">
        <h2>Hour 0–4: Secure and Document</h2>
        <p><strong>Don&apos;t go on the roof.</strong> Wet shingles, loose debris, hidden structural damage — it&apos;s not worth the risk. Everything you need to do right now happens from the ground and inside.</p>
        <p><strong>Take photos and video of everything.</strong> Walk the perimeter of your house. Photograph:</p>
        <ul>
          <li>Shingles on the ground</li>
          <li>Visible damage from the ground (missing sections, lifted edges, exposed underlayment)</li>
          <li>Gutter damage, dents, standing water</li>
          <li>Any fallen tree limbs or debris on or near the roof</li>
          <li>Interior: water stains on ceilings, wet spots in the attic, drips around vents</li>
        </ul>
        <p><strong>Keep the debris.</strong> Don&apos;t clean up the yard yet. That scattered shingle and dented downspout are evidence for your insurance claim. Photograph them in place before you move anything.</p>
        <p><strong>Prevent further damage.</strong> If water is coming in, put buckets under the drip. If a tarp can be safely placed from a ladder, do it — or call us. Georgia insurance policies require you to take &ldquo;reasonable steps&rdquo; to prevent additional damage. Doing nothing can actually hurt your claim.</p>

        <h2>Hour 4–24: Contact Insurance and Your Contractor</h2>
        <p><strong>Call your insurance company.</strong> Report the damage. Get a claim number. Write it down. Ask when the adjuster will come.</p>
        <p><strong>Call a local roofing contractor.</strong> Not the guy who knocked on your door 20 minutes after the storm. A contractor with a Georgia license, a local address, and a reputation they have to protect.</p>
        <p>Why call a contractor before the adjuster visits? Because the contractor&apos;s inspection produces the documentation that drives the adjuster&apos;s estimate. Here&apos;s the difference:</p>
        <p><strong>Without contractor documentation:</strong> The adjuster walks the roof for 15 minutes, writes an estimate based on what they see, and moves to the next house. They&apos;re covering dozens of claims a week. They&apos;re thorough but fast.</p>
        <p><strong>With contractor documentation:</strong> The adjuster has a 12-angle photo report with measurements, a scope of work, and line-item details that map to Xactimate (the software adjusters use). Every damaged area is documented. Nothing gets missed. The estimate reflects the actual damage.</p>
        <p>We&apos;ve seen this turn an $8,000 initial estimate into a $34,000 approved claim. Not because we inflated anything — because we documented what the 15-minute walk missed.</p>

        <h2>Hour 24–48: The Inspection</h2>
        <p>When we inspect a storm-damaged roof, here&apos;s what happens:</p>
        <ol>
          <li><strong>Ground assessment</strong> — We walk the perimeter, check gutters, downspouts, siding, and windows. Hail doesn&apos;t just hit roofs.</li>
          <li><strong>Roof inspection</strong> — 12+ photos: ridge, valleys, fields, penetrations (vents, pipes, skylights), flashing, drip edge. Each photo is timestamped and geo-tagged.</li>
          <li><strong>Attic inspection</strong> — Water intrusion, daylight visible through decking, and compromised underlayment are often invisible from outside.</li>
          <li><strong>Documentation package</strong> — You get everything we find. Photos, measurements, and a written assessment. This package is what drives your insurance claim.</li>
          <li><strong>Recommendation</strong> — Repair or replace? Not every storm warrants a full replacement. If 10 shingles are missing and the rest is solid, we&apos;ll tell you. If the underlayment is compromised across the entire roof, we&apos;ll tell you that too.</li>
        </ol>
        <p>This inspection is free for any homeowner in Metro Atlanta. No obligation. You keep the documentation whether you hire us or not.</p>

        <h2>What NOT to Do</h2>
        <p><strong>Don&apos;t sign a contingency contract with a door-knocker.</strong> These contracts lock you into one contractor before you&apos;ve even filed a claim. If they can&apos;t perform, you&apos;re stuck.</p>
        <p><strong>Don&apos;t let anyone &ldquo;cover your deductible.&rdquo;</strong> It&apos;s illegal in Georgia. If a contractor offers to waive your deductible, they&apos;re either going to cut corners to make up the cost, or they&apos;re committing insurance fraud and making you an accomplice.</p>
        <p><strong>Don&apos;t wait too long.</strong> Most Georgia insurance policies have a filing deadline — typically 1 year from the date of damage, but some are shorter. The sooner you file, the easier the process.</p>
        <p><strong>Don&apos;t accept the first estimate without review.</strong> If the adjuster&apos;s number seems low, you can supplement the claim with additional documentation. This is normal, legal, and how the process is designed to work.</p>

        <h2>Georgia-Specific: What You Need to Know</h2>
        <p><strong>HB 423 (Georgia Roofing Fraud Prevention Act):</strong> Contractors cannot offer to pay or rebate any part of your deductible. They cannot make misrepresentations about insurance coverage. Violators face criminal penalties.</p>
        <p><strong>Georgia Attorney General warnings:</strong> The AG&apos;s office actively tracks roofing scams after major storms. If a contractor asks you to sign before the adjuster visits, report them.</p>
        <p><strong>Your rights:</strong> You choose your contractor. Your insurance company cannot force you to use their &ldquo;preferred vendor.&rdquo; You have the right to a second opinion on any denied or underpaid claim.</p>

        <p>Also read: <Link href="/blog/roof-replacement-cost-georgia">Roof Replacement Cost in Georgia: The 2026 Guide →</Link></p>
      </div>

      <div className="blog-cta">
        <h2>24-Hour Storm Response</h2>
        <p>Lawrenceville, Gainesville, Alpharetta, Winder, and all of Metro Atlanta. We&apos;ll be there within 24 hours.</p>
        <div className="blog-cta-buttons">
          <a href="tel:4044083317" className="btn btn-g">🚨 Emergency: 404.408.3317</a>
          <Link href="/#upload" className="btn btn-o">Upload Storm Photos</Link>
        </div>
      </div>
    </article>
  );
}
