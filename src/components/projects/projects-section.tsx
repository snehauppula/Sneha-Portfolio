"use client";

import { HoverIcon } from "@/components/icons/hover-icons";
import { GsapReveal } from "@/components/motion/gsap-reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { categories } from "@/data/projects";
import Link from "next/link";

const categoryIcons = {
  ai: "sparkles",
  software: "code",
  data: "cpu",
} as const;

export function ProjectsSection() {
  return (
    <section id="projects" className="section-shell relative overflow-hidden bg-[#020202]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_20%,rgba(168,85,247,0.06),transparent_50%)]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <GsapReveal className="mb-6 text-center md:mb-8">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.35em] text-primary/70">By category</p>
          <h2 className="text-4xl font-black tracking-tight text-white md:text-5xl">
            Projects<span className="text-primary">.</span>
          </h2>
        </GsapReveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 md:gap-6">
          {categories.map((cat, i) => (
            <GsapReveal key={cat.slug} delay={i * 0.08}>
              <TiltCard>
                <Link
                  href={`/projects/${cat.slug}`}
                  className="group reveal-in block h-full rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-primary/30 hover:bg-white/[0.04] sm:p-6 md:p-8"
                >
                  <div className="mb-5 flex size-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary sm:size-12">
                    <HoverIcon name={categoryIcons[cat.slug as keyof typeof categoryIcons] ?? "cpu"} size={22} />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-white transition-colors group-hover:text-primary">
                    {cat.name}
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-white/50">{cat.description}</p>
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-primary">
                    View projects
                    <HoverIcon name="arrowRight" size={16} />
                  </span>
                </Link>
              </TiltCard>
            </GsapReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
