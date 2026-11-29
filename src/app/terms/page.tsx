import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { legalPages } from "@/data/legal";

const page = legalPages["terms"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <LegalPage page={page} />;
}
