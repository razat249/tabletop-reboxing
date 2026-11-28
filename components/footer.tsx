"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, MessageCircle, ArrowUpRight, Truck, ShieldCheck } from "lucide-react";
import { logo } from "@/app/assets/images";
import { categories } from "@/app/assets/data";
import { useRequest } from "@/lib/request-context";

export default function Footer() {
  const { openRequest } = useRequest();

  return (
    <footer className="border-t border-border/80 bg-card/50 backdrop-blur-sm relative pb-24">
      <div className="page-container section-padding-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-secondary border border-border/60 flex items-center justify-center p-1">
                <Image
                  src={logo}
                  alt="Tabletop Re-Boxing"
                  width={28}
                  height={28}
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-sm tracking-tight text-foreground">
                  Tabletop
                </span>
                <span className="text-[10px] font-mono font-semibold tracking-[0.14em] uppercase text-primary">
                  Re-Boxing
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Precision 3D-printed board game inserts, travel boxes, dice
              towers, and PnP games handcrafted in India.
            </p>
            <div className="flex flex-col gap-2 pt-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Truck size={14} className="text-primary" />
                Free shipping on orders ₹1,000+
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={14} className="text-primary" />
                Dispatched in 4–5 business days
              </span>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs font-mono font-semibold text-foreground uppercase tracking-widest mb-4">
              Shop Categories
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/products"
                  className="text-sm text-muted-foreground hover:text-foreground smooth-transition"
                >
                  All Products
                </Link>
              </li>
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${cat.id}`}
                    className="text-sm text-muted-foreground hover:text-foreground smooth-transition"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Workshop */}
          <div>
            <h4 className="text-xs font-mono font-semibold text-foreground uppercase tracking-widest mb-4">
              Workshop &amp; Tools
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/mini-apps"
                  className="text-sm text-muted-foreground hover:text-foreground smooth-transition"
                >
                  Digital Mini Apps
                </Link>
              </li>
              <li>
                <Link
                  href="/guide"
                  className="text-sm text-muted-foreground hover:text-foreground smooth-transition"
                >
                  Insert Care Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-muted-foreground hover:text-foreground smooth-transition"
                >
                  About the Workshop
                </Link>
              </li>
              <li>
                <button
                  onClick={openRequest}
                  className="text-sm text-primary hover:text-primary/80 font-medium smooth-transition inline-flex items-center gap-1"
                >
                  Custom Print Request
                  <ArrowUpRight size={13} />
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h4 className="text-xs font-mono font-semibold text-foreground uppercase tracking-widest mb-4">
              Get in Touch
            </h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/917014186406"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl border border-border/70 bg-background/70 hover:border-primary/40 hover:bg-secondary/50 smooth-transition group"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={15} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-foreground">
                    WhatsApp Support
                  </p>
                  <p className="text-xs font-mono text-muted-foreground truncate">
                    +91 70141 86406
                  </p>
                </div>
              </a>

              <a
                href="mailto:razat249@gmail.com"
                className="flex items-center gap-2.5 p-3 rounded-xl border border-border/70 bg-background/70 hover:border-primary/40 hover:bg-secondary/50 smooth-transition"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <Mail size={15} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-foreground">
                    Email Us
                  </p>
                  <p className="text-xs font-mono text-muted-foreground truncate">
                    razat249@gmail.com
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border/70 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} Tabletop Re-Boxing. Handcrafted in
            India.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-wider">
            Precision PLA · Custom Fit · Pan-India Delivery
          </p>
        </div>
      </div>
    </footer>
  );
}
