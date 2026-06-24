import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Bravos Media, an advertising and marketing agency combining brand strategy, premium creative, and performance growth."
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <p className="eyebrow">About</p>
          <h1>We are a calm, sharp studio for brands with bold commercial goals.</h1>
        </div>
      </section>
      <section className="section">
        <div className="shell split">
          <Image
            src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1200&q=80"
            alt="Bravos Media team collaborating in a warm studio"
            width={900}
            height={760}
            sizes="(max-width: 900px) 100vw, 45vw"
          />
          <div>
            <h2>Built for the space between culture and conversion.</h2>
            <p>
              Bravos Media partners with founders, marketing leaders, and growth teams who need the brand to look premium and the funnel to perform. Our work is direct, elegant, and made to travel across channels.
            </p>
            <ul className="list">
              {["Senior-led strategy and production", "Lean teams with specialist depth", "Clear weekly communication and measurable priorities"].map((item) => (
                <li key={item}>
                  <CheckCircle2 size={20} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
