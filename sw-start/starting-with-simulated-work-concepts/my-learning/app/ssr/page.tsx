export const dynamic = "force-dynamic"; // SSR

async function getBTC() {
  const res = await fetch(
    "https://api.coindesk.com/v1/bpi/currentprice.json",
    { cache: "no-store" }
  );
  return res.json();
}

export default async function SSRPage() {
  const data = await getBTC();
  console.log("[SSR] Rendered at request:", new Date().toISOString());

  return (
    <main style={{ padding: 20 }}>
      <h1>Dynamic Rendering (SSR)</h1>
      <p>This page is rendered on every request.</p>

      <h2>BTC USD Rate: {data.bpi?.USD?.rate}</h2>
    </main>
  );
}
