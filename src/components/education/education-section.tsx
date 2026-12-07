"use client";

import { HoverIcon } from "@/components/icons/hover-icons";
import { GsapReveal } from "@/components/motion/gsap-reveal";
import { Badge } from "@/components/ui/badge";

interface EducationRecord {
  id: string;
  level: string;
  org: string;
  date: string;
  grade: string;
  details: string[];
}

const records: EducationRecord[] = [
  {
    id: "rec-01",
    level: "B.Tech – CSE (AI & ML)",
    org: "Sreenidhi Institute of Science and Technology (SNIST)",
    date: "2023 — Present",
    grade: "9.64 CGPA",
    details: ["Artificial Intelligence", "Software engineering", "Machine Learning", "Data structures"],
  },
  {
    id: "rec-02",
    level: "Intermediate (MPC)",
    org: "Sri Chaitanya Junior College",
    date: "2022",
    grade: "9.89",
    details: ["Mathematics", "Physics", "Chemistry"],
  },
  {
    id: "rec-03",
    level: "Secondary School (SSC)",
    org: "Jyothi IIT Academy",
    date: "2020",
    grade: "10.0 GPA",
    details: ["Strong foundation in sciences", "Mathematics"],
  },
];

export function EducationSection() {
  return (
    <section id="education" className="section-shell relative overflow-hidden bg-[#020202]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(129,140,248,0.03),transparent_50%)]" />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <GsapReveal className="mb-5 space-y-3 text-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.5em] text-indigo-400/60">Academic_Base</span>
          <h2 className="text-5xl font-black uppercase leading-none tracking-tighter text-white md:text-[6vw]">
            EDUCATION<span className="italic text-indigo-500">.</span>
          </h2>
        </GsapReveal>

        <div className="space-y-4">
          {records.map((item, index) => (
            <GsapReveal key={item.id} delay={index * 0.08}>
              <div className="flex flex-col items-center">
                <div className="mb-3 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.4em] text-indigo-400 sm:gap-6">
                  <div className="hidden h-px w-12 bg-white/5 sm:block" />
                  {item.date}
                  <div className="hidden h-px w-12 bg-white/5 sm:block" />
                </div>
                <article className="group relative flex w-full max-w-2xl flex-col items-start gap-4 rounded-[1.75rem] border-white/10 p-4 glass transition-colors hover:border-indigo-400/30 hover:bg-white/[0.02] sm:flex-row sm:items-center sm:rounded-[2.5rem] sm:p-5 md:gap-4">
                  <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-indigo-500/10 text-indigo-400 transition-colors group-hover:bg-indigo-400 group-hover:text-black sm:size-16">
                    <HoverIcon name="book" size={28} />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <h3 className="text-xl font-black uppercase leading-tight tracking-tighter text-white md:text-2xl">
                      {item.level}
                    </h3>
                    <p className="font-bold uppercase italic tracking-wider text-white/30">{item.org}</p>
                    <Badge
                      variant="outline"
                      className="border-indigo-400/20 bg-indigo-400/10 font-mono text-[10px] font-black uppercase tracking-widest text-indigo-300"
                    >
                      {item.grade}
                    </Badge>
                  </div>
                </article>
              </div>
            </GsapReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
