import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Lab 24 - Middleware & Config",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Arial, sans-serif", padding: 24 }}>
        <nav style={{ marginBottom: 20, display: "flex", gap: 16 }}>
          <Link href="/">Home</Link>
          <Link href="/items">Items (adds pageNo=0)</Link>
          <Link href="/dashboard">Dashboard (needs token)</Link>
          <Link href="/login">Login</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
