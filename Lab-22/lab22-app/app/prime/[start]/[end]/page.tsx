function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

export default async function PrimeRangePage({
  params,
}: {
  params: Promise<{ start: string; end: string }>;
}) {
  const { start: rawStart, end: rawEnd } = await params;
  const start = parseInt(rawStart, 10);
  const end = parseInt(rawEnd, 10);

  if (isNaN(start) || isNaN(end) || start > end || end - start > 10000) {
    return <p>Please enter valid start and end numbers (max range 10000).</p>;
  }

  const primes: number[] = [];
  for (let i = start; i <= end; i++) {
    if (isPrime(i)) primes.push(i);
  }

  return (
    <div>
      <h1>Prime Numbers ({start} to {end})</h1>
      <p>{primes.join(", ") || "No primes found"}</p>
    </div>
  );
}
