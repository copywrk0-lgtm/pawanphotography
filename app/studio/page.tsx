import Image from "next/image";
import Link from "next/link";

export default function StudioPage() {
  return (
    <main className="page-shell shell studio-page">
      <section className="page-intro">
        <p className="section-number">The approach</p>
        <h1>Present for<br /><i>the real part.</i></h1>
      </section>

      <section className="studio-grid">
        <div className="studio-photo"><Image src="/images/bridal-jewellery.jpg" alt="Bridal portrait by Pawan Photography" fill sizes="(max-width: 800px) 100vw, 48vw" /></div>
        <div className="studio-copy">
          <p className="section-number">Pawan Photography</p>
          <h2>Direction when you need it. Space when you do not.</h2>
          <p>The work blends composed portraits with documentary moments across weddings, pre-weddings and celebrations. The goal is to make the photographs feel considered without making the day feel like one long photoshoot.</p>
          <dl>
            <div><dt>Based</dt><dd>Delhi</dd></div>
            <div><dt>Available</dt><dd>Pan India</dd></div>
            <div><dt>Coverage</dt><dd>Photo + Film</dd></div>
          </dl>
        </div>
      </section>

      <section className="cta-section compact">
        <p className="section-number">Have a date?</p>
        <div><h2>Tell us where<br />the story starts.</h2><Link href="/contact" className="big-link">Check availability ↗</Link></div>
      </section>
    </main>
  );
}
