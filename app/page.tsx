"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import SearchBox, { type SearchSuggestion } from "@/components/search-box";
import CategoryCard from "@/components/category-card";
import ProductCard from "@/components/product-card";
import NewsletterSignup from "@/components/newsletter-signup";
import {
  ArrowRight,
  MessageCircle,
  Package,
  Truck,
  Sparkles,
  Gamepad2,
  Box,
  Palette,
  Layers,
  ShieldCheck,
} from "lucide-react";
import {
  products,
  categories,
  colors,
  getFeaturedProducts,
  type Product,
} from "@/app/assets/data";
import { getImageSrc } from "@/app/assets/images";
import { miniApps } from "@/app/mini-apps/_data/mini-apps";
import { useRequest } from "@/lib/request-context";

const allProducts: SearchSuggestion[] = products;
const featuredProducts = getFeaturedProducts();
const newArrivals = products.slice(-8).reverse();

const popularSearches = [
  "Terraforming Mars",
  "Wingspan",
  "Unmatched",
  "Dune: Imperium",
  "Catan",
];

function productHas3d(product: Product): boolean {
  return product.images.some((src) => /\.(glb|gltf)$/i.test(src));
}

export default function Home() {
  const router = useRouter();
  const { openRequest } = useRequest();

  const handleSearch = (query: string) => {
    if (query.trim()) {
      router.push(`/products?search=${encodeURIComponent(query)}`);
    }
  };

  const heroPrimary = featuredProducts[0] ?? products[0];
  const heroSecondary = newArrivals[0] ?? products[1];
  const heroTertiary = newArrivals[1] ?? products[2];
  const filamentColors = colors.filter((c) => c.id !== "assorted");

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_20%_0%,hsl(var(--primary)/0.10),transparent_60%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_90%_20%,hsl(var(--accent)/0.08),transparent_60%)]"
          aria-hidden
        />

        <div className="relative page-container py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Editorial Copy & Search */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-mono font-semibold uppercase tracking-widest border border-primary/20 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Handcrafted in India · Precision PLA
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold text-foreground mb-5 text-balance leading-[1.06]">
                Re-box your tabletop.{" "}
                <span className="text-primary">Less setup,</span>{" "}
                <span className="text-muted-foreground font-medium">
                  more play.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground mb-7 max-w-xl mx-auto lg:mx-0 text-balance leading-relaxed">
                Custom-fit 3D-printed inserts, travel boxes, dice towers, and
                print-and-play editions engineered for your favourite board
                games.
              </p>

              {/* Hero Search */}
              <div className="max-w-xl mx-auto lg:mx-0 mb-4">
                <SearchBox
                  onSearch={handleSearch}
                  suggestions={allProducts}
                  placeholder="Search by game — Terraforming Mars, Wingspan, Unmatched..."
                  variant="hero"
                />
              </div>

              {/* Quick Game Chips */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5 mb-8">
                <span className="text-[11px] font-mono text-muted-foreground mr-1">
                  Popular:
                </span>
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handleSearch(term)}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-card hover:bg-secondary border border-border/70 text-muted-foreground hover:text-foreground smooth-transition"
                  >
                    {term}
                  </button>
                ))}
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow smooth-transition"
                >
                  Explore {products.length}+ Products
                  <ArrowRight size={16} strokeWidth={2} />
                </Link>
                <button
                  onClick={openRequest}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-card hover:bg-secondary text-foreground border border-border/80 shadow-card smooth-transition"
                >
                  <MessageCircle size={16} className="text-primary" />
                  Request Custom Insert
                </button>
              </div>
            </div>

            {/* Right: Bento Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                {heroPrimary && (
                  <Link
                    href={`/products/${heroPrimary.id}`}
                    className="col-span-2 group relative rounded-2xl overflow-hidden border border-border/70 bg-card shadow-elevated aspect-[16/10]"
                  >
                    <Image
                      src={getImageSrc(heroPrimary.image)}
                      alt={heroPrimary.name}
                      fill
                      priority
                      className="object-cover smooth-transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-lg bg-background/90 backdrop-blur-md text-[10px] font-mono font-bold uppercase tracking-wider text-foreground">
                        Featured Insert
                      </span>
                      {productHas3d(heroPrimary) && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-primary text-primary-foreground text-[10px] font-mono font-bold">
                          <Box size={10} /> 3D
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono text-white/75 uppercase tracking-wider truncate">
                          {heroPrimary.category}
                        </p>
                        <p className="text-base sm:text-lg font-display font-bold text-white truncate">
                          {heroPrimary.name}
                        </p>
                      </div>
                      <span className="font-mono text-sm font-bold text-white bg-white/15 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/20 flex-shrink-0">
                        ₹{heroPrimary.price.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </Link>
                )}

                {heroSecondary && (
                  <Link
                    href={`/products/${heroSecondary.id}`}
                    className="group relative rounded-2xl overflow-hidden border border-border/70 bg-card shadow-card aspect-[4/3]"
                  >
                    <Image
                      src={getImageSrc(heroSecondary.image)}
                      alt={heroSecondary.name}
                      fill
                      priority
                      className="object-cover smooth-transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-background/90 backdrop-blur-md text-[10px] font-mono font-semibold text-foreground">
                      New
                    </span>
                    <div className="absolute bottom-2.5 left-3 right-3">
                      <p className="text-xs font-semibold text-white line-clamp-1">
                        {heroSecondary.name}
                      </p>
                      <p className="text-[11px] font-mono text-white/80">
                        ₹{heroSecondary.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </Link>
                )}

                {heroTertiary && (
                  <Link
                    href={`/products/${heroTertiary.id}`}
                    className="group relative rounded-2xl overflow-hidden border border-border/70 bg-card shadow-card aspect-[4/3]"
                  >
                    <Image
                      src={getImageSrc(heroTertiary.image)}
                      alt={heroTertiary.name}
                      fill
                      priority
                      className="object-cover smooth-transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-background/90 backdrop-blur-md text-[10px] font-mono font-semibold text-foreground">
                      New
                    </span>
                    <div className="absolute bottom-2.5 left-3 right-3">
                      <p className="text-xs font-semibold text-white line-clamp-1">
                        {heroTertiary.name}
                      </p>
                      <p className="text-[11px] font-mono text-white/80">
                        ₹{heroTertiary.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Studio Metrics Bar */}
          <div className="mt-10 sm:mt-14 pt-7 border-t border-border/60 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                <Package size={17} />
              </div>
              <div>
                <p className="font-mono text-sm font-bold text-foreground">
                  {products.length}+ Designs
                </p>
                <p className="text-xs text-muted-foreground">
                  Inserts, trays &amp; upgrades
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-accent/15 text-accent flex items-center justify-center flex-shrink-0">
                <Palette size={17} />
              </div>
              <div>
                <p className="font-mono text-sm font-bold text-foreground">
                  {filamentColors.length} PLA Colors
                </p>
                <p className="text-xs text-muted-foreground">
                  Custom color combinations
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                <Truck size={17} />
              </div>
              <div>
                <p className="font-mono text-sm font-bold text-foreground">
                  4–5 Day Dispatch
                </p>
                <p className="text-xs text-muted-foreground">
                  Free shipping ₹1,000+
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                <Box size={17} />
              </div>
              <div>
                <p className="font-mono text-sm font-bold text-foreground">
                  Interactive 3D
                </p>
                <p className="text-xs text-muted-foreground">
                  Inspect models before buying
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      {newArrivals.length > 0 && (
        <section className="section-padding">
          <div className="page-container">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-widest text-primary mb-2">
                  01 / Just Landed
                </span>
                <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-2">
                  New Arrivals
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground max-w-lg">
                  Fresh from the print bed — the latest organizers, trays, and
                  upgrades added to the workshop.
                </p>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 smooth-transition shrink-0"
              >
                View all products
                <ArrowRight size={15} strokeWidth={2} />
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {newArrivals.map((product) => (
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
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories Section */}
      <section className="section-padding border-y border-border/60 bg-secondary/25">
        <div className="page-container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-widest text-primary mb-2">
                02 / Collections
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-2">
                Shop by Category
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground max-w-lg">
                Everything you need to organize your shelf, speed up setup, and
                upgrade table presence.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((category, idx) => (
              <div
                key={category.id}
                className={idx === 0 ? "sm:col-span-2 lg:col-span-1" : ""}
              >
                <CategoryCard
                  id={category.id}
                  name={category.name}
                  description={category.description}
                  image={category.image}
                  defaultImage={category.defaultImage}
                  productCount={category.productCount}
                  icon={category.icon}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop & Custom Orders Bento */}
      <section className="section-padding">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left: Craftsmanship & Color Palette */}
            <div className="lg:col-span-7 rounded-3xl border border-border/80 bg-card p-6 sm:p-8 shadow-card flex flex-col justify-between gap-6">
              <div>
                <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-widest text-primary mb-2">
                  03 / The Workshop
                </span>
                <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-3">
                  Made to order by Rajat, tuned to your box
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
                  Every insert is printed in-house with durable PLA, checked for
                  clean tolerances, and packed safely. Need room for sleeved
                  cards, expansions, or matching player colors? Just ask.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-secondary/50 border border-border/60 p-4">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Layers size={15} className="text-primary" />
                    <span className="text-xs font-semibold text-foreground">
                      Expansion &amp; Sleeve Friendly
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Designed around real game components so lids close flush and
                    trays go straight onto the table.
                  </p>
                </div>
                <div className="rounded-2xl bg-secondary/50 border border-border/60 p-4">
                  <div className="flex items-center gap-2 mb-1.5">
                    <ShieldCheck size={15} className="text-primary" />
                    <span className="text-xs font-semibold text-foreground">
                      Quality Checked PLA
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Inspected piece by piece before shipping, with a dedicated{" "}
                    <Link href="/guide" className="text-primary hover:underline">
                      insert care guide
                    </Link>
                    .
                  </p>
                </div>
              </div>

              {/* Live Color Swatch Preview */}
              <div className="pt-2 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Available Filament Palette
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {filamentColors.map((color) => (
                    <span
                      key={color.id}
                      title={color.name}
                      className="w-5 h-5 rounded-full border border-border/80 shadow-sm"
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Direct Custom Request Card */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-3xl bg-foreground text-background p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-elevated">
              <div
                className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-primary/30 blur-3xl pointer-events-none"
                aria-hidden
              />
              <div className="relative">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/10 text-background/90 text-[10px] font-mono font-semibold uppercase tracking-widest mb-4">
                  <Sparkles size={11} />
                  Bespoke Prints
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-background mb-3">
                  Don&apos;t see your game listed?
                </h3>
                <p className="text-sm text-background/75 leading-relaxed">
                  Send us the game name, custom color request, or bulk order
                  idea. We reply personally on WhatsApp with a quick quote and
                  timeline.
                </p>
              </div>

              <div className="relative space-y-3">
                <button
                  onClick={openRequest}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 smooth-transition shadow-lg"
                >
                  <MessageCircle size={17} strokeWidth={2} />
                  Make a Custom Request
                </button>
                <p className="text-center text-[11px] font-mono text-background/60">
                  Typically responds within a few hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mini Apps Section */}
      <section className="section-padding border-y border-border/60 bg-secondary/20">
        <div className="page-container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-primary mb-2">
                <Gamepad2 size={13} strokeWidth={2} />
                04 / Digital Companions
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-2">
                Tabletop Mini Apps
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground max-w-lg">
                Free browser tools built for game night — score counters and
                digital player mats with zero install.
              </p>
            </div>
            <Link
              href="/mini-apps"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 smooth-transition shrink-0"
            >
              Open all mini apps
              <ArrowRight size={15} strokeWidth={2} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {miniApps
              .filter((app) => app.status === "live")
              .map((app) => (
                <Link
                  key={app.slug}
                  href={`/mini-apps/${app.slug}`}
                  className={`group flex flex-col justify-between rounded-2xl border border-border/70 bg-card p-6 shadow-card hover:shadow-card-hover ${app.borderAccent} hover:-translate-y-0.5 smooth-transition relative overflow-hidden`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${app.gradient} opacity-70 pointer-events-none`}
                    aria-hidden
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="w-11 h-11 rounded-xl bg-background/80 border border-border/60 flex items-center justify-center text-2xl shadow-sm">
                        {app.icon}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 text-[10px] font-mono font-semibold uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Live Tool
                      </span>
                    </div>
                    <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-primary mb-1">
                      {app.game}
                    </p>
                    <h3 className="font-display text-xl text-foreground mb-2">
                      {app.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                      {app.description}
                    </p>
                  </div>

                  <span className="relative inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:gap-2.5 smooth-transition">
                    Launch app
                    <ArrowRight size={14} strokeWidth={2.25} />
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      {featuredProducts.length > 0 && (
        <section className="section-padding">
          <div className="page-container">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-widest text-primary mb-2">
                  05 / Community Favorites
                </span>
                <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-2">
                  Featured Products
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground max-w-lg">
                  Bestselling inserts and accessories trusted by tabletop groups
                  across India.
                </p>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 smooth-transition shrink-0"
              >
                Browse full catalog
                <ArrowRight size={15} strokeWidth={2} />
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {featuredProducts.map((product) => (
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
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter Section */}
      <section className="section-padding-sm pb-16">
        <div className="page-container">
          <NewsletterSignup />
        </div>
      </section>
    </div>
  );
}
