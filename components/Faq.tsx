import Link from "next/link";
import type { FaqItem } from "@/lib/faq";

export function renderAnswer(faq: FaqItem) {
  if (!faq.link) return faq.answer;
  const index = faq.answer.indexOf(faq.link.text);
  if (index === -1) return faq.answer;
  return (
    <>
      {faq.answer.slice(0, index)}
      <Link
        href={faq.link.href}
        className="font-medium text-brand-blue underline underline-offset-2"
      >
        {faq.link.text}
      </Link>
      {faq.answer.slice(index + faq.link.text.length)}
    </>
  );
}

export default function Faq({
  items,
  heading = "Frequently asked questions",
}: {
  items: FaqItem[];
  heading?: string;
}) {
  return (
    <section id="faq" className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-24 sm:px-8">
        <h2 className="text-center text-3xl font-bold text-ink">{heading}</h2>

        <div className="mt-12 flex flex-col gap-4">
          {items.map((faq) => (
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
      </div>
    </section>
  );
}
