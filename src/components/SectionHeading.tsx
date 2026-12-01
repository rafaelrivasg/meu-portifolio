import type { ReactNode } from "react";

export function SectionHeading({ label, children, id }: { label: string; children: ReactNode; id: string }) {
  return <div className="section-heading"><p className="eyebrow">{label}</p><h2 id={id}>{children}</h2></div>;
}
