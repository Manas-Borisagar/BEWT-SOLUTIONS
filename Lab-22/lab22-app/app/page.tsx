import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <h1>Lab 22: Route Groups &amp; Dynamic Routes</h1>

      <h2>1. Route Groups (Different Layouts)</h2>
      <ul>
        <li><Link href="/login">Auth Group — /login</Link></li>
        <li><Link href="/register">Auth Group — /register</Link></li>
        <li><Link href="/dashboard">Admin Group — /dashboard</Link></li>
        <li><Link href="/profile">Client Group — /profile</Link></li>
      </ul>

      <h2>2. Dynamic Routes</h2>
      <ul>
        <li><Link href="/student/101">Single ID (/student/101)</Link></li>
        <li><Link href="/prime/1/30">Prime Numbers (/prime/1/30)</Link></li>
        <li><Link href="/records/2">Pagination Index (/records/2)</Link></li>
      </ul>
    </div>
  );
}
