"use client";

import { useEffect } from "react";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error("[AlAinI] Unhandled application error", { digest: error.digest }); }, [error]);
  return (
    <html lang="en"><body style={{ margin: 0, fontFamily: "Arial, sans-serif", background: "#100a18", color: "#fff" }}>
      <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem" }}>
        <section style={{ width: "100%", maxWidth: 560, textAlign: "center" }}>
          <p style={{ color: "#c0a1f2", letterSpacing: ".18em", fontSize: 12, fontWeight: 700 }}>ALAINI · SYSTEM RECOVERY</p>
          <h1 style={{ fontSize: "clamp(2rem, 6vw, 3.5rem)", lineHeight: 1.1 }}>Something interrupted this experience.</h1>
          <p style={{ color: "#d8d0e2", lineHeight: 1.8 }}>An unexpected application error occurred. Your request has not been completed. Please try again.</p>
          <button onClick={() => reset()} style={{ marginTop: 20, border: 0, borderRadius: 8, background: "#9a63ee", color: "#160e20", padding: "14px 22px", fontWeight: 700, cursor: "pointer" }}>Try again</button>
        </section>
      </main>
    </body></html>
  );
}
