import Header from "@/components/Header";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import FeatureGrid from "@/components/FeatureGrid";
import Compatibility from "@/components/Compatibility";
import LatestGuides from "@/components/LatestGuides";
import Faq from "@/components/Faq";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import { faqs } from "@/lib/faq";

export const metadata: Metadata = {
  alternates: { canonical: `${SITE_URL}/` },
};

const webApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: SITE_NAME,
  url: SITE_URL,
  operatingSystem: "Windows 10/11",
  applicationCategory: "UtilitiesApplication",
  offers: {
    "@type": "Offer",
    price: 0,
    priceCurrency: "USD",
  },
};

const faqPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webApplicationJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <FeatureGrid />
        <Compatibility />
        <LatestGuides />
        <Faq items={faqs} />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
