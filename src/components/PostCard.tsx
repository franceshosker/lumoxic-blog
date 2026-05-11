import Link from "next/link";
import { type Post, formatDate } from "@/lib/data";

const categoryColors: Record<string, string> = {
  Research: "bg-[#a855f7]/20 text-[#a855f7] border-[#a855f7]/30",
  Engineering: "bg-[#3b82f6]/20 text-[#3b82f6] border-[#3b82f6]/30",
  "Company News": "bg-[#00f0ff]/20 text-[#00f0ff] border-[#00f0ff]/30",
  Tutorial: "bg-green-500/20 text-green-400 border-green-500/30",
};

const gradients = [
  "from-[#00f0ff]/30 via-[#3b82f6]/20 to-[#a855f7]/30",
  "from-[#a855f7]/30 via-[#3b82f6]/20 to-[#00f0ff]/30",
  "from-[#3b82f6]/30 via-[#a855f7]/20 to-pink-500/30",
  "from-green-500/30 via-[#00f0ff]/20 to-[#3b82f6]/30",
  "from-pink-500/30 via-[#a855f7]/20 to-[#3b82f6]/30",
  "from-[#00f0ff]/30 via-green-500/20 to-[#a855f7]/30",
  "from-amber-500/30 via-pink-500/20 to-[#a855f7]/30",
  "from-[#3b82f6]/30 via-[#00f0ff]/20 to-green-500/30",
];

export default function PostCard({ post, index }: { post: Post; index: number }) {
  const gradient = gradients[index % gradients.length];

  return (
    <Link href={`/posts/${post.slug}`} className="group block">
      <article className="overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-[#00f0ff]/30 hover:bg-white/[0.08] hover:shadow-lg hover:shadow-[#00f0ff]/5">
        <div
          className={`h-40 bg-gradient-to-br ${gradient} flex items-center justify-center`}
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm">
            <svg
              className="h-8 w-8 text-white/60"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
              />
            </svg>
          </div>
        </div>

        <div className="p-5">
          <div className="mb-3 flex items-center gap-2">
            <span
              className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                categoryColors[post.category] || categoryColors.Research
              }`}
            >
              {post.category}
            </span>
            <span className="text-xs text-[#64748b]">
              {post.readingTime} min read
            </span>
          </div>

          <h2 className="mb-2 text-lg font-semibold text-[#e2e8f0] transition-colors group-hover:text-[#00f0ff]">
            {post.title}
          </h2>

          <p className="mb-4 text-sm leading-relaxed text-[#94a3b8]">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-3">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br ${post.author.color} text-xs font-bold text-white`}
            >
              {post.author.initials}
            </div>
            <div>
              <p className="text-sm font-medium text-[#e2e8f0]">
                {post.author.name}
              </p>
              <p className="text-xs text-[#64748b]">
                {formatDate(post.date)}
              </p>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
