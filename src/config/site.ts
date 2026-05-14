export const siteConfig = {
  name: "E-Book Learning",
  creator: "E-Book Learning",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "A modern educational platform for interactive e-books, audio lessons, quizzes, videos, and accessible learning experiences.",
  categories: ["Children", "Students", "Adults", "Special needs learners"],
} as const;

export type SiteConfig = typeof siteConfig;
