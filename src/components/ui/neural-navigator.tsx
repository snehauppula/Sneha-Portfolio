"use client";

import { HoverIcon, type HoverIconName } from "@/components/icons/hover-icons";
import { Magnetic } from "@/components/motion/magnetic";
import { lenisAnchorScrollOpts } from "@/components/providers/smooth-scroll";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { springSoft } from "@/lib/motion";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navItems: { id: string; label: string; short: string; icon: HoverIconName }[] = [
  { id: "hero", label: "Ident", short: "Home", icon: "terminal" },
  { id: "about", label: "About", short: "About", icon: "user" },
  { id: "experience", label: "Experiences", short: "Exp", icon: "history" },
  { id: "skills", label: "Skills", short: "Skills", icon: "sparkles" },
  { id: "projects", label: "Projects", short: "Build", icon: "cpu" },
  { id: "education", label: "Education", short: "Edu", icon: "book" },
  { id: "contact", label: "Sync", short: "Sync", icon: "send" },
];

function scrollToSection(id: string, lenis: ReturnType<typeof useLenis>) {
  if (lenis) {
    lenis.scrollTo(`#${id}`, lenisAnchorScrollOpts);
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }
}

function DesktopNavButton({
  item,
  isActive,
  isHovered,
  onHover,
  onLeave,
}: {
  item: (typeof navItems)[number];
  isActive: boolean;
  isHovered: boolean;
  onHover: (id: string) => void;
  onLeave: () => void;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { damping: 22, stiffness: 130, mass: 0.45 });
  const y = useSpring(mouseY, { damping: 22, stiffness: 130, mass: 0.45 });
  const lenis = useLenis();

  return (
    <div
      className="group relative flex items-center justify-end"
      onMouseEnter={() => onHover(item.id)}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - (rect.left + rect.width / 2)) * 0.4);
        mouseY.set((e.clientY - (rect.top + rect.height / 2)) * 0.4);
      }}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
        onLeave();
      }}
    >
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={springSoft}
            className="pointer-events-none absolute right-14 z-[110] flex flex-col items-end rounded-xl border-primary/30 bg-black/40 px-4 py-2 glass shadow-2xl backdrop-blur-2xl md:px-5"
          >
            <span className="font-mono text-[8px] uppercase tracking-[0.4em] text-primary/80">Protocol</span>
            <span className="whitespace-nowrap font-sans text-[10px] font-black tracking-[0.15em] text-white md:text-[12px]">
              {item.label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => scrollToSection(item.id, lenis)}
        style={{ x, y }}
        aria-label={`Go to ${item.label}`}
        aria-current={isActive ? "true" : undefined}
        className={`relative flex size-10 items-center justify-center rounded-xl transition-colors md:size-12 md:rounded-2xl ${
          isActive
            ? "bg-primary text-primary-foreground shadow-[0_0_40px_rgba(168,85,247,0.6)]"
            : "glass text-white/30 hover:text-white group-hover:border-primary/20"
        }`}
      >
        <HoverIcon name={item.icon} size={16} />
      </motion.button>
    </div>
  );
}

export function NeuralNavigator() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("hero");
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const isHome = pathname === "/";
  const lenis = useLenis();
  const activeIndex = navItems.findIndex((i) => i.id === activeSection);
  const progressLineHeight = (Math.max(activeIndex, 0) / (navItems.length - 1)) * 100;

  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3 },
    );
    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  if (!isHome) return null;

  return (
    <>
      <nav
        aria-label="Section navigation"
        className="fixed top-1/2 right-4 z-[100] hidden -translate-y-1/2 flex-col gap-6 py-12 lg:right-12 lg:flex xl:right-14"
      >
        {navItems.map((item) => (
          <DesktopNavButton
            key={item.id}
            item={item}
            isActive={activeSection === item.id}
            isHovered={hoveredItem === item.id}
            onHover={setHoveredItem}
            onLeave={() => setHoveredItem(null)}
          />
        ))}
        <div className="absolute top-12 right-[19px] -z-20 h-auto bottom-12 w-[2px] rounded-full bg-white/[0.03] md:right-[23px]">
          <motion.div
            className="absolute top-0 w-full rounded-full bg-gradient-to-b from-primary via-primary to-transparent shadow-[0_0_20px_rgba(168,85,247,0.6)]"
            animate={{ height: `${progressLineHeight}%` }}
            transition={{ type: "spring", damping: 25, stiffness: 120 }}
          />
        </div>
      </nav>

      <nav
        aria-label="Mobile section navigation"
        className="dock-enter fixed inset-x-3 bottom-3 z-[100] lg:hidden"
      >
        <div className="mx-auto flex max-w-lg items-center justify-between gap-0.5 rounded-2xl border border-white/10 bg-black/70 px-1.5 py-1.5 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:px-2 sm:py-2 md:max-w-2xl">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>
                  <Magnetic strength={0.18}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id, lenis)}
                      aria-label={item.label}
                      aria-current={isActive ? "true" : undefined}
                      className={`flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-xl px-1 py-1.5 transition-colors sm:py-2 ${
                        isActive ? "bg-primary/20 text-primary" : "text-white/45 hover:text-white"
                      }`}
                    >
                      <HoverIcon name={item.icon} size={16} />
                      <span className="hidden truncate font-mono text-[8px] font-black uppercase tracking-wide sm:block">
                        {item.short}
                      </span>
                    </button>
                  </Magnetic>
                </TooltipTrigger>
                <TooltipContent side="top" className="font-mono text-[10px]">
                  {item.label}
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </nav>
    </>
  );
}
