'use client';
import { useEffect } from 'react';

export default function ClientAnimations() {
  useEffect(() => {
    // REVEAL ANIMATIONS
    try {
      const revEls = document.querySelectorAll('.rv,.rv-l,.rv-r,.rv-s');
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        revEls.forEach(el => el.classList.add('pre'));
        const ro = new IntersectionObserver((entries) => {
          entries.forEach((x, i) => {
            if (x.isIntersecting) {
              setTimeout(() => { x.target.classList.remove('pre'); x.target.classList.add('vis'); }, i * 50);
              ro.unobserve(x.target);
            }
          });
        }, { threshold: 0.04 });
        revEls.forEach(el => ro.observe(el));
        setTimeout(() => revEls.forEach(el => { el.classList.remove('pre'); el.classList.add('vis'); }), 2000);
      }
    } catch (e) {}

    // CARD GLOW
    document.querySelectorAll('.cd').forEach(c => {
      c.addEventListener('mousemove', e => {
        const r = c.getBoundingClientRect();
        c.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
        c.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
      });
    });

    // TRUST MARQUEE
    const trustItems = ['BBB A+ Rated','Licensed & Insured','Metro Atlanta & Beyond','100% Referral Driven','24/7 Storm Response','Enterprise-Grade Systems','Endurance Athlete-Led','Documented Every Project','Lifetime Digital Archive','Insurance-Ready Reports','Satellite-Measured Estimates','Forensic Inspections'];
    const mt = document.getElementById('mtrack');
    if (mt) {
      const tHTML = trustItems.map(t => `<span><span class="dot"></span>${t}</span>`).join('');
      mt.innerHTML = tHTML + tHTML;
    }

    // SERVICE AREAS
    const areas = [
      {name:'Alpharetta',slug:'alpharetta'},{name:'Roswell',slug:null},{name:'Smyrna',slug:null},
      {name:'Cumming',slug:null},{name:'Buford',slug:null},{name:'Gainesville',slug:'gainesville'},
      {name:'Winder',slug:'winder'},{name:'Athens',slug:null},{name:'Lawrenceville',slug:'lawrenceville'},
      {name:'Monroe',slug:null},{name:'Lilburn',slug:null},{name:'Snellville',slug:null},
      {name:'Stone Mountain',slug:null},{name:'Decatur',slug:null},{name:'Covington',slug:null},
      {name:'Stockbridge',slug:null},{name:'Newnan',slug:null},{name:'Union City',slug:null},
      {name:'College Park',slug:null},{name:'East Point',slug:null},{name:'Douglasville',slug:null},
      {name:'Powder Springs',slug:null},
    ];
    const at = document.getElementById('areaTags');
    if (at) {
      at.innerHTML = '';
      areas.forEach(a => {
        const el = document.createElement(a.slug ? 'a' : 'span');
        el.className = 'area-tag';
        el.textContent = a.name;
        if (a.slug) el.href = '/' + a.slug;
        at.appendChild(el);
      });
    }

    // COUNTER ANIMATION
    const cObs = new IntersectionObserver(e => {
      e.forEach(x => {
        if (x.isIntersecting) {
          const el = x.target;
          const target = parseInt(el.dataset.target);
          let current = 0;
          const step = Math.ceil(target / 30);
          const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = current;
          }, 50);
          cObs.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('.counter').forEach(c => cObs.observe(c));

    // PROACTIVE LIA POPUP
    let pShown = false;
    const showProactive = () => {
      if (pShown) return;
      const liaOpen = document.getElementById('lW')?.classList.contains('op');
      if (liaOpen) return;
      pShown = true;
      const d = document.createElement('div');
      d.style.cssText = 'position:fixed;bottom:92px;right:24px;z-index:899;background:rgba(18,18,18,.97);backdrop-filter:blur(20px);border:1px solid rgba(184,151,90,.2);border-radius:18px;padding:14px 18px;max-width:240px;box-shadow:0 16px 48px rgba(0,0,0,.4);cursor:pointer';
      d.innerHTML = "<p style='font-size:.85rem;line-height:1.5'>👋 I'm <strong style='color:var(--g)'>Lia</strong>. Need help with your roof? I'm here 24/7.</p><span style='font-size:.7rem;color:rgba(255,255,255,.3);margin-top:4px;display:block'>Tap to chat →</span>";
      d.onclick = () => { d.remove(); document.getElementById('liaToggle')?.click(); };
      document.body.appendChild(d);
      setTimeout(() => { if (d.parentElement) d.remove(); }, 8000);
    };
    const proactiveTimer = setTimeout(showProactive, 4000);

    // SUBMISSION TOAST
    const showToast = (title, body, type) => {
      const ex = document.getElementById('endToast'); if (ex) ex.remove();
      const t = document.createElement('div'); t.id = 'endToast'; t.className = 'end-toast';
      const icon = type === 'error' ? '⚠️' : '✅';
      t.innerHTML = `<div class="t-icon">${icon}</div><h3>${title}</h3><p>${body}</p><button class="t-btn" onclick="document.getElementById('endToast').remove()">Got It →</button>`;
      document.body.appendChild(t);
      setTimeout(() => { const el = document.getElementById('endToast'); if (el) el.remove(); }, 12000);
    };
    const p = new URLSearchParams(window.location.search), s = p.get('submitted');
    if (s) {
      if (s === 'contact') showToast('Message Received!', 'Team Endurance will reach out within 24 hours. For emergencies call 404.408.3317.', 'success');
      else if (s === 'playbook') showToast('Playbook Request Sent!', 'Buddy will email your Roofing Playbook within 24 hours — check your inbox (and spam folder).', 'success');
      else if (s === 'damage') showToast('Photos Submitted!', 'Buddy reviews every submission personally and will reach out within 24 hours.', 'success');
      history.replaceState(null, '', window.location.pathname + (window.location.hash || ''));
    }

    return () => clearTimeout(proactiveTimer);
  }, []);

  return null;
}
