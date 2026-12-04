import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ border: "2px solid #2563eb", borderRadius: 8, padding: 20, background: "#eff6ff" }}>
      <p style={{ color: "#1d4ed8", fontWeight: "bold" }}>Auth Layout (auth)</p>
      {children}
    </div>
  );
}
