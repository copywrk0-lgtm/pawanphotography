"use client";

import { FormEvent } from "react";

const whatsappNumber = "919711170297";

export default function ContactPage() {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const fields = [
      "Hello, I\'d like to enquire about photography / films.",
      `Name: ${form.get("name")}`,
      `Phone: ${form.get("phone")}`,
      `Event: ${form.get("event")}`,
      `Date: ${form.get("date") || "Not decided yet"}`,
      `City / venue: ${form.get("location") || "Not specified"}`,
      `Details: ${form.get("message") || "Please share more details."}`,
    ];
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(fields.join("\n"))}`, "_blank", "noopener");
    formElement.reset();
  }

  return (
    <main className="contact-page shell">
      <section className="contact-intro">
        <p className="section-number">Enquiries / Bookings</p>
        <h1>Tell us about<br /><i>your day.</i></h1>
        <p>Share a few details about your celebration and we will get back to you.</p>
      </section>
      <form className="contact-card" onSubmit={submit}>
        <label>Your name<input name="name" required placeholder="Your name" /></label>
        <label>Phone number<input name="phone" type="tel" required placeholder="Your number" /></label>
        <label>Event type<select name="event" defaultValue="" required><option value="" disabled>Choose an event</option><option>Wedding</option><option>Pre-wedding</option><option>Events</option><option>Other</option></select></label>
        <label>Event date<input name="date" type="date" /></label>
        <label>City / venue<input name="location" placeholder="City / venue" /></label>
        <label>Tell us about your plans<textarea name="message" rows={4} placeholder="A little about your celebration..." /></label>
        <button className="whatsapp-cta" type="submit"><span>Send enquiry</span><b>WhatsApp ↗</b></button>
      </form>
    </main>
  );
}
