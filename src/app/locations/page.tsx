import type { Metadata } from "next";
import { CtaBanner } from "@/components/home/cta-banner";
import { ContactCard } from "@/components/layout/contact-card";
import { PageHero } from "@/components/layout/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { ClockIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { breadcrumbJsonLd, graphJsonLd } from "@/lib/seo/json-ld";
import { siteConfig } from "../../../site.config";

export const metadata: Metadata = {
  title: "Locations",
  description:
    "Find the Lumora Health clinic: address, opening hours and how to get directions. Video visits are also available across the US and Canada.",
  alternates: { canonical: "/locations" },
};

const { contact } = siteConfig;

export default function LocationsPage() {
  const address = `${contact.address.street}, ${contact.address.city}, ${contact.address.region} ${contact.address.postalCode}`;
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <main id="main">
      <JsonLd
        data={graphJsonLd([
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" },
          ]),
        ])}
      />
      <PageHero
        eyebrow="Locations"
        title="Visit us in person or online"
        description="Our clinic is open six days a week, and secure video visits are available across the United States and Canada."
        crumbs={[{ label: "Home", href: "/" }, { label: "Locations" }]}
      />
      <section className="mx-auto max-w-7xl px-5 py-14 sm:py-20">
        <h2 className="font-display text-2xl font-bold text-foreground">
          Lumora Health clinic
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <ContactCard icon={<MapPinIcon />} title="Address">
            <p>{contact.address.street}</p>
            <p>
              {contact.address.city}, {contact.address.region}{" "}
              {contact.address.postalCode}
            </p>
          </ContactCard>
          <ContactCard icon={<ClockIcon />} title="Opening hours">
            {siteConfig.hours.map((row) => (
              <p key={row.days}>
                <span className="font-semibold text-foreground">{row.days}:</span>{" "}
                {row.time}
              </p>
            ))}
          </ContactCard>
          <ContactCard icon={<PhoneIcon />} title="Call ahead">
            <p>{contact.phone}</p>
            <p>24/7 nurse line: {contact.emergencyPhone}</p>
          </ContactCard>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={directions} target="_blank" rel="noopener noreferrer" arrow>
            Get directions
          </ButtonLink>
          <ButtonLink href="/book" variant="outline">
            Book a visit
          </ButtonLink>
        </div>
      </section>
      <CtaBanner />
    </main>
  );
}
