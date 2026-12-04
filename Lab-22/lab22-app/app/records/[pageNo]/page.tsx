export default async function RecordsPage({
  params,
}: {
  params: Promise<{ pageNo: string }>;
}) {
  const { pageNo: rawPageNo } = await params;
  const pageNo = parseInt(rawPageNo, 10);

  if (isNaN(pageNo) || pageNo < 1) {
    return <p>Invalid pageNo. Enter a number greater than 0.</p>;
  }

  const perPage = 10;
  const startIndex = (pageNo - 1) * perPage + 1;
  const endIndex = pageNo * perPage;

  return (
    <div>
      <h1>Page {pageNo} Record Range (10 per page)</h1>
      <p>Start Index: {startIndex}</p>
      <p>End Index: {endIndex}</p>
    </div>
  );
}
