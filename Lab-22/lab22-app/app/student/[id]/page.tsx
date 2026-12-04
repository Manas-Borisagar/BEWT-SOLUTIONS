export default async function StudentIdPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div>
      <h1>Student ID</h1>
      <p>ID from route parameter: {id}</p>
    </div>
  );
}
