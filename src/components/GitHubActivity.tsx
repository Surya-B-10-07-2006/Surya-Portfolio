import { useEffect, useState } from "react";
import { ArrowUpRight, Trophy } from "lucide-react";

type Repository = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  updated_at: string;
};

const cacheKey = "surya-public-repositories";
const profileUrl = "https://github.com/Surya-B-10-07-2006";
const showcasedRepositories = new Set(["DataPulse-AI", "InsightX", "Powerleau", "Surya-Portfolio", "GoldPulse"]);

function visibleRepositories(repositories: Repository[]): Repository[] {
  return repositories.filter((repo) => showcasedRepositories.has(repo.name));
}

function readCache(): Repository[] | null {
  try {
    const raw = localStorage.getItem(cacheKey);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed.filter((repo): repo is Repository =>
      typeof repo.id === "number" && typeof repo.name === "string" &&
      typeof repo.html_url === "string" && typeof repo.updated_at === "string",
    );
  } catch (error) {
    console.warn("Could not read the cached repository list.", error);
    return null;
  }
}

export const GitHubActivity = () => {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [usingCache, setUsingCache] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const cached = readCache();
    if (cached?.length) {
      setRepositories(visibleRepositories(cached).slice(0, 6));
      setUsingCache(true);
    }

    const controller = new AbortController();
    fetch("https://api.github.com/users/Surya-B-10-07-2006/repos?sort=updated&per_page=6", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`GitHub returned ${response.status}.`);
        const data: unknown = await response.json();
        if (!Array.isArray(data)) throw new Error("GitHub returned an unexpected repository list.");
        const repos = data.filter((repo): repo is Repository =>
          typeof repo.id === "number" && typeof repo.name === "string" &&
          typeof repo.html_url === "string" && typeof repo.updated_at === "string",
        );
        const visibleRepos = visibleRepositories(repos);
        setRepositories(visibleRepos);
        setUsingCache(false);
        setError("");
        try {
          localStorage.setItem(cacheKey, JSON.stringify(visibleRepos));
        } catch (storageError) {
          console.warn("Could not cache the repository list.", storageError);
        }
      })
      .catch((requestError: unknown) => {
        if (requestError instanceof DOMException && requestError.name === "AbortError") return;
        if (!cached?.length) setError("Public repositories could not be loaded. Visit GitHub to see the latest projects.");
        setUsingCache(Boolean(cached?.length));
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  return (
    <section id="activity" className="scroll-mt-20 bg-section px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">GitHub &amp; Coding Activity</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">Open work, in motion</h2>
          </div>
          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">GitHub profile <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>
        </div>

        <div className="mt-8 flex items-center justify-between gap-3">
          <h3 className="font-heading text-lg font-semibold">Recent public repositories</h3>
          <span className="font-mono text-xs text-muted-foreground">{usingCache ? "Cached data" : loading ? "Loading" : error ? "Unavailable" : "GitHub API"}</span>
        </div>
        {repositories.length ? <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {repositories.map((repo) => <a key={repo.id} href={repo.html_url} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/60">
            <div className="flex items-start justify-between gap-3"><h4 className="font-mono text-sm font-medium">{repo.name}</h4><ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground" /></div>
            <p className="mt-3 min-h-10 text-sm leading-5 text-muted-foreground">{repo.description || "No description provided."}</p>
            <div className="mt-5 flex flex-wrap justify-between gap-2 border-t border-border pt-3 font-mono text-[10px] text-muted-foreground">
              <span>{repo.language || "Language not specified"}</span><time dateTime={repo.updated_at}>Updated {new Date(repo.updated_at).toLocaleDateString()}</time>
            </div>
          </a>)}
        </div> : <p role="status" className="mt-4 rounded-lg border border-border bg-card p-5 text-sm text-muted-foreground">{error || "Loading public repositories…"}</p>}

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <a href="https://leetcode.com/u/SURYA_B_2006/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl border border-border bg-card p-5 hover:border-primary/60">
            <div><p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Problem solving</p><h3 className="mt-2 font-heading text-xl font-semibold">LeetCode</h3><p className="mt-2 text-sm text-muted-foreground">550+ problems · Contest rating 2015</p></div><ArrowUpRight aria-hidden="true" className="h-5 w-5 text-primary" />
          </a>
          <a href="https://www.hackerrank.com/profile/surya_b2024aids" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl border border-border bg-card p-5 hover:border-primary/60">
            <div><p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Skills &amp; practice</p><h3 className="mt-2 font-heading text-xl font-semibold">HackerRank</h3><p className="mt-2 text-sm text-muted-foreground">Python 3★ · SQL 4★ · C 3★</p></div><Trophy aria-hidden="true" className="h-5 w-5 text-primary" />
          </a>
        </div>
      </div>
    </section>
  );
};
