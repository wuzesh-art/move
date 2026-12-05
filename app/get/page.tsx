import type { Metadata } from "next";
import { MonitorDown, ShieldAlert, MousePointerClick, Play } from "lucide-react";
import Header from "@/components/Header";
import HowItWorks from "@/components/HowItWorks";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import {
  APP_VERSION,
  SETUP_DOWNLOAD_URL,
  SETUP_FILE_BYTES,
  SETUP_FILE_SIZE,
  SETUP_REQUIREMENTS,
} from "@/lib/app";
import { getFaqs } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Download Toolsxsi Move — Free WhatsApp Transfer for Windows",
  description:
    "Download Toolsxsi Move for Windows 10/11 (64-bit). Free WhatsApp transfer between Android and iPhone. No account, no cloud, no factory reset.",
  alternates: { canonical: `${SITE_URL}/get` },
};

const smartScreenSteps = [
  {
    icon: ShieldAlert,
    title: "SmartScreen appears",
    description:
      "On the first run, Windows may show a blue SmartScreen window. This is expected for a small indie developer.",
  },
  {
    icon: MousePointerClick,
    title: "Click \"More info\"",
    description:
      "The blue window hides the install button behind a small \"More info\" link. Click it.",
  },
  {
    icon: Play,
    title: "Click \"Run anyway\"",
    description:
      "\"Run anyway\" appears next to \"Don't run\". Click it and the installer starts normally.",
  },
];

const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE_NAME,
  url: `${SITE_URL}/get`,
  operatingSystem: SETUP_REQUIREMENTS,
  applicationCategory: "UtilitiesApplication",
  fileSize: String(SETUP_FILE_BYTES),
  softwareVersion: APP_VERSION,
  downloadUrl: SETUP_DOWNLOAD_URL,
  offers: {
    "@type": "Offer",
    price: 0,
    priceCurrency: "USD",
  },
};

const faqPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: getFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function GetPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareApplicationJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd) }}
      />
      <Header />
      <main>
        <section className="bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-8">
            <span className="inline-block rounded-full border border-line bg-white px-4 py-1 text-xs font-medium text-muted">
              Latest release · v{APP_VERSION}
            </span>
            <h1 className="mx-auto mt-6 max-w-3xl text-5xl font-bold text-ink">
              Download Toolsxsi Move — Free WhatsApp Transfer for Windows
            </h1>

            <div className="mx-auto mt-12 max-w-md rounded-2xl border border-line bg-white p-8 text-left shadow-sm">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-cyan to-brand-blue text-white">
                  <MonitorDown size={24} />
                </span>
                <div>
                  <p className="text-base font-semibold text-ink">
                    Toolsxsi Move for Windows
                  </p>
                  <p className="text-sm text-muted">
                    {SETUP_REQUIREMENTS} · {SETUP_FILE_SIZE} MB
                  </p>
                </div>
              </div>
              <a
                href={SETUP_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block rounded-xl bg-gradient-to-br from-brand-cyan to-brand-blue px-8 py-3 text-center text-base font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
              >
                Download for Windows (64-bit)
              </a>
              <p className="mt-4 text-center text-xs text-muted">
                Free · No account · Your data never leaves your PC
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
            <h2 className="text-center text-3xl font-bold text-ink">
              Seeing a SmartScreen warning? That&apos;s normal.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-base text-muted">
              The installer is not code-signed yet, so Windows SmartScreen may
              show a warning on the first run. It takes three clicks to get
              past it.
            </p>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {smartScreenSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="rounded-2xl border border-line bg-white p-8 shadow-sm transition-transform hover:-translate-y-1"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-brand-blue">
                      <step.icon size={24} />
                    </span>
                    <span className="text-sm font-semibold text-muted">
                      Step {index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-base text-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks />
        <Faq items={getFaqs} />
      </main>
      <Footer />
    </>
  );
}
