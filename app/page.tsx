import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* Hero Slider */}

      {/* Blogging Intro Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold font-poppins text-gray-900 mb-6">
            Welcome to the Blogging World
          </h1>

          <p className="text-lg text-gray-600 mb-8">
            Discover insightful articles, creative stories, and expert opinions
            from writers around the globe.
          </p>

          <button className="px-6 py-3 text-white bg-black rounded-full hover:bg-gray-800 transition">
            Explore Blogs
          </button>
        </div>
      </section>

      {/* Featured Blogs Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Featured Articles
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
              >
                <Image
                  src="/blog-placeholder.jpg"
                  alt="Blog"
                  width={400}
                  height={250}
                  className="w-full h-56 object-cover"
                />

                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">
                    How to Start Blogging in 2026
                  </h3>
                  <p className="text-gray-600 mb-4">
                    A beginner-friendly guide to launching your first blog.
                  </p>
                  <span className="text-sm text-gray-400">
                    Jan 5, 2026 • 5 min read
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Browse by Category
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["Technology", "Lifestyle", "Travel", "Business"].map(
              (category) => (
                <div
                  key={category}
                  className="bg-white py-10 rounded-xl text-center font-semibold text-lg shadow hover:bg-black hover:text-white transition cursor-pointer"
                >
                  {category}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Latest Posts Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Latest Posts
          </h2>

          <div className="space-y-8">
            {[1, 2, 3].map((post) => (
              <div
                key={post}
                className="flex flex-col md:flex-row gap-6 border-b pb-6"
              >
                <Image
                  src="/blog-placeholder.jpg"
                  alt="Latest post"
                  width={300}
                  height={200}
                  className="rounded-lg object-cover"
                />

                <div>
                  <h3 className="text-2xl font-semibold mb-2">
                    Writing Content That Converts
                  </h3>
                  <p className="text-gray-600 mb-3">
                    Learn how to craft engaging blog posts that keep readers
                    coming back.
                  </p>
                  <span className="text-sm text-gray-400">
                    Jan 4, 2026 • 6 min read
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

     
    </>
  );
}
