import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: `${service.summary} Learn how Bravos Media delivers ${service.title.toLowerCase()} for ambitious brands.`
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const Icon = service.icon;

  return (
    <>
      <section className="page-hero">
        <div className="shell service-hero">
          <div>
            <p className="eyebrow">Service</p>
            <h1>{service.title}</h1>
            <p className="lead">{service.summary}</p>
            <div className="hero-actions">
              <Link className="btn warm" href="/contact">
                Discuss this service <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link className="btn secondary" href="/services">
                All services
              </Link>
            </div>
          </div>
          <Image
            className="wide-image"
            src={service.image}
            alt={`${service.title} visual direction by Bravos Media`}
            width={900}
            height={650}
            priority
            sizes="(max-width: 900px) 100vw, 44vw"
          />
        </div>
      </section>
      <section className="section alt">
        <div className="shell grid-2">
          <div>
            <span className="icon-chip">
              <Icon size={22} aria-hidden="true" />
            </span>
            <h2 style={{ marginTop: 20 }}>What you get</h2>
            <ul className="list">
              {service.outcomes.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={20} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Process</h2>
            <ol className="process">
              {service.process.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
