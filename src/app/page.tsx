import { posts } from "@/lib/data";
import PostCard from "@/components/PostCard";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <section className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="bg-gradient-to-r from-[#00f0ff] via-[#3b82f6] to-[#a855f7] bg-clip-text text-transparent">
            Lumoxic AI
          </span>{" "}
          Blog
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-[#94a3b8]">
          Exploring the frontier of photon-based computing. Research updates,
          engineering insights, and the journey toward training AI with light.
        </p>
      </section>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <PostCard key={post.slug} post={post} index={index} />
        ))}
      </div>
    </div>
  );
}
