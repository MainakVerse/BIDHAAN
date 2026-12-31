"use client";
import { useCallback, useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, Plus, Upload, Sparkles, Lock, FileText } from "lucide-react";
import { Logo } from "./icons";

const DARK = "#0f6b5c", GREEN = "#0e9a7c";

function Tick({ x, y, s = 30 }: { x: number; y: number; s?: number }) {
  return <Check x={x} y={y} width={s} height={s} stroke={GREEN} strokeWidth={3.4} />;
}
function Dot({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={GREEN} />
      <Check x={cx - r * 0.62} y={cy - r * 0.62} width={r * 1.24} height={r * 1.24} stroke="#fff" strokeWidth={3.6} />
    </g>
  );
}

function Art1() {
  return (
    <svg viewBox="0 0 440 230" className="pf-art" aria-hidden>
      <path d="M40 150 C30 90 90 60 170 62 C250 40 360 40 420 90 C455 125 440 190 380 212 L120 218 C70 215 45 190 40 150Z" fill="#dcebf8" />
      {/* ABHA card */}
      <rect x="150" y="65" width="262" height="125" rx="12" fill="#f1f8fc" stroke="#cfe2ec" strokeWidth="2" />
      <rect x="226" y="82" width="58" height="62" rx="10" fill="#dff0f4" />
      <image href="/images/abha-avatar.png" x="229" y="85" width="53" height="58" />
      <text x="297" y="116" fontSize="29" fontWeight="800" fill="#0d1b1a" fontFamily="inherit">ABHA</text>
      <rect x="297" y="122" width="96" height="8" rx="4" fill="#a8cdd3" />
      <rect x="297" y="140" width="72" height="8" rx="4" fill="#bcdadf" />
      <rect x="231" y="158" width="124" height="8" rx="4" fill="#bcdadf" />
      <circle cx="387" cy="172" r="25" fill="#fff" />
      <Dot cx={387} cy={172} r={21} />
      {/* phone */}
      <rect x="68" y="3" width="150" height="219" rx="24" fill="#fff" stroke={DARK} strokeWidth="6" />
      <path d="M118 3 H168 V10 Q168 17 161 17 H125 Q118 17 118 10Z" fill={DARK} />
      <path d="M110 62 L143 50 L176 62 V92 C176 112 160 126 143 134 C126 126 110 112 110 92Z" fill="#0f7d68" />
      <Check x={125} y={68} width={36} height={36} stroke="#fff" strokeWidth={3.2} />
      <rect x="92" y="156" width="102" height="24" rx="8" fill="#d7ebf6" />
      <text x="143" y="175" fontSize="22" fontWeight="800" fill="#0d1b1a" textAnchor="middle" letterSpacing="3" fontFamily="inherit">*****</text>
    </svg>
  );
}

function Art2() {
  return (
    <svg viewBox="0 0 400 245" className="pf-art" aria-hidden>
      <circle cx="302" cy="125" r="104" fill="#dcf2e6" />
      <ellipse cx="105" cy="170" rx="105" ry="68" fill="#d2eedf" />
      {/* clipboard */}
      <rect x="93" y="25" width="182" height="215" rx="22" fill="#fff" stroke={DARK} strokeWidth="6" />
      <rect x="143" y="2" width="82" height="34" rx="12" fill={DARK} />
      <circle cx="184" cy="13" r="7" fill="#e7f6f0" />
      <circle cx="183" cy="78" r="28" fill={DARK} />
      <Plus x={163} y={58} width={40} height={40} stroke="#fff" strokeWidth={3.4} />
      {[135, 172, 209].map((y, i) => (
        <g key={y}>
          <Tick x={116} y={y - 16} s={30} />
          <rect x="160" y={y - 9} width={i === 0 ? 82 : 82} height="8" rx="4" fill="#8fd1bf" />
          <rect x="160" y={y + 5} width={i === 0 ? 56 : 52} height="7" rx="3.5" fill="#bfe3d8" />
        </g>
      ))}
      {/* heart */}
      <g transform="translate(246 128)">
        <path d="M60 106 C8 68 -4 38 18 18 C38 2 56 10 60 26 C64 10 82 2 102 18 C124 38 112 68 60 106Z" fill={GREEN} stroke="#fff" strokeWidth="6" strokeLinejoin="round" />
        <polyline points="14,54 40,54 50,34 62,76 73,48 80,54 106,54" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function Art3() {
  return (
    <svg viewBox="0 0 495 240" className="pf-art" aria-hidden>
      <ellipse cx="290" cy="105" rx="130" ry="85" fill="#dcf1e8" />
      <g transform="rotate(-8 50 120)">
        <rect x="8" y="35" width="108" height="170" rx="10" fill="#dfe9f1" />
        {[62, 80, 98, 116].map((y) => <rect key={y} x="22" y={y} width="70" height="7" rx="3.5" fill="#c9d8e3" />)}
      </g>
      <g transform="rotate(9 230 120)">
        <rect x="190" y="45" width="86" height="160" rx="10" fill="#e3edf4" />
        {[72, 90, 108, 126].map((y) => <rect key={y} x="238" y={y} width="30" height="7" rx="3.5" fill="#c9d8e3" />)}
      </g>
      {/* front doc */}
      <path d="M72 15 H170 L226 72 V208 Q226 222 212 222 H72 Q60 222 60 208 V27 Q60 15 72 15Z" fill="#fff" stroke="#bfdad2" strokeWidth="3" />
      <path d="M170 15 V60 Q170 72 182 72 H226Z" fill="#dcefe9" stroke="#bfdad2" strokeWidth="3" strokeLinejoin="round" />
      <rect x="98" y="42" width="18" height="48" rx="5" fill={GREEN} />
      <rect x="83" y="57" width="48" height="18" rx="5" fill={GREEN} />
      {[110, 130, 152, 172, 192].map((y, i) => (
        <rect key={y} x="85" y={y} width={i < 2 ? 118 : i === 2 ? 96 : 60} height="8" rx="4" fill={i < 2 ? "#8fd1bf" : "#bfe3d8"} />
      ))}
      <circle cx="203" cy="192" r="45" fill="#fff" />
      <circle cx="203" cy="192" r="38" fill={GREEN} />
      <Upload x={185} y={174} width={36} height={36} stroke="#fff" strokeWidth={2.8} />
      {/* AI extracted card */}
      <rect x="296" y="28" width="196" height="196" rx="16" fill="#fff" stroke="#e3efea" strokeWidth="2" />
      <Sparkles x={312} y={44} width={30} height={30} stroke={GREEN} strokeWidth={2.4} fill={GREEN} />
      <text x="356" y="68" fontSize="20" fontWeight="600" fill="#0d1b1a" fontFamily="inherit">AI Extracted</text>
      <line x1="312" y1="88" x2="478" y2="88" stroke="#e3efea" strokeWidth="2" />
      {["Medications", "Diagnoses", "Reports"].map((t, i) => (
        <g key={t}>
          <Dot cx={329} cy={114 + i * 39} r={13} />
          <text x="356" y={121 + i * 39} fontSize="19" fill="#27413b" fontFamily="inherit">{t}</text>
        </g>
      ))}
    </svg>
  );
}

type Profile = Record<string, string | number | boolean | null>;
type Errors = Record<string, string>;

const steps = [
  { n: 1, title: "Verify & Link Identity", desc: ["Create your account, give consent", "and link your ABHA (optional)."], Art: Art1, cls: "s1", cta: "Next" },
  { n: 2, title: "Complete Your Health Profile", desc: ["Add your personal, contact and health", "information."], Art: Art2, cls: "s2", cta: "Next" },
  { n: 3, title: "Upload & Verify Records", desc: ["Upload existing medical records and", "verify the AI-extracted information."], Art: Art3, cls: "s3", cta: "Verify & Complete" },
];

function F({ label, name, p, err, span = 3, type = "text", ph, children }: {
  label: string; name: string; p: Profile; err?: string; span?: number; type?: string; ph?: string; children?: React.ReactNode;
}) {
  const def = (p[name] as string) ?? "";
  return (
    <div className="pf-f" style={{ gridColumn: `span ${span}` }}>
      <label htmlFor={`f-${name}`}>{label}</label>
      {children ?? <input id={`f-${name}`} name={name} type={type} placeholder={ph} defaultValue={def} />}
      {err && <em>{err}</em>}
    </div>
  );
}

function Form1({ p, e }: { p: Profile; e: Errors }) {
  return (
    <div className="pf-grid">
      <F label="Mobile number" name="mobile" p={p} err={e.mobile} span={6} ph="10 digit mobile number" />
      <F label="ABHA number (optional)" name="abha" p={p} err={e.abha} span={6} ph="14 digit ABHA number" />
      <div className="pf-f" style={{ gridColumn: "span 6" }}>
        <label className="pf-check">
          <input type="checkbox" name="consent" defaultChecked={!!p.consent} />
          <span>I agree to share my records only with doctors and hospitals I approve. I can withdraw consent any time.</span>
        </label>
        {e.consent && <em>{e.consent}</em>}
      </div>
    </div>
  );
}

function Form2({ p, e }: { p: Profile; e: Errors }) {
  const sel = (name: string, opts: string[], ph: string) => (
    <select id={`f-${name}`} name={name} defaultValue={(p[name] as string) ?? ""}>
      <option value="">{ph}</option>
      {opts.map((o) => <option key={o}>{o}</option>)}
    </select>
  );
  return (
    <div className="pf-grid">
      <F label="Date of birth" name="dob" type="date" p={p} err={e.dob} span={2} />
      <F label="Gender" name="gender" p={p} err={e.gender} span={2}>{sel("gender", ["Female", "Male", "Other"], "Select")}</F>
      <F label="Blood group" name="blood_group" p={p} err={e.blood_group} span={2}>{sel("blood_group", ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"], "Select")}</F>
      <F label="Address" name="address" p={p} err={e.address} span={6} ph="House, street, area" />
      <F label="City" name="city" p={p} err={e.city} ph="City" />
      <F label="PIN code" name="pincode" p={p} err={e.pincode} ph="6 digits" />
      <F label="Emergency contact name" name="emergency_name" p={p} err={e.emergency_name} ph="Full name" />
      <F label="Emergency contact mobile" name="emergency_phone" p={p} err={e.emergency_phone} ph="10 digits" />
      <F label="Health conditions" name="conditions" p={p} ph="e.g. Diabetes" />
      <F label="Allergies" name="allergies" p={p} ph="e.g. Penicillin" />
    </div>
  );
}

function Form3({ e, files, setFiles }: { e: Errors; files: File[]; setFiles: (f: File[]) => void }) {
  return (
    <div className="pf-grid">
      <div className="pf-f" style={{ gridColumn: "span 6" }}>
        <label className="pf-drop" htmlFor="f-files">
          <Upload strokeWidth={2} />
          <b>Choose medical records</b>
          <span>PDF, JPG or PNG. Optional, you can add more later.</span>
        </label>
        <input id="f-files" type="file" multiple accept=".pdf,image/*" hidden
          onChange={(ev) => setFiles(Array.from(ev.target.files ?? []))} />
        {files.length > 0 && (
          <ul className="pf-files">
            {files.slice(0, 3).map((f) => <li key={f.name + f.size}><FileText strokeWidth={2} />{f.name}</li>)}
            {files.length > 3 && <li className="more">+{files.length - 3} more</li>}
          </ul>
        )}
      </div>
      <div className="pf-f" style={{ gridColumn: "span 6" }}>
        <label className="pf-check">
          <input type="checkbox" name="confirm" />
          <span>I have reviewed my details and confirm they are correct.</span>
        </label>
        {e.confirm && <em>{e.confirm}</em>}
      </div>
    </div>
  );
}

export default function PatientFlow() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [done, setDone] = useState<boolean[]>([false, false, false]);
  const [open, setOpen] = useState<number | null>(null);
  const [tick, setTick] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [files, setFiles] = useState<File[]>([]);
  const [shake, setShake] = useState<number | null>(null);

  const load = useCallback(async () => {
    const r = await fetch("/api/patient");
    if (!r.ok) return;
    const d = await r.json();
    setProfile(d.profile); setDone(d.done);
  }, []);
  useEffect(() => { load(); }, [load]);

  const active = done.findIndex((d) => !d);

  function openCard(i: number) {
    if (tick !== null) return;
    if (i > 0 && !done[i - 1]) { setShake(i); setTimeout(() => setShake(null), 500); return; }
    setErrors({}); setOpen(i);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>, i: number) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body: Record<string, unknown> = Object.fromEntries(fd.entries());
    body.step = i + 1;
    if (i === 0) body.consent = !!fd.get("consent");
    if (i === 2) { body.confirm = !!fd.get("confirm"); body.files = files.map((f) => ({ name: f.name, size: f.size, type: f.type })); }
    setBusy(true);
    try {
      const r = await fetch("/api/patient/step", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const d = await r.json();
      if (!r.ok) { setErrors(d.errors ?? { form: "Something went wrong" }); setBusy(false); return; }
      setErrors({}); setBusy(false); setTick(i);
      setTimeout(async () => {
        if (i === 2) { window.location.href = "/dashboard"; return; }
        await load(); setOpen(null); setTick(null);
      }, 1100);
    } catch { setErrors({ form: "Network error. Try again." }); setBusy(false); }
  }

  const p = profile ?? {};
  return (
    <div className="pf-stage">
      <header className="pf-head">
        <div className="pf-brand"><Logo size={75} /><span>Bidhaan</span></div>
        <h1>Patient Registration — 3 Steps</h1>
        <p>Create your account and build your health profile, with AI assistance, in just 3 steps.</p>
      </header>
      <div className="pf-row">
        {steps.map((s, i) => {
          const locked = i > 0 && !done[i - 1];
          const flipped = open === i;
          return (
            <div key={s.n} className="pf-cell">
              <div className={`pf-card${flipped ? " flipped" : ""}${shake === i ? " shake" : ""}`}>
                {/* front */}
                <section
                  className={`pf-face ${s.cls}${i === active && !flipped ? " blink" : ""}${locked ? " locked" : ""}`}
                  role="button" tabIndex={flipped ? -1 : 0} inert={flipped}
                  onClick={() => openCard(i)}
                  onKeyDown={(ev) => (ev.key === "Enter" || ev.key === " ") && (ev.preventDefault(), openCard(i))}
                >
                  <div className="pf-top">
                    <span className="pf-num">{s.n}</span>
                    <div>
                      <h2>{s.title}</h2>
                      <p>{s.desc[0]}<br />{s.desc[1]}</p>
                    </div>
                  </div>
                  <div className="pf-artwrap"><s.Art /></div>
                  {done[i] && (
                    <motion.span key={`d${i}-${tick === null}`} className="pf-done" initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 380, damping: 14 }} aria-label="Completed">
                      <Check strokeWidth={4} />
                    </motion.span>
                  )}
                  {locked && <span className="pf-lock"><Lock strokeWidth={2.4} /></span>}
                </section>
                {/* back: form */}
                <form className={`pf-face pf-bk ${s.cls}`} inert={!flipped} noValidate onSubmit={(ev) => submit(ev, i)}>
                  <div className="pf-btop">
                    <span className="pf-num sm">{s.n}</span>
                    <h2>{s.title}</h2>
                    <button type="button" className="pf-cancel" onClick={() => { setOpen(null); setErrors({}); }}>Back</button>
                  </div>
                  {i === 0 && <Form1 p={p} e={errors} />}
                  {i === 1 && <Form2 p={p} e={errors} />}
                  {i === 2 && <Form3 e={errors} files={files} setFiles={setFiles} />}
                  {errors.form && <em className="pf-ferr">{errors.form}</em>}
                  <button className="pf-next" disabled={busy || tick !== null}>{busy ? "Saving…" : s.cta}<ArrowRight strokeWidth={2.6} /></button>
                  {tick === i && (
                    <motion.div className="pf-tick" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <motion.svg viewBox="0 0 100 100" initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16 }}>
                        <motion.circle cx="50" cy="50" r="42" fill="none" stroke="#0e9a7c" strokeWidth="7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45 }} />
                        <motion.path d="M30 52 L45 66 L71 36" fill="none" stroke="#0e9a7c" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.35 }} />
                      </motion.svg>
                    </motion.div>
                  )}
                </form>
              </div>
              {i < 2 && <ArrowRight className="pf-arrow" strokeWidth={2} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
