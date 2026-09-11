const whatsappMessage = encodeURIComponent(`Hi Pawan, I'd like to check availability.\n\nDate:\nCity / venue:\nEvent type:\nCoverage days:`);

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/919870597637?text=${whatsappMessage}`;

  return (
    <main className="contact-page shell">
      <section className="contact-intro">
        <p className="section-number">Enquiries / Bookings</p>
        <h1>Tell us about<br /><i>your day.</i></h1>
        <p>Send the date, city or venue, event type and number of coverage days. That is enough to start checking availability.</p>
      </section>

      <section className="contact-card">
        <div><span>WhatsApp</span><a href={whatsappUrl} target="_blank" rel="noreferrer">+91 98705 97637 ↗</a></div>
        <div><span>Instagram</span><a href="https://www.instagram.com/pawanphotography_5" target="_blank" rel="noreferrer">@pawanphotography_5 ↗</a></div>
        <div><span>Coverage</span><p>Delhi · Available Pan India</p></div>
      </section>

      <a className="whatsapp-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
        <span>Check availability</span><b>WhatsApp ↗</b>
      </a>
    </main>
  );
}
