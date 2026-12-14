import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CookieSettingsButton } from "@/components/consent/CookieBanner";
import { inspectionHref, inspectionServices } from "@/content/inspectionServices";
import { services } from "@/content/services";
import { footerLegal, site } from "@/lib/site";

const colHeading = "text-xs font-extrabold uppercase tracking-wider text-brand-ink";
const navLink = "block py-1.5 text-sm font-medium text-ink/80 transition-colors hover:text-brand-ink";

// Branded Social Media SVGs
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8m1.39 9.74v-8.37H5.07v8.37h2.78z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function Footer() {
  const { contact, social } = site;
  
  // Non-inspection services (Inspection has its own dedicated column)
  const coreServices = services.filter((s) => s.slug !== "inspection");

  const socialLinks = [
    { name: "LinkedIn", href: social.linkedin, icon: LinkedInIcon },
    { name: "Facebook", href: social.facebook, icon: FacebookIcon },
    { name: "YouTube", href: social.youtube, icon: YouTubeIcon },
  ].filter((item) => Boolean(item.href));

  return (
    <footer className="mt-14 border-t border-line/60 bg-surface/70 pt-16 pb-10 md:pt-20" aria-label="Site footer">
      <Container className="max-w-[1640px]">
        {/* Main Grid: Left info column + Right 4-column layout */}
        <div className="grid gap-10 lg:grid-cols-[340px_1fr] lg:gap-14 xl:grid-cols-[360px_1fr]">
          
          {/* Left Brand & Contact Column */}
          <div className="flex flex-col justify-between">
            <div>
              <Link href="/" aria-label="Engrity Guyana — home" className="inline-block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/engrity-logo.svg"
                  alt="Engrity Guyana"
                  width={90}
                  height={100}
                  className="h-18 w-auto"
                  loading="lazy"
                />
              </Link>
              <h2 className="mt-3 text-xl font-extrabold text-brand">Engrity Guyana</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                International standards. Local expertise. Quality assurance, technical inspection, independent compliance verification, training and skilled staffing.
              </p>

              <ul className="mt-4 space-y-2 text-sm text-ink/80">
                {contact.email && (
                  <li className="flex items-center gap-2.5">
                    <Mail aria-hidden className="size-4 text-brand shrink-0" />
                    <a className="font-semibold hover:text-brand-ink transition-colors" href={`mailto:${contact.email}`}>
                      {contact.email}
                    </a>
                  </li>
                )}
                {contact.address && (
                  <li className="flex items-start gap-2.5">
                    <MapPin aria-hidden className="mt-0.5 size-4 text-brand shrink-0" />
                    <span>{contact.address}</span>
                  </li>
                )}
              </ul>
            </div>

            {socialLinks.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-ink/60 mb-2.5">Connect With Us</p>
                <ul className="flex items-center gap-2.5">
                  {socialLinks.map((s) => (
                    <li key={s.name}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer me"
                        aria-label={`Follow Engrity on ${s.name}`}
                        className="inline-flex size-10 items-center justify-center rounded-full bg-white text-ink/80 shadow-xs transition-all duration-300 hover:bg-brand-strong hover:text-white hover:-translate-y-0.5 hover:shadow-lift"
                      >
                        <s.icon className="size-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Navigation & Action Card Columns */}
          <nav aria-label="Footer Navigation" className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            
            {/* Col 1: Inspection & Testing */}
            <div>
              <p className={colHeading}>
                <Link href="/inspection" className="hover:underline">Inspection &amp; Testing</Link>
              </p>
              <ul className="mt-3 space-y-1">
                {inspectionServices.map((s) => (
                  <li key={s.slug}>
                    <Link className={navLink} href={inspectionHref(s.slug)}>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 2: Core Solutions (No duplicates) */}
            <div>
              <p className={colHeading}>Core Solutions</p>
              <ul className="mt-3 space-y-1">
                {coreServices.map((s) => (
                  <li key={s.slug}>
                    <Link className={navLink} href={s.href}>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Company */}
            <div>
              <p className={colHeading}>Company</p>
              <ul className="mt-3 space-y-1">
                <li><Link className={navLink} href="/about">About Us</Link></li>
                <li><Link className={navLink} href="/blog">Blog &amp; Insights</Link></li>
                <li><Link className={navLink} href="/careers">Careers &amp; Talent</Link></li>
                <li><Link className={navLink} href="/contact">Contact Us</Link></li>
              </ul>
            </div>

            {/* Col 4: Action Card (Fixed self-start, clean borders & zero button overflow) */}
            <div className="self-start rounded-2xl border border-line/80 bg-white p-5 shadow-xs sm:col-span-2 md:col-span-3 xl:col-span-1">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-brand-strong">
                Take Action
              </span>
              <h3 className="mt-1 text-base font-extrabold text-ink">Work With Us</h3>
              <p className="mt-1 text-xs leading-relaxed text-ink/70">
                Need an inspector on site or want to discuss project scope in Guyana?
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <Link
                  href="/book-inspection"
                  className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-brand-strong px-3 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition-all hover:bg-brand hover:shadow-md active:translate-y-0"
                >
                  Book Inspection
                </Link>
                <Link
                  href="/book-consultation"
                  className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-brand-strong bg-transparent px-3 text-xs font-bold uppercase tracking-wider text-brand-ink transition-all hover:bg-brand-strong hover:text-white"
                >
                  Book Consultation
                </Link>
              </div>
            </div>

          </nav>
        </div>

        {/* Canadian Parent Affiliation Strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 rounded-2xl bg-white px-6 py-3.5 text-xs text-ink/80 sm:flex-row sm:items-center border border-line/60">
          <p>
            Engrity Guyana is an initiative of <strong>{site.parentName}</strong> — Canadian technical services organization established in {site.foundedParent}.
          </p>
          <a
            href={site.parentUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1 font-bold text-brand-ink hover:underline shrink-0"
          >
            Visit engrity.com <ArrowUpRight aria-hidden className="size-3.5" />
          </a>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-6 flex flex-col gap-3 border-t border-line/60 pt-5 text-xs text-ink/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {footerLegal.map((l) => (
              <li key={l.href}>
                <Link className="hover:text-brand-ink hover:underline" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className="cursor-pointer hover:text-brand-ink hover:underline" />
            </li>
            <li>
              <a className="hover:text-brand-ink hover:underline" href="/feed.xml">RSS Feed</a>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}