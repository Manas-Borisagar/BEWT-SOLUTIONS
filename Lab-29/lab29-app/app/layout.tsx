import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Lab 29 - Client Components & Prisma Delete",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Arial, sans-serif", padding: 24 }}>
        <nav style={{ marginBottom: 20, display: "flex", gap: 16 }}>
          <Link href="/">1. Client Component</Link>
          <Link href="/calculator">2. Calculator</Link>
          <Link href="/snake">3. Snake Game</Link>
          <Link href="/delete-task">4. Prisma Delete</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
