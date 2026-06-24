import type { Metadata } from "next";
import { services } from "@/lib/data";
import { ServiceCard } from "@/components/ServiceCard";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Bravos Media services including brand strategy, creative campaigns, paid media, social content, production, and conversion websites."
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <p className="eyebrow">Services</p>
          <h1>Marketing systems with enough taste to earn attention.</h1>
          <p className="lead">Choose one focused engagement or build a joined-up growth program across strategy, creative, media, and web.</p>
        </div>
      </section>
      <section className="section">
        <div className="shell grid-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>
    </>
  );
}
