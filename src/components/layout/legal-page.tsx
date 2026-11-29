import { PageHero } from "@/components/layout/page-hero";
import { InfoSection, InfoSections } from "@/components/layout/info-page";
import { siteConfig } from "../../../site.config";
import type { LegalPageContent } from "@/data/legal";

export function LegalPage({ page }: { page: LegalPageContent }) {
  return (
    <main id="main">
      <PageHero
        title={page.title}
        description={page.description}
        crumbs={[{ label: "Home", href: "/" }, { label: page.title }]}
      />
      <InfoSections>
        <p className="text-sm font-medium text-muted-foreground">
          Last updated {page.updated}
        </p>
        {page.sections.map((section) => (
          <InfoSection key={section.heading} title={section.heading}>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </InfoSection>
        ))}
        <InfoSection title="Contact us">
          <p>
            Questions about this page? Email{" "}
            <a
              className="font-semibold text-primary underline-offset-4 hover:underline"
              href={`mailto:${siteConfig.contact.email}`}
            >
              {siteConfig.contact.email}
            </a>{" "}
            or call {siteConfig.contact.phone}.
          </p>
        </InfoSection>
      </InfoSections>
    </main>
  );
}
