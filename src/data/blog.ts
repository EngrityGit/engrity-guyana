/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  BLOG CONTENT — edit this file to publish. No CMS, no database.
 * ─────────────────────────────────────────────────────────────────────────────
 *  To add a post: copy one object in `posts`, change the `slug`, and edit `blocks`.
 *  Every post is statically generated, gets its own SEO metadata, JSON-LD,
 *  sitemap entry and RSS entry automatically.
 *
 *  BLOCK TYPES (put any of these in `blocks`, in any order)
 *  ─────────────────────────────────────────────────────────
 *  { type: "heading",   text: "Section title", level: 2 }           // level 2 (default) or 3 — builds the table of contents
 *  { type: "paragraph", text: "Text with **bold**, *italic* and [links](/contact)." }
 *  { type: "list",      items: ["One", "Two"], ordered: false }
 *  { type: "image",     src: "/blog/my-photo.jpg", alt: "Describe the image", caption: "Optional", width: 1600, height: 900 }
 *  { type: "gallery",   images: [{ src: "/blog/a.jpg", alt: "…" }, { src: "/blog/b.jpg", alt: "…" }] }
 *  { type: "video",     src: "/blog/site-visit.mp4", poster: "/blog/site-visit.jpg", caption: "Optional" }   // self-hosted MP4/WebM
 *  { type: "youtube",   url: "https://www.youtube.com/watch?v=VIDEO_ID", title: "What the video is about", caption: "Optional" }
 *  { type: "quote",     text: "Quote text", cite: "Person, role" }
 *  { type: "callout",   title: "Key takeaway", text: "Highlighted note." }
 *  { type: "cta",       title: "Need an inspection?", text: "…", label: "Book an inspection", href: "/book-inspection" }
 *
 *  IMAGES
 *  • Local files: put them in /public/blog/ and use "/blog/filename.jpg".
 *  • Remote images: use the full https URL AND add the hostname to `images.remotePatterns` in next.config.ts.
 *  • Always write a descriptive `alt` (SEO + accessibility). Use real Engrity project photos only — do not
 *    present stock photography as Engrity work.
 *
 *  YOUTUBE
 *  • Paste any normal YouTube link (watch, youtu.be, shorts or embed). The video loads only after the visitor
 *    clicks play (privacy-friendly, keeps the page fast, uses youtube-nocookie.com).
 *
 *  DRAFTS
 *  • Set `draft: true` to hide a post everywhere (pages, sitemap, RSS) until it is ready.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { images as IMG } from "./images";
import { inspectionPosts } from "./blog-inspection";

export type InlineImage = { src: string; alt: string };

export type Block =
  | { type: "heading"; text: string; level?: 2 | 3 }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "image"; src: string; alt: string; caption?: string; width?: number; height?: number }
  | { type: "gallery"; images: InlineImage[] }
  | { type: "video"; src: string; poster?: string; caption?: string }
  | { type: "youtube"; url: string; title: string; caption?: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "callout"; title?: string; text: string }
  | { type: "cta"; title: string; text?: string; label: string; href: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date, e.g. "2026-11-30" */
  date: string;
  updated?: string;
  author: string;
  category: string;
  tags: string[];
  cover: { src: string; alt: string };
  draft?: boolean;
  featured?: boolean;
  blocks: Block[];
};

export const posts: Post[] = [
  ...inspectionPosts,
  {
    slug: "what-is-independent-construction-compliance-verification",
    title: "What Is Independent Construction Compliance Verification — and Why Does It Matter?",
    excerpt: "Independent verification gives project owners and funders objective evidence that what was built matches what was specified. Here is how it works and where it adds value.",
    date: "2026-11-30",
    author: "Engrity Guyana Team",
    category: "Compliance",
    tags: ["Compliance verification", "Infrastructure", "Quality assurance"],
    featured: true,
    cover: { src: IMG.crane.src, alt: "Yellow construction crane against a blue sky" },
    blocks: [
      { type: "paragraph", text: "Public and private infrastructure is a major investment. **Independent construction compliance verification** is a structured way for owners, funders and government agencies to confirm — with evidence — that construction quality, workmanship and materials meet the approved drawings, specifications and contract requirements." },
      { type: "heading", text: "What independent verification looks at" },
      { type: "list", items: [
        "Construction quality audits and site surveillance",
        "Verification against approved drawings and specifications",
        "Review of material quality, workmanship and testing records",
        "Contractor quality performance monitoring",
        "Progress, quantities and milestone verification",
        "Deficiency tracking and corrective action monitoring",
        "Project handover and final completion assessment",
      ] },
      { type: "heading", text: "Why independence matters" },
      { type: "paragraph", text: "When the party checking the work is separate from the party doing the work, findings carry more weight. Owners get an objective view of progress and quality, and issues are raised early — when they are cheaper to correct." },
      { type: "callout", title: "What verification is not", text: "Independent verification supports informed decisions. It does not replace statutory authorities, designers or appointed certifying professionals." },
      { type: "heading", text: "Questions to ask before you start" },
      { type: "list", ordered: true, items: [
        "What decisions will the verification evidence support (payments, milestones, handover)?",
        "Which drawings, specifications and standards define “compliant” for this project?",
        "How often will site surveillance and reporting take place?",
        "How will deficiencies be tracked until they are closed out?",
      ] },
      { type: "cta", title: "Discuss independent compliance verification", text: "Tell us about your project and we will help define a practical verification scope.", label: "Book a consultation", href: "/book-consultation" },
    ],
  },
  {
    slug: "inspection-and-test-plans-itp-practical-introduction",
    title: "Inspection and Test Plans (ITPs): A Practical Introduction",
    excerpt: "An ITP turns specifications into a checklist of who inspects what, when, and against which acceptance criteria. Here is what a good one contains.",
    date: "2026-11-23",
    author: "Engrity Guyana Team",
    category: "Inspection",
    tags: ["ITP", "QA/QC", "Inspection"],
    cover: { src: IMG.pipes.src, alt: "Industrial metal pipes and valves in a plant" },
    blocks: [
      { type: "paragraph", text: "An **Inspection and Test Plan (ITP)** sets out the inspections, tests and records required for a scope of work — and who must witness or approve each step before work continues." },
      { type: "heading", text: "What a good ITP contains" },
      { type: "list", items: [
        "The activity or process being controlled",
        "The reference document, code or specification",
        "Acceptance criteria",
        "Inspection frequency and method",
        "Hold, witness and review points",
        "The record or report that proves the check was done",
      ] },
      { type: "heading", text: "Hold, witness and review points" },
      { type: "paragraph", text: "A **hold point** stops work until an authorised person has inspected and released it. A **witness point** gives the owner or inspector the opportunity to attend, but work may proceed if they do not. A **review point** is a records check. Choosing these points deliberately keeps projects moving while protecting critical quality steps." },
      { type: "callout", title: "Tip", text: "Agree the ITP before work starts. Late or missing ITPs are a common source of disputes and rework." },
      { type: "cta", title: "Need help with ITPs or QA/QC support?", label: "Book an inspection", href: "/book-inspection" },
    ],
  },
  {
    slug: "ndt-explained-common-methods-and-when-they-are-used",
    title: "NDT Explained: Common Methods and When They Are Used",
    excerpt: "Non-destructive testing evaluates materials and welds without damaging them. A plain-language guide to the most common methods.",
    date: "2026-11-16",
    author: "Engrity Guyana Team",
    category: "Inspection",
    tags: ["NDT", "Welding inspection", "Oil & gas"],
    cover: { src: IMG.welding.src, alt: "Welder in protective gear working on a piece of metal" },
    blocks: [
      { type: "paragraph", text: "**Non-destructive testing (NDT)** lets inspectors evaluate welds, materials and components without damaging them. The right method depends on the material, the type of defect you are looking for and the applicable code." },
      { type: "heading", text: "Common NDT methods" },
      { type: "list", items: [
        "**Visual testing (VT)** — the first and most widely used method; checks surface condition and weld profile.",
        "**Magnetic particle testing (MT)** — reveals surface and near-surface cracks in ferromagnetic materials.",
        "**Liquid penetrant testing (PT)** — reveals surface-breaking defects in non-porous materials.",
        "**Ultrasonic testing (UT)** — uses sound waves to find internal flaws and measure thickness.",
        "**Radiographic testing (RT)** — uses radiation to image the internal structure of welds and castings.",
      ] },
      { type: "heading", text: "Choosing the right method" },
      { type: "paragraph", text: "Specifications, codes and the project quality plan define which methods and acceptance criteria apply. Personnel performing NDT must hold the qualifications and authorizations that the project requires." },
      { type: "callout", title: "Good to know", text: "NDT results are only as reliable as the procedure, equipment and personnel behind them. Always confirm qualifications before work starts." },
      { type: "cta", title: "Questions about NDT or welding inspection?", label: "Talk to our team", href: "/contact" },
    ],
  },
  {
    slug: "building-local-technical-capability-in-guyana",
    title: "Building Local Technical Capability: Why Practical Training Matters",
    excerpt: "Industry growth needs competent people. Practical, industry-focused training helps graduates and tradespeople become workplace-ready.",
    date: "2026-11-09",
    author: "Engrity Guyana Team",
    category: "Training",
    tags: ["Technical training", "Local content", "Careers"],
    cover: { src: IMG.training.src, alt: "Group of trainees collaborating around a laptop" },
    blocks: [
      { type: "paragraph", text: "As Guyana’s oil and gas, industrial, infrastructure and construction sectors grow, so does demand for competent technical professionals. Qualifications matter — but so does practical, workplace-ready skill." },
      { type: "heading", text: "Where practical training helps most" },
      { type: "list", items: [
        "Quality control and welding inspection fundamentals",
        "Reading and interpreting engineering drawings",
        "Inspection and Test Plan development",
        "Technical documentation, reporting and turnover",
        "Industrial safety awareness",
      ] },
      { type: "quote", text: "Learn. Develop. Succeed.", cite: "Engrity Guyana" },
      { type: "paragraph", text: "Employers benefit too: well-trained local teams reduce rework, improve compliance and build lasting workforce capability." },
      { type: "cta", title: "Explore training and careers", text: "See our training areas or join our talent network.", label: "Explore training programs", href: "/training" },
    ],
  },
  // ── EXAMPLE (uncomment & edit) — a post that uses image, video, YouTube and gallery blocks ─────────────────
  // {
  //   slug: "example-post-with-media",
  //   title: "Example: A Post With Photos and Video",
  //   excerpt: "Short summary used on cards, in search results and social previews (aim for 120–160 characters).",
  //   date: "2026-12-01",
  //   author: "Your Name",
  //   category: "News",
  //   tags: ["Example"],
  //   cover: { src: "/blog/my-cover.jpg", alt: "Describe the cover image" },
  //   blocks: [
  //     { type: "paragraph", text: "Intro paragraph." },
  //     { type: "image", src: "/blog/site-photo.jpg", alt: "Inspector checking a weld", caption: "Weld inspection in progress." },
  //     { type: "youtube", url: "https://www.youtube.com/watch?v=VIDEO_ID", title: "Video title" },
  //     { type: "video", src: "/blog/walkthrough.mp4", poster: "/blog/walkthrough.jpg" },
  //     { type: "gallery", images: [{ src: "/blog/a.jpg", alt: "…" }, { src: "/blog/b.jpg", alt: "…" }] },
  //   ],
  // },
];
