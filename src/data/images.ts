/**
 * Central image library. Every photo on the site is referenced from here.
 *
 *  • Right now these are free-licence Unsplash photos (https://unsplash.com/license) hot-linked by ID.
 *  • TO USE YOUR OWN PHOTOS LATER: drop files into /public/images/ and change `src` to e.g. "/images/welding.jpg".
 *    Nothing else needs to change — every page, card and hero reads from here.
 *  • Always keep `alt` descriptive (SEO + accessibility).
 */
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export type ImageKey = keyof typeof images;

export const images = {
  welding:      { src: "https://engrity.com/wp-content/uploads/2026/06/engrity_inspector.png", alt: "Welder in protective gear working on a piece of metal", credit: "Ahmet Yüksek" },
  weldingPost:  { src: u("1508188609340-e8068b599193"), alt: "Industrial worker on a ladder welding a steel post", credit: "Max LaRochelle" },
  oilRig:       { src: u("1690508313456-bf8c851e8319"), alt: "Offshore oil rig in the middle of the ocean", credit: "Gabriel Xavier" },
  crane:        { src: "https://engrity.com/wp-content/uploads/2026/06/civil_inspection_engrity-1.png", alt: "Yellow construction crane against a blue sky", credit: "Compagnons" },
  training:     { src: u("1758270705518-b61b40527e76"), alt: "Group of trainees collaborating around a laptop", credit: "Vitaly Gariev" },
  georgetown:   { src: u("1562275051-22aa06eb8287"), alt: "Historic clock tower in Georgetown", credit: "Adam Kring" },
  steelFrame:   { src: u("1785257532053-34686f5c3e10"), alt: "Blue steel framework of a large industrial building under construction", credit: "Unsplash" },
  steelBeams:   { src: u("1781157076377-3c17f8c365ee"), alt: "Bright blue structural steel beams against a cloudy sky", credit: "Unsplash" },
  steelCrew:    { src: "https://engrity.com/wp-content/uploads/2026/06/QC_trainee-scaled.jpg", alt: "Construction workers building a large white steel canopy structure", credit: "Unsplash" },
  girders:      { src: u("1493476523860-a6de6ce1b0c3"), alt: "Steel girders lit orange against a dark night sky", credit: "Unsplash" },
  pipes:        { src: "https://engrity.com/wp-content/uploads/2026/02/EI-Engrity-8.png", alt: "Industrial metal pipes and valves in a plant", credit: "Ricardo Gomez Angel" },
  pipesPlant:   { src: u("1765218933298-dc55fdfb517a"), alt: "Industrial pipes and machinery in a factory", credit: "Lionel SEE" },
  pipesMono:    { src: u("1538474705339-e87de81450e8"), alt: "Grayscale photograph of metal pipes", credit: "Samuel Sianipar" },
  tanks:        { src: "https://engrity.com/wp-content/uploads/2023/06/oil-gas.jpg", alt: "Three large metal storage cylinders side by side", credit: "Unsplash" },
  feature:  { src: "https://engrity.com/wp-content/uploads/2025/07/1.png", alt: "TEngrity Refinery", credit: "Engrity" },
} as const;

/** Hero video + poster hosted on engrity.com (Engrity Group). Replace with local files in /public if preferred. */
export const heroMedia = {
  video: "https://engrity.com/wp-content/uploads/2026/11/Engrity-Website-Video-2.0.mp4",
  poster: "https://engrity.com/wp-content/uploads/2026/03/hero.webp",
};
