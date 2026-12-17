import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  Code2,
  Terminal,
} from "lucide-react";

import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects | Ahmed Abdi Nassir",
  description:
    "Explore my software development projects, including full-stack web applications, marketplaces, e-commerce platforms and desktop software.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#151515] text-zinc-100">
      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-[#191919]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold"
          >
            <Code2 className="text-green-400" />

            <span>
              nassir
              <span className="text-green-400">Dev</span>
            </span>
          </Link>

          <Link
            href="/contact"
            className="flex items-center gap-2 rounded-lg bg-green-400 px-4 py-3 text-sm font-semibold text-zinc-950 hover:bg-green-300"
          >
            Let&apos;s Connect
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-green-400"
        >
          <ArrowLeft size={17} />
          Back to portfolio
        </Link>

        <section className="mb-12">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-green-400">
            Selected Work
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            My Projects
          </h1>

          <p className="mt-5 max-w-2xl leading-8 text-zinc-400">
            A collection of production applications and
            ongoing software development projects,
            showcasing my experience across frontend,
            backend and desktop development.
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col overflow-hidden rounded-xl border border-zinc-700 bg-[#1c1c1c] transition hover:border-green-400/50"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="relative flex aspect-video items-center justify-center overflow-hidden border-b border-zinc-800 bg-[#111111]"
              >
                {project.screenshots.length > 0 ? (
                  <Image
                    src={project.screenshots[0]}
                    alt={`${project.name} application`}
                    fill
                    sizes="(max-width: 768px) 100vw, 550px"
                    className="object-contain"
                  />
                ) : (
                  <div className="text-center">
                    <Terminal
                      size={48}
                      className="mx-auto mb-4"
                      style={{ color: project.color }}
                    />

                    <h2
                      className="text-2xl font-bold"
                      style={{ color: project.color }}
                    >
                      {project.name}
                    </h2>
                  </div>
                )}
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-zinc-400">
                    {project.category}
                  </span>

                  <span
                    className={`rounded-md px-3 py-1.5 text-xs ${
                      project.status === "Live"
                        ? "bg-green-400/10 text-green-400"
                        : "bg-amber-400/10 text-amber-400"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <h2 className="text-2xl font-semibold">
                  {project.name}
                </h2>

                <p className="mt-4 text-sm leading-7 text-zinc-400">
                  {project.description}
                </p>

                <div className="my-6 flex flex-wrap gap-2">
                  {project.technologies
                    .slice(0, 5)
                    .map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-zinc-700 bg-[#242424] px-3 py-1.5 text-xs text-zinc-300"
                      >
                        {technology}
                      </span>
                    ))}
                </div>

                <div className="mt-auto flex flex-wrap gap-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-green-400 px-4 py-3 text-sm font-semibold text-zinc-950 hover:bg-green-300"
                  >
                    View Case Study
                    <ArrowRight size={16} />
                  </Link>

                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-4 py-3 text-sm hover:border-green-400"
                    >
                      Live Website
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-12 rounded-xl border border-green-400/20 bg-green-400/5 p-10 text-center">
          <h2 className="text-2xl font-bold">
            Interested in working together?
          </h2>

          <p className="mt-4 text-sm text-zinc-400">
            Available for remote opportunities and
            freelance software development projects.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-green-400 px-6 py-3 font-semibold text-zinc-950"
          >
            Get In Touch
            <ArrowUpRight size={17} />
          </Link>
        </section>
      </main>

      <footer className="border-t border-zinc-800 px-5 py-8 text-center text-sm text-zinc-500">
        &copy; 2026 Ahmed Abdi Nassir. All rights reserved.
      </footer>
    </div>
  );
}