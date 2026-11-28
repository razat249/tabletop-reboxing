"use client";

export default function AnimatedBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none select-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Subtle architectural dot matrix */}
      <div className="absolute inset-0 bg-dot-grid opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,black_25%,transparent_100%)]" />

      {/* Ambient workshop studio light */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[56rem] h-[28rem] rounded-full bg-primary/[0.06] dark:bg-primary/[0.09] blur-[110px]" />
      <div className="absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-accent/[0.04] dark:bg-accent/[0.06] blur-[120px]" />
    </div>
  );
}
