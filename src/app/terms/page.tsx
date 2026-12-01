import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/sections/LegalPage";

const description = "Terms of use for the Engrity Guyana website, including use of content, enquiries, third-party links and limitations of liability.";
export const metadata: Metadata = buildMetadata({ title: "Terms of Use", description, path: "/terms" });

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" path="/terms" description={description}>
      <p>By accessing or using this website you agree to these terms. If you do not agree, please do not use the website.</p>
      <h2>About this website</h2>
      <p>This website is operated by {site.legalName}, an initiative of {site.parentName}. It provides general information about our inspection, compliance verification, training and staffing services.</p>
      <h2>No professional advice or guarantee of services</h2>
      <p>Content is provided for general information only. Service availability, scope, qualifications and authorizations are confirmed in writing for each engagement. Our technical assessments support informed decisions and do not replace statutory authorities, designers or appointed certifying professionals. Registering your profile in our talent network does not guarantee employment.</p>
      <h2>Enquiries and submissions</h2>
      <p>Information you send us through forms must be accurate and lawful. Submitting an enquiry does not create a contract; engagements are governed by a separate written agreement.</p>
      <h2>Intellectual property</h2>
      <p>The Engrity name, logo, text, graphics and other content are owned by or licensed to Engrity Group and protected by applicable law. You may view and print pages for personal or internal business use but may not copy, modify or redistribute content without written permission.</p>
      <h2>Acceptable use</h2>
      <p>You agree not to misuse the website, attempt unauthorised access, introduce malware, submit spam or use automated tools to scrape or overload it.</p>
      <h2>Third-party links and embeds</h2>
      <p>The website may link to or embed third-party content (for example YouTube). We are not responsible for third-party sites or their privacy practices.</p>
      <h2>Disclaimer and limitation of liability</h2>
      <p>The website is provided “as is”. To the extent permitted by law, we exclude liability for any loss arising from your use of, or reliance on, the website content.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of Guyana, and the courts of Guyana have jurisdiction, unless otherwise required by applicable law.</p>
      <h2>Changes</h2>
      <p>We may update these terms at any time. Continued use after changes means you accept them.</p>
      <h2>Contact</h2>
      <p>Questions? Please <Link href="/contact">contact us</Link>.</p>
    </LegalPage>
  );
}
