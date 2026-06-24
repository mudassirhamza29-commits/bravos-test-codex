import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cases, services, stats } from "@/lib/data";
import { ServiceCard } from "@/components/ServiceCard";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div>
            <p className="eyebrow">Advertisement and marketing agency</p>
            <h1>Bravos Media</h1>
            <p className="lead">
              We build warm, memorable brand worlds and performance systems for ambitious teams that want attention to become revenue.
            </p>
            <div className="hero-actions">
              <Link className="btn warm" href="/contact">
                Book a strategy call <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link className="btn secondary" href="/work">
                View work
              </Link>
            </div>
          </div>
          <div className="hero-media" aria-label="Creative agency campaign imagery">
            <div className="photo-stack">
              <Image
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1100&q=80"
                alt="Marketing team planning a campaign around a table"
                width={836}
                height={620}
                priority
                sizes="(max-width: 900px) 72vw, 38vw"
              />
              <Image
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80"
                alt="Bright creative studio with desks and plants"
                width={638}
                height={390}
                sizes="(max-width: 900px) 58vw, 29vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="metric-strip" aria-label="Agency performance highlights">
        {stats.map(([value, label]) => (
          <div className="metric" key={value}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Services</p>
              <h2>Everything a modern brand needs to be found, felt, and chosen.</h2>
            </div>
            <Link className="btn secondary" href="/services">
              All services
            </Link>
          </div>
          <div className="grid-3">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="shell split">
          <Image
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
            alt="Brand team reviewing campaign ideas on a whiteboard"
            width={900}
            height={760}
            sizes="(max-width: 900px) 100vw, 45vw"
          />
          <div>
            <p className="eyebrow">How we work</p>
            <h2>Strategy first, beauty always, measurement baked in.</h2>
            <p>
              Bravos joins the dots between taste and growth. We define the audience, shape the story, produce the assets, launch the channels, and keep improving what the market tells us.
            </p>
            <ul className="list">
              {["A clear commercial hypothesis before creative begins", "Premium art direction adapted for every channel", "Reporting that turns campaign data into next moves"].map((item) => (
                <li key={item}>
                  <CheckCircle2 size={20} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2>Recent campaigns with clean thinking and visible lift.</h2>
            </div>
            <Link className="btn secondary" href="/work">
              See the archive
            </Link>
          </div>
          <div className="grid-3">
            {cases.map((item) => (
              <article className="card case-card" key={item.title}>
                <Image src={item.image} alt={`${item.title} campaign imagery`} width={760} height={570} sizes="(max-width: 900px) 100vw, 33vw" />
                <div>
                  <p className="eyebrow">{item.category}</p>
                  <h3>{item.title}</h3>
                  <p>{item.result}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
