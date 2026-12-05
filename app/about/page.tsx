import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About — Toolsxsi Move",
  description:
    "Toolsxsi Move is a free WhatsApp transfer tool built and maintained by an independent developer.",
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  return (
    <LegalPage title="About Toolsxsi Move">
      <h2>What is Toolsxsi Move?</h2>
      <p>
        Toolsxsi Move is a free Windows app that moves WhatsApp and WhatsApp
        Business chats, photos, and attachments between Android and iPhone.
        It was built by an independent developer who got tired of cloud
        backups, factory resets, and paid transfer tools — so the transfer
        runs directly between your phones and your PC, and the app is free.
      </p>

      <h2>Why free?</h2>
      <p>
        Moving to a new phone is stressful enough without paying for it.
        Toolsxsi Move has no account system, no watermark, and no paid tier.
        The project is maintained by one developer in spare time.
      </p>

      <h2>Your data stays yours</h2>
      <p>
        Transfers are local. Your chat data never leaves your devices, and
        there is nothing to upload because there is no server in the middle.
      </p>

      <h2>No affiliation</h2>
      <p>
        Toolsxsi Move is not affiliated with WhatsApp LLC or Meta Platforms,
        Inc. WhatsApp is a trademark of Meta Platforms, Inc.
      </p>

      <h2>Contact</h2>
      <p>
        Feedback and questions:{" "}
        <a href="mailto:hello@move.toolsxsi.com">hello@move.toolsxsi.com</a>.
      </p>
    </LegalPage>
  );
}
