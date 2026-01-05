import React from "react";
import Link from "next/link";

function Footer() {
  return (
    <footer className="bg-black text-gray-300">
      <div className="container mx-auto px-6 py-14 grid gap-10 md:grid-cols-3">

        {/* About Company */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            About Us
          </h3>
          <p className="text-sm leading-relaxed">
            This blog platform is developed to share knowledge, stories, and
            insights across technology, lifestyle, and business. Built with
            passion to inspire and inform readers worldwide.
          </p>
        </div>

        {/* Pages Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Pages
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/blogs" className="hover:text-white transition">
                Blogs
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Follow Us
          </h3>
          <div className="flex gap-4">
            <a
              href="#"
              aria-label="Facebook"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-white hover:text-black transition"
            >
              F
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-white hover:text-black transition"
            >
              T
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-white hover:text-black transition"
            >
              I
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-white hover:text-black transition"
            >
              L
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-4 text-center text-sm">
        © {new Date().getFullYear()} Blogging World. Developed by{" "}
        <span className="text-white font-medium">Your Company Name</span>. All
        rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
