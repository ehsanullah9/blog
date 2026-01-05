import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="bg-white text-gray-800">

      {/* Hero Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About BloggingWorld
          </h1>
          <p className="text-lg text-gray-600">
            A platform built to share ideas, stories, and knowledge that inspire
            people around the world.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* Text */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              BloggingWorld was created to give writers, creators, and thinkers
              a place to express their ideas freely. Our goal is to deliver
              meaningful content across technology, lifestyle, business, and
              creativity.
            </p>

            <p className="text-gray-600 leading-relaxed">
              We believe words have power. Through honest storytelling and
              practical insights, we aim to educate, inspire, and connect
              readers from all backgrounds.
            </p>
          </div>

          {/* Image */}
          <div className="flex justify-center">
            <Image
              src="/about-blog.jpg"
              alt="About Blogging"
              width={500}
              height={350}
              className="rounded-xl shadow-md object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            What We Stand For
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-white rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-3">Quality Content</h3>
              <p className="text-gray-600">
                Well-researched, meaningful, and valuable articles for readers.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-3">Creativity</h3>
              <p className="text-gray-600">
                Encouraging unique perspectives and original ideas.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-3">Community</h3>
              <p className="text-gray-600">
                Building a space where readers and writers grow together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Developer / Company Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="text-3xl font-bold mb-4">
            About the Developer
          </h2>
          <p className="text-gray-600 leading-relaxed">
            This website is developed using modern web technologies like
            Next.js, React, and Tailwind CSS. The focus is on performance,
            clean design, and an excellent reading experience.
          </p>
        </div>
      </section>

    </main>
  );
}
