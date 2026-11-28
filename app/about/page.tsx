import type { Metadata } from "next";
import Link from "next/link";
import {
  Printer,
  Truck,
  Palette,
  MessageCircle,
  ArrowRight,
  Layers,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Tabletop Re-Boxing makes custom 3D-printed board game inserts, PnP games, and accessories in India. Handcrafted organizers, dice towers, and travel boxes for your favourite games.",
  openGraph: {
    title: "About Tabletop Re-Boxing – Board Game Inserts India",
    description:
      "Custom 3D-printed board game inserts and accessories in India. Handcrafted with care for tabletop gamers.",
    url: "https://tabletopreboxing.shop/about",
  },
  alternates: { canonical: "https://tabletopreboxing.shop/about" },
};

const highlights = [
  {
    icon: Printer,
    title: "In-House 3D Printing",
    description:
      "Every insert, dice tower, and token tray is printed in-house using durable PLA and inspected piece by piece before dispatch.",
  },
  {
    icon: Layers,
    title: "Sleeved & Expansion Ready",
    description:
      "We adapt designs for card sleeves, deluxe tokens, and expansions so your entire collection packs cleanly with flush lids.",
  },
  {
    icon: Palette,
    title: "Custom Colorways",
    description:
      "Pick from our workshop filament palette or request multi-color player trays to match your game's table aesthetic.",
  },
  {
    icon: Truck,
    title: "Pan-India Shipping",
    description:
      "Packed carefully in protective boxes and dispatched within 4–5 business days with tracking across India.",
  },
];

export default function AboutPage() {
  return (
    <div className="section-padding">
      <div className="page-container max-w-4xl">
        <div className="mb-10">
          <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-widest text-primary mb-2">
            The Workshop
          </span>
          <h1 className="font-display text-3xl sm:text-5xl text-foreground mb-4">
            About Tabletop Re-Boxing
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            We design and 3D-print board game inserts, organizers, dice towers,
            premium print-and-play games, and travel boxes in India. Every piece
            is made so setup takes seconds and cleanup feels effortless.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-10">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-border/70 bg-card p-6 shadow-card"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Icon size={19} strokeWidth={2} />
                </div>
                <h2 className="font-display text-lg text-foreground mb-2">
                  {item.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-3xl bg-card border border-border/80 p-6 sm:p-8 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl text-foreground mb-2">
              Have a specific game in mind?
            </h2>
            <p className="text-sm text-muted-foreground max-w-lg leading-relaxed">
              Many of our catalog designs started as player requests. Reach out
              directly on WhatsApp or email to discuss custom sizes or new
              titles.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <a
              href="https://wa.me/917014186406"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 smooth-transition"
            >
              <MessageCircle size={16} />
              WhatsApp Us
            </a>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-secondary text-foreground text-sm font-semibold hover:bg-secondary/80 smooth-transition"
            >
              Browse Catalog
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
