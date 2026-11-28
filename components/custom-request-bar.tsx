"use client";

import { MessageCircle, ArrowRight, Truck } from "lucide-react";

interface CustomRequestBarProps {
  onRequestClick: () => void;
}

export default function CustomRequestBar({
  onRequestClick,
}: CustomRequestBarProps) {
  return (
    <div className="relative z-40 bg-foreground text-background border-b border-border/40">
      <div className="page-container flex items-center justify-between gap-3 py-1.5 text-[11px] sm:text-xs">
        <div className="hidden sm:flex items-center gap-1.5 text-background/75 font-medium">
          <Truck size={13} strokeWidth={2} className="text-primary dark:text-emerald-400" />
          <span>Free shipping across India on orders ₹1,000+</span>
        </div>

        <button
          onClick={onRequestClick}
          className="flex items-center justify-center sm:justify-end gap-1.5 w-full sm:w-auto text-background/90 hover:text-background group smooth-transition font-medium"
        >
          <MessageCircle
            size={12}
            strokeWidth={2}
            className="text-emerald-400 dark:text-primary flex-shrink-0"
          />
          <span className="truncate">
            Don&apos;t see your game? Request a custom 3D-printed insert
          </span>
          <ArrowRight
            size={12}
            strokeWidth={2.5}
            className="opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 smooth-transition flex-shrink-0"
          />
        </button>
      </div>
    </div>
  );
}
