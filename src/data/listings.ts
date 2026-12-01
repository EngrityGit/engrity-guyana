/**
 * Editable listings (no CMS needed). Leave an array empty to show an honest "nothing available" state.
 * Add an object to publish a listing — it appears on the Careers / Training pages immediately.
 */

export type Vacancy = {
  title: string;
  location: string;
  type: "Full-time" | "Contract" | "Part-time" | "Internship";
  discipline: string;
  summary: string;
  /** Optional apply link or mailto: — defaults to the talent-network form */
  applyUrl?: string;
  posted: string; // ISO date
};

export type TrainingIntake = {
  title: string;
  date: string; // display text, e.g. "12–14 February 2027"
  location: string;
  summary: string;
};

export const vacancies: Vacancy[] = [
  // {
  //   title: "QA/QC Inspector",
  //   location: "Georgetown, Guyana",
  //   type: "Contract",
  //   discipline: "QA/QC & inspection",
  //   summary: "Short description of the role.",
  //   posted: "2026-12-01",
  // },
];

export const trainingIntakes: TrainingIntake[] = [
  // {
  //   title: "Welding Inspection Fundamentals",
  //   date: "12–14 February 2027",
  //   location: "Georgetown",
  //   summary: "Short description of the course.",
  // },
];
