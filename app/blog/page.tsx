"use client";

import Link from "next/link";
import { useState } from "react";
import { blogPosts } from "../../data/blog";

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(blogPosts.map((post) => post.category))];

  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <main className="container mx-auto px-6 py-10">
      {/* Judul */}
      <h1 className="text-3xl font-bold mb-8">Blog Posts</h1>

      {/* Filter Kategori */}
      <div className="flex space-x-3 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-md border ${
              selectedCategory === cat
                ? " text-white"
                : "bg-white text-gray-800 hover:bg-gray-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* List Blog */}
      <div className="grid gap-4">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className="border  p-6 rounded-lg "
          >
            <Link href={`/blog/${post.slug}`}>
              <h2 className="text-lg font-semibold mb-2 hover:underline">
                {post.title}
              </h2>
            </Link>
            <p className="text-gray-600 mb-2">{post.excerpt}</p>
            <span className="text-sm font-medium text-blue-600">
              {post.category}
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}
