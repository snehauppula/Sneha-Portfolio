"use client";

import { HoverIcon } from "@/components/icons/hover-icons";
import { GsapReveal } from "@/components/motion/gsap-reveal";
import { Button } from "@/components/ui/button";
import { springSoft } from "@/lib/motion";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { toast } from "sonner";

interface ProfessionalRole {
  id: string;
  title: string;
  org: string;
  date: string;
  impact: string;
  description: string[];
  metrics: string;
  tag: string;
}

const roles: ProfessionalRole[] = [
  {
    id: "role-01",
    title: "Developer Intern",
    org: "CodeX Careers",
    date: "Present",
    tag: "Full_stack_AI",
    impact: "Built features for a B.Tech student platform including ATS resume scoring and interview prep.",
    description: [
      "Implemented AI-driven resume analysis and improvement suggestions.",
      "Used AWS Lambda, S3, and DynamoDB for backend processing and data management.",
      "Designed scalable workflows for feature development and deployment.",
    ],
    metrics: "AWS serverless · AI features",
  },
  {
    id: "role-02",
    title: "Co-Founder",
    org: "Flowsite AI",
    date: "Present",
    tag: "Founder",
    impact: "Co-founded an AI-focused initiative exploring automation and intelligent systems for real problems.",
    description: [
      "Developed AI-driven workflows and tools for real-world use cases.",
      "Collaborated across ideation, build, and delivery of AI-based projects.",
    ],
    metrics: "Automation · Product discovery",
  },
  {
    id: "role-03",
    title: "Data Analyst",
    org: "Linq (GoTogether Rides)",
    date: "Present",
    tag: "Analytics",
    impact: "Analyzed user and ride data to surface travel behavior, ride-sharing preferences, and spending patterns.",
    description: [
      "Built interactive Power BI dashboards for ride frequency, user intent, and usage trends.",
      "Translated analysis into actionable insights to support decisions and engagement strategy.",
    ],
    metrics: "Power BI · Behavioral insights",
  },
  {
    id: "role-04",
    title: "Co-organizer",
    org: "Mahindra University",
    date: "2025",
    tag: "Events",
    impact: "Co-organized a technical event at Mahindra University, contributing to planning and execution.",
    description: [],
    metrics: "Planning · Execution",
  },
];

export function ExperienceTimeline() {
  const [activeId, setActiveId] = useState(roles[0].id);
  const activeRole = roles.find((r) => r.id === activeId) || roles[0];
  const [isValidating, setIsValidating] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const handleValidate = () => {
    setIsValidating(true);
    toast.loading("Validating logs…", { id: "validate-logs" });
    setTimeout(() => {
      setIsValidating(false);
      setIsVerified(true);
      toast.success("Logs verified.", { id: "validate-logs" });
      setTimeout(() => setIsVerified(false), 3000);
    }, 1200);
  };

  return (
    <section
      id="experience"
      className="section-shell relative overflow-hidden border-b border-white/5 bg-[#020202]"
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(168,85,247,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.01)_1px,transparent_1px)] bg-[size:100px_100px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(168,85,247,0.05)_0%,transparent_70%)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <GsapReveal className="mb-4 space-y-2">
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.6em] text-primary">
            <HoverIcon name="history" size={16} />
            Career_Trajectory
          </div>
          <h2 className="text-5xl font-black uppercase leading-[0.9] tracking-tighter text-white md:text-7xl">
            EXPERIENCES<span className="italic text-glow text-primary">.</span>
          </h2>
        </GsapReveal>

        <div className="grid grid-cols-1 overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 glass sm:rounded-[2.5rem] lg:grid-cols-12">
          <div className="space-y-2 border-b border-white/10 bg-black/20 p-3 sm:p-4 lg:col-span-4 lg:border-r lg:border-b-0 lg:p-6">
            <span className="mb-3 block pl-2 font-mono text-[10px] uppercase tracking-[0.4em] text-white/20 sm:mb-4 sm:pl-4">
              Registry_Select
            </span>
            <div className="flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-2 lg:overflow-visible lg:pb-0">
              {roles.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => {
                    setActiveId(role.id);
                    setIsVerified(false);
                  }}
                  className={`group relative flex min-w-[10.5rem] items-center justify-between rounded-2xl border p-3 text-left transition-colors sm:min-w-[12rem] sm:p-5 lg:w-full ${
                    activeId === role.id
                      ? "border-primary/20 bg-primary/10 shadow-xl"
                      : "border-transparent hover:bg-white/5"
                  }`}
                >
                  <div className="space-y-1">
                    <span
                      className={`block font-mono text-[9px] uppercase tracking-widest ${
                        activeId === role.id ? "text-primary" : "text-white/20"
                      }`}
                    >
                      {role.date}
                    </span>
                    <h4
                      className={`text-sm font-bold md:text-base ${
                        activeId === role.id ? "text-white" : "text-white/40"
                      }`}
                    >
                      {role.org}
                    </h4>
                  </div>
                  {activeId === role.id && (
                    <motion.div
                      layoutId="sidebar-accent"
                      className="absolute top-1/4 bottom-1/4 left-0 w-1 rounded-full bg-primary"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="relative flex min-h-[240px] flex-col justify-between overflow-hidden p-4 sm:min-h-[260px] md:p-6 lg:col-span-8 lg:min-h-[280px]">
            <div className="pointer-events-none absolute top-6 right-6 select-none text-[100px] font-black italic tracking-tighter text-white/[0.02] sm:top-10 sm:right-10">
              {activeRole.tag}
            </div>

            <AnimatePresence>
              {isValidating && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-0 z-50"
                >
                  <div className="absolute inset-0 bg-primary/5 backdrop-blur-[2px]" />
                  <div className="scanline bg-primary/40 shadow-[0_0_20px_rgba(168,85,247,0.5)]" />
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={springSoft}
                className="relative z-10 space-y-5 sm:space-y-6"
              >
                <div className="space-y-3">
                  <div className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-[9px] font-black uppercase tracking-[0.3em] text-primary">
                    Status_Active
                  </div>
                  <h3 className="text-3xl font-black uppercase leading-none tracking-tighter text-white md:text-4xl">{activeRole.title}</h3>
                  <p className="mt-1 font-mono text-base tracking-widest text-primary/60 md:text-lg">
                    {activeRole.org} // {activeRole.date}
                  </p>
                </div>

                <p className="max-w-2xl border-l-2 border-primary/30 pl-4 text-base font-light leading-relaxed text-white/90 sm:pl-6 md:text-lg">
                  {activeRole.impact}
                </p>

                {activeRole.description.length > 0 && (
                  <ul className="space-y-3">
                    {activeRole.description.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-white/45 md:text-base">
                        <HoverIcon name="terminal" size={16} className="mt-0.5 shrink-0 cursor-inherit text-primary/50" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="relative z-10 mt-6 flex flex-col justify-between gap-4 border-t border-white/5 pt-6 md:flex-row md:items-center">
              <div className="flex items-center gap-4">
                <div className="flex size-11 items-center justify-center rounded-xl border-white/10 glass sm:size-12">
                  <HoverIcon name="sparkles" size={20} />
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.4em] text-white/20">Core_Outcome</span>
                  <span className="text-lg font-black uppercase italic tracking-widest text-white">
                    {activeRole.metrics}
                  </span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={handleValidate}
                disabled={isValidating || isVerified}
                className={`h-12 rounded-2xl border-white/10 bg-transparent px-6 font-mono text-[10px] uppercase tracking-[0.2em] ${
                  isVerified ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400" : ""
                }`}
              >
                {isValidating ? "Validating..." : isVerified ? "Logs verified" : "Validate logs"}
                <HoverIcon name={isVerified ? "sparkles" : "arrowRight"} size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
