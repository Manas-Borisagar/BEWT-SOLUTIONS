import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ border: "2px solid #dc2626", borderRadius: 8, padding: 20, background: "#fef2f2" }}>
      <p style={{ color: "#b91c1c", fontWeight: "bold" }}>Admin Layout (admin)</p>
      {children}
    </div>
  );
}
