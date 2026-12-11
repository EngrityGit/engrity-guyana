import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CookieSettingsButton } from "@/components/consent/CookieBanner";
import { services } from "@/content/services";
import { footerLegal, site } from "@/lib/site";

const col = "text-sm font-extrabold uppercase tracking-[0.14em] text-brand-ink";
const link = "inline-block py-2.5 text-ink transition-colors hover:text-brand-ink";

export function Footer() {
  const { contact, social } = site;
  const socials = [["LinkedIn", social.linkedin], ["Facebook", social.facebook], ["Instagram", social.instagram], ["YouTube", social.youtube]].filter(([, u]) => u);

  return (
    <footer className="mt-10 bg-surface pt-16 pb-8 md:pt-20" aria-label="Site footer">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Link href="/" aria-label="Engrity Guyana — home" className="inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/engrity-logo.svg" alt="Engrity logo" width={132} height={150} className="h-32 w-auto" loading="lazy" />
            </Link>
            <p className="mt-2 text-lg font-bold text-brand">Engrity Guyana</p>
            <p className="mt-3 max-w-sm text-ink">
              Quality control, inspection, compliance verification, technical training and skilled staffing — International Expertise. Local Commitment.
            </p>
            <ul className="mt-6 space-y-2 text-ink">
              {contact.email && <li className="flex items-center gap-2.5"><Mail aria-hidden className="size-4 text-brand" /><a className="hover:text-brand-ink" href={`mailto:${contact.email}`}>{contact.email}</a></li>}
              {/* {contact.phone && <li className="flex items-center gap-2.5"><Phone aria-hidden className="size-4 text-brand" /><a className="hover:text-brand-ink" href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a></li>} */}
              {contact.address && <li className="flex items-start gap-2.5"><MapPin aria-hidden className="mt-1 size-4 shrink-0 text-brand" />{contact.address}</li>}
            </ul>
            {socials.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {socials.map(([name, url]) => (
                  <li key={name}><a href={url} target="_blank" rel="noopener noreferrer me" className="inline-flex rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-ink hover:bg-tint">{name}</a></li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <div>
              <p className={col}>Services</p>
              <ul className="mt-4">
                {services.map((s) => <li key={s.slug}><Link className={link} href={s.href}>{s.title}</Link></li>)}
              </ul>
            </div>
            <div>
              <p className={col}>Company</p>
              <ul className="mt-4">
                <li><Link className={link} href="/">Home</Link></li>
                <li><Link className={link} href="/about">About Us</Link></li>
                <li><Link className={link} href="/blog">Blog &amp; Insights</Link></li>
                <li><Link className={link} href="/contact">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <p className={col}>Get started</p>
              <ul className="mt-4">
                <li><Link className={link} href="/book-inspection">Book an Inspection</Link></li>
                <li><Link className={link} href="/book-consultation">Book a Consultation</Link></li>
                <li><Link className={link} href="/staffing#request">Request Personnel</Link></li>
                <li><Link className={link} href="/careers#register">Submit Your Resume</Link></li>
              </ul>
            </div>
            <div>
              <p className={col}>Legal</p>
              <ul className="mt-4">
                {footerLegal.map((l) => <li key={l.href}><Link className={link} href={l.href}>{l.label}</Link></li>)}
                <li><CookieSettingsButton className={`${link} cursor-pointer`} /></li>
                <li><a className={link} href="/feed.xml">RSS feed</a></li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-14 rounded-3xl bg-white p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-8">
          <p className="max-w-2xl text-ink">
            Engrity Guyana is an initiative of <strong>{site.parentName}</strong>, a Canadian technical services organization established in {site.foundedParent}.
          </p>
          <a href={site.parentUrl} target="_blank" rel="noopener" className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-bold text-brand-ink hover:underline md:mt-0">
            Visit engrity.com <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6 text-sm text-ink sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <p>Inspection &amp; QA/QC services in Guyana · Building Quality. Developing Talent. Empowering Guyana.</p>
        </div>
      </Container>
    </footer>
  );
}
