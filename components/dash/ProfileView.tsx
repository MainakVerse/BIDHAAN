"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Pencil, CircleCheck, Download, User, MapPin, Phone, IdCard, HeartPulse, ClipboardList, Users, FileText, Check,
} from "lucide-react";

export type ProfileData = {
  name: string; bidhaanId: string; email: string; mobile: string; abha: string; abhaFmt: string; abhaAddress: string;
  dobIso: string; dob: string; gender: string; blood: string; marital: string; occupation: string; language: string;
  address: string; city: string; pincode: string; emName: string; emRelation: string; emPhone: string;
  conditions: string; allergies: string; medicalHistory: string; familyHistory: string;
  records: { name: string; size: string; date: string }[];
};

const TABS = [
  { key: "personal", label: "Personal Details", Icon: User },
  { key: "health", label: "Health Information", Icon: HeartPulse },
  { key: "history", label: "Medical History", Icon: ClipboardList },
  { key: "family", label: "Family History", Icon: Users },
] as const;

type Def = { label: string; type?: "date" | "select" | "area"; opts?: string[]; ph?: string; digits?: boolean };
const DEFS: Record<string, Def> = {
  name: { label: "Full name" }, email: { label: "Email address" }, mobile: { label: "Mobile number", digits: true },
  dob: { label: "Date of birth", type: "date" },
  gender: { label: "Gender", type: "select", opts: ["Female", "Male", "Other"] },
  marital_status: { label: "Marital status", type: "select", opts: ["Single", "Married", "Divorced", "Widowed"] },
  occupation: { label: "Occupation" }, language: { label: "Preferred language" },
  address: { label: "Address" }, city: { label: "City" }, pincode: { label: "PIN code", digits: true },
  emergency_name: { label: "Name" }, emergency_relation: { label: "Relation" }, emergency_phone: { label: "Mobile", digits: true },
  abha: { label: "ABHA number", digits: true, ph: "14 digits" }, abha_address: { label: "ABHA address", ph: "name@abdm" },
  blood_group: { label: "Blood group", type: "select", opts: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] },
  conditions: { label: "Conditions", type: "area" }, allergies: { label: "Allergies", type: "area" },
  medical_history: { label: "Medical history", type: "area" }, family_history: { label: "Family history", type: "area" },
};
const GROUPS = {
  personal: ["name", "dob", "gender", "mobile", "email", "marital_status", "occupation", "language"],
  address: ["address", "city", "pincode"],
  emergency: ["emergency_name", "emergency_relation", "emergency_phone"],
  identity: ["abha", "abha_address"],
  health: ["blood_group", "conditions", "allergies"],
  history: ["medical_history"],
  family: ["family_history"],
} as const;
type GroupKey = keyof typeof GROUPS;

const toForm = (d: ProfileData): Record<string, string> => ({
  name: d.name, email: d.email, mobile: d.mobile, dob: d.dobIso, gender: d.gender, blood_group: d.blood,
  marital_status: d.marital, occupation: d.occupation, language: d.language, address: d.address, city: d.city,
  pincode: d.pincode, emergency_name: d.emName, emergency_relation: d.emRelation, emergency_phone: d.emPhone,
  abha: d.abha, abha_address: d.abhaAddress, conditions: d.conditions, allergies: d.allergies,
  medical_history: d.medicalHistory, family_history: d.familyHistory,
});

const val = (v: string) => (v ? v : <i className="pr-na">Not provided</i>);
const initials = (n: string) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

type Ctx = {
  f: Record<string, string>; err: Record<string, string>; editing: Set<GroupKey>; busy: boolean;
  set: (k: string, v: string) => void; start: (g: GroupKey) => void; cancel: (g: GroupKey) => void; save: () => void;
};

function Field({ k, ctx }: { k: string; ctx: Ctx }) {
  const def = DEFS[k];
  const v = ctx.f[k] ?? "";
  const on = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    ctx.set(k, def.digits ? e.target.value.replace(/\D/g, "") : e.target.value);
  return (
    <span className="pr-fld">
      {def.type === "select" ? (
        <select value={v} onChange={on} aria-label={def.label}><option value="">Select</option>{def.opts!.map((o) => <option key={o}>{o}</option>)}</select>
      ) : def.type === "area" ? (
        <textarea value={v} onChange={on} aria-label={def.label} placeholder={def.ph} />
      ) : (
        <input type={def.type === "date" ? "date" : "text"} value={v} onChange={on} aria-label={def.label} placeholder={def.ph}
          inputMode={def.digits ? "numeric" : undefined} />
      )}
      {ctx.err[k] && <em>{ctx.err[k]}</em>}
    </span>
  );
}

function Row({ k, label, view, ctx, edit }: { k: string; label?: string; view: React.ReactNode; ctx: Ctx; edit: boolean }) {
  return <div><span>{label ?? DEFS[k].label}</span>{edit ? <Field k={k} ctx={ctx} /> : <b>{view}</b>}</div>;
}

function Card({ g, Icon, title, ctx, editLabel = "Edit", children, cls = "" }: {
  g?: GroupKey; Icon: typeof User; title: string; ctx?: Ctx; editLabel?: string; children: React.ReactNode; cls?: string;
}) {
  const on = !!(g && ctx?.editing.has(g));
  return (
    <section className={`dx-card pr-card ${on ? "editing" : ""} ${cls}`}>
      <header><span className="pr-ic"><Icon strokeWidth={1.8} /></span><h2>{title}</h2>
        {g && ctx && (on ? (
          <span className="pr-acts">
            <button type="button" className="pr-mini ghost" onClick={() => ctx.cancel(g)} disabled={ctx.busy}>Cancel</button>
            <button type="button" className="pr-mini solid" onClick={ctx.save} disabled={ctx.busy}><Check strokeWidth={2.4} />{ctx.busy ? "Saving…" : "Save"}</button>
          </span>
        ) : <button type="button" className="pr-mini" onClick={() => ctx.start(g)}><Pencil strokeWidth={2} />{editLabel}</button>)}
      </header>
      <div className="pr-card-body">{children}</div>
    </section>
  );
}

export default function ProfileView({ data: d, qr }: { data: ProfileData; qr: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("personal");
  const [f, setF] = useState<Record<string, string>>(() => toForm(d));
  const [editing, setEditing] = useState<Set<GroupKey>>(new Set());
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const ctx: Ctx = {
    f, err, editing, busy,
    set: (k, v) => setF((s) => ({ ...s, [k]: v })),
    start: (g) => setEditing((s) => new Set(s).add(g)),
    cancel: (g) => {
      const base = toForm(d);
      setF((s) => ({ ...s, ...Object.fromEntries(GROUPS[g].map((k) => [k, base[k]])) }));
      setErr({});
      setEditing((s) => { const n = new Set(s); n.delete(g); return n; });
    },
    save: async () => {
      setBusy(true); setErr({});
      try {
        const r = await fetch("/api/patient/profile", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify(f) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) { setErr(j.errors ?? { form: "Could not save. Try again." }); return; }
        setEditing(new Set()); router.refresh();
      } catch { setErr({ form: "Network error. Try again." }); } finally { setBusy(false); }
    },
  };
  const any = editing.size > 0;
  const editAll = () => setEditing(new Set(Object.keys(GROUPS) as GroupKey[]));
  const cancelAll = () => { setF(toForm(d)); setErr({}); setEditing(new Set()); };
  const is = (g: GroupKey) => editing.has(g);
  const address = d.address ? `${d.address}${d.city ? `, ${d.city}` : ""}${d.pincode ? ` – ${d.pincode}` : ""}` : "";

  const emergency = (
    <Card g="emergency" Icon={Phone} title="Emergency Contact" ctx={ctx}>
      {is("emergency") ? (
        <div className="pr-3">{GROUPS.emergency.map((k) => <label key={k}><small>{DEFS[k].label}</small><Field k={k} ctx={ctx} /></label>)}</div>
      ) : d.emName ? <p className="pr-lines"><b>{d.emName}</b>{d.emRelation && ` (${d.emRelation})`}<br />{d.emPhone && `+91 ${d.emPhone}`}</p>
        : <p className="pr-lines">{val("")}</p>}
    </Card>
  );
  const identity = (
    <Card g="identity" Icon={IdCard} title="Health Identity" ctx={ctx} editLabel="Manage">
      <div className="pr-table">
        <Row k="abha" label="ABHA number" view={val(d.abhaFmt)} ctx={ctx} edit={is("identity")} />
        <Row k="abha_address" label="ABHA address" view={val(d.abhaAddress)} ctx={ctx} edit={is("identity")} />
        {!is("identity") && <div><span>Linking status</span>{d.abha ? <span className="pr-ok"><CircleCheck strokeWidth={2.4} />Linked</span> : <span className="pr-off">Not linked</span>}</div>}
      </div>
    </Card>
  );
  const notes = (g: GroupKey, k: string, Icon: typeof User, title: string, text: string) => (
    <Card g={g} Icon={Icon} title={title} ctx={ctx} cls="pr-tall">
      {is(g) ? <div className="pr-area"><Field k={k} ctx={ctx} /></div> : <p className="pr-lines big">{val(text)}</p>}
    </Card>
  );

  return (
    <div className="dx-body pr">
      <header className="pr-head">
        <div><h1>My Health Profile</h1><p>Your personal, contact and health information in one place.</p></div>
        {any ? (
          <div className="pr-hacts">
            {err.form && <em>{err.form}</em>}
            <button type="button" className="pr-edit ghost" onClick={cancelAll} disabled={busy}>Cancel</button>
            <button type="button" className="pr-edit" onClick={ctx.save} disabled={busy}><Check strokeWidth={2.4} />{busy ? "Saving…" : "Save changes"}</button>
          </div>
        ) : <button type="button" className="pr-edit" onClick={editAll}><Pencil strokeWidth={2} />Edit profile</button>}
      </header>

      <section className="dx-card pr-hero">
        <span className="pr-av">{initials(d.name)}</span>
        <div className="pr-who">
          <div className="pr-nm"><h2>{d.name}</h2>
            {d.abha ? <span className="dx-pill"><CircleCheck strokeWidth={2.4} />ABHA Linked</span> : <span className="dx-pill off">ABHA not linked</span>}
          </div>
          <div className="pr-facts">
            <div><small>ABHA number</small><b>{d.abhaFmt || "Not linked"}</b></div>
            <div><small>Date of birth</small><b>{d.dob || "—"}</b></div>
            <div><small>Gender</small><b>{d.gender || "—"}</b></div>
            <div><small>Blood group</small><b>{d.blood || "—"}</b></div>
          </div>
        </div>
        <div className="pr-idq">
          <div className="pr-qr" dangerouslySetInnerHTML={{ __html: qr }} aria-label="Health identity QR code" />
          <div><b>Health ID ({d.abha ? "ABHA" : "Bidhaan"})</b>
            <a href="/api/patient/card" download className="pr-dl"><Download strokeWidth={2} />Download card</a></div>
        </div>
      </section>

      <nav className="pr-tabs" role="tablist">
        {TABS.map(({ key, label, Icon }) => (
          <button key={key} type="button" role="tab" aria-selected={tab === key} className={tab === key ? "on" : ""} onClick={() => setTab(key)}>
            <Icon strokeWidth={1.7} />{label}
          </button>
        ))}
      </nav>

      <div className="pr-pane">
        {tab === "personal" && <>
          <Card g="personal" Icon={User} title="Personal Information" ctx={ctx} cls="pr-tall">
            <div className="pr-table">
              <Row k="name" view={d.name} ctx={ctx} edit={is("personal")} />
              <Row k="dob" label="Date of birth" view={val(d.dob)} ctx={ctx} edit={is("personal")} />
              <Row k="gender" view={val(d.gender)} ctx={ctx} edit={is("personal")} />
              <Row k="mobile" view={val(d.mobile ? `+91 ${d.mobile}` : "")} ctx={ctx} edit={is("personal")} />
              <Row k="email" label="Email address" view={d.email} ctx={ctx} edit={is("personal")} />
              <Row k="marital_status" view={val(d.marital)} ctx={ctx} edit={is("personal")} />
              <Row k="occupation" view={val(d.occupation)} ctx={ctx} edit={is("personal")} />
              <Row k="language" view={val(d.language)} ctx={ctx} edit={is("personal")} />
            </div>
          </Card>
          <div className="pr-col">
            <Card g="address" Icon={MapPin} title="Address" ctx={ctx}>
              {is("address") ? (
                <div className="pr-addr">
                  <label className="w"><small>Address</small><Field k="address" ctx={ctx} /></label>
                  <label><small>City</small><Field k="city" ctx={ctx} /></label>
                  <label><small>PIN code</small><Field k="pincode" ctx={ctx} /></label>
                </div>
              ) : <p className="pr-lines">{val(address)}</p>}
            </Card>
            {emergency}
            {identity}
          </div>
        </>}
        {tab === "health" && <>
          <Card g="health" Icon={HeartPulse} title="Health Information" ctx={ctx} cls="pr-tall">
            <div className="pr-table">
              <Row k="blood_group" view={val(d.blood)} ctx={ctx} edit={is("health")} />
              <Row k="conditions" view={val(d.conditions)} ctx={ctx} edit={is("health")} />
              <Row k="allergies" view={val(d.allergies)} ctx={ctx} edit={is("health")} />
            </div>
          </Card>
          <div className="pr-col">{emergency}{identity}</div>
        </>}
        {tab === "history" && <>
          {notes("history", "medical_history", ClipboardList, "Medical History", d.medicalHistory)}
          <Card Icon={FileText} title="Recent records" cls="pr-tall">
            {d.records.length ? <ul className="pr-files">{d.records.map((r, i) => <li key={i}><FileText strokeWidth={1.8} /><span>{r.name}</span><small>{r.size && `${r.size} · `}{r.date}</small></li>)}</ul>
              : <p className="pr-lines">{val("")}</p>}
          </Card>
        </>}
        {tab === "family" && <>
          {notes("family", "family_history", Users, "Family History", d.familyHistory)}
          <div className="pr-col">{emergency}{identity}</div>
        </>}
      </div>
    </div>
  );
}
