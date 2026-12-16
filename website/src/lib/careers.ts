/**
 * Careers data for /careers.
 *
 * Roles come from the shared FloLabs internships CMS (Strapi). This site shows
 * only the slugs in CAREER_SLUGS. Applications are handled on the FloLabs hub,
 * so every role links to HUB_INTERNSHIPS_URL/<slug>.
 */

export const INTERNSHIPS_API_URL =
  "https://strapi-production-7ecb.up.railway.app/api/internships?pagination[pageSize]=100";

export const HUB_INTERNSHIPS_URL = "https://www.flolabs.international/internships";

export interface CareerRole {
  slug: string;
  title: string;
  summary: string;
  location: string;
  duration?: string;
}

/**
 * Allowlisted roles for FloLabs Innovations, in display order, with a bundled
 * snapshot used for the curated summaries and as a fallback if the CMS is down.
 */
const SNAPSHOT: CareerRole[] = [
  {
    slug: "gtm-engineer-go-to-market-engineer-intern",
    title: "GTM Engineer (Go-To-Market Engineer) Intern",
    summary:
      "Build the automation and AI tooling that powers growth, removing bottlenecks across sales, marketing and customer success.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "gtm-influencer-intern",
    title: "GTM Influencer Intern",
    summary:
      "Amplify our voice across digital platforms, supporting product launches, partnerships and thought-leadership campaigns in AI and robotics.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "seo-specialist-intern",
    title: "SEO Specialist Intern",
    summary:
      "Optimize website content, run keyword research and grow our online presence alongside the digital marketing team.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "marketing-intern",
    title: "Marketing Intern",
    summary:
      "Help shape and execute marketing strategies for our AI, neurotechnology and robotics work, with hands-on campaign experience.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "quality-assurance-intern",
    title: "Quality Assurance Intern",
    summary:
      "Test the quality, performance and reliability of our humanoid robot and its components with the engineering team.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "finance-intern",
    title: "Finance Intern",
    summary:
      "Support financial planning and analysis, building detailed revenue and expense forecasts with real financial models.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "operations-intern",
    title: "Operations Intern",
    summary:
      "Support and streamline the operational workflows that move our AI and robotics projects forward.",
    location: "Remote",
    duration: "3-6 months",
  },
];

export const CAREER_SLUGS = SNAPSHOT.map((role) => role.slug);

interface StrapiInternship {
  slug?: string;
  title?: string;
  location?: string | null;
  duration?: string | null;
  internship_status?: string | null;
}

/**
 * Fetches internships server-side (the CMS sends no CORS headers), keeps only
 * this site's allowlist, and falls back to the snapshot on any failure so the
 * page never renders empty.
 */
export async function getCareerRoles(): Promise<CareerRole[]> {
  try {
    const res = await fetch(INTERNSHIPS_API_URL, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return SNAPSHOT;

    const json = (await res.json()) as { data?: StrapiInternship[] };
    const live = new Map(
      (json.data ?? [])
        .filter((item) => item.slug && item.title)
        .map((item) => [item.slug as string, item]),
    );

    const roles = SNAPSHOT.flatMap((fallback) => {
      const item = live.get(fallback.slug);
      if (!item) return [];
      if (item.internship_status && item.internship_status !== "Open") return [];
      return [
        {
          ...fallback,
          title: item.title ?? fallback.title,
          location: item.location || fallback.location,
          duration: item.duration || fallback.duration,
        },
      ];
    });

    return roles.length > 0 ? roles : SNAPSHOT;
  } catch {
    return SNAPSHOT;
  }
}
