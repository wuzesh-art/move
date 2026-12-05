import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-24 sm:px-8">
          <h1 className="text-3xl font-bold text-ink">{title}</h1>
          <p className="mt-2 text-xs text-muted">
            Last updated: December 5, 2026
          </p>
          <div className="legal mt-8">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
