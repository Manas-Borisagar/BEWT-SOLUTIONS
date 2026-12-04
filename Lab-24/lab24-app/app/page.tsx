import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <h1>Lab 24: Next.js Middleware &amp; Configuration</h1>
      <ul>
        <li><Link href="/items">1. Default pageNo=0 Middleware (/items)</Link></li>
        <li><Link href="/dashboard">2. Auth Token Middleware (/dashboard)</Link></li>
        <li><Link href="/dashboard?token=expired">3. Refresh Expired Token (/dashboard?token=expired)</Link></li>
        <li><Link href="/old-home">4. Config Redirect (/old-home -&gt; /)</Link></li>
      </ul>
    </div>
  );
}
