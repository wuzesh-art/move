import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Toolsxsi Move — Free WhatsApp Transfer for Android & iPhone",
  description:
    "Free Windows app to transfer WhatsApp chats between Android and iPhone. No cloud backup, no factory reset. Download Toolsxsi Move.",
  applicationName: SITE_NAME,
  openGraph: {
    title: "Toolsxsi Move — Free WhatsApp Transfer for Android & iPhone",
    description:
      "Free Windows app to transfer WhatsApp chats between Android and iPhone. No cloud backup, no factory reset.",
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Toolsxsi Move — Free WhatsApp Transfer for Android & iPhone",
    description:
      "Free Windows app to transfer WhatsApp chats between Android and iPhone. No cloud backup, no factory reset.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
