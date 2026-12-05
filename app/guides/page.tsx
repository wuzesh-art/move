import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/site";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Guides — Toolsxsi Move",
  description:
    "Step-by-step guides for moving WhatsApp chats between Android and iPhone with Toolsxsi Move.",
  alternates: { canonical: `${SITE_URL}/guides` },
};

export default function GuidesPage() {
  const posts = getAllPosts();

  return (
    <>
      <Header />
      <main className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
          <h1 className="text-center text-3xl font-bold text-ink">Guides</h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base text-muted">
            Practical, step-by-step help for switching phones without losing
            your chats.
          </p>

          {posts.length === 0 ? (
            <p className="mt-16 text-center text-base text-muted">
              Our first guides are on the way.
            </p>
          ) : (
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/guides/${post.slug}`}
                  className="flex flex-col rounded-2xl border border-line bg-white p-8 shadow-sm transition-transform hover:-translate-y-1"
                >
                  {post.date && (
                    <span className="text-xs text-muted">{post.date}</span>
                  )}
                  <h2 className="mt-2 text-xl font-semibold text-ink">
                    {post.title}
                  </h2>
                  <p className="mt-2 flex-1 text-base text-muted">
                    {post.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue">
                    Read guide <ArrowRight size={16} />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
