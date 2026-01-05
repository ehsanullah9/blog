import Image from "next/image";
import Link from "next/link";

const blogs = [
  {
    id: 1,
    title: "How to Start Blogging in 2026",
    description:
      "A beginner-friendly guide to launching and growing your blog from scratch.",
    image: "/blog-placeholder.jpg",
    date: "Jan 5, 2026",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Writing Content That Converts",
    description:
      "Learn how to create blog content that attracts readers and keeps them engaged.",
    image: "/blog-placeholder.jpg",
    date: "Jan 3, 2026",
    readTime: "6 min read",
  },
  {
    id: 3,
    title: "SEO Tips Every Blogger Should Know",
    description:
      "Simple SEO strategies to help your blog rank higher on search engines.",
    image: "/blog-placeholder.jpg",
    date: "Jan 1, 2026",
    readTime: "7 min read",
  },
];

export default function BlogPage() {
  return (
    <main className="bg-white text-gray-800">

      {/* Page Header */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our Blog
          </h1>
          <p className="text-lg text-gray-600">
            Read the latest articles, tips, and insights from our writers.
          </p>
        </div>
      </section>

      {/* Blog List */}
      <section className="py-20">
        <div className="container mx-auto px-6 grid gap-10 md:grid-cols-3">

          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <Image
                src={blog.image}
                alt={blog.title}
                width={400}
                height={250}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <div className="text-sm text-gray-400 mb-2">
                  {blog.date} • {blog.readTime}
                </div>

                <h2 className="text-xl font-semibold mb-3">
                  {blog.title}
                </h2>

                <p className="text-gray-600 mb-4">
                  {blog.description}
                </p>

                <Link
                  href={`/blog/${blog.id}`}
                  className="text-black font-medium hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}

        </div>
      </section>
    </main>
  );
}
