import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "DMCA Policy — Toolsxsi Move",
  description:
    "DMCA copyright policy for Toolsxsi Move. How to report infringing material to hello@move.toolsxsi.com.",
  alternates: { canonical: `${SITE_URL}/dmca` },
};

export default function DmcaPage() {
  return (
    <LegalPage title="DMCA Policy">
      <h2>1. Our policy</h2>
      <p>
        We respect the intellectual property rights of others and expect the
        same from our users. If you believe that material on this website
        infringes your copyright, you may request its removal under the
        Digital Millennium Copyright Act (DMCA).
      </p>

      <h2>2. How to file a notice</h2>
      <p>
        Send a written notice to{" "}
        <a href="mailto:hello@move.toolsxsi.com">hello@move.toolsxsi.com</a>{" "}
        including:
      </p>
      <ul>
        <li>A description of the copyrighted work you claim is infringed.</li>
        <li>The exact URL or location of the allegedly infringing material.</li>
        <li>Your name, organization, and contact email address.</li>
        <li>
          A statement that you have a good-faith belief the use is not
          authorized by the copyright owner, its agent, or the law.
        </li>
        <li>
          A statement, under penalty of perjury, that the information in your
          notice is accurate and that you are the copyright owner or authorized
          to act on their behalf.
        </li>
      </ul>

      <h2>3. Counter-notice</h2>
      <p>
        If your material was removed and you believe it was removed in error,
        you may send a counter-notice to the same address with the information
        required by the DMCA.
      </p>

      <h2>4. Trademarks</h2>
      <p>
        Toolsxsi Move is not affiliated with WhatsApp LLC or Meta Platforms,
        Inc. WhatsApp is a trademark of Meta Platforms, Inc.
      </p>
    </LegalPage>
  );
}
