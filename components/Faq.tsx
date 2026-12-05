import { faqs } from "@/lib/faq";

export default function Faq() {
  return (
    <section id="faq" className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-24 sm:px-8">
        <h2 className="text-center text-3xl font-bold text-ink">
          Frequently asked questions
        </h2>

        <div className="mt-12 flex flex-col gap-4">
          {faqs.map((faq) => (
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
              <p className="mt-4 text-base text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
