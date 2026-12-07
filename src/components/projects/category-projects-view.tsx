"use client";

import { HoverIcon } from "@/components/icons/hover-icons";
import { GsapReveal } from "@/components/motion/gsap-reveal";
import { Button } from "@/components/ui/button";
import type { Project } from "@/data/projects";
import { springSoft } from "@/lib/motion";
import { motion } from "framer-motion";
import Link from "next/link";

const accentVariants = [
  "from-primary/25 via-primary/5 to-transparent",
  "from-indigo-400/20 via-violet-500/5 to-transparent",
  "from-fuchsia-500/20 via-primary/5 to-transparent",
] as const;

interface CategoryProjectsViewProps {
  slug: string;
  name: string;
  description: string;
  projects: Project[];
}

export function CategoryProjectsView({
  slug,
  name,
  description,
  projects,
}: CategoryProjectsViewProps) {
  return (
    <div className="relative min-h-0 overflow-hidden bg-[#020202] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgba(168,85,247,0.12),transparent_55%)]" />
      <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-16 sm:px-6 sm:pt-20 md:px-8 md:pb-20 md:pt-24">
        <GsapReveal>
          <Button asChild variant="outline" className="mb-7 h-10 rounded-full border-white/10 bg-white/[0.03] text-xs font-medium text-white/70 hover:bg-primary/5 md:mb-8">
            <Link href="/#projects" aria-label="Back to portfolio projects section">
              <HoverIcon name="arrowLeft" size={16} />
              Back to portfolio
            </Link>
          </Button>
        </GsapReveal>

        <header className="mb-8 md:mb-10">
          <GsapReveal className="mb-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.35em] text-primary/90">
              <HoverIcon name="sparkles" size={14} />
              Project vault
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/25">/{slug}</span>
          </GsapReveal>
          <GsapReveal delay={0.05}>
            <h1 className="mb-5 max-w-3xl font-sans text-4xl font-black uppercase leading-[0.95] tracking-tighter text-white md:text-6xl">
              {name}
              <span className="text-glow text-primary">.</span>
            </h1>
          </GsapReveal>
          <p className="max-w-2xl text-base leading-relaxed text-white/55 md:text-lg">{description}</p>
          {projects.length > 0 && (
            <p className="mt-6 flex items-center gap-2 font-mono text-[11px] text-white/35">
              <HoverIcon name="cpu" size={14} />
              {projects.length} {projects.length === 1 ? "project" : "projects"} in this category
            </p>
          )}
        </header>

        {projects.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 text-center backdrop-blur-sm sm:p-12">
            <p className="mb-6 text-white/50">No projects in this category yet.</p>
            <Button asChild className="rounded-2xl">
              <Link href="/#contact">
                <HoverIcon name="mail" size={16} />
                Start a conversation
              </Link>
            </Button>
          </div>
        ) : (
          <ul className="flex flex-col gap-5 sm:gap-6 md:gap-8">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={i + 1}
                accentClass={accentVariants[i % accentVariants.length]}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  accentClass,
}: {
  project: Project;
  index: number;
  accentClass: string;
}) {
  const hasDemo = Boolean(project.demo && project.demo !== "#");
  const hasGithub = Boolean(project.github && project.github !== "#");
  const needsAccess = !hasDemo && !hasGithub;
  const showCtaColumn = hasDemo || hasGithub || needsAccess;
  const liveLabel = hasGithub ? "Live demo" : "Visit site";

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={springSoft}
      className="group relative list-none"
    >
      <div
        className={`absolute -inset-px rounded-[1.35rem] bg-gradient-to-br ${accentClass} opacity-60 blur-sm transition-opacity duration-500 group-hover:opacity-100 md:rounded-[1.5rem]`}
        aria-hidden
      />
      <article className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0c]/90 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)] backdrop-blur-xl md:rounded-[1.45rem]">
        <div
          className={`relative grid gap-6 p-5 sm:gap-8 sm:p-6 md:p-10 ${
            showCtaColumn ? "md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-10" : ""
          }`}
        >
          <div className="min-w-0 space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
              <span className="font-mono text-[11px] font-bold tabular-nums text-primary/70">
                {String(index).padStart(2, "0")}
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">{project.title}</h2>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-white/60 md:text-[15px]">{project.description}</p>
            <ul className="flex flex-wrap gap-2 pt-1">
              {project.tech.map((t) => (
                <li key={t}>
                  <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium tracking-wide text-white/75">
                    {t}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {showCtaColumn && (
            <div className="flex w-full flex-col gap-3 border-t border-white/5 pt-5 md:w-auto md:min-w-[200px] md:border-l md:border-t-0 md:pl-8 md:pt-0">
              {hasDemo && (
                <Button asChild className="h-11 w-full rounded-2xl bg-white text-xs font-bold uppercase tracking-wider text-black hover:bg-white/95 md:w-auto">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${liveLabel}: ${project.title}`}
                  >
                    {liveLabel}
                    <HoverIcon name="external" size={14} />
                  </a>
                </Button>
              )}
              {hasGithub && (
                <Button asChild variant="outline" className="h-11 w-full rounded-2xl border-white/15 bg-white/[0.04] text-xs font-bold uppercase tracking-wider text-white/90 md:w-auto">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`}>
                    <HoverIcon name="github" size={16} />
                    Source code
                  </a>
                </Button>
              )}
              {needsAccess && (
                <>
                  <Button asChild className="h-11 w-full rounded-2xl bg-white text-xs font-bold uppercase tracking-wider text-black md:w-auto">
                    <Link href="/#contact">
                      <HoverIcon name="mail" size={14} />
                      Demo
                    </Link>
                  </Button>
                  <p className="text-center text-[10px] leading-relaxed text-white/35 md:text-left">
                    Demo and repository links are shared on request for this project.
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </article>
    </motion.li>
  );
}
