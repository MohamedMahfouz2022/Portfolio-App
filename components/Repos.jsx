"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaCode, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { FEATURED_PROJECT_NAMES } from "@/lib/featuredProjects";

const GITHUB_REPOS_URL =
  "https://api.github.com/users/MohamedMahfouz2022/repos?per_page=100&sort=updated";

const PROJECT_PREVIEW_SLUGS = new Set([
  "sharq-menu",
  "nexus-hero-rtl",
  "portfolio-app",
  "engagement-invite",
  "zenbrew-coffee-site",
  "restaurant-app",
  "cosmetics-landing-page",
  "crud",
  "ddoans",
  "to-do-list",
  "safari",
  "social-links-profile-main",
  "blogr-landing-page-main",
]);

const PROJECT_TECHNOLOGIES = {
  "portfolio-app": ["Next.js", "React", "Tailwind CSS"],
};

const PROJECT_DESCRIPTIONS = {
  "portfolio-app": "A front-end developer portfolio built with Next.js, showcasing selected web projects and responsive interfaces.",
};

const Repos = () => {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState("loading");
  const [query, setQuery] = useState("");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const controller = new AbortController();

    const fetchRepos = async () => {
      try {
        const response = await fetch(GITHUB_REPOS_URL, {
          signal: controller.signal,
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);

        const data = await response.json();
        setRepos(Array.isArray(data) ? data : []);
        setStatus("success");
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Unable to load GitHub repositories:", error);
          setStatus("error");
        }
      }
    };

    fetchRepos();
    return () => controller.abort();
  }, []);

  const otherRepos = useMemo(
    () => repos.filter((repo) => {
      const slug = repo.name.toLowerCase();
      return !FEATURED_PROJECT_NAMES.has(slug) && slug !== "mohamedmahfouz2022" && repo.size > 0;
    }),
    [repos]
  );

  const filteredRepos = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return otherRepos;
    return otherRepos.filter((repo) =>
      [repo.name, repo.description, repo.language, ...(repo.topics || [])]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(normalizedQuery))
    );
  }, [otherRepos, query]);

  return (
    <section
      className="container mx-auto border-t border-white/10 px-4 py-12 sm:px-6"
      aria-labelledby="more-projects-heading"
    >
      <div className="mx-auto mb-8 flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="more-projects-heading" className="text-center text-2xl font-bold sm:text-left sm:text-3xl">
            More projects from GitHub
          </h2>
          <p className="mt-2 text-center text-sm text-white/65 sm:text-left">
            Browse the rest of my public repositories.
          </p>
        </div>
        <label className="w-full sm:max-w-xs">
          <span className="sr-only">Search other GitHub projects</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects or technologies"
            className="w-full rounded-lg border border-white/15 bg-[#232329] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/45 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/50"
          />
        </label>
      </div>

      {status === "loading" && <p className="py-12 text-center text-white/70" role="status">Loading other projects…</p>}
      {status === "error" && (
        <div className="mx-auto max-w-xl rounded-xl border border-white/10 bg-[#232329] p-6 text-center" role="alert">
          <p className="font-semibold">GitHub projects could not be loaded right now.</p>
          <p className="mt-2 text-sm text-white/65">The featured projects above are still available; you can also browse the GitHub profile directly.</p>
          <a href="https://github.com/MohamedMahfouz2022" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded text-accent underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
            <FaGithub aria-hidden="true" /> Visit GitHub
          </a>
        </div>
      )}
      {status === "success" && filteredRepos.length === 0 && (
        <p className="py-12 text-center text-white/70" role="status">
          {otherRepos.length === 0 ? "No additional public projects are available yet." : "No projects match your search."}
        </p>
      )}
      {status === "success" && filteredRepos.length > 0 && (
        <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRepos.map((repo, index) => {
            const slug = repo.name.toLowerCase();
            const previewImage = PROJECT_PREVIEW_SLUGS.has(slug) ? `/projects/${slug}.webp` : null;
            const technologies = PROJECT_TECHNOLOGIES[slug] || (repo.topics || []).slice(0, 3);
            const description = PROJECT_DESCRIPTIONS[slug] || repo.description || "No description has been added for this project yet.";

            return (
              <motion.li
                key={repo.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.25, delay: prefersReducedMotion ? 0 : Math.min(index * 0.04, 0.24) }}
                className="min-w-0"
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-white/10 bg-gradient-to-br from-[#25282a] via-[#202124] to-[#191a1d] p-3 shadow-[0_18px_48px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_22px_55px_rgba(0,0,0,0.32)]">
                  <div className="relative mb-5 aspect-[1.78/1] overflow-hidden rounded-[1rem] border border-white/10 bg-[#111315]">
                    {previewImage ? (
                      <Image
                        src={previewImage}
                        alt={`Screenshot of the ${repo.name} project website`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top transition duration-500 group-hover:scale-[1.035]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_top_right,rgba(74,222,128,0.12),transparent_48%),linear-gradient(135deg,#22272a,#141619)]">
                        <div className="flex flex-col items-center gap-3 text-center text-white/55">
                          <FaCode className="text-3xl text-accent/80" aria-hidden="true" />
                          <span className="px-4 text-xs">Live preview image not available yet</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col px-2 pb-2">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="flex min-w-0 items-center gap-2 break-words text-lg font-semibold text-white sm:text-xl">
                        <span className="shrink-0 text-accent"><FaCode aria-hidden="true" /></span>
                        <span>{repo.name}</span>
                      </h3>
                      {repo.language && (
                        <span className="shrink-0 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent">
                          {repo.language}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 flex-1 break-words text-sm leading-6 text-white/65">
                      {description}
                    </p>

                    {technologies.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Project technologies">
                        {technologies.map((technology) => (
                          <li key={technology} className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs text-white/75">
                            {technology}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-white/10 pt-3 text-sm">
                      {repo.homepage && (
                        <a href={repo.homepage} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded py-2 font-medium text-accent transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
                          <FaExternalLinkAlt className="text-xs" aria-hidden="true" />
                          Live demo<span className="sr-only"> — {repo.name}</span>
                        </a>
                      )}
                      <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded py-2 font-medium text-accent transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
                        <FaGithub aria-hidden="true" />
                        Source code<span className="sr-only"> — {repo.name}</span>
                      </a>
                    </div>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default Repos;
