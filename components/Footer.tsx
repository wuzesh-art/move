import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { label: "Guides", href: "/#faq" },
  { label: "Download", href: "/get" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-16 sm:px-8 md:flex-row md:justify-between">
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
          <p className="text-xs text-muted">Made for people switching phones.</p>
          <p className="text-xs text-muted">© 2026 toolsxsi</p>
        </div>

        <nav>
          <ul className="flex items-center gap-8">
            {footerLinks.map((link) => (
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
    </footer>
  );
}
