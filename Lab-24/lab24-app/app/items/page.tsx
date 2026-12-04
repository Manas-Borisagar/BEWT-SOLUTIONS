export default async function ItemsPage({
  searchParams,
}: {
  searchParams: Promise<{ pageNo?: string }>;
}) {
  const { pageNo } = await searchParams;

  return (
    <div>
      <h1>Items Page</h1>
      <p>Current pageNo query param: {pageNo ?? "0"}</p>
    </div>
  );
}
