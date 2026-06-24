import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data";

type Service = (typeof services)[number];

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <Link className="card service-card" href={`/services/${service.slug}`}>
      <div>
        <span className="icon-chip">
          <Icon size={22} aria-hidden="true" />
        </span>
        <h3 style={{ marginTop: 22 }}>{service.title}</h3>
        <p>{service.summary}</p>
      </div>
      <span className="inline-actions" style={{ marginTop: 16 }}>
        Learn more <ArrowRight size={18} aria-hidden="true" />
      </span>
    </Link>
  );
}
