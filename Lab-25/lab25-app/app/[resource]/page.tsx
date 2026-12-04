import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllFromApi, isValidResource } from "@/lib/mockapi";

export default async function ResourceListPage({
  params,
}: {
  params: Promise<{ resource: string }>;
}) {
  const { resource } = await params;

  if (!isValidResource(resource)) {
    notFound();
  }

  const items = await getAllFromApi(resource);

  return (
    <div>
      <h1>getALL: {resource}</h1>
      <ul style={{ lineHeight: 2 }}>
        {items.map((item) => (
          <li key={item.id}>
            <Link href={`/${resource}/${item.id}`}>
              #{item.id} — {String(item.name || item.title || "View Details")}
            </Link>
          </li>
        ))}
      </ul>
      <p style={{ marginTop: 16 }}>
        <Link href="/">Back to All APIs</Link>
      </p>
    </div>
  );
}
