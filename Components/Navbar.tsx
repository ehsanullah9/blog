"use client";
import Link from "next/link";
import React from "react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
  { name: "About", path: "/about" },
];

export default function Navbar() {
  return (
    <nav className="bg-white text-gray-800 shadow-md">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-xl font-bold text-black cursor-pointer">
          Blogging<span className="text-gray-600">World</span>
        </div>

        {/* Navigation Links */}
        <ul className="flex gap-6">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.path}
                className="px-4 py-2 rounded-md hover:bg-gray-100 hover:text-black transition"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
