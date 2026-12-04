import Link from "next/link";

export default async function PhotoDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div style={{ border: "2px solid #0f172a", padding: 24, borderRadius: 8 }}>
      <h1>Full Photo Page #{id}</h1>
      <p>This renders when you visit /photos/{id} directly or refresh the browser.</p>
      <Link href="/photos">Back to Gallery</Link>
    </div>
  );
}
