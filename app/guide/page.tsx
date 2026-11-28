import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Box, ShieldAlert, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Guide: Care for Board Game Inserts",
  description:
    "How to clean, store, and care for 3D-printed board game inserts and organizers. Simple tips to keep your tabletop accessories in good shape.",
  openGraph: {
    title: "How to Care for Board Game Inserts – Tabletop Re-Boxing",
    description:
      "Simple guide to cleaning and caring for 3D-printed board game inserts and organizers.",
    url: "https://tabletopreboxing.shop/guide",
  },
  alternates: { canonical: "https://tabletopreboxing.shop/guide" },
  keywords: [
    "board game insert care",
    "3D printed insert cleaning",
    "board game organizer storage",
    "tabletop accessory care",
  ],
};

const careCards = [
  {
    num: "01",
    icon: Sparkles,
    title: "Cleaning",
    body: "Wipe inserts gently with a dry or slightly damp microfiber cloth. Avoid harsh chemicals, acetone, or alcohol-based solvents. For dust in tight card wells, a soft brush or compressed air works best.",
  },
  {
    num: "02",
    icon: Box,
    title: "Storage & Heat",
    body: "Keep inserts inside your game box in a cool, dry shelf away from direct sunlight or car dashboards. PLA can soften above ~55°C, so avoid prolonged heat exposure.",
  },
  {
    num: "03",
    icon: ShieldAlert,
    title: "Everyday Handling",
    body: "PLA is rigid and sturdy for table play, though thin divider walls can snap if twisted sharply. Lift loaded trays from the base rather than pulling by slim edges, especially in travel boxes.",
  },
];

export default function GuidePage() {
  return (
    <div className="section-padding">
      <div className="page-container max-w-4xl">
        <div className="mb-10">
          <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-widest text-primary mb-2">
            Material &amp; Longevity
          </span>
          <h1 className="font-display text-3xl sm:text-5xl text-foreground mb-3">
            Insert Care Guide
          </h1>
          <p className="text-base text-muted-foreground max-w-xl leading-relaxed">
            Simple habits to keep your 3D-printed PLA organizers crisp, flat,
            and game-night ready for years.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {careCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.num}
                className="rounded-2xl border border-border/70 bg-card p-6 shadow-card flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Icon size={18} strokeWidth={2} />
                  </div>
                  <span className="font-mono text-xs font-bold text-muted-foreground">
                    {card.num}
                  </span>
                </div>
                <h2 className="font-display text-xl text-foreground mb-2.5">
                  {card.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {card.body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 smooth-transition"
          >
            Shop Board Game Inserts
            <ArrowRight size={15} />
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-secondary text-foreground text-sm font-semibold hover:bg-secondary/80 smooth-transition"
          >
            About the Workshop
          </Link>
        </div>
      </div>
    </div>
  );
}
