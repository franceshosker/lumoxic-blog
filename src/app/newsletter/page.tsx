"use client";

import { useState } from "react";
import { newsletters, formatDate } from "@/lib/data";

export default function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <section className="mb-12 text-center">
        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="text-[#00f0ff]">Newsletter</span>
        </h1>
        <p className="mx-auto max-w-xl text-[#94a3b8]">
          Stay up to date with the latest research and engineering updates from
          Lumoxic AI. Delivered weekly to your inbox.
        </p>
      </section>

      <div className="mb-14 rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="mx-auto max-w-md">
            <h2 className="mb-2 text-xl font-semibold text-[#e2e8f0]">
              Subscribe
            </h2>
            <p className="mb-6 text-sm text-[#94a3b8]">
              Get weekly insights on photonic computing, AI research, and
              Lumoxic AI product updates.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                placeholder="you@example.com"
                className="flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-[#e2e8f0] placeholder-[#64748b] outline-none transition-colors focus:border-[#00f0ff]/50 focus:ring-1 focus:ring-[#00f0ff]/30"
              />
              <button
                type="submit"
                className="rounded-lg bg-gradient-to-r from-[#00f0ff] to-[#3b82f6] px-6 py-3 text-sm font-semibold text-[#020817] transition-opacity hover:opacity-90"
              >
                Subscribe
              </button>
            </div>

            {error && (
              <p className="mt-3 text-sm text-red-400">{error}</p>
            )}
          </form>
        ) : (
          <div className="mx-auto max-w-md text-center">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-500/20 text-green-400">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m4.5 12.75 6 6 9-13.5"
                />
              </svg>
            </div>
            <h2 className="mb-2 text-xl font-semibold text-[#e2e8f0]">
              You are subscribed!
            </h2>
            <p className="text-sm text-[#94a3b8]">
              Thank you for subscribing. You will receive our next newsletter at{" "}
              <span className="text-[#00f0ff]">{email}</span>.
            </p>
          </div>
        )}
      </div>

      <section>
        <h2 className="mb-6 text-2xl font-bold text-[#e2e8f0]">
          Past Newsletters
        </h2>
        <div className="space-y-4">
          {newsletters.map((nl) => (
            <div
              key={nl.title}
              className="group rounded-xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-[#00f0ff]/30 hover:bg-white/[0.08]"
            >
              <div className="mb-1 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <h3 className="font-semibold text-[#e2e8f0] transition-colors group-hover:text-[#00f0ff]">
                  {nl.title}
                </h3>
                <span className="shrink-0 text-sm text-[#64748b]">
                  {formatDate(nl.date)}
                </span>
              </div>
              <p className="text-sm text-[#94a3b8]">{nl.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
