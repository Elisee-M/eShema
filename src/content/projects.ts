export type Project = {
  slug: string;
  title: string;
  category: string;
  problem: string;
  solution: string;
  technologies: string[];
  image?: {
    src: string;
    alt: string;
  };
  caseStudy?: boolean;
};

export type ProjectPlaceholder = {
  slot: string;
  focus: string;
  note: string;
};

/**
 * Add verified projects here as they become available.
 * Do not add client names, outcomes or case study details without approval.
 */
export const projects: Project[] = [];

/**
 * Clearly marked placeholders so the portfolio layout can be reviewed
 * and populated without presenting invented work as completed.
 */
export const projectPlaceholders: ProjectPlaceholder[] = [
  {
    slot: "01",
    focus: "Software or web platform",
    note: "Reserved for a verified project with an approved problem, solution and technology summary.",
  },
  {
    slot: "02",
    focus: "Intelligent or connected system",
    note: "Reserved for a verified project demonstrating applied innovation or systems engineering.",
  },
];
