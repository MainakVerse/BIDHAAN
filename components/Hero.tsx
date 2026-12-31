import { ArrowRight, CirclePlay, Ambulance, Microscope, Video, Syringe, HeartPulse, Stethoscope } from "lucide-react";
import Link from "next/link";
import RotatingDecrypt from "./RotatingDecrypt";
import SignInModal from "./SignInModal";
import { Hospital, Flask, Bed, Pill, Lungs, Clinic } from "./icons";

const INDIA =
  "960,155 1030,160 1075,185 1060,225 1045,260 1085,290 1150,300 1230,305 1300,310 1350,300 1435,325 1430,345 1370,350 1345,395 1330,445 1290,400 1250,385 1230,420 1200,470 1160,520 1130,580 1100,640 1075,690 1050,740 1020,795 1000,790 975,740 960,700 930,630 905,560 880,500 850,445 830,430 850,400 890,370 910,330 940,300 965,270 950,230 945,190";

const tiles = [
  { l: 75.9, t: 25.0, w: 15.2, h: 12.6, label: "Hospitals", Alt: Ambulance, Icon: Hospital, isz: 6.3 },
  { l: 119.6, t: 25.0, w: 15.0, h: 12.6, label: "Labs", Alt: Microscope, Icon: Flask, isz: 6.3 },
  { l: 69.6, t: 45.4, w: 14.7, h: 13.6, label: "Care anywhere", Alt: Video, Icon: Bed, isz: 6.3 },
  { l: 126.5, t: 45.4, w: 15.1, h: 13.3, label: "Pharmacies", Alt: Syringe, Icon: Pill, isz: 6.3 },
  { l: 75.9, t: 66.5, w: 15.2, h: 12.6, label: "Diagnostics", Alt: HeartPulse, Icon: Lungs, isz: 6.3 },
  { l: 119.5, t: 66.5, w: 15.0, h: 12.6, label: "Clinics", Alt: Stethoscope, Icon: Clinic, isz: 6.3 },
];

export default function Hero() {
  return (
    <div className="page">
      <div className="stage">
        {/* header */}
        <header className="head">
          <div className="hl">
            <Link href="/" className="brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="logo" src="/logo.png" alt="Bidhaan" />
            </Link>
            <span className="pill"></span>
          </div>
          <div className="hr">
            <a className="nl" style={{ left: "93.4rem" }} href="#how-it-works">How it works</a>
            <a className="nl" style={{ left: "112.2rem" }} href="#for-hospitals">For hospitals</a>
            <SignInModal />
          </div>
          <div className="rule" />
        </header>

        <div className="lw">
        <h1 className="h1">
          <span>Welcome To</span>
          <span>The Ecosystem of</span>
          <span className="teal"><RotatingDecrypt /></span>
        </h1>
        <div className="bar" />
        <Link href="/register" className="btn1">
          Register as patient <ArrowRight size={26} strokeWidth={2.6} />
        </Link>
        <a href="#how-it-works" className="btn2">
          <CirclePlay size={34} strokeWidth={2.2} /> See how it works
        </a>

        </div>
        <div className="rw">
        <svg className="art" viewBox="0 0 1487 1058" aria-hidden>
          <defs>
            <pattern id="dots" width="12.5" height="12.5" patternUnits="userSpaceOnUse">
              <circle cx="6" cy="6" r="3.1" fill="#b9e3d7" />
            </pattern>
            <pattern id="dots2" width="25" height="25" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="4.4" fill="#5cc4ab" /></pattern>
            <clipPath id="india"><polygon points={INDIA} /></clipPath>
            <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity=".9" />
              <stop offset="1" stopColor="#fff" stopOpacity=".5" />
            </linearGradient>
            <mask id="m"><rect x="800" y="140" width="680" height="680" fill="url(#fade)" /></mask>
          </defs>
          <g clipPath="url(#india)" mask="url(#m)">
            <rect x="800" y="140" width="680" height="680" fill="url(#dots)" />
            <rect className="twinkle" x="800" y="140" width="680" height="680" fill="url(#dots2)" />
          </g>
          <g className="flow" fill="none" stroke="#0e8a73" strokeWidth="2.6" strokeDasharray="9 8" strokeLinecap="round">
            <path d="M913 348 Q945 360 964 397" />
            <path d="M1195 347 Q1160 360 1145 397" />
            <path d="M847 521 H902" />
            <path d="M1206 521 H1262" />
            <path d="M913 694 Q945 685 962 647" />
            <path d="M1194 695 Q1160 685 1146 647" />
          </g>
          <g fill="#0e8a73"><circle r="5.5"><animateMotion dur="2.8s" begin="0.0s" repeatCount="indefinite" path="M913 348 Q945 360 964 397" /><animate attributeName="opacity" values="0;1;1;0" dur="2.8s" begin="0.0s" repeatCount="indefinite" /></circle><circle r="5.5"><animateMotion dur="2.8s" begin="0.7s" repeatCount="indefinite" path="M1195 347 Q1160 360 1145 397" /><animate attributeName="opacity" values="0;1;1;0" dur="2.8s" begin="0.7s" repeatCount="indefinite" /></circle><circle r="5.5"><animateMotion dur="2.8s" begin="1.4s" repeatCount="indefinite" path="M847 521 H902" /><animate attributeName="opacity" values="0;1;1;0" dur="2.8s" begin="1.4s" repeatCount="indefinite" /></circle><circle r="5.5"><animateMotion dur="2.8s" begin="2.1s" repeatCount="indefinite" path="M1206 521 H1262" /><animate attributeName="opacity" values="0;1;1;0" dur="2.8s" begin="2.1s" repeatCount="indefinite" /></circle><circle r="5.5"><animateMotion dur="2.8s" begin="2.8s" repeatCount="indefinite" path="M913 694 Q945 685 962 647" /><animate attributeName="opacity" values="0;1;1;0" dur="2.8s" begin="2.8s" repeatCount="indefinite" /></circle><circle r="5.5"><animateMotion dur="2.8s" begin="3.5s" repeatCount="indefinite" path="M1194 695 Q1160 685 1146 647" /><animate attributeName="opacity" values="0;1;1;0" dur="2.8s" begin="3.5s" repeatCount="indefinite" /></circle></g>
          <circle className="ripple" cx="1053" cy="522" r="148" fill="none" stroke="#0e8a73" strokeWidth="3" />
          <circle className="ripple r2" cx="1053" cy="522" r="148" fill="none" stroke="#0e8a73" strokeWidth="3" />
          <circle className="breathe" cx="1053" cy="522" r="148" fill="#cdeee5" />
          {/* record card */}
          <g>
            <rect x="966" y="412" width="174" height="214" rx="12" fill="#fff" style={{ filter: "drop-shadow(0 6px 12px rgba(20,90,75,.18))" }} />
            <rect className="avatar" x="987" y="431" width="52" height="50" rx="6" fill="#2aa68d" />
            <circle cx="1013" cy="451" r="9" fill="#d9f3ec" />
            <path d="M996 475c2-11 9-15 17-15s15 4 17 15z" fill="#d9f3ec" />
            <rect x="1054" y="438" width="62" height="7" rx="3.5" fill="#b6e5d9" />
            <rect x="1054" y="457" width="62" height="7" rx="3.5" fill="#b6e5d9" />
            <rect x="1054" y="472" width="46" height="7" rx="3.5" fill="#d3efe7" />
            <path className="ecg" pathLength="100" d="M988 521h18l8-18 10 36 9-18h14" fill="none" stroke="#0e8a73" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="1062" y="504" width="54" height="7" rx="3.5" fill="#d3efe7" />
            <rect className="ln l1" x="988" y="553" width="76" height="7" rx="3.5" fill="#b6e5d9" />
            <rect className="ln l2" x="988" y="571" width="76" height="7" rx="3.5" fill="#b6e5d9" />
            <rect className="ln l3" x="988" y="589" width="76" height="7" rx="3.5" fill="#d3efe7" />
          </g>
          <g className="shield">
          <path d="M1120 540c12 7 26 9 40 9v38c0 22-17 36-40 45-23-9-40-23-40-45v-38c14 0 28-2 40-9z" fill="#0b7a64" />
          <g className="lock"><rect x="1106" y="587" width="28" height="22" rx="4" fill="#fff" />
          <path className="shackle" d="M1111 587v-7a9 9 0 0 1 18 0v7" fill="none" stroke="#fff" strokeWidth="4" /></g>
          <rect x="1118" y="595" width="4" height="8" rx="2" fill="#0b7a64" />
          </g>
        </svg>

        {tiles.map(({ l, t, w, h, label, Icon, Alt, isz }, i) => (
          <div key={label} className="tile" style={{ left: `${l}rem`, top: `${t}rem`, width: `${w}rem`, height: `${h}rem`, ["--i" as string]: i } as React.CSSProperties}>
            <div className="ic" style={{ width: `${isz}rem`, height: `${isz}rem` }}>
              <span className="ic-a"><Icon /></span>
              <span className="ic-b"><Alt size="100%" strokeWidth={2.2} color="#0e8a73" /></span>
            </div>
            <span>{label}</span>
          </div>
        ))}
        </div>
      </div>

      {/* waves */}
      <svg className="waves" viewBox="0 758 1487 300" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2fa88e" /><stop offset="1" stopColor="#0b7a64" />
          </linearGradient>
        </defs>
        <path className="wv wv1" d="M1487 742C1420 840 1330 905 1180 935S900 1030 760 1058H1487z" fill="#d3f0e7" />
        <path className="wv wv2" d="M0 962C60 912 120 900 200 912c120 20 190 90 330 120 60 14 120 22 180 26H0z" fill="url(#wg)" />
        <path className="wv wv3" d="M1487 878c-110-4-200 20-310 70-80 36-180 80-300 110h610z" fill="url(#wg)" />
        <path d="M380 1030c90 10 200 6 330-8 120-14 230-60 380-60 110 0 190 14 250 30" fill="none" stroke="#c9eee3" strokeWidth="0" />
        <path className="wv wv4" d="M400 1022c120-30 260-50 420-50s300 20 420 50c-120 10-260 14-420 14s-300-4-420-14z" fill="#c4ecdf" opacity=".9" />
        <rect x="0" y="1028" width="1487" height="30" fill="#0b7a64" />
      </svg>

      <footer className="foot">
        <span>&copy; 2026 Bidhaan</span>
        <nav>
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
          <a href="#help">Help</a>
          <a href="#contact">Contact</a>
        </nav>
      </footer>
    </div>
  );
}
