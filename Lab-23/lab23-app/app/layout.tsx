import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Lab 23 - Intercepting Routes & Route Handlers",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Arial, sans-serif", margin: 0, padding: 24 }}>
        <nav style={{ marginBottom: 20, display: "flex", gap: 16 }}>
          <Link href="/">Home</Link>
          <Link href="/photos">Photos (Intercepting Route)</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
