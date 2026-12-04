import Link from "next/link";
import { notFound } from "next/navigation";
import { getByIdFromApi, isValidResource } from "@/lib/mockapi";

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ resource: string; id: string }>;
}) {
  const { resource, id } = await params;

  if (!isValidResource(resource)) {
    notFound();
  }

  const item = await getByIdFromApi(resource, id);
  if (!item) {
    return (
      <div>
        <h1>Record not found</h1>
        <Link href={`/${resource}`}>Back to {resource}</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>
        getByID: {resource} #{id}
      </h1>
      <pre style={{ background: "#f1f5f9", padding: 16, borderRadius: 8 }}>
        {JSON.stringify(item, null, 2)}
      </pre>
      <Link href={`/${resource}`}>Back to {resource} list</Link>
    </div>
  );
}
