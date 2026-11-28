"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Gamepad2, Search, X } from "lucide-react";
import { miniApps, type MiniApp } from "./_data/mini-apps";
import { useRequest } from "@/lib/request-context";

export default function MiniAppsClient() {
  const [query, setQuery] = useState("");
  const { openRequest } = useRequest();

  const filtered = useMemo(() => {
    if (!query.trim()) return miniApps;
    const q = query.toLowerCase();
    return miniApps.filter(
      (app) =>
        app.name.toLowerCase().includes(q) ||
        app.game.toLowerCase().includes(q) ||
        app.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="section-padding">
      <div className="page-container max-w-5xl">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-mono font-semibold uppercase tracking-widest border border-primary/20 mb-4">
            <Gamepad2 size={13} strokeWidth={2} />
            Digital Companions
          </span>
          <h1 className="font-display text-3xl sm:text-5xl text-foreground mb-4">
            Tabletop Mini Apps
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto text-balance leading-relaxed">
            Free browser tools built for the game table — player mats, score
            counters, and more with zero installation.
          </p>
        </div>

        <div className="max-w-md mx-auto mb-10">
          <div className="relative">
            <Search
              size={16}
              strokeWidth={2}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search mini apps by name or game..."
              className="w-full pl-10 pr-9 py-3 rounded-2xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary/50 shadow-card smooth-transition"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground smooth-transition"
              >
                <X size={15} strokeWidth={2} />
              </button>
            )}
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((app) => {
              const isLive = app.status === "live";

              return (
                <div key={app.slug} className="relative group">
                  {isLive ? (
                    <Link
                      href={`/mini-apps/${app.slug}`}
                      className={`relative overflow-hidden flex flex-col justify-between h-full rounded-2xl border border-border/70 bg-card p-6 shadow-card hover:shadow-card-hover ${app.borderAccent} hover:-translate-y-0.5 smooth-transition`}
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${app.gradient} opacity-70 pointer-events-none`}
                        aria-hidden
                      />
                      <CardContent app={app} />
                    </Link>
                  ) : (
                    <div
                      className={`relative overflow-hidden flex flex-col justify-between h-full rounded-2xl border border-border/50 bg-card p-6 opacity-60 cursor-default`}
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${app.gradient} opacity-50 pointer-events-none`}
                        aria-hidden
                      />
                      <CardContent app={app} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-sm mb-3">
              No mini apps found for &ldquo;{query}&rdquo;
            </p>
            <button
              onClick={() => setQuery("")}
              className="text-primary hover:text-primary/80 text-sm font-semibold smooth-transition"
            >
              Clear search
            </button>
          </div>
        )}

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            More tools in the works. Want one for a specific game?{" "}
            <button
              type="button"
              onClick={openRequest}
              className="text-primary hover:underline font-semibold"
            >
              Send a request
            </button>{" "}
            and tell us what you play.
          </p>
        </div>
      </div>
    </div>
  );
}

function CardContent({ app }: { app: MiniApp }) {
  const isLive = app.status === "live";

  return (
    <>
      <div className="relative">
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="w-11 h-11 rounded-xl bg-background/80 border border-border/60 flex items-center justify-center text-2xl shadow-sm">
            {app.icon}
          </span>
          {isLive ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 text-[10px] font-mono font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Live
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded-full bg-muted text-muted-foreground text-[10px] font-mono font-semibold uppercase tracking-wider">
              Coming soon
            </span>
          )}
        </div>
        <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-primary mb-1">
          {app.game}
        </p>
        <h2 className="font-display text-xl text-foreground mb-2">
          {app.name}
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed mb-5">
          {app.description}
        </p>
      </div>
      {isLive && (
        <span className="relative inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:gap-2.5 smooth-transition">
          Open app
          <ArrowRight size={14} strokeWidth={2.25} />
        </span>
      )}
    </>
  );
}
