import type { Metadata } from "next";
import { CtaBanner } from "@/components/home/cta-banner";
import { InfoSection, InfoSections } from "@/components/layout/info-page";
import { PageHero } from "@/components/layout/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { insuranceOptions } from "@/lib/home-content";
import { breadcrumbJsonLd, graphJsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = {
  title: "Insurance and billing",
  description:
    "The insurance plans Lumora Health accepts in the United States and Canada, and how billing works for insured and self-pay patients.",
  alternates: { canonical: "/insurance" },
};

export default function InsurancePage() {
  return (
    <main id="main">
      <JsonLd
        data={graphJsonLd([
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Insurance and billing", path: "/insurance" },
          ]),
        ])}
      />
      <PageHero
        eyebrow="Insurance and billing"
        title="Plans we accept"
        description="We work with most major insurance plans in the United States and Canada, and offer simple self-pay prices if you are not covered."
        crumbs={[{ label: "Home", href: "/" }, { label: "Insurance and billing" }]}
      />
      <section className="mx-auto max-w-7xl px-5 py-14 sm:py-20">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {insuranceOptions.map((name) => (
            <li
              key={name}
              className="rounded-2xl border bg-card px-5 py-4 text-[15px] font-semibold text-foreground"
            >
              {name}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
          Coverage depends on your individual plan. Please confirm with your insurer that
          the doctor and visit type you choose are covered.
        </p>
      </section>
      <InfoSections>
        <InfoSection title="How billing works">
          <p>
            If you have insurance, you pay your plan&rsquo;s copay or coinsurance for the
            visit, and we bill your insurer for the rest.
          </p>
          <p>
            If you do not have insurance, you pay the visit price shown on our pricing
            page. There are no hidden fees.
          </p>
        </InfoSection>
        <InfoSection title="Questions about a bill">
          <p>
            Our billing team can explain any charge and set up a payment plan if you need
            one. Call us during opening hours and we will help.
          </p>
        </InfoSection>
      </InfoSections>
      <CtaBanner />
    </main>
  );
}
