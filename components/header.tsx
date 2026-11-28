"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Menu, X, Sparkles, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { useRouter, usePathname } from "next/navigation";
import { useCart } from "@/lib/cart-context";
import SearchBox, { type SearchSuggestion } from "@/components/search-box";
import { products as productsData } from "@/app/assets/data";
import { logo } from "@/app/assets/images";

const products: SearchSuggestion[] = productsData;

interface HeaderProps {
  onCartClick: () => void;
  onRequestClick: () => void;
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Catalog" },
  { href: "/mini-apps", label: "Mini Apps" },
  { href: "/guide", label: "Care Guide" },
  { href: "/about", label: "About" },
];

export default function Header({ onCartClick, onRequestClick }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const { items } = useCart();
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const router = useRouter();
  const pathname = usePathname();
  const isDark = resolvedTheme === "dark";

  useEffect(() => setMounted(true), []);

  const handleSearch = (query: string) => {
    if (query.trim()) {
      router.push(`/products?search=${encodeURIComponent(query)}`);
    }
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-2xl backdrop-saturate-150 border-b border-border/70">
      <div className="page-container">
        <div className="flex items-center justify-between h-16 gap-3 lg:gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="relative w-9 h-9 rounded-xl bg-secondary/80 border border-border/60 flex items-center justify-center p-1 group-hover:border-primary/40 smooth-transition">
              <Image
                src={logo}
                alt="Tabletop Re-Boxing"
                width={28}
                height={28}
                className="group-hover:scale-105 smooth-transition"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-sm sm:text-[15px] tracking-tight text-foreground">
                Tabletop
              </span>
              <span className="text-[10px] font-mono font-semibold tracking-[0.14em] uppercase text-primary">
                Re-Boxing
              </span>
            </div>
          </Link>

          {/* Center Search Bar - Desktop */}
          <div className="hidden md:block flex-1 max-w-sm lg:max-w-md">
            <SearchBox
              onSearch={handleSearch}
              suggestions={products}
              placeholder="Search games or inserts..."
              compact
              enableShortcut
            />
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0.5 mr-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-1.5 text-[13px] rounded-lg smooth-transition font-medium ${
                      active
                        ? "bg-secondary text-foreground font-semibold"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <button
              onClick={onRequestClick}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl smooth-transition bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
            >
              <Sparkles size={13} strokeWidth={2} />
              Custom Order
            </button>

            {mounted && (
              <button
                onClick={() => setTheme(isDark ? "light" : "dark")}
                className="p-2 hover:bg-secondary rounded-xl smooth-transition text-muted-foreground hover:text-foreground border border-transparent hover:border-border/60"
                aria-label="Toggle dark mode"
              >
                {isDark ? (
                  <Sun size={18} strokeWidth={1.75} />
                ) : (
                  <Moon size={18} strokeWidth={1.75} />
                )}
              </button>
            )}

            <button
              onClick={onCartClick}
              className="relative inline-flex items-center gap-1.5 p-2 sm:px-3 sm:py-2 hover:bg-secondary rounded-xl smooth-transition text-foreground border border-border/60 bg-card/60"
              aria-label="Shopping cart"
            >
              <ShoppingBag size={18} strokeWidth={1.75} />
              <span className="hidden sm:inline text-xs font-semibold">
                Cart
              </span>
              {cartCount > 0 && (
                <span className="bg-primary text-primary-foreground text-[10px] font-mono font-bold min-w-[1.125rem] h-[1.125rem] px-1 rounded-full flex items-center justify-center leading-none">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-secondary rounded-xl smooth-transition text-muted-foreground hover:text-foreground border border-transparent hover:border-border/60"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X size={20} strokeWidth={1.75} />
              ) : (
                <Menu size={20} strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Menu */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden pb-4 border-t border-border/60 pt-3 space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="md:hidden pb-2">
              <SearchBox
                onSearch={(query) => {
                  handleSearch(query);
                  setIsMobileMenuOpen(false);
                }}
                suggestions={products}
                placeholder="Search games or inserts..."
                compact
              />
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3.5 py-2.5 text-sm rounded-xl smooth-transition font-medium ${
                      active
                        ? "bg-secondary text-foreground font-semibold"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <button
              onClick={() => {
                onRequestClick();
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 w-full px-3.5 py-2.5 text-sm font-semibold rounded-xl smooth-transition bg-primary text-primary-foreground hover:bg-primary/90 mt-2"
            >
              <Sparkles size={14} strokeWidth={2} />
              Make a Custom Request
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
