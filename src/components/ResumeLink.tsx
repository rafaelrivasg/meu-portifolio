import type { ReactNode } from "react";
import type { Portfolio } from "../data/portfolio";

export function ResumeLink({ resume, className, children }: {
  resume: Portfolio["resume"];
  className?: string;
  children: ReactNode;
}) {
  if (!resume.src.trim()) return null;
  return <a href={resume.src} download={resume.filename} className={className}>{children}</a>;
}
