export const revalidate = false; // STATIC

async function getPost() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  return res.json();
}

export default async function SSGPage() {
  const post = await getPost();
  console.log("[SSG] Rendered at build time:", new Date().toISOString());

  return (
    <main style={{ padding: 20 }}>
      <h1>Static Rendering (SSG)</h1>
      <p>This page was rendered at build-time.</p>

      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </main>
  );
}
