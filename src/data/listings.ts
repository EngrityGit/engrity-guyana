export type Vacancy = {
  slug: string;
  title: string;
  location: string;
  type: "Full-time" | "Contract" | "Part-time" | "Internship";
  discipline: string;
  summary: string;
  description: string;
  urgent?: boolean;
  salary?: string;
  expires?: string; // ISO date
  responsibilities: {
    category: string;
    items: string[];
  }[];
  qualifications: string[];
  growthOpportunity?: string;
  about?: string;
  tags?: string[];
  /** Optional external apply link or mailto: — defaults to the on-page form */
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
  {
    slug: "operations-coordinator",
    title: "Operations Coordinator",
    location: "Georgetown, Guyana",
    type: "Full-time",
    discipline: "Business Development & Operations",
    urgent: true,
    salary: "Competitive salary and within the market",
    posted: "2026-12-06",
    expires: "2026-12-31",
    summary:
      "Lead the establishment, coordination, and growth of Engrity’s business operations in Guyana. Work closely with the CEO and Canadian management team across business development, client relations, and operational setup.",
    description:
      "Engrity Group Inc. is seeking a proactive, entrepreneurial, and results-driven Operations Coordinator to lead the establishment, coordination, and growth of Engrity’s business operations in Guyana. The successful candidate will work closely with the CEO and Canadian management team to establish local operations, develop client relationships, identify business opportunities, coordinate resources, and support the company’s long-term growth in Guyana.",
    responsibilities: [
      {
        category: "1. Business Setup & Operations",
        items: [
          "Coordinate company registration, licensing, regulatory compliance, and local business setup.",
          "Establish office operations, administrative systems, and local vendor relationships.",
          "Coordinate with accountants, legal advisors, government agencies, and local partners.",
          "Implement company operational procedures and reporting systems.",
        ],
      },
      {
        category: "2. Business Development & Growth",
        items: [
          "Identify business opportunities in oil & gas, construction, infrastructure, and industrial sectors.",
          "Develop relationships with potential clients, EPC contractors, operators, and government organizations.",
          "Arrange client meetings, presentations, and business networking activities.",
          "Support tender submissions, prequalification, proposals, and contract negotiations.",
          "Build and maintain a pipeline of potential projects and clients.",
        ],
      },
      {
        category: "3. Project & Resource Coordination",
        items: [
          "Coordinate inspection, testing, QA/QC, and technical service assignments.",
          "Support recruitment and mobilization of local technical personnel.",
          "Liaise with Canadian management, clients, subcontractors, and technical teams.",
          "Monitor project schedules, resource requirements, and service delivery.",
          "Ensure client satisfaction and timely project reporting.",
        ],
      },
      {
        category: "4. Financial & Administrative Coordination",
        items: [
          "Assist with operational budgets, expense tracking, invoicing, and payment follow-ups.",
          "Maintain business records, contracts, and client databases.",
          "Prepare weekly operational and business development reports.",
          "Identify opportunities to improve operational efficiency and profitability.",
        ],
      },
    ],
    qualifications: [
      "Diploma or bachelor’s degree in Business Administration, Engineering, Operations Management, or a related field.",
      "Minimum 2–3 years of experience in operations coordination, business development, or project administration.",
      "Experience in oil & gas, engineering, construction, or industrial services is preferred.",
      "Good understanding of Guyana’s business environment and local regulations.",
      "Strong communication, organizational, negotiation, and relationship-building skills.",
      "Proficiency in Microsoft Office and business reporting tools.",
      "Ability to work independently and coordinate with international management teams.",
    ],
    growthOpportunity:
      "This position offers an opportunity to grow into an Operations Manager / Country Manager – Guyana role as Engrity expands its operations and client base.",
    about:
      "Engrity Group Inc. is a Canadian-based inspection, testing, and compliance verification company with over 15 years of industry experience. We provide technical inspection, Non-Destructive Testing (NDT), QA/QC, vendor inspection, and project support services to the oil & gas, construction, manufacturing, and infrastructure sectors. As part of our international expansion, Engrity is establishing operations in Guyana to support the country’s growing energy, industrial, and infrastructure markets.",
    tags: [
      "guyanacareers",
      "guyanahiring",
      "guyanajobs",
      "guyanesejobs",
      "skilledguyanese",
    ],
  },
];

export const trainingIntakes: TrainingIntake[] = [];