import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Lab 25 - Fetch Data from MockAPI",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Arial, sans-serif", padding: 24, maxWidth: 900, margin: "0 auto" }}>
        <nav style={{ marginBottom: 20, display: "flex", gap: 14, flexWrap: "wrap" }}>
          <Link href="/">All 10 APIs</Link>
          <Link href="/users">Users</Link>
          <Link href="/posts">Posts</Link>
          <Link href="/products">Products</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
