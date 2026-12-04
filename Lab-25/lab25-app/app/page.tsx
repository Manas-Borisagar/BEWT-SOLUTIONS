import Link from "next/link";
import { ALLOWED_RESOURCES } from "@/lib/mockapi";

export default function HomePage() {
  return (
    <div>
      <h1>Lab 25: Fetch Data from MockAPI</h1>
      <p>Click any of the 10 APIs below to view <code>getALL</code> and <code>getByID</code>:</p>
      <ul style={{ lineHeight: 1.9, marginTop: 12 }}>
        {ALLOWED_RESOURCES.map((resource) => (
          <li key={resource}>
            <Link href={`/${resource}`}>{resource} (getALL)</Link>
            {" — "}
            <Link href={`/${resource}/1`}>Item #1 (getByID)</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
