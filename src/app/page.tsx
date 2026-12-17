import Image from "next/image";
import Link from "next/link";
import SiteHeader from "./site-header";
import HomeSections from "./home-sections";
import { Reveal } from "./route-transition";

const navItems = [
  { label: "Discover", href: "/" },
  { label: "Shop all", href: "/shop" },
  { label: "Our point of view", href: "/about" },
];

export default function HomePage() {
  return (
    <div className="site-shell">
      <div className="announcement"><span>THE GOOD GEAR DEPARTMENT</span><span>Free delivery over $100</span></div>
      <SiteHeader items={navItems} />
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-panel">
            <div className="hero-copy">
              <p className="eyebrow"><span className="signal-dot" /> CURATED FREQUENCY / 001</p>
              <h1 className="hero-title" id="hero-title">GOOD TECH.<br /><em>NO NOISE.</em></h1>
              <p className="hero-description">The gear that earns its place. Picked for the way it works, feels, and fits into your actual life.</p>
              <div className="hero-bottom">
                <Link className="hero-cta" href="/shop">Find your next favorite <span aria-hidden="true">↗</span></Link>
                <span className="hero-count">01 — 08 <i /></span>
              </div>
            </div>
            <div className="hero-stage" aria-label="Featured sound collection">
              <div className="stage-grid" />
              <span className="stage-coordinate">TP / SOUND STUDY — 01</span>
              <div className="stage-disc"><span>TECH<br />PULSE<br />SELECTS</span></div>
              <div className="stage-product">
                <Image src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1100&auto=format&fit=crop&q=90" alt="Statement over-ear headphones from the sound collection" fill priority sizes="(max-width: 700px) 90vw, 48vw" />
              </div>
              <div className="stage-label"><span>01 / AUDIO</span><strong>Hear what<br />you've been missing.</strong><Link href="/shop" aria-label="Shop the audio collection">↗</Link></div>
              <span className="stage-vertical">LISTEN CLOSER — TECHPULSE</span>
            </div>
            <span className="hero-index">INDEPENDENTLY PICKED · EST. FOR EVERYDAY</span>
          </div>
          <div className="ticker" aria-label="Curated categories"><span>NO HYPE, JUST GOOD HARDWARE</span><span>FIELD NOTES FOR YOUR DESK</span><span>KEEP GOOD COMPANY</span><span>NO HYPE, JUST GOOD HARDWARE</span></div>
        </section>
        <Reveal><section className="intro" aria-labelledby="intro-title">
          <div><p className="intro-label">Less noise. Better choices.</p><h2 id="intro-title">A small edit of things that make a <em>big difference.</em></h2></div>
          <p>We look beyond the spec sheet. Every piece in the collection earns its place through thoughtful design, lasting quality, and the little details that make everyday life feel a bit more considered.</p>
        </section></Reveal>
        <HomeSections />
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <Link className="brand" href="/"><span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M3 17h7l4-10 5 18 4-10h6" /></svg></span>TECHPULSE</Link>
          <p className="footer-note">Thoughtfully selected technology for the way you live.</p>
          <Link className="footer-link" href="/contact">Need a hand? Get in touch</Link>
        </div>
      </footer>
    </div>
  );
}
