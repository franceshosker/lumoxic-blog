"use client";

import { useState } from "react";
import { posts, getAllCategories, type Category } from "@/lib/data";
import PostCard from "@/components/PostCard";

const categoryColors: Record<string, string> = {
  Research: "border-[#a855f7]/50 bg-[#a855f7]/10 text-[#a855f7]",
  Engineering: "border-[#3b82f6]/50 bg-[#3b82f6]/10 text-[#3b82f6]",
  "Company News": "border-[#00f0ff]/50 bg-[#00f0ff]/10 text-[#00f0ff]",
  Tutorial: "border-green-500/50 bg-green-500/10 text-green-400",
};

const categoryActiveColors: Record<string, string> = {
  Research: "border-[#a855f7] bg-[#a855f7]/30 text-white shadow-[#a855f7]/20",
  Engineering:
    "border-[#3b82f6] bg-[#3b82f6]/30 text-white shadow-[#3b82f6]/20",
  "Company News":
    "border-[#00f0ff] bg-[#00f0ff]/30 text-white shadow-[#00f0ff]/20",
  Tutorial:
    "border-green-500 bg-green-500/30 text-white shadow-green-500/20",
};

export default function CategoriesPage() {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const categories = getAllCategories();

  const filteredPosts = activeCategory
    ? posts.filter((p) => p.category === activeCategory)
    : posts;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <section className="mb-10 text-center">
        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Browse by{" "}
          <span className="text-[#00f0ff]">Category</span>
        </h1>
        <p className="mx-auto max-w-xl text-[#94a3b8]">
          Filter our research and engineering content by topic area.
        </p>
      </section>

      <div className="mb-10 flex flex-wrap justify-center gap-3">
        <button
          onClick={() => setActiveCategory(null)}
          className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${
            activeCategory === null
              ? "border-white/30 bg-white/20 text-white shadow-lg"
              : "border-white/10 bg-white/5 text-[#94a3b8] hover:border-white/20 hover:text-[#e2e8f0]"
          }`}
        >
          All ({posts.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setActiveCategory(cat.name)}
            className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${
              activeCategory === cat.name
                ? categoryActiveColors[cat.name]
                : categoryColors[cat.name]
            } hover:shadow-lg`}
          >
            {cat.name} ({cat.count})
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post, index) => (
          <PostCard key={post.slug} post={post} index={index} />
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <p className="py-20 text-center text-[#64748b]">
          No posts found in this category.
        </p>
      )}
    </div>
  );
}
