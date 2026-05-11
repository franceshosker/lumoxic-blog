import { notFound } from "next/navigation";
import Link from "next/link";
import { posts, getPost, formatDate } from "@/lib/data";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

function renderContent(content: string) {
  const blocks: React.ReactNode[] = [];
  const lines = content.split("\n");
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Code blocks
    if (line.startsWith("```")) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      blocks.push(
        <pre key={key++}>
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
      continue;
    }

    // Headings
    if (line.startsWith("## ")) {
      blocks.push(<h2 key={key++}>{line.slice(3)}</h2>);
      i++;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(<h3 key={key++}>{line.slice(4)}</h3>);
      i++;
      continue;
    }

    // Blockquotes
    if (line.startsWith("> ")) {
      const quoteLines: string[] = [line.slice(2)];
      i++;
      while (i < lines.length && lines[i].startsWith("> ")) {
        quoteLines.push(lines[i].slice(2));
        i++;
      }
      blocks.push(
        <blockquote key={key++}>
          <p>{quoteLines.join(" ")}</p>
        </blockquote>
      );
      continue;
    }

    // Empty lines
    if (line.trim() === "") {
      i++;
      continue;
    }

    // Regular paragraphs - collect consecutive non-empty, non-special lines
    const paraLines: string[] = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].startsWith("## ") &&
      !lines[i].startsWith("### ") &&
      !lines[i].startsWith("> ") &&
      !lines[i].startsWith("```")
    ) {
      paraLines.push(lines[i]);
      i++;
    }

    const text = paraLines.join(" ");
    // Render inline code
    const parts = text.split(/(`[^`]+`)/g);
    blocks.push(
      <p key={key++}>
        {parts.map((part, idx) =>
          part.startsWith("`") && part.endsWith("`") ? (
            <code key={idx}>{part.slice(1, -1)}</code>
          ) : (
            <span key={idx}>{part}</span>
          )
        )}
      </p>
    );
  }

  return blocks;
}

const categoryColors: Record<string, string> = {
  Research: "bg-[#a855f7]/20 text-[#a855f7] border-[#a855f7]/30",
  Engineering: "bg-[#3b82f6]/20 text-[#3b82f6] border-[#3b82f6]/30",
  "Company News": "bg-[#00f0ff]/20 text-[#00f0ff] border-[#00f0ff]/30",
  Tutorial: "bg-green-500/20 text-green-400 border-green-500/30",
};

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-sm text-[#94a3b8] transition-colors hover:text-[#00f0ff]"
      >
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
          />
        </svg>
        Back to all posts
      </Link>

      <header className="mb-10">
        <div className="mb-4 flex items-center gap-3">
          <span
            className={`rounded-full border px-3 py-1 text-xs font-medium ${
              categoryColors[post.category] || categoryColors.Research
            }`}
          >
            {post.category}
          </span>
          <span className="text-sm text-[#64748b]">
            {post.readingTime} min read
          </span>
        </div>

        <h1 className="mb-4 text-3xl font-bold leading-tight text-[#e2e8f0] sm:text-4xl">
          {post.title}
        </h1>

        <p className="mb-6 text-lg text-[#94a3b8]">{post.excerpt}</p>

        <div className="flex items-center gap-4 border-b border-white/10 pb-6">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${post.author.color} text-sm font-bold text-white`}
          >
            {post.author.initials}
          </div>
          <div>
            <p className="font-medium text-[#e2e8f0]">{post.author.name}</p>
            <p className="text-sm text-[#64748b]">
              {post.author.role} &middot; {formatDate(post.date)}
            </p>
          </div>
        </div>
      </header>

      <div className="prose">{renderContent(post.content)}</div>

      <footer className="mt-12 rounded-xl border border-white/10 bg-white/5 p-6">
        <div className="flex items-start gap-4">
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${post.author.color} text-sm font-bold text-white`}
          >
            {post.author.initials}
          </div>
          <div>
            <p className="text-sm text-[#64748b]">Written by</p>
            <p className="text-lg font-semibold text-[#e2e8f0]">
              {post.author.name}
            </p>
            <p className="text-sm text-[#94a3b8]">{post.author.role} at Lumoxic AI</p>
          </div>
        </div>
      </footer>
    </article>
  );
}
