"use client";

import { HoverIcon } from "@/components/icons/hover-icons";
import { Magnetic } from "@/components/motion/magnetic";
import { SplitHeading } from "@/components/motion/split-heading";
import { lenisAnchorScrollOpts } from "@/components/providers/smooth-scroll";
import { Button } from "@/components/ui/button";
import { heroSocialLinks } from "@/data/hero-social";
import { springSoft } from "@/lib/motion";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useLenis } from "lenis/react";
import Image from "next/image";
import { toast } from "sonner";
import { MouseEvent, useRef } from "react";

const RESUME_HREF = "/Sneha-Resume.pdf";

export function HeroContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 25, stiffness: 150 });
  const springY = useSpring(mouseY, { damping: 25, stiffness: 150 });
  const lenis = useLenis();

  const handleMouseMove = (e: MouseEvent) => {
    if (!containerRef.current || reduceMotion) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - (rect.left + rect.width / 2)) * 0.04);
    mouseY.set((e.clientY - (rect.top + rect.height / 2)) * 0.04);
  };

  const scrollTo = (id: string) => {
    if (lenis) {
      lenis.scrollTo(`#${id}`, lenisAnchorScrollOpts);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
      id="hero"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pb-28 pt-20 sm:px-6 sm:pb-28 sm:pt-24 md:px-[6vw] md:pb-24 md:pt-20 lg:py-12 lg:pb-12"
    >
      <div className="grid w-full max-w-7xl grid-cols-1 items-center gap-6 sm:gap-8 md:gap-10 lg:grid-cols-2 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={springSoft}
          className="z-10 order-1 space-y-5 text-left sm:space-y-6 lg:order-1 lg:space-y-7 lg:pr-8"
        >
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-2 font-mono text-xs uppercase tracking-[0.4em] text-primary backdrop-blur-sm sm:px-5">
            AI · Software · Data
          </span>

          <div className="space-y-2">
            <SplitHeading
              text="Meet Sneha."
              className="select-none font-sans text-4xl font-bold tracking-tighter text-white md:text-7xl"
            />
            <h2 className="font-sans text-2xl font-medium uppercase tracking-tight text-white/90 md:text-4xl">
              <span className="text-primary">AI</span>
              <span className="text-white/30"> · </span>
              Software
              <span className="text-white/30"> · </span>
              Data
            </h2>
          </div>

          <p className="max-w-xl text-lg font-light leading-relaxed text-muted-foreground md:text-xl">
            Software developer at <span className="font-medium text-white/80">SNIST</span>, Hyderabad.
            I ship <span className="text-glow font-semibold text-primary">AI features</span>,{" "}
            <span className="font-medium text-white/80">apps and APIs</span>, and{" "}
            <span className="font-medium text-white/80">data systems</span> people can actually use.
          </p>

          <div className="flex flex-col items-center gap-4 pt-1 sm:items-start">
            <div
              className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 md:gap-3 lg:justify-start"
              role="list"
              aria-label="Social and contact links"
            >
              {heroSocialLinks.map(({ href, label, icon }) => (
                <Magnetic key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="listitem"
                    aria-label={label}
                    className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-primary/90 shadow-sm backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:size-12 sm:rounded-2xl md:size-[3.25rem]"
                  >
                    <HoverIcon name={icon} size={20} />
                  </a>
                </Magnetic>
              ))}
            </div>

            <div className="flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
              <Magnetic className="w-full sm:w-auto">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => scrollTo("contact")}
                  className="h-12 w-full rounded-full border-2 border-primary/35 bg-transparent px-8 text-xs font-bold uppercase tracking-[0.2em] text-white hover:bg-primary/10 sm:min-w-[12rem] sm:w-auto"
                >
                  <HoverIcon name="user" size={16} />
                  Contact me
                </Button>
              </Magnetic>
              <Magnetic className="w-full sm:w-auto">
                <Button
                  asChild
                  size="lg"
                  className="h-12 w-full rounded-full bg-gradient-to-r from-primary via-primary to-violet-600 px-8 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground shadow-[0_12px_40px_-12px_rgba(168,85,247,0.55)] hover:brightness-110 sm:min-w-[12rem] sm:w-auto"
                >
                  <a
                    href={RESUME_HREF}
                    download="Sneha-Uppula-Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Download Sneha Uppula resume (PDF)"
                    onClick={() => toast.success("Resume downloading.")}
                  >
                    Get resume
                    <HoverIcon name="download" size={16} />
                  </a>
                </Button>
              </Magnetic>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 48 }}
          animate={{ opacity: 1, x: 0 }}
          transition={springSoft}
          style={{ x: springX, y: springY }}
          className="relative order-2 flex justify-center lg:order-2"
        >
          <div className="group relative h-[220px] w-[165px] cursor-pointer sm:h-[280px] sm:w-[210px] md:h-[360px] md:w-[270px] lg:h-[600px] lg:w-[450px]">
            <motion.div
              animate={
                reduceMotion
                  ? { rotateY: 0, rotateX: 0, y: 0 }
                  : {
                      rotateY: [-5, 5, -5],
                      rotateX: [2, -2, 2],
                      y: [0, -20, 0],
                    }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 8, repeat: Infinity, ease: "easeInOut" }
              }
              className="relative z-10 h-full w-full overflow-hidden rounded-[2rem] border border-white/20 glass shadow-2xl sm:rounded-[2.5rem] md:rounded-[3rem]"
            >
              <motion.div
                initial={{ filter: "grayscale(1) contrast(1.2)" }}
                whileHover={{ filter: "grayscale(0) contrast(1)" }}
                transition={{ duration: 0.8 }}
                className="relative h-full w-full"
              >
                <Image
                  src="/hero-portrait.webp"
                  alt="Sneha Uppula — portrait"
                  fill
                  priority
                  quality={85}
                  sizes="(max-width: 640px) 230px, (max-width: 768px) 285px, (max-width: 1024px) 380px, 450px"
                  className="object-cover object-top transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                <div className="scanline" />
              </motion.div>
            </motion.div>

            <div className="absolute -inset-10 -z-20 rounded-full bg-primary/30 opacity-40 blur-[120px] transition-opacity group-hover:opacity-60" />

            <div className="absolute -bottom-4 -left-6 z-20 hidden items-center gap-3 rounded-2xl border-white/10 p-3 glass shadow-xl sm:-left-8 md:-bottom-5 md:-left-10 md:flex md:p-4 animate-bounce-slow">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">
                Neural Mesh v4 Active
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-[5.5rem] left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 sm:bottom-24 lg:bottom-6"
      >
        <div className="h-10 w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent md:h-12" />
        <motion.div
          animate={reduceMotion ? { y: 0 } : { y: [0, 5, 0] }}
          transition={reduceMotion ? { duration: 0 } : { duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-1.5"
        >
          <span className="text-[9px] uppercase tracking-[0.6em] text-muted-foreground">Scroll</span>
          <HoverIcon name="sparkles" size={16} />
        </motion.div>
      </motion.div>
    </div>
  );
}
