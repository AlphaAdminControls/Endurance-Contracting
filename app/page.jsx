import Link from 'next/link';
import HeroChannels from './components/HeroChannels';
import Estimator from './components/Estimator';
import Gallery from './components/Gallery';
import DamageUpload from './components/DamageUpload';
import FAQ from './components/FAQ';
import LiaChatbot from './components/LiaChatbot';
import ClientAnimations from './components/ClientAnimations';
import VideoCard from './components/VideoCard';

export const metadata = {
  title: 'Endurance Contracting | Elite Roofing — Metro Atlanta',
  description: 'BBB A+ Rated roofing contractor serving Metro Atlanta. Storm damage, residential, commercial, gutters. 12-angle forensic inspections, insurance-grade documentation. Call 404.408.3317.',
  alternates: { canonical: 'https://www.endurancecontracting.com/' },
};

export default function HomePage() {
  return (
    <>
      <ClientAnimations />

      {/* HERO */}
      <HeroChannels />

      {/* TRUST BAR */}
      <div style={{background:'var(--b)',borderTop:'1px solid rgba(184,151,90,.1)',borderBottom:'1px solid rgba(184,151,90,.1)',padding:'14px 0',overflow:'hidden'}}>
        <div style={{display:'flex',gap:'48px',justifyContent:'center',flexWrap:'wrap',maxWidth:'1240px',margin:'0 auto',padding:'0 28px'}}>
          {['BBB A+ Rated','Metro Atlanta & Beyond','100% Referral Driven','24/7 Storm Response','Enterprise-Grade Systems','Endurance Athlete-Led'].map(t => (
            <span key={t} style={{color:'rgba(255,255,255,.5)',fontSize:'.78rem',fontWeight:'700',letterSpacing:'.1em',textTransform:'uppercase',display:'flex',alignItems:'center',gap:'8px'}}><span style={{color:'var(--g)'}}>✓</span> {t}</span>
          ))}
        </div>
      </div>

      {/* WHY */}
      <section className="sec-d" id="why">
        <div className="mx">
          <div className="rv" style={{textAlign:'center',maxWidth:'760px',margin:'0 auto 60px'}}>
            <div className="tag" style={{justifyContent:'center'}}>Why Team Endurance</div>
            <h2 style={{fontSize:'clamp(2.2rem,5vw,3.5rem)',lineHeight:'1'}}>Talent Wins Games.<br /><span className="g">Teamwork Wins Championships.</span></h2>
            <p style={{color:'rgba(255,255,255,.45)',fontSize:'1rem',lineHeight:'1.7',marginTop:'16px'}}>The good and the great are separated by one thing: willingness to sacrifice. Every card, every call, every nail — executed with the same relentless focus that carries our team through 100-mile mountain races.</p>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'20px'}} className="why-grid rv">
            {[
              {img:'/images/website/communication-that-doesn\'t-fade.png',alt:'Communication',label:'Communication',title:"Communication That Doesn't Fade",desc:"Real-time updates. Not callbacks you chase three times. You always know what's happening on your project.",quote:'"The road to success is always under construction." — Arnold Palmer'},
              {img:'/images/website/documented-to-the-detail-(2).png',alt:'Documentation',label:'Documentation',title:'Documented to the Detail',desc:'12+ angle documentation. Timestamped, geo-tagged, insurance-grade. Nothing left to memory or a napkin.',quote:'"It\'s the will to prepare to win that matters." — Bear Bryant'},
              {img:'/images/website/we-show-up.png',alt:'We Show Up',label:'Reliability',title:'We Show Up. Period.',desc:'Scheduling systems eliminate excuses. Right crew, right materials, right time. Every single time.',quote:'"Discipline is the bridge between goals and accomplishment." — Jim Rohn'},
              {img:'/images/website/commercial-hero-section.jpg',alt:'Enterprise Systems',label:'Systems',title:'Enterprise Systems. Personal Touch.',desc:'Your $25K residential roof gets the same rigor as a $2M commercial build. Sticky notes don\'t live here.',quote:'"Excellence is the gradual result of always striving to do better." — Pat Riley'},
              {img:'/images/website/we-speak-insurance-(1).png',alt:'Insurance',label:'Insurance',title:'We Speak Insurance.',desc:'Adjusters don\'t respect napkin math. We generate the reports they require. $8K denials → $34K approvals.',quote:'"Pressure is a privilege." — Billie Jean King'},
              {img:'/images/website/endurance-lifetime-project-archive.png',alt:'Lifetime Archive',label:'Archive',title:'Lifetime Project Archive',desc:'Every photo, receipt, warranty, spec — stored permanently. Five years from now, one call pulls up everything.',quote:'"How you respond in the second half determines what you become." — Lou Holtz'},
            ].map((c, i) => (
              <div key={i} className="why-card rv" style={{borderRadius:'20px',overflow:'hidden',background:'var(--d)',border:'1px solid rgba(255,255,255,.05)',display:'flex',flexDirection:'column'}}>
                <div style={{position:'relative',aspectRatio:'16/9',overflow:'hidden'}}>
                  <img src={c.img} alt={c.alt} loading="lazy" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'center top',transition:'transform .6s'}} />
                  <div style={{position:'absolute',inset:'0',background:'linear-gradient(to top,rgba(0,0,0,.7),transparent)'}} />
                  <div style={{position:'absolute',bottom:'14px',left:'16px',fontFamily:"'Oswald',sans-serif",fontSize:'.65rem',letterSpacing:'.12em',textTransform:'uppercase',color:'var(--g)'}}>{c.label}</div>
                </div>
                <div style={{padding:'22px',flex:'1',display:'flex',flexDirection:'column',gap:'10px'}}>
                  <h3 style={{fontSize:'1.05rem',fontWeight:'700',lineHeight:'1.3'}}>{c.title}</h3>
                  <p style={{color:'rgba(255,255,255,.5)',fontSize:'.88rem',lineHeight:'1.6',flex:'1'}}>{c.desc}</p>
                  <div style={{borderLeft:'2px solid rgba(184,151,90,.3)',paddingLeft:'12px',marginTop:'8px'}}>
                    <p style={{color:'rgba(255,255,255,.3)',fontSize:'.75rem',fontStyle:'italic',lineHeight:'1.5'}}>{c.quote}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{textAlign:'center',marginTop:'60px',paddingTop:'48px',borderTop:'1px solid rgba(255,255,255,.05)'}} className="rv">
            <p style={{color:'rgba(255,255,255,.35)',fontSize:'.85rem',textTransform:'uppercase',letterSpacing:'.1em',marginBottom:'20px'}}>Ready to see the process in action?</p>
            <a href="#estimator" className="btn btn-g" style={{padding:'16px 44px',fontSize:'1rem'}}>Book My Free Inspection →</a>
          </div>
        </div>
      </section>

      {/* ESTIMATOR */}
      <Estimator />

      {/* COMPARE / STORM SCAMS */}
      <section className="sec-d" id="compare" style={{position:'relative',overflow:'hidden'}}>
        <div className="mx" style={{position:'relative',zIndex:'1'}}>
          <div style={{textAlign:'center'}} className="rv">
            <div className="tag" style={{justifyContent:'center',color:'#e05252',borderColor:'rgba(224,82,82,.2)',background:'rgba(224,82,82,.06)'}}>⚠ Storm Scam Season Is Here · Georgia Attorney General Warning</div>
            <h2 style={{fontSize:'clamp(1.9rem,4.5vw,3rem)',lineHeight:'1.1',marginTop:'14px'}}>Do You Really Want to Trust<br />Your Home to a Stranger?<br /><span className="g">10 Traps Storm Chasers Set — And How We&apos;re Different.</span></h2>
            <p style={{color:'rgba(255,255,255,.45)',maxWidth:'640px',margin:'16px auto 0',fontSize:'.93rem',lineHeight:'1.7'}}>Fly-by-night contractors flood Georgia every storm season. They take deposits, disappear, and leave homeowners with voided warranties and denied claims. Here&apos;s what separates them from a Top 1% roofer — backed by Georgia law.</p>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:'16px',marginTop:'48px'}} className="traps-grid rv">
            {[
              {n:'01',t:'The Deductible Trap',bad:'Storm chasers offer to "waive" your deductible — this is insurance fraud under Georgia HB 423.',good:'We protect you from unknowingly committing a crime.'},
              {n:'02',t:'Ghost Contractors',bad:"They're from out-of-state, here only for storm money, and gone before the first leak.",good:'Established since 2019. We live here. We answer our phones.'},
              {n:'03',t:'The Deposit Disappear',bad:'Require 50%+ upfront, then vanish — especially common after major storm events.',good:'Fair payment terms. You pay when work is complete and inspected.'},
              {n:'04',t:'Unlicensed & Uninsured',bad:"No license, no insurance, no Georgia contractor registration — you're liable for accidents.",good:'Fully licensed and insured in Georgia. Verifiable. On file.'},
              {n:'05',t:'The $500 "Inspection"',bad:'Fake "free" inspections that suddenly reveal $15K+ in problems — all needing immediate repair.',good:'Honest, documented inspections. We show you exactly what we find.'},
              {n:'06',t:'Fake 5-Star Reviews',bad:'Hundreds of identical, generic reviews posted in a single month from unfamiliar accounts.',good:'100% referral-driven. Real customers. Real names. Call them.'},
              {n:'07',t:'Bait-and-Switch Materials',bad:'Quote uses premium materials; invoice uses budget substitutes at the same price.',good:'SKU-level estimates. Every material listed by brand and model.'},
              {n:'08',t:'No Permit. No Inspection.',bad:'Skip permits to avoid inspection and move faster — leaving code violations in your attic.',good:'All required permits pulled. All inspections passed. Documented.'},
              {n:'09',t:'Spec Sheet Shortcuts',bad:'Cuts corners on underlayment, reuses old flashing, ignores manufacturer specs.',good:'Every component installed to manufacturer specs and Georgia building code. Period.'},
              {n:'10',t:'High-Pressure "Free Roof" Tactics',bad:'Aggressive door-knocking, fake urgency, binding contracts on the doorstep.',good:'We let our reputation do the talking. Evidence, answers, and space to decide.'},
            ].map((item) => (
              <div key={item.n} style={{background:'rgba(0,0,0,.4)',border:'1px solid rgba(255,255,255,.08)',borderRadius:'16px',padding:'22px',display:'flex',gap:'16px',alignItems:'flex-start'}}>
                <div style={{flexShrink:'0',width:'40px',height:'40px',borderRadius:'50%',background:'rgba(224,82,82,.1)',border:'1px solid rgba(224,82,82,.2)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Oswald',sans-serif",fontWeight:'700',color:'#e05252',fontSize:'.9rem'}}>{item.n}</div>
                <div>
                  <h4 style={{fontSize:'.95rem',fontWeight:'700',marginBottom:'6px',color:'white'}}>{item.t}</h4>
                  <p style={{color:'rgba(255,255,255,.35)',fontSize:'.78rem',lineHeight:'1.5',marginBottom:'8px'}}>{item.bad}</p>
                  <p style={{color:'var(--g)',fontSize:'.78rem',fontWeight:'600'}}>✓ {item.good}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{background:'rgba(184,151,90,.06)',border:'1px solid rgba(184,151,90,.2)',borderRadius:'20px',padding:'32px',marginTop:'40px',textAlign:'center'}} className="rv">
            <div style={{fontFamily:"'Oswald',sans-serif",fontSize:'.7rem',letterSpacing:'.14em',textTransform:'uppercase',color:'var(--g)',marginBottom:'12px'}}>Free Download — Protect Yourself This Storm Season</div>
            <h3 style={{fontSize:'clamp(1.4rem,3vw,2rem)',lineHeight:'1.2',marginBottom:'12px'}}>The Endurance Storm Survival Kit</h3>
            <p style={{color:'rgba(255,255,255,.45)',fontSize:'.9rem',lineHeight:'1.7',maxWidth:'540px',margin:'0 auto 24px'}}>The $50K Mistake Checklist · Storm Scam Detector · 48-Hour Pre-Storm Plan · Insurance Claim Secrets · 15 Questions to Ask Any Contractor. All free. No spam.</p>
            <div style={{display:'flex',gap:'14px',justifyContent:'center',flexWrap:'wrap'}}>
              <a href="#playbook" className="btn btn-g" style={{padding:'16px 40px',fontSize:'1rem'}}>Download the Free Storm Kit →</a>
              <a href="tel:4044083317" className="btn btn-o" style={{padding:'16px 32px'}}>🚨 Call Buddy: 404.408.3317</a>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="sec-b" id="process">
        <div className="mx">
          <div style={{textAlign:'center'}} className="rv">
            <div className="tag" style={{justifyContent:'center'}}>The Endurance Method</div>
            <h2 style={{fontSize:'clamp(2rem,4.5vw,3.2rem)',lineHeight:'1'}}>Your Project.<br /><span className="g">Mile by Mile.</span></h2>
          </div>
          <div className="pline">
            {[
              {n:'01',title:'Forensic Inspection',desc:'Decking, ventilation, flashing, hidden damage. 12+ angle photo documentation. Timestamped and geo-tagged. You see exactly what we see.',img:'/images/website/forensic-inspection-website.png',alt:'Forensic Inspection'},
              {n:'02',title:'Transparent Estimate',desc:'Measured by satellite. Materials by SKU. Labor by task. Permits, disposal, everything itemized. You know where every dollar goes.',img:'/images/website/transparent-estimate.png',alt:'Transparent Estimate'},
              {n:'03',title:'Build Day',desc:'Crew arrives on schedule. Automated daily updates to your phone. Hidden damage? You get photos and options before we continue.',img:'/images/website/build-day.png',alt:'Build Day'},
              {n:'04',title:'Lifetime Archive',desc:'Complete digital package: every photo, receipt, warranty, spec. Annual courtesy inspections. Your roof has a team for life.',img:'/images/website/lifetime-archive.png',alt:'Lifetime Archive'},
            ].map((step) => (
              <div key={step.n} className="pstep rv" data-step={step.n}>
                <div className="pcontent"><h3>{step.title}</h3><p>{step.desc}</p></div>
                <div className="pvisual"><img src={step.img} alt={step.alt} loading="lazy" style={{width:'100%',height:'100%',objectFit:'contain',background:'#111'}} /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <Gallery />

      {/* VIDEO */}
      <section className="sec-b" id="videos">
        <div className="mx">
          <div style={{textAlign:'center'}} className="rv">
            <div className="tag" style={{justifyContent:'center'}}>See Endurance in Action</div>
            <h2 style={{fontSize:'clamp(2rem,4.5vw,3.2rem)',lineHeight:'1'}}>Watch the Team <span className="g">at Work.</span></h2>
          </div>
          <div className="vid-grid">
            <VideoCard src="/videos/WhatsApp%20Video%202026-02-19%20at%202.52.16%20PM.mp4" label="Drone Flyover — Lakeside Property" id="v1" />
            <VideoCard src="/videos/WhatsApp%20Video%202026-02-19%20at%202.52.41%20PM.mp4" label="Drone Flyover — Shingle Detail" id="v2" />
          </div>
          <p style={{textAlign:'center',marginTop:'16px',color:'rgba(255,255,255,.2)',fontSize:'.78rem'}}>Drone footage of completed Endurance roofing projects</p>
        </div>
      </section>

      {/* SOCIAL FEED */}
      <section className="sec-d" id="social">
        <div className="mx">
          <div style={{textAlign:'center'}} className="rv">
            <div className="tag" style={{justifyContent:'center'}}>Live from the Field</div>
            <h2 style={{fontSize:'clamp(2rem,4.5vw,3.2rem)',lineHeight:'1'}}>Follow the Build.<br /><span className="g">Real Time.</span></h2>
            <p style={{color:'rgba(255,255,255,.35)',fontSize:'.95rem',marginTop:'12px',maxWidth:'520px',marginLeft:'auto',marginRight:'auto'}}>Buddy posts daily from active job sites. See the work as it happens — straight from the roof to your screen.</p>
          </div>
          <div style={{display:'flex',gap:'16px',justifyContent:'center',margin:'28px 0 20px',flexWrap:'wrap'}}>
            <a href="https://www.facebook.com/people/Endurance-Contracting/61580465472208/" target="_blank" rel="noopener" className="btn btn-o" style={{padding:'10px 24px',fontSize:'.85rem'}}>📘 Follow on Facebook</a>
            <a href="#" className="btn btn-o" style={{padding:'10px 24px',fontSize:'.85rem'}}>📸 Follow on Instagram</a>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:'14px'}} id="socialGrid">
            {[
              {time:'Just now · Facebook',text:'"Another roof complete in Lawrenceville. The homeowner said they\'ve never seen documentation like this. That\'s the Endurance difference."',likes:24,comments:8},
              {time:'2h ago · Instagram',text:'"Storm season prep in Alpharetta today. Full forensic inspection — 12 angles, every flashing point documented. This is what separates us."',likes:31,comments:5},
              {time:'Yesterday · Facebook',text:'"Early morning ride before heading to the job site. Same discipline, different arena. Mile 47 — still pushing."',likes:52,comments:12,icon:'🚴'},
            ].map((post, i) => (
              <div key={i} className="gl" style={{padding:'20px',borderRadius:'16px',transition:'var(--e)'}}>
                <div style={{display:'flex',alignItems:'center',gap:'10px',marginBottom:'12px'}}>
                  <div style={{width:'36px',height:'36px',borderRadius:'50%',background:'var(--g)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'.75rem',fontWeight:'800',color:'var(--b)'}}>EC</div>
                  <div><div style={{fontSize:'.85rem',fontWeight:'600'}}>Endurance Contracting</div><div style={{fontSize:'.7rem',color:'rgba(255,255,255,.3)'}}>{post.time}</div></div>
                </div>
                <div style={{aspectRatio:'4/3',borderRadius:'10px',background:'rgba(255,255,255,.03)',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:'12px'}}><span style={{fontSize:'1.5rem',opacity:'.2'}}>{post.icon || '📷'}</span></div>
                <p style={{fontSize:'.85rem',color:'rgba(255,255,255,.5)',lineHeight:'1.55'}}>{post.text}</p>
                <div style={{display:'flex',gap:'16px',marginTop:'12px',paddingTop:'10px',borderTop:'1px solid rgba(255,255,255,.04)',fontSize:'.75rem',color:'rgba(255,255,255,.3)'}}><span>❤️ {post.likes}</span><span>💬 {post.comments}</span><span>↗️ Share</span></div>
              </div>
            ))}
          </div>
          <div style={{textAlign:'center',marginTop:'28px'}}>
            <a href="https://www.facebook.com/people/Endurance-Contracting/61580465472208/" target="_blank" rel="noopener" className="btn btn-o">See All Posts on Facebook →</a>
          </div>
        </div>
      </section>

      {/* DAMAGE UPLOAD */}
      <DamageUpload />

      {/* STORM PROTOCOL */}
      <section className="sec-b" id="storm">
        <div className="mx">
          <div className="rv">
            <div className="tag">Storm Protocol</div>
            <h2 style={{fontSize:'clamp(2rem,4.5vw,3.2rem)',lineHeight:'1'}}>When the Storm Hits,<br /><span className="g">Don&apos;t Panic. Prepare.</span></h2>
          </div>
          <div className="storm-box gl rv">
            <h3 style={{fontFamily:"'Oswald',sans-serif",fontSize:'1.3rem',color:'var(--g)',marginBottom:'16px',textTransform:'uppercase',letterSpacing:'.04em'}}>⚡ The Endurance Storm Protocol</h3>
            {[
              {n:'01',text:<><strong>Don&apos;t touch debris.</strong> Moving it before documentation gives insurance ammunition to deny your claim.</>},
              {n:'02',text:<><strong>Call Endurance first.</strong> We photograph everything with timestamped, geo-tagged evidence BEFORE cleanup.</>},
              {n:'03',text:<><strong>We speak insurance.</strong> Estimates in the exact format adjusters require — most contractors don&apos;t know this.</>},
              {n:'04',text:<><strong>Public adjuster connection.</strong> Denied? We connect you with adjusters who fight FOR you.</>},
              {n:'05',text:<><strong>Documentation wins.</strong> $8K denials turned into $34K+ approvals. Same damage — better documentation.</>},
            ].map(item => (
              <div key={item.n} className="storm-item"><span style={{color:'var(--g)',flexShrink:'0',fontWeight:'700'}}>{item.n}</span><span>{item.text}</span></div>
            ))}
            <div style={{marginTop:'24px',display:'flex',gap:'14px',flexWrap:'wrap'}}>
              <a href="tel:4044083317" className="btn btn-g">🚨 Emergency: 404.408.3317</a>
              <a href="#upload" className="btn btn-o">📸 Upload Damage Photos</a>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="sec-d" id="education">
        <div className="mx">
          <div style={{textAlign:'center'}} className="rv">
            <div className="tag" style={{justifyContent:'center'}}>Education Library</div>
            <h2 style={{fontSize:'clamp(2rem,4.5vw,3.2rem)',lineHeight:'1'}}>Knowledge Is<br /><span className="g">Your Best Protection.</span></h2>
          </div>
          <div className="eg" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(330px,1fr))',gap:'18px',marginTop:'44px'}}>
            {[
              {tag:'Maintenance',title:'$1,500 in Prevention = 5+ Extra Years',desc:'Annual inspections prevent major failures. The homeowner checklist.'},
              {tag:'Estimates',title:'Read a Roofer\'s Quote Line by Line',desc:'Spot red flags. Know where every dollar goes.'},
              {tag:'Damage',title:'Spot Hidden Damage Before It Grows',desc:'Water stains, granule loss, daylight through boards.'},
              {tag:'Technical',title:'Attic Ventilation & Shingle Lifespan',desc:'Poor ventilation voids warranties. The technical breakdown.'},
              {tag:'Insurance',title:'After Storm Damage — Step by Step',desc:'Protect your claim. Avoid costly mistakes.'},
              {tag:'Warranties',title:'Roofing Warranties Decoded',desc:'Manufacturer vs. craftsmanship. What voids them.'},
            ].map((card, i) => (
              <div key={i} className="flip-card rv">
                <div className="flip-inner">
                  <div className="flip-front gl">
                    <span className="etag" style={{display:'inline-block',padding:'5px 14px',borderRadius:'60px',background:'rgba(184,151,90,.08)',color:'var(--g)',fontSize:'.68rem',fontWeight:'800',textTransform:'uppercase',letterSpacing:'.12em',marginBottom:'14px'}}>{card.tag}</span>
                    <h3 style={{fontFamily:"'Oswald',sans-serif",fontSize:'1rem',fontWeight:'600',marginBottom:'8px',textTransform:'uppercase',letterSpacing:'.03em'}}>{card.title}</h3>
                    <p style={{color:'rgba(255,255,255,.45)',fontSize:'.85rem',lineHeight:'1.6'}}>{card.desc}</p>
                    <span style={{display:'inline-flex',alignItems:'center',gap:'6px',color:'var(--g)',fontWeight:'700',fontSize:'.8rem',marginTop:'14px'}}>Hover to preview →</span>
                  </div>
                  <div className="flip-back">
                    <div className="pdf-icon">📄</div>
                    <h3 style={{fontFamily:"'Oswald',sans-serif",fontSize:'1.1rem',color:'var(--g)',textTransform:'uppercase'}}>{card.tag} Guide</h3>
                    <p>Download in the free Endurance Roofing Playbook below.</p>
                    <a href="#brochure" className="btn btn-g" style={{padding:'10px 20px',fontSize:'.8rem'}}>Download in Playbook</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="blog-links rv" style={{maxWidth:'620px',margin:'0 auto'}}>
            <h3>In-Depth Homeowner Guides</h3>
            <Link href="/blog/roof-replacement-cost-georgia">Roof Replacement Cost in Georgia: The 2026 Guide Nobody Else Will Give You →</Link>
            <Link href="/blog/storm-damage-roof-what-to-do">Storm Hit Your Roof? What to Do in the First 48 Hours →</Link>
          </div>
        </div>
      </section>

      {/* GOV PROGRAMS */}
      <section className="sec-b" id="programs">
        <div className="mx">
          <div className="rv">
            <div className="tag">Financial Assistance</div>
            <h2 style={{fontSize:'clamp(2rem,4.5vw,3.2rem)',lineHeight:'1'}}>Georgia Homeowner<br /><span className="g">Assistance Programs</span></h2>
          </div>
          <div className="govg">
            {[
              {title:'USDA Section 504',amt:'Up to $50K',desc:'Loans for very-low-income rural homeowners. Grants for elderly 62+.'},
              {title:'Gwinnett County Rehab',amt:'Up to $20K',desc:'0% interest deferred loan for income-qualified homeowners.'},
              {title:'Fulton County HRP',amt:'Varies',desc:'Roof, HVAC, electrical for eligible Atlanta/Fulton homeowners.'},
              {title:'FHA 203(k)',amt:'Up to $35K',desc:'Finance repairs into your mortgage through FHA lenders.'},
              {title:'FEMA Disaster Aid',amt:'Emergency',desc:'Declared disaster zones unlock housing assistance + SBA loans.'},
              {title:'GA HB 511',amt:'Tax Benefit',desc:'Tax deductions for catastrophe savings accounts.'},
            ].map((p, i) => (
              <div key={i} className="govc gl rv">
                <h4>{p.title}</h4>
                <div className="amt">{p.amt}</div>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BROCHURE / PLAYBOOK */}
      <section className="sec-d" id="brochure">
        <div className="mx">
          <div className="brs rv" id="playbook">
            <div className="bri">
              <div>
                <div className="urg-banner"><span style={{color:'var(--g)',fontWeight:'800',fontSize:'.82rem',textTransform:'uppercase',letterSpacing:'.06em'}}>⚡ Storm Season Starts March — Be Prepared</span></div>
                <div className="tag">Free Download</div>
                <h2 style={{fontFamily:"'Oswald',sans-serif",fontSize:'clamp(1.8rem,4vw,2.8rem)',textTransform:'uppercase',lineHeight:'1',marginBottom:'14px'}}>The Endurance<br /><span className="g">Roofing Playbook</span></h2>
                <p style={{color:'rgba(255,255,255,.45)',fontSize:'.92rem',lineHeight:'1.65'}}>The only guide you&apos;ll need before touching your roof. Storm prep, contractor red flags, insurance documentation secrets, and Georgia assistance programs — all in one playbook. Homeowners who read this save an average of <strong style={{color:'var(--g)'}}>$4,000+</strong> on claims.</p>
                <div style={{marginTop:'18px',display:'flex',flexDirection:'column',gap:'8px'}}>
                  {['Storm response protocol','Contractor checklist','Insurance documentation tips','Government assistance directory'].map(item => (
                    <div key={item} style={{color:'rgba(255,255,255,.45)',fontSize:'.85rem'}}>✓ {item}</div>
                  ))}
                </div>
              </div>
              <div>
                <form className="bf" action="https://api.web3forms.com/submit" method="POST">
                  <input type="hidden" name="access_key" value="e0ea5e29-3caa-451a-b513-f6afa9ed68f9" />
                  <input type="hidden" name="subject" value="Playbook Download — Endurance Contracting" />
                  <input type="hidden" name="from_name" value="Endurance Contracting Playbook" />
                  <input type="hidden" name="redirect" value="https://www.endurancecontracting.com/?submitted=playbook#brochure" />
                  <div><label className="fl">First Name</label><input type="text" name="first_name" className="fi" placeholder="John" /></div>
                  <div><label className="fl">Last Name</label><input type="text" name="last_name" className="fi" placeholder="Doe" /></div>
                  <div><label className="fl">Email</label><input type="email" name="email" className="fi" placeholder="john@email.com" /></div>
                  <div><label className="fl">Phone</label><input type="tel" name="phone" className="fi" placeholder="(404) 555-1234" /></div>
                  <div className="fw">
                    <label className="fl">Biggest Concern</label>
                    <select name="concern" className="fi">
                      <option value="">Select your concern</option>
                      <option value="storm">Storm Damage / Insurance</option>
                      <option value="replace">Roof Replacement</option>
                      <option value="inspect">Inspection / Unknown Issues</option>
                      <option value="commercial">Commercial Project</option>
                      <option value="gutters">Gutters</option>
                      <option value="cost">Cost / Financing</option>
                    </select>
                  </div>
                  <div className="fw"><button type="submit" className="btn btn-g" style={{width:'100%',justifyContent:'center'}}>Send Me the Playbook →</button></div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="sec-b" id="team">
        <div className="mx">
          <div style={{textAlign:'center'}} className="rv">
            <div className="tag" style={{justifyContent:'center'}}>Team Endurance</div>
            <h2 style={{fontSize:'clamp(2rem,4.5vw,3.2rem)',lineHeight:'1'}}>We Play for the Logo<br /><span className="g">on the Front.</span></h2>
            <p style={{color:'rgba(255,255,255,.35)',fontSize:'1rem',marginTop:'10px',fontStyle:'italic'}}>&ldquo;Not the name on the back.&rdquo;</p>
          </div>
          <div className="tg">
            <div className="tc gl rv">
              <div className="tci"><img src="/images/buddy-the-racer/570120547_10236085138605397_8686225910623604905_n.jpg" alt="Buddy Mixon" loading="lazy" /></div>
              <div className="tcf"><h3>Buddy Mixon</h3><div className="role">Owner · Lead Estimator · Endurance Athlete</div><p>&ldquo;At mile 80, everyone has dropped out. That&apos;s where we live.&rdquo; The same grit that finishes 100-mile mountain bike races finishes your roof — on time, on budget, and documented.</p></div>
            </div>
            <div className="tc gl rv">
              <div className="tci"><img src="/images/team/Team%20on%20the%20roof.jpg" alt="Endurance Crew" loading="lazy" /></div>
              <div className="tcf"><h3>The Crew</h3><div className="role">Installers · PMs · Inspectors</div><p>Endurance isn&apos;t one person. It&apos;s installers who take pride in straight lines, PMs who track every detail, and inspectors who catch what others miss. Team sport.</p></div>
            </div>
            <div className="tc gl rv">
              <div className="tci" style={{background:'linear-gradient(135deg,rgba(184,151,90,.1),rgba(184,151,90,.03))'}}><div style={{fontSize:'2.5rem',marginBottom:'4px'}}>🤖</div><div style={{fontSize:'.7rem',color:'var(--g)',fontWeight:'700',letterSpacing:'.08em',textTransform:'uppercase'}}>AI-Powered</div></div>
              <div className="tcf"><h3>Lia</h3><div className="role">AI Roofing Expert · 24/7</div><p>Questions at 2am? Lia&apos;s got answers. Storm damage protocol, insurance guidance, scheduling, estimates, government programs — she handles it so Buddy can focus on building.</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="sec-d" id="areas">
        <div className="mx">
          <div className="rv">
            <div className="tag">Coverage Map</div>
            <h2 style={{fontSize:'clamp(2rem,4.5vw,3.2rem)',lineHeight:'1'}}>Serving All of <span className="g">Metro Atlanta &amp; Beyond.</span></h2>
          </div>
          <div className="map-container rv" style={{marginTop:'24px'}}>
            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d425500!2d-84.15!3d33.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus" width="100%" style={{border:'0',borderRadius:'12px',minHeight:'420px',display:'block'}} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Endurance Contracting Service Area" allowFullScreen />
          </div>
          <div className="area-tags rv" id="areaTags" />
        </div>
      </section>

      {/* COMMERCIAL */}
      <section className="sec-b" id="commercial">
        <div className="mx">
          <div className="rv">
            <div className="tag">For Builders &amp; GCs</div>
            <h2 style={{fontSize:'clamp(2rem,4.5vw,3.2rem)',lineHeight:'1'}}>The Sub That Doesn&apos;t<br /><span className="g">Make You Chase.</span></h2>
          </div>
          <div className="cg" style={{marginTop:'36px'}}>
            {[
              {ic:'⏰',title:'On Time. Every Time.',desc:'Scheduling systems eliminate the "where\'s the roofer?" calls that kill your timeline. Automated crew dispatch and daily progress reports.'},
              {ic:'📊',title:'Real-Time Project Visibility',desc:'Your PM gets portal access. Materials, crews, inspections — visible without phone tag. No more chasing subs.'},
              {ic:'📦',title:'Closeouts That Impress',desc:'Invoices, lien waivers, warranties, inspections, as-builts. Complete. Professional. Your lender will thank you.'},
              {ic:'🔨',title:'General Contracting',desc:'Beyond roofing: drywall repair, interior/exterior painting, storm damage restoration. One contractor, one call, complete solution.'},
              {ic:'📐',title:'New Construction',desc:'Spec to completion. We integrate with your build schedule, handle inspections, and deliver a roof that matches your vision exactly.'},
              {ic:'🤝',title:'Preferred Sub Program',desc:'Volume builders: priority scheduling, dedicated crew, streamlined billing. Build the relationship once — benefit on every project.'},
            ].map((card, i) => (
              <div key={i} className="cd gl rv">
                <div className="ic">{card.ic}</div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ />

      {/* CONTACT */}
      <section className="sec-b" id="contact">
        <div className="mx">
          <div className="rv">
            <div className="tag">Get in Touch</div>
            <h2 style={{fontSize:'clamp(2rem,4.5vw,3.2rem)',lineHeight:'1'}}>Ready?<br /><span className="g">Let&apos;s Go.</span></h2>
          </div>
          <div className="ctg">
            <div>
              <form id="cF" action="https://api.web3forms.com/submit" method="POST">
                <input type="hidden" name="access_key" value="90f2e02e-0877-44e1-9c03-8e3ed9b02ce3" />
                <input type="hidden" name="subject" value="New Lead — Endurance Contracting" />
                <input type="hidden" name="from_name" value="Endurance Contracting Website" />
                <input type="hidden" name="redirect" value="https://www.endurancecontracting.com/?submitted=contact#contact" />
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'14px'}}>
                  <div><label className="fl">First Name</label><input type="text" name="first_name" className="fi" required placeholder="John" /></div>
                  <div><label className="fl">Last Name</label><input type="text" name="last_name" className="fi" required placeholder="Doe" /></div>
                  <div><label className="fl">Phone</label><input type="tel" name="phone" className="fi" required placeholder="(404) 555-1234" /></div>
                  <div><label className="fl">Email</label><input type="email" name="email" className="fi" required placeholder="john@email.com" /></div>
                  <div>
                    <label className="fl">Project Type</label>
                    <select name="project_type" className="fi" required>
                      <option value="">Select</option>
                      <option>Storm Damage</option>
                      <option>Roof Replacement</option>
                      <option>New Construction</option>
                      <option>Commercial</option>
                      <option>Inspection</option>
                      <option>Repair</option>
                      <option>Gutters</option>
                    </select>
                  </div>
                  <div>
                    <label className="fl">Timeline</label>
                    <select name="timeline" className="fi">
                      <option value="">Select</option>
                      <option>Emergency</option>
                      <option>Within 1 Month</option>
                      <option>1-3 Months</option>
                      <option>3-6 Months</option>
                      <option>Exploring</option>
                    </select>
                  </div>
                  <div style={{gridColumn:'1/-1'}}><label className="fl">Address</label><input type="text" name="address" className="fi" placeholder="123 Main St, Lawrenceville, GA" /></div>
                  <div style={{gridColumn:'1/-1'}}><label className="fl">About Your Project</label><textarea name="message" className="fi" rows="4" placeholder="Tell us about your roofing needs..." /></div>
                  <div style={{gridColumn:'1/-1'}}><button type="submit" className="btn btn-g" style={{width:'100%',justifyContent:'center'}}>Submit — We&apos;ll Reach Out Within 24hrs →</button></div>
                </div>
              </form>
            </div>
            <div>
              <div className="cic gl"><span style={{color:'var(--g)',fontSize:'1.1rem',flexShrink:'0'}}>📞</span><div><h4>Call</h4><p><a href="tel:4044083317">404.408.3317</a></p></div></div>
              <div className="cic gl"><span style={{color:'var(--g)',fontSize:'1.1rem',flexShrink:'0'}}>📧</span><div><h4>Email</h4><p><a href="mailto:sales@endurancecontracting.com">sales@endurancecontracting.com</a></p></div></div>
              <div className="cic gl"><span style={{color:'var(--g)',fontSize:'1.1rem',flexShrink:'0'}}>📍</span><div><h4>Service Area</h4><p>All of Metro Atlanta &amp; beyond — 20+ cities served</p></div></div>
              <div className="cic gl"><span style={{color:'var(--g)',fontSize:'1.1rem',flexShrink:'0'}}>🕐</span><div><h4>Hours</h4><p>Mon–Fri: 7AM–7PM · Sat: 8AM–4PM<br /><strong style={{color:'var(--g)'}}>24/7 Storm Response</strong></p></div></div>
            </div>
          </div>
        </div>
      </section>

      <LiaChatbot />
    </>
  );
}

