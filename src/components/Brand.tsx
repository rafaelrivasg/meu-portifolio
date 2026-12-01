interface BrandProps {
  name: string;
  label: string;
  initials: string;
}

export function Brand({ name, label, initials }: BrandProps) {
  return (
    <a className="wordmark" href="#inicio" aria-label={name + ", início"}>
      <span className="brand-monogram" aria-hidden="true">{initials}</span>
      <span className="brand-label">{label}</span>
    </a>
  );
}
