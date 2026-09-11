import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-image-wrap">
          <Image src="/images/bride-shadow.jpg" alt="Bride portrait by Pawan Photography" fill priority sizes="100vw" />
          <div className="hero-shade" />
        </div>
        <div className="hero-copy">
          <p className="hero-kicker">Wedding · Pre-Wedding · Events</p>
          <h1>Stories that<br />feel <i>lived in.</i></h1>
          <div className="hero-bottom">
            <p>Delhi based.<br />Available Pan India.</p>
            <Link href="/contact">Check your date <span>↗</span></Link>
          </div>
        </div>
        <span className="scroll-cue">Scroll ↓</span>
      </section>

      <Reveal>
        <section className="intro-section shell">
          <p className="section-number">01 / Approach</p>
          <div className="intro-copy">
            <h2>Not just the ceremony.<br />The feeling around it.</h2>
            <p>We photograph the quiet, imperfect and unscripted moments alongside the portraits you will frame. The result is less like a checklist and more like remembering the day.</p>
          </div>
        </section>
      </Reveal>

      <section className="home-projects shell">
        <div className="section-head">
          <p className="section-number">02 / Selected stories</p>
          <Link href="/work">View all work ↗</Link>
        </div>
        {projects.map((project, i) => (
          <Reveal key={project.slug}>
            <Link className="feature-row" href={`/work/${project.slug}`}>
              <div className="feature-number">0{i + 1}</div>
              <div className="feature-image">
                <Image src={project.cover} alt={project.title} fill sizes="(max-width: 900px) 100vw, 58vw" />
              </div>
              <div className="feature-copy">
                <p>{project.category} · {project.location}</p>
                <h3>{project.title}</h3>
                <span>Open story ↗</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>

      <Reveal>
        <section className="statement-section">
          <div className="statement-image">
            <Image src="/images/wedding-hands.jpg" alt="Wedding hands detail" fill sizes="100vw" />
          </div>
          <div className="statement-copy">
            <p>Photography & films for people who want their day to look beautiful without feeling staged.</p>
            <Link href="/studio">Inside the studio ↗</Link>
          </div>
        </section>
      </Reveal>

      <section className="cta-section shell">
        <p className="section-number">03 / Start a story</p>
        <div>
          <h2>Your date.<br />Your people.<br /><i>Your story.</i></h2>
          <Link href="/contact" className="big-link">Tell us what you are planning <span>↗</span></Link>
        </div>
      </section>

      <footer className="footer shell">
        <div className="footer-brand">PAWAN <span>PHOTOGRAPHY</span></div>
        <div><p>Delhi · Available Pan India</p><p>Wedding · Pre-Wedding · Events</p></div>
        <div><a href="https://www.instagram.com/pawanphotography_5" target="_blank" rel="noreferrer">Instagram ↗</a><Link href="/contact">Enquire ↗</Link></div>
      </footer>
    </main>
  );
}
