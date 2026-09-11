export default function ContactPage() {
  return (
    <main className="contact-page shell">
      <section className="contact-intro">
        <p className="section-number">Enquiries / Bookings</p>
        <h1>Tell us about<br /><i>your day.</i></h1>
        <p>Share the date, city and the kind of celebration you are planning. We will take it from there.</p>
      </section>

      <section className="contact-card">
        <div><span>WhatsApp</span><a href="https://wa.me/919870597637" target="_blank" rel="noreferrer">+91 98705 97637 ↗</a></div>
        <div><span>Instagram</span><a href="https://www.instagram.com/pawanphotography_5" target="_blank" rel="noreferrer">@pawanphotography_5 ↗</a></div>
        <div><span>Coverage</span><p>Delhi · Available Pan India</p></div>
      </section>

      <a className="whatsapp-cta" href="https://wa.me/919870597637?text=Hi%20Pawan%2C%20I%27d%20like%20to%20check%20availability%20for%20my%20event." target="_blank" rel="noreferrer">
        <span>Check availability</span><b>WhatsApp ↗</b>
      </a>
    </main>
  );
}
