'use client';
import { useState, useRef, useEffect } from 'react';

const K = {
  g: "Hey! 👋 I'm Lia, Team Endurance's AI roofing expert. I can help with estimates, storm damage, insurance questions, government assistance programs, or connect you with Buddy. What's on your mind?",
  st: "⚡ Storm damage protocol: DON'T touch debris. Call 404.408.3317 for emergency documentation. We photograph everything with timestamped evidence BEFORE cleanup. Our docs have turned $8K denials into $34K+ approvals.",
  ins: "Our system generates the detailed reports adjusters require. Denied? We connect you with public adjusters who fight FOR you. We've turned $8K denials into $34K+ approvals.",
  sc: 'Call Buddy at 404.408.3317, email sales@endurancecontracting.com, or fill out the contact form. We respond within 24 hours.',
  pr: '1) Forensic 12+ angle inspection 2) Line-item estimate with exact materials 3) Build day with automated updates 4) Lifetime digital archive. No guessing.',
  co: 'For builders: we show up on time, provide portal access for real-time visibility, and deliver complete closeout packages. We also do general contracting — drywall, painting, storm restoration.',
  wa: 'Craftsmanship warranty in writing + manufacturer warranties. Stored permanently. Five years from now, one call = your complete history.',
  ma: 'Top manufacturers with honest pros/cons. Estimates list exact SKUs — you see precisely what goes on your roof.',
  ar: 'All of Metro Atlanta and beyond! Alpharetta, Roswell, Smyrna, Cumming, Buford, Gainesville, Winder, Athens, Lawrenceville, Monroe, Lilburn, Snellville, Stone Mountain, Decatur, Covington, Stockbridge, Newnan, Union City, College Park, East Point, Douglasville, Powder Springs.',
  bb: 'BBB A+ rated. Licensed & insured. 100% referral-driven. That trust is earned on every roof.',
  gv: "Georgia has several assistance programs:\n• USDA Section 504: Up to $50K for rural homeowners.\n• Gwinnett County Housing Rehab: Up to $20K, 0% interest deferred loan.\n• Fulton County HRP: Varies for eligible Atlanta/Fulton homeowners.\n• FHA 203(k): Finance up to $35K into your mortgage.\n• FEMA Disaster Aid: For declared disaster zones.\n• GA HB 511: Tax deductions for catastrophe savings accounts.\n\nCall 404.408.3317 to find out what you qualify for!",
  es: 'Use the estimator on this page for an instant ballpark, or schedule a free forensic inspection for a detailed line-item quote.',
  gc: 'Yes — drywall repair, interior/exterior painting, storm damage restoration, and more. One contractor, one call, complete solution.',
};

const INIT_QUICK = [
  { t: '🏠 Get Estimate', a: 'es' },
  { t: '🌪️ Storm Damage', a: 'st' },
  { t: '💰 Assistance Programs', a: 'gov' },
  { t: '📞 Talk to Buddy', a: 'sc' },
];

const ACTION_MAP = {
  es: { u: 'Get estimate', b: K.es },
  st: { u: 'Storm damage', b: K.st },
  rp: { u: 'Roof replacement', b: K.pr },
  sc: { u: 'Talk to team', b: K.sc },
  ins: { u: 'Insurance help', b: K.ins },
  com: { u: 'Commercial project', b: K.co },
  gov: { u: 'Assistance programs', b: K.gv },
};

export default function LiaChatbot() {
  const [open, setOpen] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const msgsRef = useRef(null);

  const scrollToBottom = () => { if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight; };
  useEffect(scrollToBottom, [messages]);

  const addMsg = (type, text, quickReplies) => {
    setMessages(m => [...m, { type, text, quickReplies }]);
  };

  const toggle = () => {
    setOpen(o => {
      if (!o && !initialized) {
        setInitialized(true);
        setTimeout(() => addMsg('b', K.g, INIT_QUICK), 100);
      }
      return !o;
    });
  };

  const handleAction = (a) => {
    const r = ACTION_MAP[a];
    if (r) {
      addMsg('u', r.u, null);
      setTimeout(() => {
        let qr = [{ t: '📞 Talk to Buddy', a: 'sc' }, { t: '🏠 Estimate', a: 'es' }];
        if (a === 'es') qr = [{ t: '📞 Schedule Inspection', a: 'sc' }, { t: '🌪️ Storm Damage', a: 'st' }];
        else if (a === 'st') qr = [{ t: '📞 Call 404.408.3317', a: 'sc' }, { t: 'Insurance', a: 'ins' }];
        else if (a === 'gov') qr = [{ t: '📞 Talk to Buddy', a: 'sc' }, { t: '🏠 Estimate', a: 'es' }];
        addMsg('b', r.b, qr);
      }, 700);
    }
    if (a === 'gov') { ACTION_MAP.gov = { u: 'Assistance programs', b: K.gv }; }
  };

  const sendMessage = () => {
    const t = input.trim(); if (!t) return;
    addMsg('u', t, null); setInput('');
    const l = t.toLowerCase();
    let r = '';
    if (l.match(/estimat|instant|price|cost|quote|how much|bid|calculator/)) r = K.es;
    else if (l.match(/storm|damage|hail|wind|tree|leak|emergency|urgent/)) r = K.st;
    else if (l.match(/insurance|claim|adjuster|denied/)) r = K.ins;
    else if (l.match(/schedule|book|call|talk|meet|appoint/)) r = K.sc;
    else if (l.match(/commercial|builder|gc|construct/)) r = K.co;
    else if (l.match(/warranty|guarantee/)) r = K.wa;
    else if (l.match(/material|shingle|metal|type/)) r = K.ma;
    else if (l.match(/area|where|location|serve|alpharetta|roswell|lawrenceville|gainesville|winder/)) r = K.ar;
    else if (l.match(/bbb|rating|review|trust/)) r = K.bb;
    else if (l.match(/government|grant|program|assist|afford|help pay/)) r = K.gv;
    else if (l.match(/process|how|work|step/)) r = K.pr;
    else if (l.match(/gutter/)) r = 'Yes! We do seamless gutter installation, guards, repairs, and downspout routing. Want a quote?';
    else if (l.match(/drywall|paint|general contract|repair|remodel/)) r = K.gc;
    else if (l.match(/buddy|racer|bike|athlete|endurance/)) r = "Buddy Mixon — endurance athlete and roofing expert. The grit that finishes 100-mile mountain bike races finishes your roof. He answers his phone: 404.408.3317.";
    else if (l.match(/hello|hi|hey|sup/)) r = "Hey! What can I help with? Estimate, storm damage, or just have questions?";
    else r = "Great question! For the best answer, call Buddy at 404.408.3317 or email sales@endurancecontracting.com. Anything else?";
    setTimeout(() => addMsg('b', r, null), 400 + Math.random() * 400);
  };

  return (
    <>
      <button className="lt" onClick={toggle} id="liaToggle">
        💬<div className="lb2" />
      </button>

      <div className={`lw${open ? ' op' : ''}`} id="lW" style={open ? {display:'flex'} : {display:'none'}}>
        <div className="lh">
          <div className="la">L</div>
          <div><h4 style={{fontSize:'.88rem'}}>Lia — Roofing Expert</h4><span>Online · Team Endurance</span></div>
          <button className="lx" onClick={toggle}>✕</button>
        </div>

        <div className="lms" ref={msgsRef}>
          {messages.map((m, i) => (
            <div key={i}>
              <div className={`lm ${m.type}`} style={{whiteSpace:'pre-wrap'}}>{m.text}</div>
              {m.quickReplies && (
                <div className="lqa">
                  {m.quickReplies.map((qr, qi) => (
                    <button key={qi} className="lqb" onClick={() => handleAction(qr.a)}>{qr.t}</button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="lia">
          <input type="text" className="lin" placeholder="Ask about roofing..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') sendMessage(); }} />
          <button className="ls" onClick={sendMessage}>➤</button>
        </div>
      </div>
    </>
  );
}
