import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service — Toolsxsi Move",
  description:
    "Terms of Service for Toolsxsi Move, the free Windows app for transferring WhatsApp chats between Android and iPhone.",
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <h2>1. The service</h2>
      <p>
        Toolsxsi Move is a free Windows desktop application that transfers
        WhatsApp and WhatsApp Business chats between Android and iPhone. The
        app requires no account, and the transfer runs locally between your
        phones and your PC.
      </p>

      <h2>2. License</h2>
      <p>
        We grant you a free, non-exclusive, non-transferable license to
        download and use Toolsxsi Move for personal use. You may not sell,
        rent, or redistribute the app, or misrepresent it as your own product.
      </p>

      <h2>3. Acceptable use</h2>
      <p>You agree to use Toolsxsi Move only:</p>
      <ul>
        <li>On devices you own or are authorized to operate.</li>
        <li>In compliance with applicable laws in your jurisdiction.</li>
        <li>
          In a way that respects the privacy of the people you chat with.
        </li>
      </ul>

      <h2>4. Your data</h2>
      <p>
        Transfers happen locally between your phones and your PC. We do not
        receive, store, or process your chat data. You are responsible for
        keeping your own backups before any transfer.
      </p>

      <h2>5. No affiliation</h2>
      <p>
        Toolsxsi Move is not affiliated with WhatsApp LLC or Meta Platforms,
        Inc. WhatsApp is a trademark of Meta Platforms, Inc.
      </p>

      <h2>6. Disclaimer and liability</h2>
      <p>
        The app is provided &quot;as is&quot;, without warranties of any kind.
        To the maximum extent permitted by law, we are not liable for any
        indirect or consequential damages, including data loss, arising from
        the use of the app.
      </p>

      <h2>7. Changes</h2>
      <p>
        We may update these terms from time to time. The current version is
        always published on this page.
      </p>

      <h2>8. Contact</h2>
      <p>
        Questions about these terms:{" "}
        <a href="mailto:hello@move.toolsxsi.com">hello@move.toolsxsi.com</a>.
      </p>
    </LegalPage>
  );
}
