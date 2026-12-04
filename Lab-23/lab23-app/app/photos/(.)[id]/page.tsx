import Link from "next/link";

export default async function InterceptedPhotoModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ background: "white", padding: 28, borderRadius: 10, maxWidth: 400 }}>
        <h2>Intercepted Modal: Photo #{id}</h2>
        <p>Intercepted via <code>app/photos/(.)[id]/page.tsx</code>!</p>
        <Link href="/photos">Close Modal</Link>
      </div>
    </div>
  );
}
