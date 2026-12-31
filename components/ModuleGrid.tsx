import Link from "next/link";
import PatientModal from "./PatientModal";
import PatientFlow from "./PatientFlow";
import {
  User, HeartHandshake, Stethoscope, HeartPulse, Pill, Ambulance, Boxes, FlaskConical, Hospital, ReceiptText,
} from "lucide-react";

const icons: Record<string, React.ComponentType<{ strokeWidth?: number }>> = {
  patient: User, caregiver: HeartHandshake, doctor: Stethoscope, nurse: HeartPulse, pharmacist: Pill,
  ambulance: Ambulance, inventory: Boxes, pathology: FlaskConical, operations: Hospital, billing: ReceiptText,
};

export type Mod = { key: string; label: string; description: string; granted: boolean; href?: string };

export default function ModuleGrid({ modules }: { modules: Mod[] }) {
  return (
    <div className="mod-grid">
      {modules.map((m) => {
        const Icon = icons[m.key] ?? User;
        const body = (
          <>
            <span className="mod-ic"><Icon strokeWidth={1.8} /></span>
            <h3>{m.label}</h3>
            <p>{m.description}</p>
            {!m.granted && <span className="mod-lock">Request access</span>}
          </>
        );
        if (m.key === "patient" && m.granted && !m.href)
          return <PatientModal key={m.key} trigger={body}><PatientFlow /></PatientModal>;
        return m.granted ? (
          <Link key={m.key} href={m.href ?? `/modules/${m.key}`} className="mod-box">{body}</Link>
        ) : (
          <div key={m.key} className="mod-box off" aria-disabled>{body}</div>
        );
      })}
    </div>
  );
}
