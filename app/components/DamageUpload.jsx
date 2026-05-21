'use client';
import { useState, useRef } from 'react';

export default function DamageUpload() {
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const fileInputRef = useRef(null);

  const handleFiles = (incoming) => {
    const arr = Array.from(incoming).slice(0, 10 - files.length);
    const valid = arr.filter(f => f.type.startsWith('image/') && f.size <= 10485760);
    valid.forEach(f => {
      const r = new FileReader();
      r.onload = e => setPreviews(p => [...p, { url: e.target.result, name: f.name }]);
      r.readAsDataURL(f);
    });
    setFiles(prev => { const next = [...prev, ...valid]; if (next.length) setShowForm(true); return next; });
  };

  const removeFile = (idx) => {
    setFiles(f => { const n = f.filter((_,i) => i !== idx); if (!n.length) setShowForm(false); return n; });
    setPreviews(p => p.filter((_,i) => i !== idx));
  };

  const onDragOver = (e) => { e.preventDefault(); };
  const onDrop = (e) => { e.preventDefault(); handleFiles(e.dataTransfer.files); };

  return (
    <section className="sec-d" id="upload">
      <div className="mx">
        <div className="rv">
          <div className="tag">Damage Assessment</div>
          <h2 style={{fontSize:'clamp(2rem,4.5vw,3.2rem)',lineHeight:'1'}}>Upload Photos.<br /><span className="g">Buddy Reviews Personally.</span></h2>
        </div>

        <div className="uz rv" onClick={() => fileInputRef.current?.click()} onDragOver={onDragOver} onDrop={onDrop}>
          <div style={{fontSize:'3rem',marginBottom:'8px'}}>📤</div>
          <h3 style={{fontFamily:"'Oswald',sans-serif",fontSize:'1.4rem',textTransform:'uppercase',letterSpacing:'.04em'}}>Drag Photos Here or Tap to Upload</h3>
          <p style={{color:'rgba(255,255,255,.35)',fontSize:'.85rem',marginTop:'6px'}}>Up to 10 photos · JPG, PNG, HEIC · Max 10MB each</p>
        </div>

        <input ref={fileInputRef} type="file" multiple accept="image/*" style={{display:'none'}} onChange={e => handleFiles(e.target.files)} />

        {previews.length > 0 && (
          <div className="upv">
            {previews.map((p, i) => (
              <div key={i} className="upt">
                <img src={p.url} alt={p.name} />
                <button className="rb" onClick={e => { e.stopPropagation(); removeFile(i); }}>✕</button>
              </div>
            ))}
          </div>
        )}

        {showForm && (
          <form action="https://api.web3forms.com/submit" method="POST" encType="multipart/form-data" style={{marginTop:'24px'}}>
            <input type="hidden" name="access_key" value="f2dc86a1-6dfe-4aa1-a78b-ab275e915707" />
            <input type="hidden" name="subject" value="Storm Damage Photos — Endurance Contracting" />
            <input type="hidden" name="from_name" value="Endurance Contracting Storm Report" />
            <input type="hidden" name="redirect" value="https://www.endurancecontracting.com/?submitted=damage#upload" />
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'14px'}}>
              <div><label className="fl">Name</label><input type="text" name="name" className="fi" placeholder="Your name" /></div>
              <div><label className="fl">Phone</label><input type="tel" name="phone" className="fi" placeholder="(404) 555-1234" /></div>
              <div style={{gridColumn:'1/-1'}}><label className="fl">What happened?</label><textarea name="description" className="fi" placeholder="Storm damage, leak, missing shingles..." rows="3" /></div>
            </div>
            <button type="submit" className="btn btn-g" style={{marginTop:'16px'}}>Submit for Buddy&apos;s Review →</button>
          </form>
        )}
      </div>
    </section>
  );
}
