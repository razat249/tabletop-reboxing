"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect, useMemo } from "react";
import SearchBox from "@/components/search-box";
import ProductCard from "@/components/product-card";
import Link from "next/link";
import {
  ChevronRight,
  ArrowUpDown,
  Check,
  LayoutGrid,
  List,
  Box,
  SlidersHorizontal,
  X,
  MessageCircle,
} from "lucide-react";
import { products as allProducts, categories, config, type Product } from "@/app/assets/data";
import { useRequest } from "@/lib/request-context";

function productHas3d(product: Product): boolean {
  return product.images.some((src) => /\.(glb|gltf)$/i.test(src));
}

export default function ProductsClient() {
  const searchParams = useSearchParams();
  const { openRequest } = useRequest();

  const categoryParam = searchParams.get("category") || "";
  const searchParam = searchParams.get("search") || "";

  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam);
  const [searchQuery, setSearchQuery] = useState<string>(searchParam);
  const [sortBy, setSortBy] = useState<string>(config.defaultSort);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyWith3d, setOnlyWith3d] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  useEffect(() => {
    setSearchQuery(searchParam);
  }, [searchParam]);

  const sortOptions = [
    { id: "newest", label: "Newest First", shortLabel: "Newest" },
    { id: "featured", label: "Featured First", shortLabel: "Featured" },
    { id: "price-asc", label: "Price: Low to High", shortLabel: "Price ↑" },
    { id: "price-desc", label: "Price: High to Low", shortLabel: "Price ↓" },
    { id: "name-asc", label: "Name: A to Z", shortLabel: "A → Z" },
    { id: "name-desc", label: "Name: Z to A", shortLabel: "Z → A" },
  ];

  const filteredProducts = useMemo(() => {
    let filtered = allProducts;

    if (selectedCategory) {
      filtered = filtered.filter(
        (p) =>
          p.category.toLowerCase().replace(/\s+/g, "-") ===
          selectedCategory.toLowerCase()
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.game && p.game.toLowerCase().includes(q))
      );
    }

    if (onlyInStock) {
      filtered = filtered.filter((p) => !p.outOfStock);
    }

    if (onlyWith3d) {
      filtered = filtered.filter((p) => productHas3d(p));
    }

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return allProducts.indexOf(b) - allProducts.indexOf(a);
        case "featured":
          if (a.featured === b.featured) return 0;
          return a.featured ? -1 : 1;
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        default:
          return 0;
      }
    });
  }, [selectedCategory, searchQuery, sortBy, onlyInStock, onlyWith3d]);

  const syncUrl = (cat: string, q: string) => {
    const params = new URLSearchParams();
    if (cat) params.set("category", cat);
    if (q.trim()) params.set("search", q.trim());
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `/products?${qs}` : "/products");
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    syncUrl(selectedCategory, query);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    syncUrl(category, searchQuery);
  };

  const clearAllFilters = () => {
    setSelectedCategory("");
    setSearchQuery("");
    setOnlyInStock(false);
    setOnlyWith3d(false);
    window.history.replaceState(null, "", "/products");
  };

  const activeCategoryObj = categories.find((c) => c.id === selectedCategory);
  const hasActiveFilters =
    Boolean(selectedCategory) || Boolean(searchQuery.trim()) || onlyInStock || onlyWith3d;

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-border/60 bg-secondary/30">
        <div className="page-container py-3">
          <nav className="flex items-center gap-1.5 text-xs sm:text-sm">
            <Link
              href="/"
              className="text-muted-foreground hover:text-foreground smooth-transition"
            >
              Home
            </Link>
            <ChevronRight
              size={14}
              strokeWidth={1.5}
              className="text-muted-foreground/50"
            />
            <span className="text-foreground font-medium">
              {activeCategoryObj ? activeCategoryObj.name : "Catalog"}
            </span>
          </nav>
        </div>
      </div>

      <div className="py-6 sm:py-10 px-4 sm:px-6 lg:px-8">
        <div className="page-container">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6 sm:mb-8 pb-6 border-b border-border/60">
            <div>
              <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-widest text-primary mb-1.5">
                Workshop Catalog
              </span>
              <h1 className="font-display text-3xl sm:text-4xl text-foreground mb-1.5">
                {activeCategoryObj ? activeCategoryObj.name : "All Products"}
              </h1>
              <p className="text-muted-foreground text-sm max-w-xl">
                {activeCategoryObj
                  ? activeCategoryObj.description
                  : "Precision 3D-printed inserts, travel cases, dice towers, and print-and-play games."}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground bg-card border border-border/70 px-3 py-2 rounded-xl self-start sm:self-auto">
              <span>Showing</span>
              <span className="font-bold text-foreground">
                {filteredProducts.length}
              </span>
              <span>of {allProducts.length} items</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block lg:col-span-1 space-y-5">
              <div className="bg-card border border-border/70 rounded-2xl p-5 sticky top-24 shadow-card space-y-6">
                <div>
                  <h3 className="text-[11px] font-mono font-semibold text-foreground uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <SlidersHorizontal size={12} className="text-primary" />
                    Categories
                  </h3>
                  <div className="space-y-1">
                    <button
                      onClick={() => handleCategoryChange("")}
                      className={`flex items-center justify-between w-full text-left px-3 py-2 rounded-xl text-sm smooth-transition ${
                        !selectedCategory
                          ? "bg-primary text-primary-foreground font-semibold"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
                      }`}
                    >
                      <span>All Products</span>
                      <span
                        className={`text-[11px] font-mono ${
                          !selectedCategory
                            ? "text-primary-foreground/80"
                            : "text-muted-foreground"
                        }`}
                      >
                        {allProducts.length}
                      </span>
                    </button>

                    {categories.map((category) => {
                      const active = selectedCategory === category.id;
                      return (
                        <button
                          key={category.id}
                          onClick={() => handleCategoryChange(category.id)}
                          className={`flex items-center justify-between w-full text-left px-3 py-2 rounded-xl text-sm smooth-transition ${
                            active
                              ? "bg-primary text-primary-foreground font-semibold"
                              : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
                          }`}
                        >
                          <span className="truncate pr-2">{category.name}</span>
                          <span
                            className={`text-[11px] font-mono flex-shrink-0 ${
                              active
                                ? "text-primary-foreground/80"
                                : "text-muted-foreground"
                            }`}
                          >
                            {category.productCount}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-5 border-t border-border/60 space-y-2.5">
                  <h3 className="text-[11px] font-mono font-semibold text-foreground uppercase tracking-widest mb-2">
                    Quick Filters
                  </h3>
                  <label className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-secondary/40 hover:bg-secondary/70 cursor-pointer smooth-transition">
                    <span className="text-xs font-medium text-foreground">
                      In stock only
                    </span>
                    <input
                      type="checkbox"
                      checked={onlyInStock}
                      onChange={(e) => setOnlyInStock(e.target.checked)}
                      className="accent-primary w-4 h-4 rounded"
                    />
                  </label>

                  <label className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-secondary/40 hover:bg-secondary/70 cursor-pointer smooth-transition">
                    <span className="text-xs font-medium text-foreground inline-flex items-center gap-1.5">
                      <Box size={13} className="text-primary" />
                      Interactive 3D view
                    </span>
                    <input
                      type="checkbox"
                      checked={onlyWith3d}
                      onChange={(e) => setOnlyWith3d(e.target.checked)}
                      className="accent-primary w-4 h-4 rounded"
                    />
                  </label>
                </div>

                {/* Custom Request Promo */}
                <div className="pt-5 border-t border-border/60">
                  <div className="rounded-xl bg-secondary/60 border border-border/60 p-4">
                    <p className="text-xs font-semibold text-foreground mb-1">
                      Missing a game?
                    </p>
                    <p className="text-[11px] text-muted-foreground leading-relaxed mb-3">
                      Request a custom insert or color run directly via WhatsApp.
                    </p>
                    <button
                      onClick={openRequest}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground smooth-transition"
                    >
                      <MessageCircle size={13} />
                      Make a Request
                    </button>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Search & Controls Bar */}
              <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <div className="flex-1">
                  <SearchBox
                    value={searchQuery}
                    onSearch={handleSearch}
                    onChange={handleSearch}
                    placeholder="Filter by game, insert, or keyword..."
                  />
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  {/* View Toggle */}
                  <div className="flex border border-border/70 rounded-xl overflow-hidden bg-card shadow-card">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2.5 smooth-transition ${
                        viewMode === "grid"
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                      aria-label="Grid view"
                    >
                      <LayoutGrid size={15} strokeWidth={2} />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2.5 smooth-transition ${
                        viewMode === "list"
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                      aria-label="List view"
                    >
                      <List size={15} strokeWidth={2} />
                    </button>
                  </div>

                  {/* Sort Dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setIsSortOpen(!isSortOpen)}
                      onBlur={() => setTimeout(() => setIsSortOpen(false), 150)}
                      className="flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm text-foreground bg-card border border-border/70 rounded-xl hover:bg-secondary smooth-transition shadow-card"
                    >
                      <ArrowUpDown
                        size={14}
                        strokeWidth={1.75}
                        className="text-primary flex-shrink-0"
                      />
                      <span className="font-medium sm:hidden">
                        {sortOptions.find((o) => o.id === sortBy)?.shortLabel}
                      </span>
                      <span className="font-medium hidden sm:inline">
                        {sortOptions.find((o) => o.id === sortBy)?.label}
                      </span>
                    </button>

                    {isSortOpen && (
                      <div className="absolute right-0 top-full mt-1.5 w-52 bg-popover border border-border rounded-2xl shadow-elevated z-20 py-1.5 animate-in fade-in slide-in-from-top-1 duration-150">
                        {sortOptions.map((option) => (
                          <button
                            key={option.id}
                            onClick={() => {
                              setSortBy(option.id);
                              setIsSortOpen(false);
                            }}
                            className={`flex items-center justify-between w-full px-3.5 py-2 text-sm smooth-transition ${
                              sortBy === option.id
                                ? "text-primary font-semibold bg-primary/10"
                                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                            }`}
                          >
                            {option.label}
                            {sortBy === option.id && (
                              <Check
                                size={14}
                                strokeWidth={2.5}
                                className="text-primary"
                              />
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Mobile Category & Filter Chips */}
              <div className="lg:hidden flex flex-wrap items-center gap-1.5 mb-4">
                <button
                  onClick={() => handleCategoryChange("")}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold smooth-transition ${
                    !selectedCategory
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-muted-foreground border border-border/70"
                  }`}
                >
                  All ({allProducts.length})
                </button>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryChange(category.id)}
                    className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold smooth-transition ${
                      selectedCategory === category.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-card text-muted-foreground border border-border/70"
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
                <button
                  onClick={() => setOnlyInStock(!onlyInStock)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold smooth-transition border ${
                    onlyInStock
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                      : "bg-card text-muted-foreground border-border/70"
                  }`}
                >
                  In Stock
                </button>
                <button
                  onClick={() => setOnlyWith3d(!onlyWith3d)}
                  className={`flex-shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold smooth-transition border ${
                    onlyWith3d
                      ? "bg-primary/15 text-primary border-primary/30"
                      : "bg-card text-muted-foreground border-border/70"
                  }`}
                >
                  <Box size={11} /> 3D
                </button>
              </div>

              {/* Active Filters Summary */}
              {hasActiveFilters && (
                <div className="flex flex-wrap items-center gap-2 mb-5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                    Active:
                  </span>
                  {activeCategoryObj && (
                    <button
                      onClick={() => handleCategoryChange("")}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-primary/10 text-primary hover:bg-primary/15"
                    >
                      {activeCategoryObj.name}
                      <X size={12} />
                    </button>
                  )}
                  {searchQuery.trim() && (
                    <button
                      onClick={() => handleSearch("")}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-secondary text-foreground hover:bg-secondary/80"
                    >
                      &ldquo;{searchQuery}&rdquo;
                      <X size={12} />
                    </button>
                  )}
                  {onlyInStock && (
                    <button
                      onClick={() => setOnlyInStock(false)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-secondary text-foreground"
                    >
                      In stock only
                      <X size={12} />
                    </button>
                  )}
                  {onlyWith3d && (
                    <button
                      onClick={() => setOnlyWith3d(false)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-secondary text-foreground"
                    >
                      Has 3D model
                      <X size={12} />
                    </button>
                  )}
                  <button
                    onClick={clearAllFilters}
                    className="text-xs font-semibold text-muted-foreground hover:text-foreground ml-1"
                  >
                    Reset all
                  </button>
                </div>
              )}

              {/* Results */}
              {filteredProducts.length > 0 ? (
                <div
                  className={
                    viewMode === "list"
                      ? "flex flex-col gap-3"
                      : "grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5"
                  }
                >
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      id={product.id}
                      name={product.name}
                      price={product.price}
                      image={product.image}
                      category={product.category}
                      outOfStock={product.outOfStock}
                      has3d={productHas3d(product)}
                      customizable={Boolean(product.customizable)}
                      variant={viewMode === "list" ? "list" : "grid"}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl border border-border/70 bg-card text-center py-16 px-6 shadow-card">
                  <p className="font-display text-xl text-foreground mb-2">
                    No matching items found
                  </p>
                  <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">
                    Try clearing your filters or send us a custom print request
                    for the board game you&apos;re looking for.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={clearAllFilters}
                      className="px-4 py-2 rounded-xl text-sm font-semibold bg-secondary text-foreground hover:bg-secondary/80 smooth-transition"
                    >
                      Clear all filters
                    </button>
                    <button
                      onClick={openRequest}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 smooth-transition"
                    >
                      <MessageCircle size={15} />
                      Request Custom Order
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
