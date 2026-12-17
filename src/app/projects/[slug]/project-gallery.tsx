"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";

type Props = {
  screenshots: string[];
  projectName: string;
};

export default function ProjectGallery({
  screenshots,
  projectName,
}: Props) {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const total = screenshots.length;

  function next() {
    setActive((previous) => (previous + 1) % total);
  }

  function previous() {
    setActive(
      (previous) => (previous - 1 + total) % total
    );
  }

  useEffect(() => {
    if (!expanded || total === 0) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setExpanded(false);
      }

      if (event.key === "ArrowRight") {
        setActive((value) => (value + 1) % total);
      }

      if (event.key === "ArrowLeft") {
        setActive(
          (value) => (value - 1 + total) % total
        );
      }
    }

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKey
      );
    };
  }, [expanded, total]);

  if (!total) return null;

  return (
    <section className="space-y-4">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-zinc-700 bg-[#111111]">
        <Image
          src={screenshots[active]}
          alt={`${projectName} screenshot ${active + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, 1100px"
          className="object-contain"
        />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={previous}
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-lg border border-zinc-700 bg-black/80 p-3 hover:bg-zinc-800"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg border border-zinc-700 bg-black/80 p-3 hover:bg-zinc-800"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}

        <span className="absolute bottom-4 left-4 rounded-md bg-black/80 px-3 py-2 text-xs">
          {active + 1} / {total}
        </span>

        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-label="Enlarge screenshot"
          className="absolute bottom-4 right-4 rounded-lg border border-zinc-700 bg-black/80 p-3 hover:bg-zinc-800"
        >
          <Maximize2 size={18} />
        </button>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {screenshots.map((screenshot, index) => (
          <button
            key={screenshot}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`View screenshot ${index + 1}`}
            aria-pressed={active === index}
            className={`relative aspect-video overflow-hidden rounded-lg border-2 bg-[#111111] transition ${
              active === index
                ? "border-green-400"
                : "border-zinc-700 hover:border-zinc-500"
            }`}
          >
            <Image
              src={screenshot}
              alt={`${projectName} thumbnail ${index + 1}`}
              fill
              sizes="250px"
              className="object-contain"
            />
          </button>
        ))}
      </div>

      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectName} screenshot preview`}
          className="fixed inset-0 z-100 flex flex-col bg-black/95 p-4 sm:p-8"
        >
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-semibold">
                {projectName}
              </h2>

              <p className="mt-1 text-sm text-zinc-400">
                Screenshot {active + 1} of {total}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close preview"
              autoFocus
              className="rounded-lg border border-zinc-700 p-3 hover:bg-zinc-800"
            >
              <X size={24} />
            </button>
          </div>

          <div className="relative min-h-0 flex-1">
            <Image
              src={screenshots[active]}
              alt={`${projectName} enlarged screenshot`}
              fill
              sizes="100vw"
              className="object-contain"
            />

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={previous}
                  aria-label="Previous screenshot"
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-lg bg-zinc-800/90 p-3"
                >
                  <ChevronLeft size={26} />
                </button>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next screenshot"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-zinc-800/90 p-3"
                >
                  <ChevronRight size={26} />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}