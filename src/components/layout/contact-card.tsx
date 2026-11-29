import type { ReactNode } from "react";

/** One labelled piece of contact information, shown as a card. */
export function ContactCard({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-card border bg-card p-6 shadow-soft">
      <div className="flex size-11 items-center justify-center rounded-xl bg-soft text-primary">
        {icon}
      </div>
      <h2 className="mt-4 font-display text-lg font-bold text-foreground">{title}</h2>
      <div className="mt-2 space-y-1 text-[15px] leading-relaxed text-muted-foreground">
        {children}
      </div>
    </div>
  );
}
