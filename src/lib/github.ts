import { site, featured, fallbackProjects } from "@/data/site";

export type Project = {
  name: string; description: string; language: string | null;
  stars: number; topics: string[]; url: string; demo?: string;
};
type Repo = {
  name: string; description: string | null; language: string | null; fork: boolean;
  stargazers_count: number; topics?: string[]; html_url: string; homepage: string | null;
};

export async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch(`https://api.github.com/users/${site.github}/repos?per_page=100&sort=pushed`, {
      next: { revalidate: 3600 },
      headers: {
        Accept: "application/vnd.github+json",
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
    });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const repos = (await res.json()) as Repo[];
    const repositories = new Map<string, Project>(
      repos
        .filter((r) => !r.fork && featured.includes(r.name))
        .map((r) => {
          const fallback = fallbackProjects.find((project) => project.name === r.name);
          return [
            r.name,
            {
              name: r.name,
              description: r.description?.trim() || fallback?.description || "No description yet.",
              language: r.language,
              stars: r.stargazers_count,
              topics: r.topics?.length ? r.topics : fallback?.topics ?? [],
              url: r.html_url,
              demo: r.homepage && /^https?:\/\//.test(r.homepage) ? r.homepage : "",
            },
          ] as const;
        })
    );
    return featured
      .map((name) => repositories.get(name) ?? fallbackProjects.find((project) => project.name === name))
      .filter((project): project is Project => project !== undefined);
  } catch {
    return fallbackProjects;
  }
}
