import Link from "next/link";

export default async function Home() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=6");
  const blogs = await res.json();

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">🚀 Welcome to My Next.js Blog</h1>
        <p className="text-lg text-gray-600 mb-6">
          This blog demonstrates SSR, Dynamic Routing, API fetching, and SEO with Tailwind.
        </p>

        <Link href="/about">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow">
            About Page
          </button>
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        {blogs.map((blog) => (
          <Link
            key={blog.id}
            href={`/blog/${blog.id}`}
            className="block border rounded-lg p-6 shadow hover:shadow-lg transition bg-white"
          >
            <h2 className="text-2xl font-semibold mb-2">{blog.title}</h2>
            <p className="text-gray-600">
              {blog.body.substring(0, 80)}...
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
