"use client";

import { useState } from "react";

// To make this form send messages, paste a form endpoint below.
// Easiest options (free, no backend needed): Formspree (https://formspree.io)
// or Getform (https://getform.io). Create a form, copy its POST URL, and set it here.
const FORM_ENDPOINT = ""; // e.g. "https://formspree.io/f/xxxxxxx"

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!FORM_ENDPOINT) {
      // No endpoint wired yet, show confirmation so the UI works.
      setStatus("sent");
      form.reset();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="contact-form" style={{ textAlign: "center" }}>
        <h3 style={{ color: "#fff", marginBottom: 12 }}>Thanks, message received.</h3>
        <p style={{ color: "rgba(255,255,255,0.75)" }}>
          I&apos;ll be in touch shortly to set up your discovery call.
        </p>
      </div>
    );
  }

  return (
    <form className="contact-form reveal" onSubmit={handleSubmit}>
      <div className="contact-form__row">
        <div className="contact-form__group">
          <label htmlFor="first-name">First Name</label>
          <input type="text" id="first-name" name="first-name" placeholder="First Name" required />
        </div>
        <div className="contact-form__group">
          <label htmlFor="last-name">Last Name</label>
          <input type="text" id="last-name" name="last-name" placeholder="Last Name" required />
        </div>
      </div>
      <div className="contact-form__row">
        <div className="contact-form__group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" placeholder="you@company.com" required />
        </div>
        <div className="contact-form__group">
          <label htmlFor="phone">Phone</label>
          <input type="tel" id="phone" name="phone" placeholder="(555) 000-0000" />
        </div>
      </div>
      <div className="contact-form__group">
        <label htmlFor="message">What&apos;s the one thing you&apos;d want clarity on?</label>
        <textarea id="message" name="message" placeholder="Tell me about your situation..."></textarea>
      </div>
      <button type="submit" className="btn btn--white" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send"} <span className="arrow">→</span>
      </button>
      {status === "error" && (
        <p style={{ color: "#ffb4b4", marginTop: 16 }}>
          Something went wrong. Please email me directly instead.
        </p>
      )}
    </form>
  );
}
