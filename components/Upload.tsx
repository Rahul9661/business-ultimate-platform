"use client";
import { useState } from "react";
export default function Upload({ onDone }: { onDone: (url: string) => void }) {
  const [b, setB] = useState(false); const [e, setE] = useState("");
  async function up(f?: File) {
    if (!f) return; setB(true); setE(""); const fd = new FormData(); fd.append("file", f);
    const r = await fetch("/api/admin/upload", { method: "POST", body: fd }); const j = await r.json();
    r.ok ? onDone(j.url) : setE(j.error); setB(false);
  }
  return (<span className="text-sm"><input type="file" accept="image/*" disabled={b} onChange={(x) => up(x.target.files?.[0])} />{b && "Uploading..."}{e && <b className="text-red-600"> {e}</b>}</span>);
}
