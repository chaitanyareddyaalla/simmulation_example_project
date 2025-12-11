export const revalidate = 60; // ISR

async function getNews() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/2", {
    next: { revalidate: 60 },
  });
  return res.json();
}

export default async function ISRPage() {
  const post = await getNews();
  console.log("[ISR] Rendered / Revalidated:", new Date().toISOString());

  return (
    <main style={{ padding: 20 }}>
      <h1>Hybrid Rendering (ISR)</h1>
      <p>This page regenerates every 60 seconds.</p>

      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </main>
  );
}
