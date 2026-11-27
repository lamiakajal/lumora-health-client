import type { Metadata } from "next";
import { AboutSection } from "@/components/home/about-section";
import { CtaBanner } from "@/components/home/cta-banner";
import { StatsBand } from "@/components/home/stats-band";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { PageHero } from "@/components/layout/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, graphJsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Lumora Health is a multi-specialty medical group built around same-week appointments, secure video visits and clear, upfront pricing.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main id="main">
      <JsonLd
        data={graphJsonLd([
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About us", path: "/about" },
          ]),
        ])}
      />
      <PageHero
        eyebrow="About us"
        title="Care that fits around your life"
        description="Who we are, how we work and what you can expect when you choose Lumora Health."
        crumbs={[{ label: "Home", href: "/" }, { label: "About us" }]}
      />
      <AboutSection />
      <WhyChooseUs />
      <StatsBand />
      <CtaBanner />
    </main>
  );
}
