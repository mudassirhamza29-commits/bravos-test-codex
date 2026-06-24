import type { Metadata } from "next";
import Image from "next/image";
import { cases } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected Bravos Media work across retail launches, B2B positioning, hospitality content, and paid media growth."
};

export default function WorkPage() {
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <p className="eyebrow">Work</p>
          <h1>Campaigns designed to look expensive and behave intelligently.</h1>
        </div>
      </section>
      <section className="section">
        <div className="shell grid-3">
          {cases.concat(cases).map((item, index) => (
            <article className="card case-card" key={`${item.title}-${index}`}>
              <Image src={item.image} alt={`${item.title} marketing campaign`} width={760} height={570} sizes="(max-width: 900px) 100vw, 33vw" />
              <div>
                <p className="eyebrow">{item.category}</p>
                <h3>{item.title}</h3>
                <p>{item.result}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
