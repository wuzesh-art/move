import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-8">
        <span className="inline-block rounded-full border border-line bg-white px-4 py-1 text-xs font-medium text-muted">
          Free Windows App · No Account Needed
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-5xl font-bold text-ink">
          Move Your WhatsApp Chats to a New Phone — Free
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base text-muted">
          Toolsxsi Move transfers WhatsApp and WhatsApp Business chats, photos,
          and attachments between Android and iPhone from your Windows PC. No
          cloud backup. No factory reset.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/get"
            className="rounded-xl bg-gradient-to-br from-brand-cyan to-brand-blue px-8 py-3 text-base font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
            Download for Windows — Free
          </Link>
          <a
            href="#how-it-works"
            className="rounded-xl border border-line bg-white px-8 py-3 text-base font-semibold text-ink shadow-sm transition-transform hover:-translate-y-0.5"
          >
            See how it works ↓
          </a>
        </div>

        <p className="mt-6 text-xs text-muted">
          100% Free · No Sign-Up · Local Transfer — Your Data Never Leaves Your
          PC
        </p>
      </div>
    </section>
  );
}
