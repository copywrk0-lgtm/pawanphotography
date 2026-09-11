import Image from "next/image";
import Link from "next/link";

export default function StudioPage() {
  return (
    <main className="page-shell shell studio-page">
      <section className="page-intro">
        <p className="section-number">The studio</p>
        <h1>Present for<br /><i>the real part.</i></h1>
      </section>

      <section className="studio-grid">
        <div className="studio-photo"><Image src="/images/bridal-jewellery.jpg" alt="Bridal portrait" fill sizes="(max-width: 800px) 100vw, 48vw" /></div>
        <div className="studio-copy">
          <p className="section-number">Pawan Photography</p>
          <h2>Turning moments into memories — without turning the day into a photoshoot.</h2>
          <p>We cover weddings, pre-weddings and celebrations with a mix of editorial portraits and documentary moments. The camera is there when it needs to be, and disappears when it does not.</p>
          <dl>
            <div><dt>Based</dt><dd>Delhi</dd></div>
            <div><dt>Available</dt><dd>Pan India</dd></div>
            <div><dt>Work</dt><dd>Photo + Film</dd></div>
          </dl>
        </div>
      </section>

      <section className="cta-section compact">
        <p className="section-number">Have a date?</p>
        <div><h2>Tell us where<br />the story starts.</h2><Link href="/contact" className="big-link">Start an enquiry ↗</Link></div>
      </section>
    </main>
  );
}
