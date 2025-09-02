export const dynamic = "force-dynamic";

export default async function About() {
  const message = "This page is rendered on the server with SSR!";
  return (
    <div className="text-center p-6">
      <h1 className="text-3xl font-semibold mb-4">About Page</h1>
      <p className="text-lg text-gray-700">{message}</p>
    </div>
  );
}
