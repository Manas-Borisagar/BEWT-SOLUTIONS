import type { ReactNode } from "react";

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ border: "2px solid #16a34a", borderRadius: 8, padding: 20, background: "#f0fdf4" }}>
      <p style={{ color: "#15803d", fontWeight: "bold" }}>Client Layout (client)</p>
      {children}
    </div>
  );
}
