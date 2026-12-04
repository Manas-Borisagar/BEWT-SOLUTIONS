import Link from "next/link";

const photos = [
  { id: 1, title: "Sunset View" },
  { id: 2, title: "Mountain Peak" },
  { id: 3, title: "Ocean Wave" },
];

export default function PhotosPage() {
  return (
    <div>
      <h1>Photos Gallery</h1>
      <p>Click a photo to open intercepted modal view. Refresh the page to see the full page.</p>
      <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
        {photos.map((photo) => (
          <Link
            key={photo.id}
            href={`/photos/${photo.id}`}
            style={{
              border: "1px solid #cbd5e1",
              padding: 20,
              borderRadius: 8,
              textDecoration: "none",
              color: "#0f172a",
            }}
          >
            <h3>{photo.title}</h3>
            <span>Open Photo #{photo.id}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
