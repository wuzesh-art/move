import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer — Toolsxsi Move",
  description:
    "Disclaimer for Toolsxsi Move: free software provided as is, not affiliated with WhatsApp LLC or Meta Platforms, Inc.",
  alternates: { canonical: `${SITE_URL}/disclaimer` },
};

export default function DisclaimerPage() {
  return (
    <LegalPage title="Disclaimer">
      <h2>1. Provided as is</h2>
      <p>
        Toolsxsi Move is free software provided &quot;as is&quot; and
        &quot;as available&quot;, without warranties of any kind, express or
        implied. We do not guarantee that the app will be error-free or that
        every chat, photo, or attachment will transfer in every situation.
      </p>

      <h2>2. Back up before you transfer</h2>
      <p>
        Any data transfer carries some risk. Always keep a backup of your
        chats before using Toolsxsi Move, and verify your chats on the new
        phone before wiping or selling your old one.
      </p>

      <h2>3. SmartScreen and code signing</h2>
      <p>
        The installer is not code-signed yet, so Windows SmartScreen may show
        a warning on the first run. Only download the installer from this
        website or our official GitHub Releases page.
      </p>

      <h2>4. No affiliation</h2>
      <p>
        Toolsxsi Move is not affiliated with WhatsApp LLC or Meta Platforms,
        Inc. WhatsApp is a trademark of Meta Platforms, Inc. References to
        WhatsApp describe compatibility only and do not imply endorsement.
      </p>

      <h2>5. Contact</h2>
      <p>
        Questions about this disclaimer:{" "}
        <a href="mailto:hello@move.toolsxsi.com">hello@move.toolsxsi.com</a>.
      </p>
    </LegalPage>
  );
}
