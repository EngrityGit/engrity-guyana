import {
  ClipboardCheck,
  Construction,
  Waypoints,
  ScanSearch,
  Anchor,
  Factory,
  HardHat,
  Gauge,
  type LucideIcon,
} from "lucide-react";
import type { ImageKey } from "@/data/images";

export type InspectionService = {
  slug: string;
  title: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  short: string;
  lead: string;
  where: string;
  image: ImageKey;
  icon: LucideIcon;
  scope: string[];
  deliverables: string[];
  keywords: string[];
  post: string;
};

export const inspectionHref = (slug: string) => `/inspection/${slug}`;

export const inspectionServices: InspectionService[] = [
  {
    slug: "qa-qc-inspection",
    title: "QA/QC Inspection",
    h1: "QA/QC Inspection Services in Guyana",
    seoTitle: "QA/QC Inspection Services in Guyana | Engrity",
    metaDescription:
      "Resident QA/QC inspectors, ITP development, quality audits, and turnover documentation verification across Georgetown and all Guyana project sites.",
    short: "Resident inspectors, ITPs, audits and turnover checks.",
    image: "qaQcInspection",
    icon: ClipboardCheck,
    post: "qa-qc-inspection-guyana-projects",
    lead: "Quality assurance and quality control support that catches problems while they are still cheap to fix.",
    where:
      "For projects in Georgetown, along the East Bank and East Coast Demerara, and at industrial and infrastructure sites across Guyana.",
    scope: [
      "Inspection and Test Plan (ITP) preparation and review",
      "Resident and visiting QC inspectors",
      "Quality audits and site surveillance",
      "Non-conformance tracking to close-out",
      "Material receiving inspection",
    ],
    deliverables: [
      "Daily inspection reports",
      "Non-conformance register",
      "Turnover documentation review",
    ],
    keywords: [
      "QA/QC inspection Guyana",
      "quality control inspector Georgetown",
      "ITP Guyana",
      "site surveillance Guyana",
      "turnover documentation Guyana",
    ],
  },
  {
    slug: "structural-steel-inspection",
    title: "Structural Steel Inspection",
    h1: "Structural Steel Inspection Services in Guyana",
    seoTitle: "Structural Steel Inspection in Guyana | Engrity",
    metaDescription:
      "Expert structural steel inspection in Guyana: shop fabrication, welding, bolt torque, alignment, and coating checks for warehouses and industrial sites.",
    short: "Fabrication, welding, bolting, erection and coatings.",
    image: "steelBeams",
    icon: Construction,
    post: "structural-steel-inspection-checklist-guyana",
    lead: "Inspection of steelwork from the fabrication shop to final erection, against your drawings and specifications.",
    where:
      "Supporting warehouses, industrial buildings, wharf structures and bridges in Demerara-Mahaica, Essequibo and Berbice.",
    scope: [
      "Material traceability and mill certificate review",
      "Fit-up and visual weld inspection",
      "Bolted connection verification",
      "Dimensional, plumb and alignment checks",
      "Surface preparation and coating inspection",
    ],
    deliverables: [
      "Weld and bolting reports",
      "Dimensional records",
      "Punch list",
    ],
    keywords: [
      "structural steel inspection Guyana",
      "welding inspection Georgetown",
      "steel erection inspection Guyana",
      "bolting verification Guyana",
      "Demerara steel QA QC",
    ],
  },
  {
    slug: "pipeline-inspection",
    title: "Pipeline Inspection",
    h1: "Pipeline Inspection Services in Guyana",
    seoTitle: "Pipeline & Piping Inspection in Guyana | Engrity",
    metaDescription:
      "Pipeline and process piping inspection in Guyana: weld inspection, coating holiday testing, hydrotest witness, and in-service checks across Demerara.",
    short: "Welding, coating, hydrotest and in-service pipeline checks.",
    image: "pipeline",
    icon: Waypoints,
    post: "pipeline-inspection-guyana-guide",
    lead: "Inspection for new pipeline construction and operating lines, from welding through pressure testing.",
    where:
      "For pipeline and process piping work on the West Bank Demerara (including the Wales area), the East Bank corridor and shore base facilities.",
    scope: [
      "Welding and fit-up inspection",
      "Coating and holiday testing witness",
      "Trenching, lowering-in and backfill checks",
      "Hydrostatic test witnessing",
      "In-service corrosion and thickness surveys",
    ],
    deliverables: [
      "Weld maps",
      "Test records and charts",
      "Condition findings",
    ],
    keywords: [
      "pipeline inspection Guyana",
      "piping inspection Guyana",
      "hydrotest witness Guyana",
      "Wales pipeline inspection",
      "shorebase piping QA QC",
    ],
  },
  {
    slug: "non-destructive-testing",
    title: "Non-Destructive Testing",
    h1: "Non-Destructive Testing (NDT) Services in Guyana",
    seoTitle: "NDT Testing & Inspection in Guyana | Engrity",
    metaDescription:
      "Certified Non-Destructive Testing (NDT) in Guyana: UT, RT, MT, PT, and visual inspection for welds, pipelines, and structural assets across Georgetown.",
    short: "VT, PT, MT, UT and RT for welds and assets.",
    image: "ndtInspection",
    icon: ScanSearch,
    post: "ndt-methods-guide-guyana-industry",
    lead: "Find flaws in welds and components without damaging them, using the method that suits the material and defect.",
    where:
      "Field and shop testing for operators and fabricators in Georgetown, Linden, New Amsterdam and across the country.",
    scope: [
      "Visual testing (VT)",
      "Liquid penetrant testing (PT)",
      "Magnetic particle testing (MT)",
      "Ultrasonic testing and thickness gauging (UT)",
      "Radiographic testing (RT) coordination",
    ],
    deliverables: [
      "Method-specific NDT reports",
      "Defect location records",
      "Repair re-test results",
    ],
    keywords: [
      "NDT Guyana",
      "ultrasonic testing Guyana",
      "non destructive testing Georgetown",
      "magnetic particle testing Guyana",
      "weld NDT Guyana",
    ],
  },
  {
    slug: "api-inspection",
    title: "API 510 & 570 Inspection",
    h1: "API 510 & API 570 Inspection Services in Guyana",
    seoTitle: "API 510 & API 570 Inspection in Guyana | Engrity",
    metaDescription:
      "Certified API 510 pressure vessel and API 570 process piping inspection in Guyana. In-service condition, thickness monitoring, and remaining life surveys.",
    short: "In-service pressure vessel (510) and process piping (570) inspection.",
    image: "apiinspection",
    icon: Gauge,
    post: "api-510-vs-api-570-inspection-guyana",
    lead: "In-service inspection of pressure vessels to API 510 and process piping to API 570, so you know the condition of your equipment and when to look again.",
    where:
      "For process plants, terminals, shore bases and energy facilities in Georgetown, on the East and West Bank Demerara, in Linden and in Berbice.",
    scope: [
      "API 510: external, internal and on-stream pressure vessel inspection",
      "API 510: review of repairs, alterations and re-rating",
      "API 570: external visual and thickness inspection of process piping",
      "API 570: injection points, deadlegs, supports and corrosion under insulation",
      "Corrosion rate, remaining life and next inspection date",
    ],
    deliverables: [
      "Vessel and piping inspection reports",
      "Thickness records at monitoring locations",
      "Recommended repairs and inspection intervals",
    ],
    keywords: [
      "API 510 inspection Guyana",
      "API 570 inspection Guyana",
      "pressure vessel inspection Guyana",
      "process piping inspection Georgetown",
      "vessel thickness gauging Guyana",
    ],
  },
  {
    slug: "marine-inspection",
    title: "Marine Inspection",
    h1: "Marine Inspection Services in Guyana",
    seoTitle: "Marine & Wharf Inspection in Guyana | Engrity",
    metaDescription:
      "Marine inspection services in Guyana: condition surveys for barges, vessels, wharves, and piles along the Demerara, Berbice, and Essequibo rivers.",
    short: "Barges, vessels, wharves and shore base structures.",
    image: "marineInspection",
    icon: Anchor,
    post: "marine-wharf-inspection-guyana-rivers",
    lead: "Condition and quality inspection for marine assets exposed to river and coastal service.",
    where:
      "Along the Demerara River, Berbice River and Essequibo River, and at Georgetown-area wharves and shore bases.",
    scope: [
      "Barge and vessel hull condition surveys (scope subject to class and flag requirements)",
      "Wharf, jetty and pile inspection above water",
      "Weld repair and fabrication inspection",
      "Coating and corrosion assessment",
      "Thickness gauging",
    ],
    deliverables: [
      "Condition report with photos",
      "Thickness readings",
      "Repair priorities",
    ],
    keywords: [
      "marine inspection Guyana",
      "wharf inspection Demerara",
      "barge inspection Guyana",
      "shorebase marine inspection",
      "jetty inspection Guyana",
    ],
  },
  {
    slug: "third-party-inspection",
    title: "Third-Party Inspection",
    h1: "Third-Party Inspection Services in Guyana",
    seoTitle: "Third-Party Inspection in Guyana | Engrity",
    metaDescription:
      "Independent third-party inspection (TPI) in Guyana. Vendor surveillance, shop fabrication oversight, FAT witnessing, and pre-shipment verification.",
    short: "We come to your fabrication shop, vendor or site.",
    image: "thirdParty",
    icon: Factory,
    post: "third-party-inspection-fabrication-shop-guyana",
    lead: "Independent inspectors who come to you: fabrication shops, vendor facilities, yards and project sites.",
    where:
      "Site visits anywhere in Guyana, with vendor inspection outside the country arranged on request.",
    scope: [
      "Fabrication shop surveillance",
      "Vendor and source inspection",
      "Factory and site acceptance test witnessing",
      "Pressure vessel and tank inspection",
      "Pre-shipment and receiving inspection",
    ],
    deliverables: [
      "Visit reports",
      "Release or hold recommendations",
      "Document review comments",
    ],
    keywords: [
      "third party inspection Guyana",
      "vendor inspection Guyana",
      "fabrication shop inspection Georgetown",
      "TPI Guyana",
      "FAT witness Guyana",
    ],
  },
  {
    slug: "civil-inspection",
    title: "Civil Inspection",
    h1: "Civil Inspection Services in Guyana",
    seoTitle: "Civil & Concrete Inspection in Guyana | Engrity",
    metaDescription:
      "Independent civil inspection in Guyana: foundation piling, rebar verification, concrete placement, compaction checks, and drainage for coastal infrastructure.",
    short: "Concrete, earthworks, foundations, roads and drainage.",
    image: "civilInspection",
    icon: HardHat,
    post: "civil-inspection-concrete-foundations-guyana",
    lead: "Independent site checks on civil works so what gets buried or poured is verified first.",
    where:
      "For buildings, roads and drainage on the low coastal plain, where soft clays and high water tables call for care.",
    scope: [
      "Foundation, piling and rebar inspection",
      "Concrete placement and curing checks",
      "Earthworks and compaction test coordination",
      "Road and drainage works inspection",
      "Material testing coordination",
    ],
    deliverables: [
      "Pour and hold-point records",
      "Test result register",
      "Site photo log",
    ],
    keywords: [
      "civil inspection Guyana",
      "concrete inspection Georgetown",
      "construction inspection Guyana",
      "piling inspection Guyana",
      "earthworks compaction Guyana",
    ],
  },
];