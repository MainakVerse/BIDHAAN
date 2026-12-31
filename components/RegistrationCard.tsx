"use client";
import { useState } from "react";

type Errors = Record<string, string>;

export default function RegistrationCard() {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "busy" | "done" | "fail">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = Object.fromEntries(f.entries());
    body.consent = f.get("consent") ? "yes" : "";
    setState("busy");
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.errors ?? {});
        setState("idle");
        return;
      }
      window.location.href = data.next ?? "/modules";
      return;
    } catch {
      setState("fail");
    }
  }

  if (state === "done") {
    return (
      <div className="app">
        <div className="appbar"><span>Bidhaan</span><span className="step">Done</span></div>
        <div className="appbody done">
          <h2>You are registered</h2>
          <p>Your record is created. Nothing is shared until you give consent.</p>
        </div>
      </div>
    );
  }

  return (
    <form className="app" onSubmit={onSubmit} noValidate>
      <div className="appbar">
        <span>Bidhaan</span>
        <span className="step">Step 1 of 3</span>
      </div>
      <div className="appbody">
        <h2>Create your account</h2>
        <p className="hint">Use the name and mobile number on your ID.</p>

        <label>
          Full name
          <input name="name" placeholder="As on your Aadhaar" autoComplete="name" />
          {errors.name && <em>{errors.name}</em>}
        </label>
        <div className="row">
          <label>
            Date of birth
            <input name="dob" type="date" />
            {errors.dob && <em>{errors.dob}</em>}
          </label>
          <label>
            Mobile number
            <input name="mobile" inputMode="numeric" placeholder="10 digits" maxLength={10} />
            {errors.mobile && <em>{errors.mobile}</em>}
          </label>
        </div>
        <label>
          Email
          <input name="email" type="email" placeholder="you@example.com" autoComplete="email" />
          {errors.email && <em>{errors.email}</em>}
        </label>
        <label>
          Password
          <input name="password" type="password" placeholder="Min 8 characters" autoComplete="new-password" />
          {errors.password && <em>{errors.password}</em>}
        </label>
        <label>
          ABHA number
          <input name="abha" inputMode="numeric" placeholder="14 digits" maxLength={17} />
          {errors.abha && <em>{errors.abha}</em>}
        </label>

        <label className="check">
          <input name="consent" type="checkbox" />
          <span>I agree to share records only with doctors and hospitals I approve.</span>
        </label>
        {errors.consent && <em>{errors.consent}</em>}

        <button className="btn primary full" disabled={state === "busy"}>
          {state === "busy" ? "Saving" : "Continue"}
        </button>
        {state === "fail" && <em>Could not save. Try again.</em>}
      </div>
    </form>
  );
}
