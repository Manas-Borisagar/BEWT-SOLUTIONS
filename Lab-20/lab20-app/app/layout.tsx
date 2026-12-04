import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Lab 20 - Routing & Bootstrap Layout",
  description: "Basic Routing, Bootstrap Layout, and Navigation in Next.js",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
          rel="stylesheet"
        />
      </head>
      <body className="bg-light">
        <nav className="navbar navbar-expand navbar-dark bg-dark px-4">
          <Link className="navbar-brand" href="/">
            MySite
          </Link>
          <div className="navbar-nav gap-2">
            <Link className="nav-link" href="/">
              Home
            </Link>
            <Link className="nav-link" href="/about">
              About
            </Link>
            <Link className="nav-link" href="/contact">
              Contact
            </Link>
          </div>
        </nav>

        <main className="container py-4">{children}</main>

        <footer className="text-center text-muted py-3 border-top mt-5">
          Lab 20 — Next.js Bootstrap Layout
        </footer>
      </body>
    </html>
  );
}
