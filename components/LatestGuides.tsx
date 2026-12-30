import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPostBySlug, type BlogPost } from "@/lib/blog";

const LATEST_GUIDE_SLUGS = [
  "restore-whatsapp-backup-from-google-drive-to-iphone",
  "how-to-restore-whatsapp-backup",
  "whatsapp-chat-backup",
  "how-to-transfer-whatsapp-from-android-to-iphone",
  "recover-deleted-whatsapp-messages-without-backup",
  "how-to-log-out-of-whatsapp",
];

function firstSentence(text: string): string {
  const index = text.indexOf(". ");
  return index === -1 ? text : text.slice(0, index + 1);
}

export default function LatestGuides() {
  const posts = LATEST_GUIDE_SLUGS.map((slug) => getPostBySlug(slug))
    .filter((post): post is BlogPost => post !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 3);

  if (posts.length === 0) return null;

  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-ink">Latest Guides</h2>
          <Link
            href="/guides"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-cyan"
          >
            View all guides <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/guides/${post.slug}`}
              className="flex flex-col rounded-2xl border border-line bg-white p-8 shadow-sm transition-transform hover:-translate-y-1"
            >
              {post.date && (
                <span className="text-xs text-muted">{post.date}</span>
              )}
              <h3 className="mt-2 text-xl font-semibold text-ink">
                {post.title}
              </h3>
              <p className="mt-2 flex-1 text-base text-muted">
                {firstSentence(post.description)}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue">
                Read guide <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
