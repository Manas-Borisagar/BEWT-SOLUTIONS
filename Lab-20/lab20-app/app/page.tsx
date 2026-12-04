import Link from "next/link";

export default function HomePage() {
  return (
    <div className="card p-4 shadow-sm">
      <h1>Home Page</h1>
      <p>Welcome to our Next.js app with Bootstrap layout and navigation.</p>
      <div className="d-flex gap-2">
        <Link href="/about" className="btn btn-primary">
          Go to About
        </Link>
        <Link href="/contact" className="btn btn-outline-secondary">
          Go to Contact
        </Link>
      </div>
    </div>
  );
}
