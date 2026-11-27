import type { ReactNode } from "react";

/** A narrow reading column for text-heavy pages such as policies and billing information. */
export function InfoSections({ children }: { children: ReactNode }) {
  return (
    <section className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
      <div className="space-y-10">{children}</div>
    </section>
  );
}

export function InfoSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-foreground">{title}</h2>
      <div className="mt-3 space-y-3 text-[16px] leading-relaxed text-muted-foreground">
        {children}
      </div>
    </div>
  );
}
