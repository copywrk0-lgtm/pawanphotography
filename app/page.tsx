import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/projects";

const moments = [
  { src: "/images/groom-motion.jpg", alt: "Wedding celebration in motion" },
  { src: "/images/lavender-portrait.jpg", alt: "Bridal portrait in lavender" },
  { src: "/images/christian-collage.jpg", alt: "Wedding ceremony photographs" },
  { src: "/images/portrait-collage.jpg", alt: "Wedding portrait collection" },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-image-wrap">
          <Image src="/images/bride-shadow.jpg" alt="Bride portrait by Pawan Photography" fill priority sizes="100vw" />
          <div className="hero-shade" />
        </div>
        <div className="hero-copy">
          <p className="hero-kicker">Pawan Photography · Delhi / Pan India</p>
          <h1>Stories that<br />feel <i>lived in.</i></h1>
          <div className="hero-bottom">
            <p>Weddings · Pre-Weddings · Events</p>
            <Link href="/contact">Check your date <span>↗</span></Link>
          </div>
        </div>
        <span className="scroll-cue">Scroll ↓</span>
      </section>

      <section className="service-strip" aria-label="Photography services and coverage">
        <div className="shell service-strip-inner">
          <span>Wedding</span>
          <span>Pre-Wedding</span>
          <span>Events</span>
          <span>Photo + Film</span>
          <span>Available Pan India</span>
        </div>
      </section>

      <Reveal>
        <section className="intro-section shell">
          <p className="section-number">01 / Approach</p>
          <div className="intro-copy">
            <h2>Polished portraits.<br />Honest in-betweens.</h2>
            <p>Wedding, pre-wedding and event photography that keeps the portraits intentional and the real moments untouched. The aim is simple: photographs that still feel like your day.</p>
          </div>
        </section>
      </Reveal>

      <section className="home-projects shell">
        <div className="section-head">
          <p className="section-number">02 / Selected work</p>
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
                <span>Open gallery ↗</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>

      <Reveal>
        <section className="moments-section">
          <div className="shell moments-head">
            <p className="section-number">03 / In between</p>
            <h2>The frames between the poses.</h2>
          </div>
          <div className="moments-rail" aria-label="More photographs from Pawan Photography">
            {moments.map((moment, i) => (
              <figure className="moment-card" key={moment.src}>
                <div className="moment-image">
                  <Image src={moment.src} alt={moment.alt} fill sizes="(max-width: 759px) 78vw, 24vw" />
                </div>
                <figcaption>{String(i + 1).padStart(2, "0")}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="statement-section">
          <div className="statement-image">
            <Image src="/images/wedding-hands.jpg" alt="Wedding hands detail" fill sizes="100vw" />
          </div>
          <div className="statement-copy">
            <p>Photography & films for people who want their day to look beautiful without feeling staged.</p>
            <Link href="/studio">See the approach ↗</Link>
          </div>
        </section>
      </Reveal>

      <section className="cta-section shell">
        <p className="section-number">04 / Start a story</p>
        <div>
          <h2>Your date.<br />Your people.<br /><i>Your story.</i></h2>
          <Link href="/contact" className="big-link">Check availability <span>↗</span></Link>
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
