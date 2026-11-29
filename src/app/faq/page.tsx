import type { Metadata } from "next";
import { CtaBanner } from "@/components/home/cta-banner";
import { FaqAccordion } from "@/components/home/faq-accordion";
import { PageHero } from "@/components/layout/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/data/faqs";
import { breadcrumbJsonLd, faqJsonLd, graphJsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Answers about booking, insurance, video visits, cancellations, prices and the privacy of your health information.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <main id="main">
      <JsonLd
        data={graphJsonLd([
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "FAQs", path: "/faq" },
          ]),
          faqJsonLd(faqs),
        ])}
      />
      <PageHero
        eyebrow="FAQs"
        title="Answers to common questions"
        description="Everything patients ask us most before booking. Can't find yours? Call us and we will help."
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
      />
      <section className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
        <FaqAccordion items={faqs} />
      </section>
      <CtaBanner />
    </main>
  );
}
