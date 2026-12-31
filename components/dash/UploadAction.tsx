"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Upload } from "lucide-react";

export default function UploadAction() {
  const ref = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setBusy(true);
    await fetch("/api/patient/records", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ files: files.map((f) => ({ name: f.name, size: f.size, type: f.type })) }),
    });
    setBusy(false); e.target.value = "";
    router.refresh();
  }
  return (
    <>
      <button type="button" className="dx-qa" onClick={() => ref.current?.click()} disabled={busy}>
        <Upload strokeWidth={1.8} /><span>{busy ? "Saving…" : <>Upload<br />medical document</>}</span>
      </button>
      <input ref={ref} type="file" multiple accept=".pdf,image/*" hidden onChange={onPick} />
    </>
  );
}
