import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/sections/LegalPage";
import { CookieSettingsButton } from "@/components/consent/CookieBanner";

const description = "What cookies and similar technologies the Engrity Guyana website uses, why, and how to manage your preferences.";
export const metadata: Metadata = buildMetadata({ title: "Cookie Policy", description, path: "/cookie-policy" });

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie Policy" path="/cookie-policy" description={description}>
      <p>Cookies are small files stored on your device. We keep their use to a minimum and only set non-essential cookies with your consent.</p>
      <p><CookieSettingsButton className="rounded-full bg-brand-strong px-6 py-3 font-semibold text-white no-underline hover:bg-[#0058c9]" /></p>
      <h2>Categories</h2>
      <div className="overflow-x-auto"><table className="w-full border-collapse text-left text-base">
        <thead><tr className="bg-surface"><th className="p-3">Name</th><th className="p-3">Category</th><th className="p-3">Purpose</th><th className="p-3">Duration</th></tr></thead>
        <tbody>
          <tr className="border-b border-line"><td className="p-3 font-semibold">engrity-consent / engrity_consent</td><td className="p-3">Strictly necessary</td><td className="p-3">Stores your cookie choices.</td><td className="p-3">Up to 180 days</td></tr>
          <tr className="border-b border-line"><td className="p-3 font-semibold">_ga, _ga_*</td><td className="p-3">Analytics (optional)</td><td className="p-3">Google Analytics 4 — anonymous usage statistics. Only set if the site owner has enabled analytics <em>and</em> you accept.</td><td className="p-3">Up to 2 years</td></tr>
          <tr><td className="p-3 font-semibold">YouTube (youtube-nocookie.com)</td><td className="p-3">Third-party embed</td><td className="p-3">Loaded only when you press play on an embedded video.</td><td className="p-3">Session / set by YouTube</td></tr>
        </tbody>
      </table></div>
      <h2>Managing your choices</h2>
      <p>You can change or withdraw consent at any time using the “Cookie settings” link in the footer. You can also block or delete cookies in your browser settings, but some parts of the site may not work as intended.</p>
      <h2>More information</h2>
      <p>See our <Link href="/privacy-policy">Privacy Policy</Link> for how we handle personal information.</p>
    </LegalPage>
  );
}
