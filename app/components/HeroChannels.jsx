'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const SLIDES = [
  { channel: 'residential', bg: '/images/website/buddy-residential-hero.jpg', badge: '✓ BBB A+ · Licensed & Insured · Metro Atlanta', title: <>Your Roof Has One Job.<br /><span className="g">We Make Sure It Does It.</span></>, sub: "Most homeowners don't know their roof is failing until water hits the ceiling. We catch what others miss — before it costs you everything.", ctas: [{ href:'/#estimator', cls:'btn-g', label:'Get a Free Inspection' },{ href:'/#contact', cls:'btn-o', label:'Talk to Buddy' }] },
  { channel: 'commercial', bg: '/images/website/commercial-hero-section.jpg', badge: '✓ Commercial · GC Preferred · Enterprise Systems', title: <>Your Building Doesn&apos;t Stop.<br /><span className="g">Neither Do We.</span></>, sub: 'Downtime is money. We deliver commercial roofing on your timeline, with documentation your property manager and insurer will actually respect.', ctas: [{ href:'/#commercial', cls:'btn-g', label:'Talk to Our Commercial Team' },{ href:'/#contact', cls:'btn-o', label:'Get a Quote' }] },
  { channel: 'storm', bg: '/images/website/storm-damaged.jpg', badge: '✓ Insurance-Grade Documentation · Public Adjuster Network', title: <>Have a Quote You Don&apos;t Understand?<br /><span className="g">We&apos;ll Verify Every Line — At No Cost.</span></>, sub: "Insurance adjusters work for the insurance company. We work for you. We've turned $8K denials into $34K approvals. Same damage. Better documentation.", ctas: [{ href:'/#upload', cls:'btn-g', label:'Get a Second Opinion Free' },{ href:'tel:4044083317', cls:'btn-o', label:'🚨 404.408.3317' }] },
  { channel: 'construction', bg: '/images/website/new-roof-construction-hero.jpg', badge: '✓ New Construction · Spec to Completion · Builder Preferred', title: <>Built Once. Built Right.<br /><span className="g">Built to Outlast the Mortgage.</span></>, sub: 'New construction roofing done with the same forensic detail we bring to every job. Spec to completion — no surprises, no callbacks, no excuses.', ctas: [{ href:'/#contact', cls:'btn-g', label:'Start Your Build' },{ href:'/#commercial', cls:'btn-o', label:'See Commercial Work' }] },
  { channel: 'gutters', bg: '/images/website/gutters-hero.jpg', badge: '✓ Seamless Gutters · Guards · Downspout Routing', title: <>The Last Thing Standing Between Your Foundation<br /><span className="g">and a $40,000 Problem.</span></>, sub: "Gutters aren't glamorous. Ignored ones are catastrophic. Seamless installation, clean lines, and systems that actually drain where they're supposed to.", ctas: [{ href:'/#estimator', cls:'btn-g', label:'Get a Gutter Quote' },{ href:'/#gallery', cls:'btn-o', label:'See Gutter Work' }] },
  { channel: 'drywall', bg: '/images/website/drywall-painting-hero.jpg', badge: '✓ Interior Restoration · Drywall · Paint · One Call', title: <>The Roof Is Fixed.<br /><span className="g">Now Let&apos;s Make It Look Like It Never Happened.</span></>, sub: "Storm damage doesn't stop at the shingles. We restore interiors to better-than-before — one contractor, one call, complete solution.", ctas: [{ href:'/#contact', cls:'btn-g', label:'See Interior Restoration' },{ href:'/#estimator', cls:'btn-o', label:'Get an Estimate' }] },
  { channel: 'inspection', bg: '/images/website/buddy-new-construction-hero-section.png', badge: '✓ 12-Angle Forensic Inspection · Timestamped · Geo-Tagged', title: <>Most Roofs Have Problems Their Owners Don&apos;t Know About.<br /><span className="g">Find Yours Before They Find You.</span></>, sub: "Insurance-grade documentation. No pressure, no sales pitch — just the truth about your roof.", ctas: [{ href:'/#estimator', cls:'btn-g', label:'Book My Free Inspection' },{ href:'/#process', cls:'btn-o', label:'See Our Process' }] },
  { channel: 'church', bg: '/images/website/church-hero-section.jpg', badge: '✓ Houses of Worship · Special Pricing · Georgia-Wide', title: <>Your Congregation Trusts You With This Building.<br /><span className="g">Trust Us With the Roof.</span></>, sub: "No pressure, no oversell — just honest assessment and fair pricing for the communities that hold Georgia together. Documented to the stud.", ctas: [{ href:'/#contact', cls:'btn-g', label:'Request a Church Estimate' },{ href:'tel:4044083317', cls:'btn-o', label:'Call Buddy Direct' }] },
];

const TABS = [
  { target: 'residential', label: '🏠 Residential' },
  { target: 'commercial', label: '🏢 Commercial' },
  { target: 'storm', label: '⚡ Storm & Insurance' },
  { target: 'construction', label: '🔨 New Construction' },
  { target: 'gutters', label: '💧 Gutters' },
  { target: 'drywall', label: '🖌️ Drywall & Paint' },
  { target: 'inspection', label: '🔍 Free Inspection' },
  { target: 'church', label: '⛪ Church & Worship' },
];

export default function HeroChannels() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);
  const barRef = useRef(null);
  const DURATION = 5000;

  const goTo = (idx) => {
    setCurrent(idx);
    resetBar();
  };

  const resetBar = () => {
    if (!barRef.current) return;
    barRef.current.style.transition = 'none';
    barRef.current.style.width = '0%';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (!barRef.current) return;
      barRef.current.style.transition = `width ${DURATION}ms linear`;
      barRef.current.style.width = '100%';
    }));
  };

  useEffect(() => {
    resetBar();
    timerRef.current = setInterval(() => {
      if (!paused) setCurrent(c => (c + 1) % SLIDES.length);
    }, DURATION);
    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => { resetBar(); }, [current]);

  return (
    <section className="hero" id="hero">
      <div className="hero-channels" id="heroChannels" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {SLIDES.map((s, i) => (
          <div key={s.channel} className={`hero-slide${i === current ? ' active' : ''}`} style={{backgroundImage:`url('${s.bg}')`}}>
            <div className="hero-overlay" />
            <div className="mx hc">
              <div className="hbadge">{s.badge}</div>
              <h1 className="ht">{s.title}</h1>
              <p className="hsub">{s.sub}</p>
              <div className="ha">
                {s.ctas.map((c, ci) => (
                  c.href.startsWith('tel:')
                    ? <a key={ci} href={c.href} className={`btn ${c.cls}`}>{c.label}</a>
                    : <Link key={ci} href={c.href} className={`btn ${c.cls}`}>{c.label}</Link>
                ))}
              </div>
            </div>
          </div>
        ))}

        <div className="hero-tabs" id="heroTabs">
          {TABS.map((t, i) => (
            <div key={t.target} className={`hero-tab${i === current ? ' active' : ''}`} onClick={() => { goTo(i); clearInterval(timerRef.current); timerRef.current = setInterval(() => { if (!paused) setCurrent(c => (c + 1) % SLIDES.length); }, DURATION); }}>
              {t.label}
            </div>
          ))}
        </div>

        <div className="hero-progress" id="heroProgress">
          <div className="hero-progress-bar" ref={barRef} id="heroProgressBar" />
        </div>
      </div>
    </section>
  );
}
