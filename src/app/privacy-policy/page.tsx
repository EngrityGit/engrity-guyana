import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/sections/LegalPage";

const description = "How Engrity Guyana collects, uses, stores and protects personal information submitted through this website, including enquiry forms and resumes.";
export const metadata: Metadata = buildMetadata({ title: "Privacy Policy", description, path: "/privacy-policy" });

export default function PrivacyPage() {
  const email = site.contact.email;
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy" description={description}>
      <p>{site.legalName} (“Engrity Guyana”, “we”, “us”) respects your privacy. This policy explains what personal information we collect through this website, why we collect it and how we protect it.</p>
      <h2>Information we collect</h2>
      <ul>
        <li><strong>Enquiry and booking forms:</strong> name, company, email, phone, project or role details and the message you send us.</li>
        <li><strong>Careers / talent network:</strong> contact details, trade or discipline, experience, qualifications, your resume and your consent.</li>
        <li><strong>Technical data:</strong> if you accept analytics cookies, anonymous usage data such as pages viewed, device type and approximate location.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To respond to enquiries, quotation, consultation, training and staffing requests.</li>
        <li>To consider you for current and future opportunities (talent network). Registration does not guarantee employment.</li>
        <li>To improve this website and keep it secure and free of spam.</li>
      </ul>
      <h2>Resumes and candidate information</h2>
      <p>Resumes are used only for recruitment purposes, are accessible only to authorised Engrity personnel and are retained for as long as needed to consider you for opportunities, after which they are deleted or anonymised. You may ask us to access, correct or delete your information at any time.</p>
      <h2>Sharing</h2>
      <p>We do not sell personal information. We may share it with Engrity Group companies and trusted service providers (for example email delivery and hosting) who process it on our behalf, and with clients only where you have asked us to put you forward for a role. We may disclose information where required by law.</p>
      <h2>Cookies</h2>
      <p>We use essential cookies and, only with your consent, analytics cookies. See our <Link href="/cookie-policy">Cookie Policy</Link> and use the “Cookie settings” link in the footer to change your choices at any time.</p>
      <h2>Security</h2>
      <p>We use reasonable technical and organisational measures to protect your information, including encrypted connections (HTTPS), restricted access and spam protection on forms. No system is completely secure, so please do not send sensitive information that we have not asked for.</p>
      <h2>International transfers</h2>
      <p>Engrity Group operates in Canada and Guyana. Your information may be processed in either country and by providers located elsewhere, subject to appropriate safeguards and applicable law.</p>
      <h2>Your rights</h2>
      <p>Subject to applicable law, you may request access to, correction of or deletion of your personal information, withdraw consent, or object to certain processing. To do so, {email ? <>email <a href={`mailto:${email}`}>{email}</a></> : <>contact us through our <Link href="/contact">contact form</Link></>}.</p>
      <h2>Children</h2>
      <p>This website is not directed at children and we do not knowingly collect their personal information.</p>
      <h2>Changes</h2>
      <p>We may update this policy from time to time. The “last updated” date above shows the latest version.</p>
      <h2>Contact</h2>
      <p>Questions about this policy? Please <Link href="/contact">contact us</Link>.</p>
    </LegalPage>
  );
}
