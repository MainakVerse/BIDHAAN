"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  X, Mail, Lock, User, Eye, EyeOff, ArrowRight, ShieldCheck, HeartPulse,
  FileLock2, Stethoscope, CircleCheck, LogIn, UserPlus, Loader2,
} from "lucide-react";

type Mode = "login" | "signup";

const perks = [
  { Icon: ShieldCheck, text: "Consent-first records" },
  { Icon: FileLock2, text: "Encrypted end to end" },
  { Icon: Stethoscope, text: "One record, every doctor" },
];

export default function SignInModal() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("login");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function close() {
    setOpen(false);
    setTimeout(() => { setDone(false); setErrors({}); setBusy(false); }, 300);
  }
  function switchMode(m: Mode) { setMode(m); setErrors({}); setShow(false); }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const id = String(f.get("id") ?? "").trim();
    const pw = String(f.get("password") ?? "");
    const name = String(f.get("name") ?? "").trim();
    const err: Record<string, string> = {};
    if (mode === "signup" && name.length < 2) err.name = "Enter your full name";
    if (!id) err.id = "Enter your email or ID";
    else if (id.includes("@") && !/^\S+@\S+\.\S+$/.test(id)) err.id = "Email looks wrong";
    if (pw.length < 8) err.password = "Minimum 8 characters";
    setErrors(err);
    if (Object.keys(err).length) return;
    setBusy(true);
    try {
      const res = await fetch(login ? "/api/auth/login" : "/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, password: pw, name }),
      });
      const data = await res.json();
      if (!res.ok) { setErrors(data.errors ?? { id: "Something went wrong" }); setBusy(false); return; }
      setBusy(false); setDone(true);
      setTimeout(() => { window.location.href = data.next ?? "/modules"; }, 700);
    } catch {
      setErrors({ id: "Network error. Try again." }); setBusy(false);
    }
  }

  const login = mode === "login";

  const modal = (
    <AnimatePresence>
      {open && (
        <motion.div
          className="am-back"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <motion.div
            className="am-card" role="dialog" aria-modal="true" aria-label={login ? "Sign in" : "Sign up"}
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            {/* infographic side */}
            <div className="am-side">
              <div className="am-blob b1" /><div className="am-blob b2" />
              <motion.div
                className="am-hero"
                animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <motion.span className="am-ring" animate={{ scale: [1, 1.6], opacity: [0.5, 0] }} transition={{ repeat: Infinity, duration: 2.4 }} />
                <ShieldCheck className="am-shield" strokeWidth={1.6} />
                <HeartPulse className="am-pulse" strokeWidth={2.4} />
              </motion.div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3>{login ? "Welcome back" : "Join Bidhaan"}</h3>
                  <p>{login ? "Pick up where your care left off." : "Create your health identity in a minute."}</p>
                </motion.div>
              </AnimatePresence>
              <ul>
                {perks.map(({ Icon, text }, i) => (
                  <motion.li
                    key={text}
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + i * 0.1 }}
                  >
                    <span><Icon strokeWidth={2.2} /></span>{text}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* form side */}
            <div className="am-main">
              <button className="am-x" onClick={close} aria-label="Close"><X strokeWidth={2.4} /></button>

              {/* toggle */}
              <div className="am-tabs" role="tablist">
                <motion.span
                  className="am-thumb"
                  animate={{ x: login ? "0%" : "100%" }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
                <button role="tab" aria-selected={login} className={login ? "on" : ""} onClick={() => switchMode("login")}>
                  <LogIn strokeWidth={2.4} /> Login
                </button>
                <button role="tab" aria-selected={!login} className={!login ? "on" : ""} onClick={() => switchMode("signup")}>
                  <UserPlus strokeWidth={2.4} /> Sign up
                </button>
              </div>

              <AnimatePresence mode="wait">
                {done ? (
                  <motion.div
                    key="done" className="am-done"
                    initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.15, type: "spring", stiffness: 300, damping: 15 }}>
                      <CircleCheck strokeWidth={1.6} />
                    </motion.div>
                    <h4>{login ? "You are signed in" : "Account created"}</h4>
                    <p>Taking you to your modules.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key={mode} onSubmit={onSubmit} noValidate
                    initial={{ opacity: 0, x: login ? -30 : 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: login ? 30 : -30 }}
                    transition={{ duration: 0.22 }}
                  >
                    <h2>{login ? "Sign in to your account" : "Create your account"}</h2>
                    <p className="am-sub">{login ? "Use your email or Bidhaan ID." : "Just a few details to begin."}</p>

                    {!login && (
                      <Field icon={User} name="name" label="Full name" placeholder="As on your ID" autoComplete="name" error={errors.name} delay={0.05} />
                    )}
                    <Field icon={Mail} name="id" label="Email / ID" placeholder="you@example.com or BID-12345" autoComplete="username" error={errors.id} delay={0.1} />
                    <Field
                      icon={Lock} name="password" label="Password" placeholder="Min 8 characters"
                      type={show ? "text" : "password"} autoComplete={login ? "current-password" : "new-password"}
                      error={errors.password} delay={0.15}
                      trailing={
                        <button type="button" className="am-eye" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}>
                          {show ? <EyeOff strokeWidth={2.2} /> : <Eye strokeWidth={2.2} />}
                        </button>
                      }
                    />

                    <motion.button
                      className="am-submit" disabled={busy}
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    >
                      {busy ? <Loader2 className="am-spin" strokeWidth={2.6} /> : <>{login ? "Sign in" : "Create account"} <ArrowRight strokeWidth={2.6} /></>}
                    </motion.button>

                    <p className="am-swap">
                      {login ? "New to Bidhaan?" : "Already have an account?"}{" "}
                      <button type="button" onClick={() => switchMode(login ? "signup" : "login")}>
                        {login ? "Sign up" : "Login"}
                      </button>
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button type="button" className="signin" onClick={() => setOpen(true)}>Sign in</button>
      {mounted && createPortal(modal, document.body)}
    </>
  );
}

function Field({
  icon: Icon, label, name, placeholder, type = "text", autoComplete, error, trailing, delay = 0,
}: {
  icon: React.ComponentType<{ strokeWidth?: number }>;
  label: string; name: string; placeholder: string; type?: string;
  autoComplete?: string; error?: string; trailing?: React.ReactNode; delay?: number;
}) {
  return (
    <motion.label
      className={"am-field" + (error ? " err" : "")}
      initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
    >
      <span className="am-lbl">{label}</span>
      <span className="am-box">
        <Icon strokeWidth={2.2} />
        <input name={name} type={type} placeholder={placeholder} autoComplete={autoComplete} />
        {trailing}
      </span>
      <AnimatePresence>
        {error && (
          <motion.em initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
            {error}
          </motion.em>
        )}
      </AnimatePresence>
    </motion.label>
  );
}
