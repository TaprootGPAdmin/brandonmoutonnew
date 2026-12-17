import ContactForm from "../../components/ContactForm";

export const metadata = {
  title: "Contact",
  description:
    "Book a 30-minute discovery call, no commitment, no pitch. Just clarity on whether we're the right fit.",
};

export default function Page() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <div className="hero__content">
            <h1 className="heading-hero hero__headline">Let&apos;s talk about your next move.</h1>
            <p className="hero__sub">
              Book a 30-minute discovery call, no commitment, no pitch. Just clarity on
              whether we&apos;re the right fit.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--charcoal">
        <div className="container">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
