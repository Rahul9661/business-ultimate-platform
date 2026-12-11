"use client";
import { useEffect } from "react";
export default function ViewContent({ title }: { title: string }) {
  useEffect(() => {
    (window as any).fbq?.("track", "ViewContent", { content_name: title }); // no personal data
    navigator.sendBeacon("/api/track", new Blob([JSON.stringify({ type: "product", path: location.pathname, label: title, vid: localStorage.getItem("vid") || "" })], { type: "application/json" }));
  }, [title]);
  return null;
}
