export const springSnappy = {
  type: "spring" as const,
  stiffness: 320,
  damping: 26,
  mass: 0.6,
};

export const springSoft = {
  type: "spring" as const,
  stiffness: 180,
  damping: 22,
  mass: 0.8,
};

export const springMagnetic = {
  stiffness: 260,
  damping: 18,
  mass: 0.4,
};

export const springCursor = {
  stiffness: 560,
  damping: 36,
  mass: 0.32,
};

export const springReveal = {
  type: "spring" as const,
  stiffness: 240,
  damping: 28,
  mass: 0.7,
};
