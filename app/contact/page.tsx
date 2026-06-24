import type { Metadata } from "next";
import Image from "next/image";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Bravos Media to plan an advertising, brand, paid media, social content, production, or website project."
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <p className="eyebrow">Contact</p>
          <h1>Tell us what you are trying to make impossible to ignore.</h1>
          <p className="lead">Share the shape of the project. The form posts to a real API route and is ready to connect to email, CRM, or database storage.</p>
        </div>
      </section>
      <section className="section">
        <div className="shell grid-2">
          <form className="card contact-form" action="/api/contact" method="post">
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="field">
              <label htmlFor="service">Service</label>
              <select id="service" name="service" defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                {services.map((service) => (
                  <option key={service.slug} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="budget">Budget range</label>
              <select id="budget" name="budget" defaultValue="25k-50k">
                <option value="10k-25k">$10k-$25k</option>
                <option value="25k-50k">$25k-$50k</option>
                <option value="50k-100k">$50k-$100k</option>
                <option value="100k+">$100k+</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="message">Project brief</label>
              <textarea id="message" name="message" required />
            </div>
            <button className="btn warm" type="submit">
              Send inquiry
            </button>
          </form>
          <div>
            <Image
              className="wide-image"
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80"
              alt="Bravos Media team reviewing a client project"
              width={900}
              height={650}
              sizes="(max-width: 900px) 100vw, 50vw"
            />
            <h2 style={{ marginTop: 28 }}>Prefer email?</h2>
            <p>hello@bravosmedia.com</p>
            <p>Typical reply time: one business day.</p>
          </div>
        </div>
      </section>
    </>
  );
}
