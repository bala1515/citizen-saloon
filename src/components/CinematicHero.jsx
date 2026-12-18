import React from 'react'
import citizenHubLogo from '../assets/citizen-hub-logo.png'

export default function CinematicHero() {
  return <section className="cinematic-hero" data-opening-phase="complete" aria-label="Citizen Hub Hairstyling and Makeup, Sivakasi">
    <div className="cinematic-stage">
      <div className="hero-pointer-light" aria-hidden="true" />
      <div className="hero-orbit" aria-hidden="true">
        <svg className="hero-orbit-text" viewBox="0 0 500 500" overflow="visible">
          <defs>
            <path id="hero-orbit-arc" d="M 413.8 40.4 A 266 266 0 0 1 453.8 421.0" />
          </defs>
          <text>
            <textPath href="#hero-orbit-arc" startOffset="50%" textAnchor="middle">LOOK GOOD. FEEL GOOD.</textPath>
          </text>
        </svg>
      </div>
      <div className="hero-logo-showcase">
        <div className="hero-logo-medallion">
          <img
            src={citizenHubLogo}
            alt="Citizen Hub Hairstyling & Makeup logo"
            width="540"
            height="726"
            decoding="async"
          />
        </div>
      </div>
      <div className="cinematic-brand"><p className="cinematic-location"><span /> SATCHIYAPURAM, SIVAKASI</p><div className="hero-brand-lockup"><h1 className="hero-company-name" aria-label="Citizen Hub Hairstyling and Makeup"><span className="hero-name-mask"><span className="hero-name-line hero-citizen-line">CITI<span className="hero-period">ZEN</span></span></span><span className="hero-name-mask"><span className="hero-name-line hero-hub-line"><span className="hero-hub-text">HUB</span></span></span></h1><p className="hero-subtitle">HAIR STYLING &amp; MAKEUP</p></div><p className="hero-description">Fresh cuts.<br /><em>Good energy.</em></p><p className="hero-support">Hair, grooming &amp; occasion makeup.<br />Your next look starts in our chair.</p><div className="hero-actions"><a className="button" href="#services">Find your service <span aria-hidden="true">↗</span></a><a className="hero-services-link" href="#visit">Visit us →</a></div></div>
      <div className="cinematic-bottom"><a href="#services" className="explore-link">TAKE A LOOK AROUND <span aria-hidden="true">↓</span></a><div className="hero-motion-control"><span>REAL TOOLS. REAL CRAFT.</span></div></div>
    </div>
    <div className="salon-strip"><span>SIVAKASI, WITH STYLE.</span><span>HAIR / GROOMING / MAKEUP</span><a href="#visit">EVERY DAY · 9 AM — 8 PM ↗</a></div>
  </section>
}
