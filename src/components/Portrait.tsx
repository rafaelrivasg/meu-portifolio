import { useState } from "react";

interface PortraitProps {
  src: string;
  alt: string;
}

export function Portrait({ src, alt }: PortraitProps) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;

  return (
    <figure className="portrait">
      <img src={src} alt={alt} width="800" height="800" loading="lazy" onError={() => setFailed(true)} />
    </figure>
  );
}
