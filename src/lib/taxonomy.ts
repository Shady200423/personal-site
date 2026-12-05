/** Fixed vocabularies shared by the content schemas, the UI and .pages.yml (keep in sync). */
export const researchTypes = {
  thesis: "Thesis",
  paper: "Paper",
  essay: "Research essay",
  note: "Research note",
  assignment: "Coursework",
  review: "Literature review",
  experiment: "Experiment",
  reading: "Reading note"
} as const;

export const statuses = {
  completed: "Completed",
  ongoing: "Ongoing",
  planned: "Planned"
} as const;

export const contentTypes = {
  project: "Project",
  article: "Journal",
  research: "Research"
} as const;
