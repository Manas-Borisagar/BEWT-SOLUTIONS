import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lab 21 - CSS & Templates",
  description: "Applying CSS and 3 HTML/CSS templates in Next.js",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="topbar" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/template-1">Template 1</Link>
          <Link href="/template-2">Template 2</Link>
          <Link href="/template-3">Template 3</Link>
        </nav>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
