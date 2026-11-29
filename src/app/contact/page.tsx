import type { Metadata } from "next";
import { ContactCard } from "@/components/layout/contact-card";
import { PageHero } from "@/components/layout/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { breadcrumbJsonLd, graphJsonLd } from "@/lib/seo/json-ld";
import { siteConfig } from "../../../site.config";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Call, email or visit Lumora Health. Opening hours, our 24/7 nurse line and how to reach the clinic.",
  alternates: { canonical: "/contact" },
};

const { contact } = siteConfig;
const link = "font-semibold text-primary underline-offset-4 hover:underline";

export default function ContactPage() {
  return (
    <main id="main">
      <JsonLd
        data={graphJsonLd([
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact us", path: "/contact" },
          ]),
        ])}
      />
      <PageHero
        eyebrow="Contact us"
        title="We are here to help"
        description="Call, email or visit. For a quick answer about symptoms, our nurse line is open day and night."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact us" }]}
      />
      <section className="mx-auto max-w-7xl px-5 py-14 sm:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <ContactCard icon={<PhoneIcon />} title="Call us">
            <p>
              <a className={link} href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>
                {contact.phone}
              </a>
            </p>
            <p>
              24/7 nurse line:{" "}
              <a
                className={link}
                href={`tel:${contact.emergencyPhone.replace(/[^\d+]/g, "")}`}
              >
                {contact.emergencyPhone}
              </a>
            </p>
          </ContactCard>
          <ContactCard icon={<MailIcon />} title="Email">
            <p>
              <a className={link} href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </p>
          </ContactCard>
          <ContactCard icon={<MapPinIcon />} title="Visit">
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
        </div>
        <p className="mt-8 rounded-2xl border bg-card px-5 py-4 text-sm text-muted-foreground">
          If you are experiencing a medical emergency, call{" "}
          <strong className="text-foreground">911</strong> right away.
        </p>
      </section>
    </main>
  );
}
