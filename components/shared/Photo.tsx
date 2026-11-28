"use client";

import { useState } from "react";

/**
 * <img> with a soft gradient fallback, so a missing/blocked photo never leaves a broken icon.
 * `src` comes from img() in data/images.ts.
 */
export default function Photo({
  src, alt, className = "", priority = false,
}: { src: string; alt: string; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div role="img" aria-label={alt} className={`bg-gradient-to-br from-slate-300 via-slate-200 to-taxi-50 ${className}`} />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
