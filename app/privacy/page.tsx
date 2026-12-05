import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy — Toolsxsi Move",
  description:
    "Privacy Policy for Toolsxsi Move. Transfers run locally between your devices — your chat data is never uploaded to our servers.",
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <h2>1. The short version</h2>
      <p>
        Toolsxsi Move transfers your chats locally, between your phones and
        your PC. Your messages, photos, and attachments are never uploaded to
        our servers, because the transfer does not go through our servers at
        all.
      </p>

      <h2>2. What the app collects</h2>
      <p>The Toolsxsi Move app does not require an account and does not collect:</p>
      <ul>
        <li>Your chat content, contacts, or media.</li>
        <li>Your name, email address, or phone number.</li>
        <li>Advertising identifiers or cross-app tracking data.</li>
      </ul>

      <h2>3. What the app processes locally</h2>
      <p>
        To move your chats, the app reads data from your connected devices and
        writes it to the target device. Any temporary files created during a
        transfer stay on your PC and are removed when the transfer finishes or
        the app is closed.
      </p>

      <h2>4. This website</h2>
      <p>
        This website does not use tracking cookies and does not run
        third-party analytics. Download links on this site point to GitHub
        Releases; when you download the installer, GitHub processes the
        request under its own privacy policy.
      </p>

      <h2>5. No affiliation</h2>
      <p>
        Toolsxsi Move is not affiliated with WhatsApp LLC or Meta Platforms,
        Inc. WhatsApp is a trademark of Meta Platforms, Inc.
      </p>

      <h2>6. Changes</h2>
      <p>
        If this policy changes, the updated version will be published on this
        page with a new &quot;last updated&quot; date.
      </p>

      <h2>7. Contact</h2>
      <p>
        Privacy questions:{" "}
        <a href="mailto:hello@move.toolsxsi.com">hello@move.toolsxsi.com</a>.
      </p>
    </LegalPage>
  );
}
