"use client";

import { GsapReveal } from "@/components/motion/gsap-reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { Badge } from "@/components/ui/badge";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef } from "react";

function NeuralNetwork() {
  const nodes = useMemo(
    () =>
      Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        x: (i * 37) % 100,
        y: (i * 53) % 100,
        size: 1 + (i % 3),
      })),
    [],
  );

  const connections = useMemo(() => {
    const lines = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = Math.sqrt(Math.pow(nodes[i].x - nodes[j].x, 2) + Math.pow(nodes[i].y - nodes[j].y, 2));
        if (dist < 20) lines.push({ i, j, opacity: 1 - dist / 20 });
      }
    }
    return lines;
  }, [nodes]);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 opacity-20">
      <svg viewBox="0 0 100 100" className="h-full w-full preserve-3d">
        {connections.map((line, idx) => {
          const nodeA = nodes[line.i];
          const nodeB = nodes[line.j];
          return (
            <motion.line
              key={`line-${idx}`}
              x1={nodeA.x}
              y1={nodeA.y}
              x2={nodeB.x}
              y2={nodeB.y}
              stroke="currentColor"
              strokeWidth="0.05"
              className="text-primary"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: line.opacity }}
              transition={{ duration: 2, delay: idx * 0.02 }}
            />
          );
        })}
        {nodes.map((node) => (
          <motion.circle
            key={`node-${node.id}`}
            cx={node.x}
            cy={node.y}
            r={node.size / 15}
            className="fill-primary"
            animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.5, 1] }}
            transition={{ duration: 3 + (node.id % 5) * 0.4, repeat: Infinity, delay: (node.id % 8) * 0.2 }}
          />
        ))}
      </svg>
    </div>
  );
}

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-shell relative flex flex-col items-center overflow-hidden bg-background"
    >
      <NeuralNetwork />

      <motion.div
        style={{ y: y1 }}
        className="pointer-events-none absolute top-20 right-[-5%] z-0 select-none whitespace-nowrap text-[20vw] font-black leading-none text-white/[0.02]"
      >
        AI SOFTWARE DATA AI SOFTWARE DATA
      </motion.div>
      <motion.div
        style={{ y: y2 }}
        className="pointer-events-none absolute bottom-20 left-[-5%] z-0 select-none whitespace-nowrap text-[20vw] font-black leading-none text-white/[0.02]"
      >
        SOFTWARE DEVELOPER SOFTWARE DEVELOPER
      </motion.div>

      <div className="z-10 grid w-full max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-8 lg:col-span-4">
          <GsapReveal>
            <h2 className="text-6xl font-black uppercase leading-none tracking-tighter text-white md:text-[7vw]">
              ABOUT<span className="italic text-primary">.</span>
            </h2>
          </GsapReveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-6">
            {[
              { label: "Academic CGPA", value: "9.64", desc: "B.Tech AI & ML — SNIST" },
              { label: "Recognition", value: "Finalist", desc: "AI Hack Day — Tech Mahindra" },
            ].map((stat) => (
              <TiltCard key={stat.label}>
                <div className="space-y-2 rounded-2xl border-white/5 p-5 glass transition-colors hover:border-primary/30 sm:p-6">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-primary">{stat.label}</p>
                  <p className="text-4xl font-bold text-white group-hover:text-glow">{stat.value}</p>
                  <p className="font-mono text-xs uppercase tracking-wider text-white/40">{stat.desc}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>

        <div className="space-y-8 lg:col-span-8 lg:pl-8 lg:space-y-10">
          <GsapReveal delay={0.08} className="space-y-6 sm:space-y-8">
            <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-primary/40">
              UPLINK_STATUS: SECURED // GENESIS_PROTOCOL
            </div>
            <p className="text-3xl font-black uppercase italic leading-[1.1] tracking-tighter text-white md:text-5xl">
              I build with <span className="text-primary">AI</span>,{" "}
              ship <span className="text-glow">software</span>, and make{" "}
              <span className="text-primary">data</span> useful.
            </p>
            <div className="h-px w-full bg-gradient-to-r from-primary/50 to-transparent" />
            <p className="max-w-3xl text-lg font-light leading-relaxed text-muted-foreground md:text-2xl">
              I&apos;m Sneha Uppula, a B.Tech CSE (AI &amp; ML) undergraduate at SNIST, Hyderabad.
              I work as a software developer across AI and data — models and NLP, apps and APIs,
              cloud features, and tools people can actually use. Active in the Student Developer
              Community (SDC); co-organized a technical event at Mahindra University.
            </p>
          </GsapReveal>

          <div className="flex flex-wrap gap-2 pt-2 sm:gap-3">
            {["Python", "TypeScript", "Next.js", "AI / ML", "RAG", "Supabase", "Power BI"].map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="rounded-full border-white/10 bg-transparent px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-white/40 hover:border-primary/30 hover:text-primary"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
