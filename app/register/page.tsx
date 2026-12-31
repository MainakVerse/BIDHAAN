import RegistrationCard from "@/components/RegistrationCard";
import Link from "next/link";
export default function Register() {
  return (
    <main className="regpage">
      <Link href="/" className="back">← Bidhaan</Link>
      <div className="regcard"><RegistrationCard /></div>
    </main>
  );
}
