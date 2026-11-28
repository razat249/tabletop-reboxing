"use client";

import { useState } from "react";
import { Mail, Check, ArrowRight } from "lucide-react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setSuccess(true);
      setEmail("");
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      setError("Failed to subscribe. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card p-6 sm:p-10 shadow-card">
      <div
        className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-primary/10 blur-3xl pointer-events-none"
        aria-hidden
      />
      <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
        <div className="max-w-md">
          <span className="inline-block text-[11px] font-mono font-semibold uppercase tracking-widest text-primary mb-2">
            Workshop Dispatch
          </span>
          <h3 className="font-display text-2xl sm:text-3xl text-foreground mb-2">
            New inserts &amp; game drops, straight to your inbox
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Occasional updates when we launch inserts for new board games,
            print-and-play editions, or limited color runs.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-2.5 w-full lg:max-w-md"
        >
          <div className="relative flex-1">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary/50 smooth-transition"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || success}
            className="bg-primary text-primary-foreground px-5 py-3 rounded-xl text-sm font-semibold hover:bg-primary/90 smooth-transition disabled:opacity-60 inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-sm"
          >
            {success ? (
              <>
                <Check size={16} strokeWidth={2.5} />
                Subscribed
              </>
            ) : isLoading ? (
              "Subscribing..."
            ) : (
              <>
                Subscribe
                <ArrowRight size={15} strokeWidth={2} />
              </>
            )}
          </button>
        </form>
      </div>

      {error && <p className="text-destructive text-xs mt-3">{error}</p>}
    </div>
  );
}
