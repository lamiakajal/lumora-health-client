import type { Metadata } from "next";
import { CtaBanner } from "@/components/home/cta-banner";
import { PricingPreview } from "@/components/home/pricing-preview";
import { PageHero } from "@/components/layout/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, graphJsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple visit prices for patients without insurance: primary care, video visits and specialist consultations. No hidden fees.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <main id="main">
      <JsonLd
        data={graphJsonLd([
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" },
          ]),
        ])}
      />
      <PageHero
        eyebrow="Pricing"
        title="Know the cost before you book"
        description="Clear prices for patients without insurance. With insurance, you pay your plan's copay or coinsurance."
        crumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
      />
      <PricingPreview />
      <CtaBanner />
    </main>
  );
}
