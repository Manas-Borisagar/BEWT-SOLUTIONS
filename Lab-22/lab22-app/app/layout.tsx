import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Lab 22 - Route Groups & Dynamic Routes",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Arial, sans-serif", margin: 0, background: "#f8fafc" }}>
        <nav style={{ padding: "12px 24px", background: "#0f172a", display: "flex", gap: 16 }}>
          <Link href="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
          <Link href="/login" style={{ color: "#93c5fd", textDecoration: "none" }}>Auth (Login)</Link>
          <Link href="/dashboard" style={{ color: "#fca5a5", textDecoration: "none" }}>Admin</Link>
          <Link href="/profile" style={{ color: "#86efac", textDecoration: "none" }}>Client</Link>
        </nav>
        <main style={{ padding: 24 }}>{children}</main>
      </body>
    </html>
  );
}
