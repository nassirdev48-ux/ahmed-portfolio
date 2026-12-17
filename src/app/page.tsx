"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Code2,
  Mail,
  Globe,
  Terminal,
  Layers3,
  BookOpen,
  UserRound,
  Sparkles,
  Server,
  Menu,
  X,
  BriefcaseBusiness,
  Lightbulb,
  Heart,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaAws,
} from "react-icons/fa";

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiPython,
  SiDjango,
  SiPostgresql,
  SiTailwindcss,
  SiGit,
} from "react-icons/si";

/* ========================================
   PERSONAL INFORMATION
======================================== */

const profile = {
  name: "Ahmed Abdi Nassir",
  brand: "nassirDev",
  email: "nassirdev48@gmail.com",
  github: "https://github.com/nassirdev48-ux",
  linkedin:
    "https://www.linkedin.com/in/nassir-ahmed-884410426",
  location: "Nairobi, Kenya",
  image: "/images/projects/profile.jpeg",
};

/* ========================================
   NAVIGATION
======================================== */

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "/contact" },
];

/* ========================================
   TECHNOLOGIES
======================================== */

const technologies = [
  {
    name: "React",
    icon: SiReact,
    color: "#61DAFB",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#ffffff",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
  },
  {
    name: "Python",
    icon: SiPython,
    color: "#FFD43B",
  },
  {
    name: "Django",
    icon: SiDjango,
    color: "#44B78B",
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    color: "#699ECA",
  },
  {
    name: "Tailwind",
    icon: SiTailwindcss,
    color: "#38BDF8",
  },
  {
    name: "AWS",
    icon: FaAws,
    color: "#FF9900",
  },
  {
    name: "Git",
    icon: SiGit,
    color: "#F05032",
  },
];

/* ========================================
   PROJECT SCREENSHOTS
======================================== */

type Screenshot = {
  src: string;
  alt: string;
};

const serveScreenshots: Screenshot[] = [
  {
    src: "/images/projects/serv1.png",
    alt: "SERVE application screenshot 1",
  },
  {
    src: "/images/projects/serve2.png",
    alt: "SERVE application screenshot 2",
  },
  {
    src: "/images/projects/serve3.png",
    alt: "SERVE application screenshot 3",
  },
  {
    src: "/images/projects/serve4.png",
    alt: "SERVE application screenshot 4",
  },
];

const rahlandScreenshots: Screenshot[] = [
  {
    src: "/images/projects/rahland1.png",
    alt: "Rahland application screenshot 1",
  },
  {
    src: "/images/projects/rahland2.png",
    alt: "Rahland application screenshot 2",
  },
  {
    src: "/images/projects/rahland3.png",
    alt: "Rahland application screenshot 3",
  },
  {
    src: "/images/projects/rahland4.png",
    alt: "Rahland application screenshot 4",
  },
];

/* ========================================
   LIVE PROJECTS
======================================== */

type Project = {
  name: string;
  category: string;
  description: string;
  url: string;
  technologies: string[];
  color: string;
  background: string;
  screenshots: Screenshot[];
};

const projects: Project[] = [
  {
    name: "SERVE",
    category: "Service Marketplace",
    description:
      "A full-stack marketplace connecting customers with professional service providers. Built with service discovery, messaging, service requests and provider management.",
    url: "https://serve.co.ke/",
    technologies: [
      "Next.js",
      "Django",
      "PostgreSQL",
      "AWS",
    ],
    color: "#4ade80",
    background: "#172b20",
    screenshots: serveScreenshots,
  },
  {
    name: "Rahland",
    category: "Real Estate Platform",
    description:
      "A modern property platform focused on property discovery and real estate services.",
    url: "https://rahland.co.ke/",
    technologies: [
      "Full Stack",
      "Web Application",
    ],
    color: "#60a5fa",
    background: "#192536",
    screenshots: rahlandScreenshots,
  },
];

/* ========================================
   ONGOING PROJECTS
======================================== */

const ongoingProjects = [
  {
    name: "StayHub", slug: "stayhub",
    description:
      "Property listing and booking platform",
    color: "#c084fc",
  },
  {
    name: "Betaspecs", slug: "betaspecs",
    description:
      "Skincare e-commerce platform",
    color: "#f9a8d4",
  },
  {
    name: "Point of Sale", slug: "point-of-sale",
    description:
      "Windows desktop business software",
    color: "#60a5fa",
  },
];

/* ========================================
   SOCIAL LINKS
======================================== */

function SocialLinks() {
  return (
    <div className="flex items-center gap-3">
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        className="social-button"
        aria-label="Visit my GitHub profile"
        title="GitHub"
      >
        <FaGithub size={18} />
      </a>

      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="social-button"
        aria-label="Visit my LinkedIn profile"
        title="LinkedIn"
      >
        <FaLinkedin size={18} />
      </a>

      <a
        href={`mailto:${profile.email}`}
        className="social-button"
        aria-label="Send me an email"
        title="Email"
      >
        <Mail size={18} />
      </a>
    </div>
  );
}

/* ========================================
   NAVBAR
======================================== */

function Navbar() {
  const [menuOpen, setMenuOpen] =
    useState(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a
          href="#home"
          className="brand-logo"
          onClick={() => setMenuOpen(false)}
        >
          <Code2
            size={27}
            className="text-green-400"
          />

          <span>
            nassir
            <span className="text-green-400">
              Dev
            </span>
          </span>
        </a>

        <nav
          className="nav-links"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-link"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="/contact"
          className="nav-contact desktop-contact"
        >
          Let&apos;s Connect
          <ArrowUpRight size={15} />
        </a>

        <button
          type="button"
          className="mobile-menu-button"
          aria-label={
            menuOpen
              ? "Close navigation"
              : "Open navigation"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() =>
            setMenuOpen((previous) => !previous)
          }
        >
          {menuOpen ? (
            <X size={22} />
          ) : (
            <Menu size={22} />
          )}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        style={
          !menuOpen
            ? { display: "none" }
            : undefined
        }
      >
        {navigation.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}

        <a
          href="/contact"
          className="nav-contact"
          onClick={() => setMenuOpen(false)}
        >
          Let&apos;s Connect
          <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}

/* ========================================
   REUSABLE PROJECT GALLERY
======================================== */

function ProjectGallery({
  screenshots,
  projectName,
}: {
  screenshots: Screenshot[];
  projectName: string;
}) {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const [previewOpen, setPreviewOpen] =
    useState(false);

  const touchStart = useRef<number | null>(
    null
  );

  const touchEnd = useRef<number | null>(
    null
  );

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const expandButtonRef =
    useRef<HTMLButtonElement>(null);

  const total = screenshots.length;

  function previousImage() {
    if (total === 0) return;

    setActiveIndex(
      (previous) =>
        (previous - 1 + total) % total
    );
  }

  function nextImage() {
    if (total === 0) return;

    setActiveIndex(
      (previous) => (previous + 1) % total
    );
  }

  function handleSwipe() {
    if (
      touchStart.current === null ||
      touchEnd.current === null
    ) {
      return;
    }

    const distance =
      touchStart.current - touchEnd.current;

    if (distance > 50) {
      nextImage();
    }

    if (distance < -50) {
      previousImage();
    }

    touchStart.current = null;
    touchEnd.current = null;
  }

  function resetSwipe() {
    touchStart.current = null;
    touchEnd.current = null;
  }

  function closePreview() {
    setPreviewOpen(false);
  }

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !previewOpen) {
      return;
    }

    if (!dialog.open) {
      dialog.showModal();
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKeyDown(
      event: KeyboardEvent
    ) {
      if (total === 0) return;

      if (event.key === "ArrowRight") {
        event.preventDefault();

        setActiveIndex(
          (previous) =>
            (previous + 1) % total
        );
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();

        setActiveIndex(
          (previous) =>
            (previous - 1 + total) % total
        );
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      if (dialog.open) {
        dialog.close();
      }

      expandButtonRef.current?.focus();
    };
  }, [previewOpen, total]);

  if (total === 0) {
    return null;
  }

  const currentImage =
    screenshots[activeIndex];

  return (
    <>
      <div
        className="project-gallery"
        aria-label={`${projectName} screenshot gallery`}
      >
        {/* MAIN SCREENSHOT */}

        <div
          className="gallery-main"
          onTouchStart={(event) => {
            touchStart.current =
              event.touches[0].clientX;

            touchEnd.current =
              event.touches[0].clientX;
          }}
          onTouchMove={(event) => {
            touchEnd.current =
              event.touches[0].clientX;
          }}
          onTouchEnd={handleSwipe}
          onTouchCancel={resetSwipe}
        >
          <Image
            src={currentImage.src}
            alt={currentImage.alt}
            fill
            sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 420px"
            className="gallery-image"
          />

          {/* PREVIOUS SCREENSHOT */}

          {total > 1 && (
            <button
              type="button"
              className="gallery-arrow gallery-arrow-left"
              onClick={previousImage}
              aria-label={`Previous ${projectName} screenshot`}
            >
              <ChevronLeft size={20} />
            </button>
          )}

          {/* NEXT SCREENSHOT */}

          {total > 1 && (
            <button
              type="button"
              className="gallery-arrow gallery-arrow-right"
              onClick={nextImage}
              aria-label={`Next ${projectName} screenshot`}
            >
              <ChevronRight size={20} />
            </button>
          )}

          {/* IMAGE COUNTER */}

          <span
            className="gallery-counter"
            aria-live="polite"
          >
            {activeIndex + 1} / {total}
          </span>

          {/* ENLARGE BUTTON */}

          <button
            ref={expandButtonRef}
            type="button"
            className="gallery-expand"
            onClick={() =>
              setPreviewOpen(true)
            }
            aria-label={`Enlarge ${projectName} screenshot`}
            title="Enlarge screenshot"
          >
            <Maximize2 size={16} />
          </button>
        </div>

        {/* SCREENSHOT THUMBNAILS */}

        <div className="gallery-thumbnails">
          {screenshots.map(
            (screenshot, index) => (
              <button
                key={screenshot.src}
                type="button"
                className={`gallery-thumbnail ${
                  index === activeIndex
                    ? "gallery-thumbnail-active"
                    : ""
                }`}
                onClick={() =>
                  setActiveIndex(index)
                }
                aria-label={`View ${projectName} screenshot ${index + 1}`}
                aria-pressed={
                  index === activeIndex
                }
              >
                <Image
                  src={screenshot.src}
                  alt={screenshot.alt}
                  fill
                  sizes="100px"
                  className="gallery-thumbnail-image"
                />
              </button>
            )
          )}
        </div>
      </div>

      {/* ENLARGED SCREENSHOT PREVIEW */}

      <dialog
        ref={dialogRef}
        className="gallery-dialog"
        aria-label={`${projectName} screenshot preview`}
        onCancel={(event) => {
          event.preventDefault();
          closePreview();
        }}
        onClick={(event) => {
          if (
            event.target ===
            event.currentTarget
          ) {
            closePreview();
          }
        }}
      >
        {previewOpen && (
          <div className="lightbox-content">
            <div className="lightbox-header">
              <div>
                <h2 className="font-semibold text-lg">
                  {projectName}
                </h2>

                <p className="text-sm text-zinc-400 mt-1">
                  Screenshot {activeIndex + 1}{" "}
                  of {total}
                </p>
              </div>

              <button
                type="button"
                className="lightbox-close"
                onClick={closePreview}
                aria-label="Close screenshot preview"
                autoFocus
              >
                <X size={24} />
              </button>
            </div>

            {/* ENLARGED IMAGE */}

            <div
              className="lightbox-image-wrapper touch-pan-y"
              onTouchStart={(event) => {
                touchStart.current =
                  event.touches[0].clientX;

                touchEnd.current =
                  event.touches[0].clientX;
              }}
              onTouchMove={(event) => {
                touchEnd.current =
                  event.touches[0].clientX;
              }}
              onTouchEnd={handleSwipe}
              onTouchCancel={resetSwipe}
            >
              <Image
                src={currentImage.src}
                alt={currentImage.alt}
                fill
                sizes="95vw"
                className="lightbox-image"
              />

              {total > 1 && (
                <>
                  <button
                    type="button"
                    className="gallery-arrow gallery-arrow-left"
                    onClick={previousImage}
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft size={24} />
                  </button>

                  <button
                    type="button"
                    className="gallery-arrow gallery-arrow-right"
                    onClick={nextImage}
                    aria-label="Next screenshot"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>

            {/* LIGHTBOX THUMBNAILS */}

            <div className="lightbox-thumbnails">
              {screenshots.map(
                (screenshot, index) => (
                  <button
                    key={screenshot.src}
                    type="button"
                    className={`gallery-thumbnail ${
                      index === activeIndex
                        ? "gallery-thumbnail-active"
                        : ""
                    }`}
                    onClick={() =>
                      setActiveIndex(index)
                    }
                    aria-label={`View screenshot ${index + 1}`}
                    aria-pressed={
                      index === activeIndex
                    }
                  >
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      fill
                      sizes="120px"
                      className="gallery-thumbnail-image"
                    />
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

/* ========================================
   PROJECT CARD
======================================== */

function ProjectCard({
  project,
}: {
  project: Project;
}) {
  return (
    <article className="project-item">
      {project.screenshots.length > 0 ? (
        <ProjectGallery
          screenshots={project.screenshots}
          projectName={project.name}
        />
      ) : (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="project-preview"
          style={{
            background: project.background,
          }}
          aria-label={`Visit ${project.name}`}
        >
          <Globe
            size={28}
            style={{ color: project.color }}
            className="relative mb-3"
          />

          <h3
            className="relative text-3xl font-bold tracking-tight"
            style={{ color: project.color }}
          >
            {project.name}
          </h3>

          <p className="relative text-xs text-zinc-400 mt-2">
            {project.category}
          </p>
        </a>
      )}

      <div className="project-content">
        <div className="flex items-center justify-between gap-2">
          <h3
            className="font-semibold text-lg"
            style={{ color: project.color }}
          >
            {project.name}
          </h3>

          <span className="flex items-center gap-1.5 text-xs text-green-400">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            Live
          </span>
        </div>

        <p className="text-xs text-zinc-400 mt-1">
          {project.category}
        </p>

        <p className="text-sm text-zinc-400 leading-relaxed mt-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {project.technologies.map(
            (technology) => (
              <span
                key={technology}
                className="project-tag"
              >
                {technology}
              </span>
            )
          )}
        </div>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="project-live-link"
          aria-label={`Visit ${project.name} live website`}
        >
          Visit live project
          <ArrowUpRight size={16} />
        </a>

        <a
          href={`/projects/${project.name.toLowerCase()}`}
          className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-zinc-700 px-4 py-3 text-sm text-zinc-300 transition hover:border-green-400 hover:text-green-400"
        >
          View Case Study
          <ArrowRight size={16} />
        </a>
      </div>
    </article>
  );
}

/* ========================================
   FOOTER
======================================== */

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">

          {/* FOOTER BRAND */}

          <div className="footer-brand">
            <a
              href="#home"
              className="brand-logo"
            >
              <Code2
                size={25}
                className="text-green-400"
              />

              <span>
                nassir
                <span className="text-green-400">
                  Dev
                </span>
              </span>
            </a>

            <p className="text-sm text-zinc-400 leading-relaxed mt-5 max-w-sm">
              Independent full-stack software
              developer building modern web
              applications, reliable backend
              systems and meaningful digital
              experiences.
            </p>

            <div className="mt-6">
              <SocialLinks />
            </div>

            <a
              href="/resume.pdf"
              download="Ahmed_Abdi_Nassir_CV.pdf"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-green-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-green-300"
            >
              Download CV
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* FOOTER NAVIGATION */}

          <div>
            <h2 className="footer-heading">
              Navigation
            </h2>

            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="footer-link"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* FOOTER PROJECTS */}

          <div>
            <h2 className="footer-heading">
              Live Projects
            </h2>

            {projects.map((project) => (
              <a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                <span className="flex items-center gap-2">
                  {project.name}
                  <ArrowUpRight size={12} />
                </span>
              </a>
            ))}

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              GitHub repositories
            </a>
          </div>

          {/* FOOTER CONTACT */}

          <div className="footer-contact">
            <h2 className="footer-heading">
              Get In Touch
            </h2>

            <a
              href={`mailto:${profile.email}`}
              className="footer-link break-all"
            >
              {profile.email}
            </a>

            <p className="flex items-center gap-2 text-sm text-zinc-400 mb-5">
              <MapPin size={15} />
              {profile.location}
            </p>

            <div className="availability">
              <span className="status-dot" />
              Available for work
            </div>
          </div>
        </div>

        {/* FOOTER BOTTOM */}

        <div className="footer-bottom">
          <p>
            © 2026 Ahmed Abdi Nassir.
            All rights reserved.
          </p>

          <p className="flex items-center gap-1.5">
            Designed and developed with
            <Heart
              size={13}
              className="text-green-400"
            />
            by nassirDev
          </p>

          <a
            href="#home"
            className="hover:text-green-400 transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ========================================
   HOME PAGE
======================================== */

export default function Home() {
  return (
    <>
      <Navbar />

      <main
        id="home"
        className="portfolio-container"
      >
        {/* PAGE INTRODUCTION */}

        <div className="page-introduction">
          <div>
            <p className="eyebrow mb-3">
              Personal Portfolio / Developer
            </p>

            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              {profile.name}
            </h1>

            <p className="text-sm text-zinc-400 mt-3">
              Full-Stack Software Developer
            </p>
          </div>

          <div className="availability">
            <span className="status-dot" />
            Available for remote opportunities
          </div>
        </div>

        {/* BENTO GRID */}

        <div className="portfolio-grid">

          {/* ABOUT ME */}

          <section
            id="about"
            className="bento-card about-card"
          >
            <div className="card-label">
              <UserRound size={14} />
              Introduction
            </div>

            <h2 className="card-heading mb-5">
              About Me
            </h2>

            <p className="card-description">
              I&apos;m Ahmed Abdi Nassir, an
              independent full-stack software
              developer based in Nairobi,
              Kenya. I specialize in building
              modern web applications,
              scalable backend systems and
              reliable digital platforms.
            </p>

            <p className="card-description mt-4">
              My experience comes from hands-on
              development, continuous learning
              and building real-world
              applications from concept to
              production.
            </p>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 text-sm text-green-400 mt-6 hover:underline"
            >
              Explore my work
              <ArrowUpRight size={15} />
            </a>
          </section>

          {/* PROFILE PICTURE */}

          <section className="bento-card profile-card flex flex-col items-center justify-center text-center">
            <div className="profile-avatar profile-photo">
              <Image
                src={profile.image}
                alt={profile.name}
                fill
                sizes="144px"
                preload
                className="profile-image"
              />
            </div>

            <h2 className="font-semibold text-base">
              {profile.name}
            </h2>

            <p className="text-xs text-zinc-400 mt-2">
              Software Developer
            </p>

            <div className="flex items-center gap-1.5 text-sm text-zinc-400 mt-4">
              <MapPin
                size={15}
                className="text-green-400"
              />

              {profile.location}
            </div>

            <div className="mt-6">
              <SocialLinks />
            </div>

            <a
              href="/resume.pdf"
              download="Ahmed_Abdi_Nassir_CV.pdf"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-green-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-green-300"
            >
              Download CV
              <ArrowUpRight size={16} />
            </a>
          </section>

          {/* LIVE PROJECTS */}

          <section
            id="projects"
            className="bento-card projects-card"
          >
            <div className="card-label">
              <Globe size={14} />
              Selected work
            </div>

            <div className="flex items-center justify-between gap-3 mb-6">
              <h2 className="card-heading">
                My Projects
              </h2>

              <span className="text-xs text-green-400">
                {String(projects.length).padStart(
                  2,
                  "0"
                )}{" "}
                Live
              </span>
            </div>

            <div className="projects-list">
              {projects.map((project) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                />
              ))}
            </div>

            <a
              href="/projects"
              className="mt-6 flex items-center justify-center gap-2 rounded-lg border border-green-400/30 bg-green-400/5 px-4 py-3 text-sm font-medium text-green-400 transition hover:bg-green-400/10"
            >
              View All Projects
              <ArrowRight size={16} />
            </a>

          </section>

          {/* CORE STACK */}

          <section className="bento-card stack-card">
            <div className="card-label">
              <Layers3 size={14} />
              Technologies
            </div>

            <h2 className="card-heading mb-6">
              Core Stack
            </h2>

            <div className="grid grid-cols-3 gap-2.5">
              {technologies.map(
                (technology) => {
                  const Icon =
                    technology.icon;

                  return (
                    <div
                      key={technology.name}
                      className="tech-icon"
                    >
                      <Icon
                        size={28}
                        style={{
                          color:
                            technology.color,
                        }}
                        aria-hidden="true"
                      />

                      <span className="text-[10px] text-zinc-400">
                        {technology.name}
                      </span>
                    </div>
                  );
                }
              )}
            </div>

            <div className="mt-5 rounded-md border border-green-500/20 bg-green-500/5 p-3 text-center text-xs text-green-300">
              Always learning. Always building.
            </div>
          </section>

          {/* CENTRAL BRAND */}

          <section className="bento-card brand-card flex flex-col items-center justify-center text-center">
            <div className="flex items-center gap-2 text-xs text-zinc-400 mb-7">
              <Terminal
                size={17}
                className="text-green-400"
              />

              Independent Developer
            </div>

            <div className="brand-wordmark">
              nassir
              <span className="text-green-400">
                Dev
              </span>
            </div>

            <h2 className="text-base font-medium mt-6">
              Full-Stack Software Developer
            </h2>

            <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
              Turning ideas into real-world
              applications.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
              <a
                href="#projects"
                className="nav-contact"
              >
                View Projects
                <ArrowRight size={15} />
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-zinc-700 px-4 py-3 text-xs hover:border-green-400 transition-colors"
              >
                <FaGithub size={15} />
                GitHub
              </a>
            </div>
          </section>

          {/* PROFESSIONAL JOURNEY */}

          <section
            id="experience"
            className="bento-card journey-card"
          >
            <div className="card-label">
              <BriefcaseBusiness size={14} />
              Experience
            </div>

            <h2 className="card-heading mb-8">
              Professional Journey
            </h2>

            <div className="timeline">

              <div className="timeline-item">
                <h3 className="font-semibold text-sm">
                  Full-Stack Software Developer
                </h3>

                <p className="text-xs text-green-400 mt-2">
                  Freelance · Present
                </p>

                <p className="card-description mt-3">
                  Developing responsive web
                  applications, REST APIs,
                  secure authentication systems
                  and custom business solutions.
                </p>
              </div>

              <div className="timeline-item">
                <h3 className="font-semibold text-sm">
                  Independent Software Projects
                </h3>

                <p className="text-xs text-green-400 mt-2">
                  Rahland &amp; SERVE
                </p>

                <p className="card-description mt-3">
                  Designing, developing and
                  deploying real-world platforms
                  with modern frontend and
                  backend technologies.
                </p>
              </div>

              <div className="timeline-item">
                <h3 className="font-semibold text-sm">
                  Continuous Development
                </h3>

                <p className="text-xs text-green-400 mt-2">
                  Ongoing
                </p>

                <p className="card-description mt-3">
                  Expanding my expertise through
                  practical projects, scalable
                  architecture and emerging
                  software technologies.
                </p>
              </div>
            </div>
          </section>

          {/* CURRENTLY BUILDING */}

          <section className="bento-card building-card">
            <div className="card-label">
              <Code2 size={14} />
              In development
            </div>

            <h2 className="card-heading mb-6">
              Currently Building
            </h2>

            <div className="space-y-5">
              {ongoingProjects.map(
                (project) => (
                  <div
                    key={project.name}
                    className="flex items-center gap-4"
                  >
                    <div
                      className="w-11 h-11 shrink-0 rounded-lg border border-zinc-700 bg-zinc-800 flex items-center justify-center"
                      style={{
                        color: project.color,
                      }}
                    >
                      <Code2 size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-medium">
                        <a
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-2 transition hover:text-green-400"
                        >
                          {project.name}
                          <ArrowUpRight size={13} />
                        </a>
                      </h3>

                      <p className="text-xs text-zinc-400 leading-relaxed mt-1.5">
                        {project.description}
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          </section>

          {/* CURRENTLY EXPLORING */}

          <section className="bento-card exploring-card">
            <div className="card-label">
              <BookOpen size={14} />
              Learning
            </div>

            <h2 className="card-heading mb-6">
              Currently Exploring
            </h2>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <Sparkles
                  size={25}
                  className="text-purple-400 shrink-0"
                />

                <div>
                  <h3 className="text-sm font-medium">
                    AI &amp; Agentic Systems
                  </h3>

                  <p className="text-xs text-zinc-400 mt-1.5">
                    LLM APIs and intelligent
                    workflows
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Server
                  size={25}
                  className="text-blue-400 shrink-0"
                />

                <div>
                  <h3 className="text-sm font-medium">
                    Scalable Architecture
                  </h3>

                  <p className="text-xs text-zinc-400 mt-1.5">
                    Reliable and distributed
                    systems
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Terminal
                  size={25}
                  className="text-green-400 shrink-0"
                />

                <div>
                  <h3 className="text-sm font-medium">
                    Web Performance
                  </h3>

                  <p className="text-xs text-zinc-400 mt-1.5">
                    Optimization and accessibility
                  </p>
                </div>
              </div>

            </div>
          </section>

          {/* DEVELOPMENT MANTRA */}

          <section className="bento-card mantra-card">
            <div className="card-label">
              <Lightbulb size={14} />
              Philosophy
            </div>

            <h2 className="card-heading mb-4">
              Development Mantra
            </h2>

            <blockquote className="border-l-2 border-green-400 pl-4 text-sm text-zinc-300 leading-relaxed italic">
              &ldquo;Write clean code, build
              reliable systems, and create
              solutions that make a
              difference.&rdquo;
            </blockquote>
          </section>

          {/* CONTACT */}

          <section
            id="contact"
            className="bento-card contact-card"
          >
            <div className="card-label">
              <Mail size={14} />
              Contact
            </div>

            <h2 className="card-heading mb-4">
              Get In Touch
            </h2>

            <p className="card-description">
              Open to remote opportunities,
              freelance projects and
              professional collaborations.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="flex items-center justify-between gap-2 rounded-lg border border-zinc-700 p-3 mt-5 text-xs text-zinc-300 hover:border-green-400 transition-colors"
            >
              <span className="break-all">
                {profile.email}
              </span>

              <ArrowUpRight
                size={16}
                className="text-green-400 shrink-0"
              />
            </a>

            <a href="/contact" className="nav-contact mt-5">
              Send a message
              <ArrowUpRight size={15} />
            </a>

            <div className="mt-5">
              <SocialLinks />
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}