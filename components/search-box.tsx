"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Search, ArrowRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export interface SearchSuggestion {
  id: string;
  name: string;
  category: string;
  game?: string;
  price: number;
  image: string;
}

interface SearchBoxProps {
  onSearch: (query: string) => void;
  onChange?: (query: string) => void;
  suggestions?: SearchSuggestion[];
  placeholder?: string;
  compact?: boolean;
  variant?: "default" | "hero";
  value?: string;
  enableShortcut?: boolean;
}

export default function SearchBox({
  onSearch,
  onChange,
  suggestions,
  placeholder = "Search board game components...",
  compact = false,
  variant = "default",
  value,
  enableShortcut = false,
}: SearchBoxProps) {
  const [internalQuery, setInternalQuery] = useState("");
  const query = value !== undefined ? value : internalQuery;
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const setQuery = (val: string) => {
    if (value === undefined) setInternalQuery(val);
  };

  const filtered = suggestions
    ? suggestions
        .filter((item) => {
          if (query.trim().length < 1) return false;
          const q = query.toLowerCase();
          return (
            item.name.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q) ||
            (item.game && item.game.toLowerCase().includes(q))
          );
        })
        .slice(0, 6)
    : [];

  const showDropdown = isOpen && query.length >= 1 && filtered.length > 0;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    setActiveIndex(-1);
    setIsOpen(true);
    onChange?.(val);
  };

  const handleClear = () => {
    setQuery("");
    setActiveIndex(-1);
    setIsOpen(false);
    onChange?.("");
    inputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && activeIndex < filtered.length) {
      return;
    }
    if (query.trim()) {
      setIsOpen(false);
      onSearch(query);
    }
  };

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!showDropdown) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (prev < filtered.length - 1 ? prev + 1 : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : filtered.length - 1));
      } else if (e.key === "Escape") {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    },
    [showDropdown, filtered.length]
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!enableShortcut) return;
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    };
    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, [enableShortcut]);

  const inputSizeClasses = compact
    ? "pl-9 pr-14 py-2 text-sm"
    : variant === "hero"
      ? "pl-12 pr-12 py-3.5 sm:py-4 text-sm sm:text-base"
      : "pl-10 pr-10 py-2.5 text-sm";

  const iconSizeClasses = compact
    ? "left-3 w-4 h-4"
    : variant === "hero"
      ? "left-4 w-[1.125rem] h-[1.125rem]"
      : "left-3.5 w-4 h-4";

  const heroClasses =
    variant === "hero"
      ? "shadow-elevated border-border bg-card/95 backdrop-blur-md focus:ring-primary/25 focus:border-primary/50"
      : "shadow-card";

  return (
    <div ref={wrapperRef} className="relative w-full">
      <form onSubmit={handleSubmit} className="relative">
        <Search
          className={`absolute top-1/2 -translate-y-1/2 text-muted-foreground z-10 pointer-events-none ${iconSizeClasses}`}
        />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          role="combobox"
          aria-expanded={showDropdown}
          aria-autocomplete="list"
          aria-activedescendant={
            activeIndex >= 0 ? `suggestion-${activeIndex}` : undefined
          }
          className={`w-full bg-card border border-border text-foreground placeholder:text-muted-foreground/80 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary/50 smooth-transition ${inputSizeClasses} ${heroClasses} ${
            showDropdown
              ? "rounded-t-2xl rounded-b-none border-b-transparent"
              : "rounded-2xl"
          }`}
        />

        {query ? (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary smooth-transition"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : enableShortcut && compact ? (
          <kbd className="hidden lg:inline-flex items-center gap-0.5 absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono font-medium text-muted-foreground bg-secondary/80 border border-border rounded-md pointer-events-none">
            ⌘K
          </kbd>
        ) : null}
      </form>

      {/* Suggestions Dropdown */}
      {showDropdown && (
        <div
          role="listbox"
          className="absolute z-[100] w-full bg-popover border border-t-0 border-border rounded-b-2xl shadow-card-hover overflow-hidden"
        >
          <ul className="py-1.5 divide-y divide-border/40">
            {filtered.map((item, index) => (
              <li
                key={item.id}
                role="option"
                aria-selected={index === activeIndex}
              >
                <Link
                  id={`suggestion-${index}`}
                  href={`/products/${item.id}`}
                  onClick={() => {
                    setIsOpen(false);
                    setQuery("");
                  }}
                  className={`flex items-center gap-3 px-4 py-2.5 smooth-transition ${
                    index === activeIndex
                      ? "bg-secondary"
                      : "hover:bg-secondary/60"
                  }`}
                >
                  <div className="relative w-10 h-10 rounded-xl overflow-hidden flex-shrink-0 bg-secondary border border-border/50">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {item.name}
                    </p>
                    <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider truncate">
                      {item.category}
                    </p>
                  </div>
                  <span className="text-sm font-mono font-semibold text-foreground tabular-nums flex-shrink-0">
                    ₹{item.price.toLocaleString("en-IN")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="border-t border-border/60 bg-secondary/30">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onSearch(query);
              }}
              className="flex items-center justify-center gap-1.5 w-full px-4 py-2.5 text-xs font-semibold text-primary hover:bg-secondary/70 smooth-transition"
            >
              View all results for &ldquo;{query}&rdquo;
              <ArrowRight size={13} strokeWidth={2} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
