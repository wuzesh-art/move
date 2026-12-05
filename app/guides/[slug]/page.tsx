import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { renderAnswer } from "@/components/Faq";

export const dynamicParams = false;

const PLACEHOLDER_SLUG = "__placeholder__";

export function generateStaticParams() {
  const posts = getAllPosts();
  if (posts.length === 0) {
    return [{ slug: PLACEHOLDER_SLUG }];
  }
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} — ${SITE_NAME}`,
    description: post.description,
    alternates: { canonical: `${SITE_URL}/guides/${post.slug}` },
  };
}

export default function GuidePage({
  params,
}: {
  params: { slug: string };
}) {
  if (params.slug === PLACEHOLDER_SLUG) {
    return (
      <>
        <Header />
        <main className="bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
            <h1 className="text-center text-3xl font-bold text-ink">
              Guides
            </h1>
            <p className="mt-16 text-center text-base text-muted">
              Our first guides are on the way.
            </p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    inLanguage: post.lang,
    author: {
      "@type": "Organization",
      name: "Toolsxsi Team",
      url: `${SITE_URL}/about`,
    },
    mainEntityOfPage: `${SITE_URL}/guides/${post.slug}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Guides",
        item: `${SITE_URL}/guides`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${SITE_URL}/guides/${post.slug}`,
      },
    ],
  };

  const faqPageJsonLd =
    post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqPageJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqPageJsonLd),
          }}
        />
      )}
      <Header />
      <main className="bg-white">
        <article className="mx-auto max-w-3xl px-4 py-24 sm:px-8">
          <Link
            href="/guides"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft size={16} /> Back to Guides
          </Link>

          <h1 className="mt-8 text-3xl font-bold text-ink">{post.title}</h1>
          {post.date && (
            <p className="mt-2 text-xs text-muted">{post.date}</p>
          )}

          <div className="markdown-body mt-8">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {post.content}
            </ReactMarkdown>
          </div>

          {post.faqs.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold text-ink">
                Frequently asked questions
              </h2>
              <div className="mt-8 flex flex-col gap-4">
                {post.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-line bg-white p-6 shadow-sm"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between text-base font-semibold text-ink">
                      {faq.question}
                      <span className="ml-4 text-muted transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-4 text-base text-muted">
                      {renderAnswer(faq)}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
