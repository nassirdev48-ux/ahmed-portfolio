"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Loader2,
  Code2,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const email = "nassirdev48@gmail.com";

const formEndpoint =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

const inputClass =
  "w-full rounded-lg border border-zinc-700 bg-[#202020] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-green-400 focus:ring-2 focus:ring-green-400/10";

export default function ContactPage() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const [error, setError] = useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!formEndpoint) {
      setError("The contact form is not configured yet.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setError("");

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Unable to send message.");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setError(
        "Your message could not be sent. Please try again or contact me directly by email."
      );
    }
  }

  return (
    <div className="min-h-screen bg-[#141414] text-zinc-100">
      {/* NAVBAR */}

      <header className="border-b border-zinc-800 bg-[#191919]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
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

          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-zinc-400 transition hover:text-green-400"
          >
            <ArrowLeft size={16} />
            Back to portfolio
          </Link>
        </div>
      </header>

      {/* MAIN CONTENT */}

      <main className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
        <div className="mb-12">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/5 px-4 py-2 text-xs text-green-400">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Available for opportunities
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s work
            <span className="text-green-400">
              {" "}together.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Have a project in mind, a job opportunity,
            or an idea you would like to discuss?
            I would love to hear from you.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[0.85fr_1.5fr]">
          {/* CONTACT INFORMATION */}

          <aside className="space-y-6">
            <section className="rounded-xl border border-zinc-700 bg-[#1c1c1c] p-7">
              <h2 className="mb-7 text-xl font-semibold">
                Contact Information
              </h2>

              <div className="space-y-7">
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-green-400/10 p-3 text-green-400">
                    <Mail size={21} />
                  </div>

                  <div className="min-w-0">
                    <p className="mb-1 text-xs text-zinc-400">
                      Email
                    </p>

                    <a
                      href={`mailto:${email}`}
                      className="break-all text-sm transition hover:text-green-400"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-green-400/10 p-3 text-green-400">
                    <MapPin size={21} />
                  </div>

                  <div>
                    <p className="mb-1 text-xs text-zinc-400">
                      Location
                    </p>

                    <p className="text-sm">
                      Nairobi, Kenya
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                      Available worldwide remotely
                    </p>
                  </div>
                </div>
              </div>

              <div className="my-7 border-t border-zinc-700" />

              <h3 className="mb-4 text-sm font-medium">
                Find me online
              </h3>

              <div className="space-y-3">
                <a
                  href="https://github.com/nassirdev48-ux"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-zinc-700 p-4 text-sm transition hover:border-green-400"
                >
                  <span className="flex items-center gap-3">
                    <FaGithub size={20} />
                    GitHub
                  </span>

                  <ArrowUpRight size={16} />
                </a>

                <a
                  href="https://www.linkedin.com/in/nassir-ahmed-884410426"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-zinc-700 p-4 text-sm transition hover:border-green-400"
                >
                  <span className="flex items-center gap-3">
                    <FaLinkedin
                      size={20}
                      className="text-blue-400"
                    />
                    LinkedIn
                  </span>

                  <ArrowUpRight size={16} />
                </a>
              </div>
            </section>

            <section className="rounded-xl border border-zinc-700 bg-[#1c1c1c] p-7">
              <h2 className="mb-4 font-semibold">
                Open to
              </h2>

              <div className="flex flex-wrap gap-2">
                {[
                  "Remote employment",
                  "Freelance projects",
                  "Full-stack development",
                  "Collaborations",
                  "Contract work",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-zinc-700 px-3 py-2 text-xs text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>
          </aside>

          {/* CONTACT FORM */}

          <section className="rounded-xl border border-zinc-700 bg-[#1c1c1c] p-6 sm:p-9">
            {status === "success" ? (
              <div
                className="flex min-h-112.5 flex-col items-center justify-center text-center"
                role="status"
              >
                <CheckCircle2
                  size={64}
                  className="mb-6 text-green-400"
                />

                <h2 className="text-2xl font-bold">
                  Message sent!
                </h2>

                <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
                  Thank you for reaching out.
                  I will get back to you as soon
                  as possible.
                </p>

                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-7 rounded-lg bg-green-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-green-300"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-semibold">
                  Send me a message
                </h2>

                <p className="mb-8 mt-2 text-sm text-zinc-400">
                  Fill in the details below to get in touch.
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {/* NAME AND EMAIL */}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium"
                      >
                        Full name *
                      </label>

                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Your full name"
                        autoComplete="name"
                        required
                        maxLength={100}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium"
                      >
                        Email address *
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                        maxLength={254}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* SUBJECT */}

                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-sm font-medium"
                    >
                      Reason for contacting me *
                    </label>

                    <select
                      id="subject"
                      name="subject"
                      required
                      defaultValue=""
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select an option
                      </option>

                      <option value="Job opportunity">
                        Job opportunity
                      </option>

                      <option value="Freelance project">
                        Freelance project
                      </option>

                      <option value="Contract work">
                        Contract work
                      </option>

                      <option value="Collaboration">
                        Collaboration
                      </option>

                      <option value="General inquiry">
                        General inquiry
                      </option>
                    </select>
                  </div>

                  {/* BUDGET */}

                  <div>
                    <label
                      htmlFor="budget"
                      className="mb-2 block text-sm font-medium"
                    >
                      Project budget
                      <span className="ml-2 text-xs font-normal text-zinc-500">
                        Optional
                      </span>
                    </label>

                    <select
                      id="budget"
                      name="budget"
                      defaultValue=""
                      className={inputClass}
                    >
                      <option value="">
                        Select a budget
                      </option>

                      <option value="Under $250">
                        Under $250
                      </option>

                      <option value="$250 - $500">
                        $250 - $500
                      </option>

                      <option value="$500 - $1000">
                        $500 - $1,000
                      </option>

                      <option value="$1000 - $2500">
                        $1,000 - $2,500
                      </option>

                      <option value="$2500+">
                        $2,500+
                      </option>

                      <option value="To be discussed">
                        To be discussed
                      </option>
                    </select>
                  </div>

                  {/* MESSAGE */}

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium"
                    >
                      Your message *
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      placeholder="Tell me about your project, opportunity or idea..."
                      required
                      minLength={10}
                      maxLength={5000}
                      className={`${inputClass} resize-y`}
                    />
                  </div>

                  {/* SPAM HONEYPOT */}

                  <div
                    className="hidden"
                    aria-hidden="true"
                  >
                    <input
                      type="text"
                      name="_gotcha"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {/* ERROR MESSAGE */}

                  {status === "error" && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
                    >
                      {error}
                    </p>
                  )}

                  {/* SUBMIT */}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="flex w-full items-center justify-center gap-3 rounded-lg bg-green-400 px-6 py-4 text-sm font-semibold text-zinc-950 transition hover:bg-green-300 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2
                          size={19}
                          className="animate-spin"
                        />
                        Sending message...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={18} />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs leading-relaxed text-zinc-500">
                    Your information will only be used
                    to respond to your inquiry. Messages
                    are processed through Formspree.
                  </p>
                </form>
              </>
            )}
          </section>
        </div>
      </main>

      {/* FOOTER */}

      <footer className="border-t border-zinc-800 bg-[#191919]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-7 text-xs text-zinc-500 sm:flex-row">
          <p>
            © 2026 Ahmed Abdi Nassir.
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