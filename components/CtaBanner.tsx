import Link from "next/link";

export default function CtaBanner() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-8">
        <div className="rounded-2xl bg-gradient-to-br from-brand-cyan to-brand-blue px-8 py-16 text-center shadow-sm">
          <h2 className="text-3xl font-bold text-white">
            Ready to move your chats?
          </h2>
          <Link
            href="/get"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-3 text-base font-semibold text-brand-blue shadow-sm transition-transform hover:-translate-y-0.5"
          >
            Get Toolsxsi Move — Free
          </Link>
        </div>
      </div>
    </section>
  );
}
