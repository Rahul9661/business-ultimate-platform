"use client";
import { useState } from "react";
export default function Img({ src, alt = "", className = "", eager }: { src?: string; alt?: string; className?: string; eager?: boolean }) {
  const [bad, setBad] = useState(false);
  if (!src || bad) return <div role="img" aria-label={alt} className={`${className} bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500`} />;
  return <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} onError={() => setBad(true)} className={className} />;
}
