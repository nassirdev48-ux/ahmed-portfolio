import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Layers3,
  CheckCircle2,
  Server,
  BriefcaseBusiness,
  Globe,
  Mail,
  Terminal,
} from "lucide-react";

import {
  projects,
  getProject,
} from "@/lib/projects";

import ProjectGallery from "./project-gallery";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.name} | Ahmed Abdi Nassir`,
    description: project.description,
    openGraph: {
      title: `${project.name} | nassirDev`,
      description: project.description,
      type: "website",
      images: project.screenshots.length
        ? [project.screenshots[0]]
        : [],
    },
  };
}

const cardClass =
  "rounded-xl border border-zinc-700/80 bg-[#1c1c1c] p-6 sm:p-8";

export default async function ProjectPage({
  params,
}: Props) {
  const { slug } = await params;

  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const otherProjects = projects.filter(
    (item) => item.slug !== project.slug
  );

  return (
    <div className="min-h-screen bg-[#151515] text-zinc-100">
      {/* NAVBAR */}

      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-[#191919]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold"
          >
            <Code2
              size={26}
              className="text-green-400"
            />

            <span>
              nassir
              <span className="text-green-400">
                Dev
              </span>
            </span>
          </Link>

          <nav className="flex items-center gap-5">
            <Link
              href="/#projects"
              className="hidden text-sm text-zinc-400 hover:text-white sm:block"
            >
              Projects
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-green-400 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-green-300"
            >
              Let&apos;s Connect
              <ArrowUpRight size={15} />
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        {/* BACK LINK */}

        <Link
          href="/#projects"
          className="mb-9 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-green-400"
        >
          <ArrowLeft size={17} />
          Back to portfolio
        </Link>

        {/* PROJECT INTRODUCTION */}

        <section className="mb-10">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-md border border-zinc-700 bg-[#202020] px-3 py-2 text-xs text-zinc-300">
              Project Case Study
            </span>

            <span
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-xs ${
                project.status === "Live"
                  ? "border-green-400/20 bg-green-400/5 text-green-400"
                  : "border-amber-400/20 bg-amber-400/5 text-amber-400"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-current" />
              {project.status}
            </span>
          </div>

          <p className="mb-3 text-sm text-zinc-400">
            {project.category}
          </p>

          <h1
            className="text-4xl font-bold tracking-tight sm:text-6xl"
            style={{ color: project.color }}
          >
            {project.name}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {project.description}
          </p>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-green-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-green-300"
            >
              <Globe size={18} />
              Visit Live Website
              <ArrowUpRight size={16} />
            </a>
          )}
        </section>

        {/* SCREENSHOT GALLERY */}

        {project.screenshots.length > 0 ? (
          <div className="mb-8">
            <ProjectGallery
              screenshots={project.screenshots}
              projectName={project.name}
            />
          </div>
        ) : (
          <div className="mb-8 flex min-h-70 flex-col items-center justify-center rounded-xl border border-zinc-700 bg-[#1c1c1c] p-8 text-center">
            <Terminal
              size={50}
              style={{ color: project.color }}
            />

            <h2
              className="mt-5 text-3xl font-bold"
              style={{ color: project.color }}
            >
              {project.name}
            </h2>

            <p className="mt-3 text-sm text-zinc-400">
              Project currently in development.
            </p>

            <p className="mt-2 text-xs text-zinc-500">
              Screenshots will be added as development progresses.
            </p>
          </div>
        )}

        {/* OVERVIEW AND STACK */}

        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <section className={cardClass}>
            <div className="mb-5 flex items-center gap-2 text-xs uppercase tracking-wider text-green-400">
              <Globe size={16} />
              Introduction
            </div>

            <h2 className="mb-5 text-2xl font-semibold">
              Project Overview
            </h2>

            <p className="text-sm leading-8 text-zinc-400">
              {project.overview}
            </p>
          </section>

          <section className={cardClass}>
            <div className="mb-5 flex items-center gap-2 text-xs uppercase tracking-wider text-green-400">
              <Layers3 size={16} />
              Technologies
            </div>

            <h2 className="mb-6 text-2xl font-semibold">
              Technology Stack
            </h2>

            <div className="flex flex-wrap gap-2.5">
              {project.technologies.map(
                (technology) => (
                  <span
                    key={technology}
                    className="rounded-md border border-zinc-700 bg-[#242424] px-3 py-2 text-xs text-zinc-300"
                  >
                    {technology}
                  </span>
                )
              )}
            </div>
          </section>
        </div>

        {/* FEATURES */}

        <section className={`${cardClass} mt-5`}>
          <div className="mb-5 flex items-center gap-2 text-xs uppercase tracking-wider text-green-400">
            <CheckCircle2 size={16} />
            Functionality
          </div>

          <h2 className="mb-7 text-2xl font-semibold">
            Key Features
          </h2>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-lg border border-zinc-700 bg-[#202020] p-4"
              >
                <CheckCircle2
                  size={17}
                  className="mt-0.5 shrink-0 text-green-400"
                />

                <span className="text-sm leading-relaxed text-zinc-300">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ARCHITECTURE */}

        <section className={`${cardClass} mt-5`}>
          <div className="mb-5 flex items-center gap-2 text-xs uppercase tracking-wider text-green-400">
            <Server size={16} />
            Technical Design
          </div>

          <h2 className="mb-7 text-2xl font-semibold">
            System Architecture
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {project.architecture.map((item) => (
              <article
                key={item.title}
                className="rounded-lg border border-zinc-700 bg-[#202020] p-5"
              >
                <div className="mb-4 inline-flex rounded-lg bg-green-400/10 p-3 text-green-400">
                  <Server size={21} />
                </div>

                <h3 className="mb-3 font-semibold">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-zinc-400">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* CONTRIBUTIONS */}

        <section className={`${cardClass} mt-5`}>
          <div className="mb-5 flex items-center gap-2 text-xs uppercase tracking-wider text-green-400">
            <BriefcaseBusiness size={16} />
            My Responsibilities
          </div>

          <h2 className="mb-3 text-2xl font-semibold">
            My Role &amp; Contributions
          </h2>

          <p className="mb-7 text-sm text-zinc-400">
            Full-Stack Software Developer
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {project.contributions.map(
              (contribution, index) => (
                <div
                  key={contribution}
                  className="flex items-start gap-4 rounded-lg border border-zinc-700 bg-[#202020] p-4"
                >
                  <span className="rounded-md bg-green-400/10 px-3 py-2 text-xs font-semibold text-green-400">
                    {String(index + 1).padStart(
                      2,
                      "0"
                    )}
                  </span>

                  <p className="text-sm leading-7 text-zinc-300">
                    {contribution}
                  </p>
                </div>
              )
            )}
          </div>
        </section>

        {/* OTHER PROJECTS */}

        <section className="mt-14">
          <h2 className="mb-6 text-2xl font-semibold">
            Explore Other Projects
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {otherProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group rounded-xl border border-zinc-700 bg-[#1c1c1c] p-6 transition hover:border-green-400/60"
              >
                <div className="mb-4 flex items-center justify-between">
                  <Code2
                    size={25}
                    style={{ color: item.color }}
                  />

                  <ArrowUpRight
                    size={19}
                    className="text-zinc-500 transition group-hover:text-green-400"
                  />
                </div>

                <h3
                  className="text-lg font-semibold"
                  style={{ color: item.color }}
                >
                  {item.name}
                </h3>

                <p className="mt-2 text-xs text-zinc-500">
                  {item.category}
                </p>

                <p className="mt-4 text-sm leading-7 text-zinc-400">
                  {item.description}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 text-xs text-green-400">
                  View case study
                  <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* CONTACT CTA */}

        <section className="mt-14 rounded-xl border border-green-400/20 bg-green-400/5 p-8 text-center sm:p-12">
          <Mail
            size={30}
            className="mx-auto mb-5 text-green-400"
          />

          <h2 className="text-2xl font-semibold sm:text-3xl">
            Have a project in mind?
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-zinc-400">
            I&apos;m available for freelance projects,
            remote employment and professional
            collaborations.
          </p>

          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-green-400 px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-green-300"
          >
            Let&apos;s Work Together
            <ArrowUpRight size={17} />
          </Link>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="border-t border-zinc-800 bg-[#191919]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-zinc-500 sm:flex-row">
          <p>
            &copy; 2026 Ahmed Abdi Nassir.
            All rights reserved.
          </p>

          <Link
            href="/"
            className="transition hover:text-green-400"
          >
            nassirDev — Back to portfolio
          </Link>
        </div>
      </footer>
    </div>
  );
}