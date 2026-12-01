import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionLoader } from "@/components/motion/MotionLoader";
import { ConsentProvider } from "@/components/consent/ConsentProvider";
import { CookieBanner } from "@/components/consent/CookieBanner";
import { Analytics } from "@/components/consent/Analytics";
import { JsonLd } from "@/components/ui/JsonLd";
import { graph, localBusinessSchema, organizationSchema, websiteSchema } from "@/lib/schema";
import { baseKeywords } from "@/lib/metadata";
import { site } from "@/lib/site";

const jakarta = localFont({
  src: "./fonts/PlusJakartaSans.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Engrity Guyana | Inspection, QA/QC, Compliance Verification, Training & Staffing in Guyana",
    template: "%s | Engrity Guyana",
  },
  description: site.description,
  applicationName: site.name,
  keywords: baseKeywords,
  authors: [{ name: site.name, url: site.url }],
  creator: site.parentName,
  publisher: site.name,
  alternates: { canonical: "/", types: { "application/rss+xml": [{ url: "/feed.xml", title: "Engrity Guyana — Insights" }] } },
  openGraph: { type: "website", siteName: site.name, locale: site.locale, url: site.url },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  formatDetection: { telephone: false, email: false, address: false },
  verification: { google: site.verification.google || undefined, other: site.verification.bing ? { "msvalidate.01": site.verification.bing } : undefined },
  category: "Business services",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: site.themeColor,
  colorScheme: "light",
};

// Runs before first paint: enables animation initial-states only when JS runs, honours reduced motion, adds a failsafe.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('reduce-motion');setTimeout(function(){if(!window.__mr)d.classList.add('reveal-failsafe')},9000)})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.language} className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <JsonLd data={graph(organizationSchema(), localBusinessSchema(), websiteSchema())} />
      </head>
      <body>
        <ConsentProvider>
          <a href="#main" className="sr-only z-[100] rounded-full bg-brand-strong px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to main content</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CookieBanner />
          <Analytics />
        </ConsentProvider>
        <MotionLoader />
      </body>
    </html>
  );
}
