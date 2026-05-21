'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav id="nv" className={scrolled ? 'sc' : ''}>
        <div className="mx ni">
          <Link href="/" className="nlogo">ENDURANCE<small>Contracting</small></Link>
          <div className="nl">
            <Link href="/#why">Why Us</Link>
            <Link href="/#process">Process</Link>
            <Link href="/#gallery">Gallery</Link>
            <Link href="/#estimator">Estimate</Link>
            <Link href="/#social">Feed</Link>
            <Link href="/#team">Team</Link>
            <Link href="/#contact">Contact</Link>
          </div>
          <div className="nc">
            <a href="tel:4044083317" className="nph">404.408.3317</a>
            <Link href="/#estimator" className="btn btn-g" style={{padding:'10px 22px',fontSize:'.82rem'}}>Get Estimate</Link>
          </div>
          <button className="nmb" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">☰</button>
        </div>
      </nav>

      <div className={`mm${menuOpen ? ' op' : ''}`} id="mm">
        <Link href="/#why" onClick={closeMenu}>Why Us</Link>
        <Link href="/#process" onClick={closeMenu}>Process</Link>
        <Link href="/#gallery" onClick={closeMenu}>Gallery</Link>
        <Link href="/#estimator" onClick={closeMenu}>Estimate</Link>
        <Link href="/#social" onClick={closeMenu}>Live Feed</Link>
        <Link href="/#team" onClick={closeMenu}>Team</Link>
        <Link href="/#contact" onClick={closeMenu}>Contact</Link>
        <a href="tel:4044083317" style={{color:'var(--g)'}} onClick={closeMenu}>📞 404.408.3317</a>
      </div>
    </>
  );
}
