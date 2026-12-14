import { images as IMG, type ImageKey } from "./images";
import type { Post } from "./blog";

type Draft = [slug: string, title: string, excerpt: string, date: string, page: string, img: ImageKey, img2: ImageKey, intro: string, checks: string[], mistake: string, local: string];

const drafts: Draft[] = [
  ["api-510-vs-api-570-inspection-guyana", "API 510 vs API 570: Which Inspection Does Your Plant Need?", "How the pressure vessel and process piping inspection codes differ, and what to prepare before an inspection.", "2026-12-14", "api-inspection", "pipesPlant", "tanks",
    "**API 510** covers in-service inspection of pressure vessels. **API 570** covers in-service inspection of process piping. Many facilities need both.", ["Equipment register with design data", "Previous reports and thickness readings", "Repair and alteration records", "Safe access, isolation and insulation removal", "Relief device records"], "Taking thickness readings at different spots each time. Fixed monitoring locations are what make corrosion rates meaningful.", "Humid coastal air makes external corrosion and corrosion under insulation worth close attention."],
  ["qa-qc-inspection-guyana-projects", "QA/QC Inspection in Guyana: Building Quality In From Day One", "How QA and QC differ, and what a working quality programme looks like on a Guyana project.", "2026-12-14", "qa-qc-inspection", "steelCrew", "training",
    "**Quality assurance** is the system that prevents defects. **Quality control** is the checking that finds them. A project needs both.", ["An approved ITP before work starts", "Calibrated measuring equipment", "Material certificates matched to delivered items", "A live non-conformance register"], "Collecting records only at handover. Missing evidence is very hard to recreate, so file it as each step is released.", "Projects from Georgetown to Berbice often combine local contractors with overseas suppliers, so agree one set of acceptance criteria early."],
  ["structural-steel-inspection-checklist-guyana", "Structural Steel Inspection Checklist for Guyana Projects", "What to verify on steelwork before, during and after erection, including coatings for humid coastal conditions.", "2026-12-12", "structural-steel-inspection", "steelBeams", "girders",
    "Steel problems are easiest to correct on the shop floor and hardest once the frame is standing.", ["Mill certificates and heat numbers", "Fit-up and weld profiles", "Bolt grade and tightening method", "Plumb, level and alignment", "Coating film thickness"], "Treating coating as cosmetic. Damage left unrepaired after erection is where corrosion usually starts.", "Heat, humidity and salt air along the coast make surface preparation and touch-up especially important."],
  ["pipeline-inspection-guyana-guide", "Pipeline Inspection in Guyana: From Welding to Hydrotest", "The main inspection stages for pipelines and process piping, and what records to keep for each.", "2026-12-10", "pipeline-inspection", "pipes", "pipesPlant",
    "A pipeline is only as sound as its weakest joint, so inspection follows every stage of construction.", ["Welding procedure and welder qualifications", "Fit-up and root pass", "NDT of completed welds", "Coating repair at field joints", "Hydrostatic test pressure and hold time"], "Backfilling before coating and as-built records are signed off.", "Soft ground, high water tables and river or canal crossings on the coastal plain need attention during trenching and lowering-in."],
  ["ndt-methods-guide-guyana-industry", "Choosing an NDT Method: A Guide for Guyana Industry", "VT, PT, MT, UT and RT compared by what each one can and cannot find.", "2026-12-08", "non-destructive-testing", "welding", "weldingPost",
    "No single NDT method finds everything. The right choice depends on the material, geometry and likely flaw.", ["VT for visible surface defects", "PT for surface-breaking flaws in non-porous materials", "MT for surface and near-surface flaws in ferromagnetic steel", "UT for internal flaws and wall thickness", "RT for internal volumetric flaws"], "Specifying a method without acceptance criteria. A reading means little without a code to judge it against.", "For remote sites, plan access, power and radiation safety controls before mobilising."],
  ["marine-wharf-inspection-guyana-rivers", "Wharf and Barge Inspection on Guyana’s Rivers", "What to look for on wharves, jetties and barges working the Demerara, Berbice and Essequibo.", "2026-12-06", "marine-inspection", "oilRig", "tanks",
    "River transport carries a great deal of Guyana’s cargo, and water is unforgiving on steel, timber and concrete.", ["Pile section loss at the splash zone", "Deck and fender damage", "Hull plate thickness", "Weld cracking at attachments", "Coating breakdown"], "Waiting for visible failure. Periodic thickness readings show the trend before it becomes a repair emergency.", "Tidal range and brown, sediment-laden water mean inspections are best timed around low tide."],
  ["third-party-inspection-fabrication-shop-guyana", "Third-Party Fabrication Inspection: What Happens on a Shop Visit", "How an independent inspector checks work at a fabrication shop or vendor before it ships to site.", "2026-12-04", "third-party-inspection", "tanks", "pipesMono",
    "Third-party inspection puts an independent set of eyes on equipment before it leaves the shop.", ["Drawings and revision status", "Material traceability", "Welder and procedure records", "Dimensional checks", "Test witnessing and release"], "Booking the visit after painting is finished, when welds can no longer be examined.", "When equipment is imported through Georgetown, source inspection avoids discovering defects after it has landed."],
  ["civil-inspection-concrete-foundations-guyana", "Civil Inspection: Concrete and Foundations on Guyana’s Coast", "Hold points that protect foundations and concrete works before they are covered or poured.", "2026-12-02", "civil-inspection", "crane", "steelFrame",
    "Most civil defects are hidden once concrete is placed or ground is backfilled, which makes timing everything.", ["Excavation and bearing surface", "Pile installation records", "Rebar size, spacing and cover", "Slump checks and test cylinders", "Curing"], "Pouring without a signed pre-pour inspection.", "Soft coastal clays and frequent heavy rain make drainage, dewatering and pile records important."],
  ["how-to-hire-inspection-company-guyana", "How to Choose an Inspection Company in Guyana", "Questions to ask about qualifications, independence, reporting and coverage before you appoint an inspector.", "2026-11-28", "third-party-inspection", "steelFrame", "georgetown",
    "The value of inspection depends on who does it, what they check against and how clearly they report it.", ["Inspector certifications for your scope", "Independence from the contractor", "Sample report format", "Response time to site", "Calibration records"], "Choosing on day rate alone and finding the scope excluded reporting or follow-up visits.", "Ask how the provider covers sites outside Georgetown, including travel time and notice periods."],
];

export const inspectionPosts: Post[] = drafts.map(([slug, title, excerpt, date, page, img, img2, intro, checks, mistake, local]) => ({
  slug, title, excerpt, date, author: "Engrity Guyana Team", category: "Inspection",
  tags: ["Inspection", "Guyana", "QA/QC"],
  cover: { src: IMG[img].src, alt: IMG[img].alt },
  blocks: [
    { type: "paragraph", text: intro },
    { type: "heading", text: "What to check" },
    { type: "list", items: checks },
    { type: "image", src: IMG[img2].src, alt: IMG[img2].alt, width: 1600, height: 900 },
    { type: "heading", text: "A common mistake" },
    { type: "paragraph", text: mistake },
    { type: "heading", text: "Local conditions in Guyana" },
    { type: "paragraph", text: local },
    { type: "paragraph", text: `See our [inspection scope for this service](/inspection/${page}), browse all [inspection and testing services](/inspection) or [contact our team](/contact).` },
    { type: "cta", title: "Need an inspector on your project?", label: "Book an inspection", href: "/book-inspection" },
  ],
}));
