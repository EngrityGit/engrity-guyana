import {
  ClipboardCheck, GraduationCap, HardHat, ScanSearch, ShieldCheck, Users, Briefcase,
  Factory, Building2, Route, Zap, Droplets, Anchor, School,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: "inspection" | "compliance" | "training" | "staffing" | "careers";
  href: string;
  number: string;
  title: string;
  short: string;
  icon: LucideIcon;
  cta: string;
};

export const services: Service[] = [
  { slug: "inspection", href: "/inspection", number: "01", title: "Inspection & Testing", short: "Quality assurance and technical inspection throughout the project lifecycle.", icon: ScanSearch, cta: "Request Inspection Services" },
  { slug: "compliance", href: "/compliance", number: "02", title: "Compliance Verification", short: "Independent verification of construction quality and contractual requirements.", icon: ShieldCheck, cta: "Request Compliance Verification" },
  { slug: "training", href: "/training", number: "03", title: "Technical Training", short: "Practical industry-focused learning and competency development.", icon: GraduationCap, cta: "Explore Training Programs" },
  { slug: "staffing", href: "/staffing", number: "04", title: "Skilled Staffing", short: "Qualified technical professionals and skilled tradespeople.", icon: Users, cta: "Request Skilled Personnel" },
  { slug: "careers", href: "/careers", number: "05", title: "Careers", short: "Connecting local talent with training and employment opportunities.", icon: Briefcase, cta: "Explore Careers" },
];

export const whyEngrity = [
  { icon: ClipboardCheck, title: "15 years of industry experience", text: "Backed by Canadian industry experience in inspection, QA/QC and industrial project support." },
  { icon: ShieldCheck, title: "International industry practices", text: "Services aligned with applicable ASME, API, AWS, ASTM, ISO and project-specific requirements." },
  { icon: ScanSearch, title: "Evidence-based assessments", text: "Findings supported by records, measurements and documented observations — not opinion." },
  { icon: HardHat, title: "Integrated technical solutions", text: "Inspection, verification, training and staffing under one technical roof." },
  { icon: Users, title: "Local workforce development", text: "We invest in training and deploying qualified Guyanese professionals and skilled workers." },
  { icon: Briefcase, title: "Quality and accountability", text: "Clear scopes, traceable documentation and a firm commitment to follow-through." },
];

export const sectors = [
  { icon: Factory, title: "Oil & gas", text: "Welding, piping, pressure equipment, tanks, coatings and NDT." },
  { icon: Building2, title: "Industrial", text: "Fabrication, equipment installation and turnover documentation." },
  { icon: Route, title: "Infrastructure", text: "Roads, bridges, ports, power, water and public works." },
  { icon: HardHat, title: "Construction", text: "Structural, civil, mechanical and electrical quality assurance." },
];

export const projectTypes = [
  { icon: Route, text: "Roads, highways and bridges" },
  { icon: School, text: "Schools, hospitals and government buildings" },
  { icon: Zap, text: "Power generation plants, substations and transmission infrastructure" },
  { icon: Droplets, text: "Water treatment, drainage and housing developments" },
  { icon: Anchor, text: "Ports and industrial infrastructure" },
];

export const standards = ["ASME", "API", "AWS", "ASTM", "ISO", "Project-specific specifications"];
export const marqueeWords = ["Inspection & Testing", "Compliance Verification", "Technical Training", "Skilled Staffing", "QA/QC", "NDT", "Welding Inspection", "Local Workforce Development", "Quality. Integrity. Accountability."];

export type FAQ = { q: string; a: string };

export const homeFaqs: FAQ[] = [
  { q: "What does Engrity Guyana do?", a: "Engrity Guyana provides inspection and testing, independent construction compliance verification, practical technical training and skilled technical staffing for oil & gas, industrial, infrastructure and construction projects in Guyana." },
  { q: "Who is behind Engrity Guyana?", a: "Engrity Guyana is an initiative of Engrity Group, a Canadian technical services organization established in 2011 that specializes in inspection, quality assurance, quality control and industrial project support." },
  { q: "Which standards do your services align with?", a: "Services are aligned with applicable ASME, API, AWS, ASTM, ISO and project-specific requirements, subject to relevant qualifications and authorizations." },
  { q: "How do I request an inspection or a quotation?", a: "Use the Book an Inspection page to describe your scope, location and timing. If you are not sure what you need, book a consultation and our team will help define the right scope." },
  { q: "Do you help develop local talent?", a: "Yes. Developing qualified Guyanese professionals and skilled workers is central to our approach, through practical technical training, our talent network and skilled staffing." },
];
