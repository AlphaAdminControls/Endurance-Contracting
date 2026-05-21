'use client';
import { useState } from 'react';

export default function Estimator() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({});
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const next = (stepNum, val) => {
    setData(d => ({ ...d, [`step${stepNum}`]: val }));
    setStep(stepNum + 1);
  };

  const submit = async () => {
    if (!form.name || !form.phone) { setError('Please enter your name and phone number.'); return; }
    setError('');
    setStep(5);
    setSubmitted(true);
    const fd = new FormData();
    fd.append('access_key', '2717936d-a141-41f5-b334-fcafee022efe');
    fd.append('subject', 'Estimate Request — Endurance Contracting');
    fd.append('from_name', 'Endurance Contracting Estimator');
    fd.append('property_type', data.step1 || '');
    fd.append('service_needed', data.step2 || '');
    fd.append('roof_size', data.step3 || '');
    fd.append('name', form.name);
    fd.append('phone', form.phone);
    fd.append('email', form.email || '');
    fd.append('address', form.address || '');
    try { await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd }); } catch (e) {}
  };

  const steps = [1, 2, 3, 4];

  return (
    <section className="sec-b est-section" id="estimator">
      <div className="mx">
        <div className="est-inner">
          <div className="rv-l">
            <div className="tag">Instant Roof Estimate</div>
            <h2 style={{fontSize:'clamp(2rem,4.5vw,3.2rem)',lineHeight:'1'}}>Get Your Estimate<br /><span className="g">In 60 Seconds.</span></h2>
            <p style={{color:'rgba(255,255,255,.5)',fontSize:'1rem',lineHeight:'1.7',marginTop:'16px',maxWidth:'480px'}}>Answer a few quick questions about your roof and get a ballpark estimate instantly. No waiting, no pressure — just transparent pricing from Team Endurance.</p>
            <div style={{marginTop:'24px',display:'flex',flexDirection:'column',gap:'10px'}}>
              <div style={{display:'flex',gap:'10px',color:'rgba(255,255,255,.45)',fontSize:'.88rem',alignItems:'center'}}>✓ Based on Georgia market rates</div>
              <div style={{display:'flex',gap:'10px',color:'rgba(255,255,255,.45)',fontSize:'.88rem',alignItems:'center'}}>✓ Multiple material options</div>
              <div style={{display:'flex',gap:'10px',color:'rgba(255,255,255,.45)',fontSize:'.88rem',alignItems:'center'}}>✓ Buddy follows up personally</div>
              <div style={{display:'flex',gap:'10px',color:'rgba(255,255,255,.45)',fontSize:'.88rem',alignItems:'center'}}>✓ No commitment required</div>
            </div>
          </div>

          <div className="est-form rv-r" id="estForm">
            <div className="est-steps">
              {steps.map(s => <div key={s} className={`est-step${step >= s ? ' active' : ''}`} />)}
            </div>

            {step === 1 && (
              <div>
                <h3 style={{fontSize:'1.2rem',marginBottom:'16px',fontWeight:'600'}}>What type of property?</h3>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'10px'}}>
                  <button className="btn btn-o" style={{justifyContent:'center'}} onClick={() => next(1,'Residential')}>🏠 Residential</button>
                  <button className="btn btn-o" style={{justifyContent:'center'}} onClick={() => next(1,'Commercial')}>🏢 Commercial</button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 style={{fontSize:'1.2rem',marginBottom:'16px',fontWeight:'600'}}>What do you need?</h3>
                <div style={{display:'grid',gap:'10px'}}>
                  <button className="btn btn-o" style={{justifyContent:'center'}} onClick={() => next(2,'Full Replacement')}>Full Roof Replacement</button>
                  <button className="btn btn-o" style={{justifyContent:'center'}} onClick={() => next(2,'Storm Damage Repair')}>Storm Damage / Repair</button>
                  <button className="btn btn-o" style={{justifyContent:'center'}} onClick={() => next(2,'Inspection')}>Inspection Only</button>
                  <button className="btn btn-o" style={{justifyContent:'center'}} onClick={() => next(2,'Gutters')}>Gutters</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h3 style={{fontSize:'1.2rem',marginBottom:'16px',fontWeight:'600'}}>Approximate roof size?</h3>
                <div style={{display:'grid',gap:'10px'}}>
                  <button className="btn btn-o" style={{justifyContent:'center'}} onClick={() => next(3,'Small (under 1500 sqft)')}>Under 1,500 sq ft</button>
                  <button className="btn btn-o" style={{justifyContent:'center'}} onClick={() => next(3,'Medium (1500-2500 sqft)')}>1,500 — 2,500 sq ft</button>
                  <button className="btn btn-o" style={{justifyContent:'center'}} onClick={() => next(3,'Large (2500-4000 sqft)')}>2,500 — 4,000 sq ft</button>
                  <button className="btn btn-o" style={{justifyContent:'center'}} onClick={() => next(3,'XL (4000+ sqft)')}>4,000+ sq ft</button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h3 style={{fontSize:'1.2rem',marginBottom:'16px',fontWeight:'600'}}>Where should we send your estimate?</h3>
                <div style={{display:'grid',gap:'12px'}}>
                  <input type="text" className="fi" placeholder="Full Name" value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))} required />
                  <input type="tel" className="fi" placeholder="Phone Number" value={form.phone} onChange={e => setForm(f=>({...f,phone:e.target.value}))} required />
                  <input type="email" className="fi" placeholder="Email Address" value={form.email} onChange={e => setForm(f=>({...f,email:e.target.value}))} />
                  <input type="text" className="fi" placeholder="Property Address" value={form.address} onChange={e => setForm(f=>({...f,address:e.target.value}))} />
                  {error && <p style={{color:'#ef4444',fontSize:'.85rem'}}>{error}</p>}
                  <button className="btn btn-g" style={{width:'100%',justifyContent:'center'}} onClick={submit}>Get My Estimate →</button>
                </div>
              </div>
            )}

            {submitted && (
              <div className="est-result">
                <div style={{fontSize:'2.5rem',marginBottom:'8px'}}>✓</div>
                <h3 style={{fontSize:'1.4rem',color:'var(--g)',marginBottom:'8px'}}>Estimate Request Received!</h3>
                <p style={{color:'rgba(255,255,255,.5)',fontSize:'.9rem',lineHeight:'1.6'}}>{data.step1 || ''} · {data.step2 || ''} · {data.step3 || ''}. Buddy will call you within 24 hours.</p>
                <p style={{color:'var(--g)',fontWeight:'700',fontSize:'1.1rem',marginTop:'16px'}}>Buddy will call you within 24 hours with a detailed quote.</p>
                <a href="tel:4044083317" className="btn btn-g" style={{marginTop:'16px'}}>Can&apos;t Wait? Call 404.408.3317</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
