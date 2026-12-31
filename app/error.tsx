"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: "2rem" }}>
      <div>
        <h1 style={{ fontSize: "2.4rem", marginBottom: ".8rem" }}>Service unavailable</h1>
        <p style={{ color: "var(--muted)", marginBottom: "1.6rem" }}>
          Could not reach the database. Check your connection and try again.
        </p>
        <button
          onClick={reset}
          style={{ height: "4.4rem", padding: "0 2.4rem", border: 0, borderRadius: "1.2rem", background: "#0b8a72", color: "#fff", font: "inherit", fontWeight: 600, cursor: "pointer" }}
        >
          Retry
        </button>
      </div>
    </main>
  );
}
