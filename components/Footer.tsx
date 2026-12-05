import Image from "next/image";
import Link from "next/link";

const mainLinks = [
  { label: "Guides", href: "/guides" },
  { label: "Download", href: "/get" },
  { label: "FAQ", href: "#faq" },
];

const legalLinks = [
  { label: "About", href: "/about" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
  { label: "DMCA", href: "/dmca" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <div className="flex items-center gap-2">
              <Image
                src="/brand/logo-icon.png"
                alt="toolsxsi Move logo"
                width={24}
                height={24}
              />
              <span className="text-base font-semibold text-ink">
                toolsxsi Move
              </span>
            </div>
            <p className="text-xs text-muted">
              Made for people switching phones.
            </p>
            <p className="text-xs text-muted">© 2026 toolsxsi</p>
          </div>

          <nav>
            <ul className="flex items-center gap-8">
              {mainLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 border-t border-line pt-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:justify-start">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-xs text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
