import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <h1>Lab 23: Intercepting Routes &amp; Route Handlers</h1>
      <ul>
        <li>
          <Link href="/photos">1. Intercepting Routes Demo (/photos)</Link>
        </li>
        <li>2. Basic Route Handler: <code>GET /api/hello</code></li>
        <li>3. Array CRUD Route Handler: <code>GET/POST /api/students</code> &amp; <code>/api/students/1</code></li>
      </ul>
    </div>
  );
}
