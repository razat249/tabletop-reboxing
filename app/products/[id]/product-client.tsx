"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  ChevronLeft,
  ShoppingCart,
  Check,
  Truck,
  X,
  ZoomIn,
  Sparkles,
  MessageCircle,
  Box,
  Search,
  ChevronsUpDown,
  ShieldCheck,
  Palette,
  BookOpen,
  Minus,
  Plus,
} from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useRequest } from "@/lib/request-context";
import {
  products,
  getProductById,
  colors,
  categories,
  config,
  type Product,
  type ProductVariant,
} from "@/app/assets/data";
import { getImageSrc, categoryFallbacks } from "@/app/assets/images";
import ProductCard from "@/components/product-card";

const ModelViewer = dynamic(() => import("@/components/model-viewer"), {
  ssr: false,
});

type CarouselSlide =
  | { type: "image"; src: string }
  | { type: "model"; src: string };

function isModelFile(src: string): boolean {
  return /\.(glb|gltf)$/i.test(src);
}

function modelLabel(src: string): string {
  const filename = src.split("/").pop() ?? "";
  const base = filename.replace(/\.(glb|gltf)$/i, "");
  const stripped = base
    .replace(
      /^unmatched-(?:battle-of-legends-\d+-|cobble-and-fog-|brains-and-brawn-|for-king-and-country-|hells-kitchen-|jurassic-park-|redemption-row-|slings-and-arrows-|suns-origin-|tales-to-amaze-(?:minion-)?|teen-spirit-|the-witcher-|tmnt-(?:extra-toppings-|minion-)?|buffy-)?/i,
      ""
    )
    .replace(
      /[-_](BLACK|WHITE|GRAY|RED|GREEN|BLUE|YELLOW|ORANGE|PURPLE|BROWN)(?:[-_].*)?$/i,
      ""
    )
    .replace(/[-_]\d+gm[-_]\d+$/i, "");
  return stripped
    .split(/[-_]/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export interface ProductClientProps {
  params: Promise<{ id: string }>;
}

function VariantCombobox({
  variants,
  selectedIndex,
  onSelect,
}: {
  variants: ProductVariant[];
  selectedIndex: number;
  onSelect: (idx: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = query
    ? variants
        .map((v, i) => ({ v, i }))
        .filter(({ v }) =>
          v.subname.toLowerCase().includes(query.toLowerCase())
        )
    : variants.map((v, i) => ({ v, i }));

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 0);
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl border border-border bg-card text-left smooth-transition hover:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/25"
      >
        <span className="text-sm font-semibold text-foreground truncate">
          {variants[selectedIndex]?.subname}
        </span>
        <ChevronsUpDown
          size={16}
          className="flex-shrink-0 text-muted-foreground"
          strokeWidth={2}
        />
      </button>

      {open && (
        <div className="absolute z-50 mt-1.5 w-full bg-popover border border-border rounded-2xl shadow-elevated overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150">
          <div className="flex items-center gap-2 px-3.5 py-2.5 border-b border-border">
            <Search
              size={14}
              className="text-muted-foreground flex-shrink-0"
              strokeWidth={2}
            />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search variants..."
              className="flex-1 text-sm bg-transparent text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
            />
          </div>
          <div className="max-h-60 overflow-y-auto overscroll-contain">
            {filtered.length === 0 ? (
              <div className="px-4 py-6 text-center text-sm text-muted-foreground">
                No variants found
              </div>
            ) : (
              filtered.map(({ v, i }) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => {
                    onSelect(i);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm smooth-transition flex items-center gap-2.5 ${
                    i === selectedIndex
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-foreground hover:bg-secondary"
                  }`}
                >
                  {i === selectedIndex && (
                    <Check
                      size={14}
                      strokeWidth={2.5}
                      className="flex-shrink-0"
                    />
                  )}
                  <span className={i === selectedIndex ? "" : "pl-[22px]"}>
                    {v.subname}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function LightboxModal({
  images,
  currentIndex,
  onClose,
  onNavigate,
}: {
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && currentIndex > 0)
        onNavigate(currentIndex - 1);
      if (e.key === "ArrowRight" && currentIndex < images.length - 1)
        onNavigate(currentIndex + 1);
    },
    [currentIndex, images.length, onClose, onNavigate]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
        onClick={onClose}
      />

      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 text-white/75 hover:text-white p-2.5 rounded-full bg-white/10 hover:bg-white/20 smooth-transition"
        aria-label="Close lightbox"
      >
        <X size={22} strokeWidth={1.75} />
      </button>

      {images.length > 1 && (
        <div className="absolute top-5 left-1/2 -translate-x-1/2 z-10 text-white/80 font-mono text-xs font-semibold px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm tabular-nums">
          {currentIndex + 1} / {images.length}
        </div>
      )}

      {currentIndex > 0 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(currentIndex - 1);
          }}
          className="absolute left-4 z-10 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 smooth-transition"
          aria-label="Previous image"
        >
          <ChevronLeft size={26} strokeWidth={1.75} />
        </button>
      )}

      {currentIndex < images.length - 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(currentIndex + 1);
          }}
          className="absolute right-4 z-10 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 smooth-transition"
          aria-label="Next image"
        >
          <ChevronRight size={26} strokeWidth={1.75} />
        </button>
      )}

      <div
        className="relative w-[90vw] h-[80vh] max-w-5xl animate-in zoom-in-95 fade-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={images[currentIndex]}
          alt={`Product image ${currentIndex + 1}`}
          fill
          className="object-contain select-none"
          priority
        />
      </div>

      {images.length > 1 && (
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2 px-3 py-2 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10"
          onClick={(e) => e.stopPropagation()}
        >
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => onNavigate(idx)}
              className={`relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 smooth-transition ring-2 ${
                idx === currentIndex
                  ? "ring-white opacity-100"
                  : "ring-transparent opacity-50 hover:opacity-85"
              }`}
            >
              <Image
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProductClient({ params }: ProductClientProps) {
  const { addToCart } = useCart();
  const { openRequest } = useRequest();
  const [product, setProduct] = useState<Product | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(colors[0]?.id || "");
  const [isAdded, setIsAdded] = useState(false);
  const [id, setId] = useState<string>("");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());
  const [customization, setCustomization] = useState("");
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);

  useEffect(() => {
    params.then((resolvedParams) => setId(resolvedParams.id));
  }, [params]);

  useEffect(() => {
    if (!id) return;
    const found = getProductById(id) || products.find((p) => p.id === id);
    if (found) {
      setProduct(found);
      setNotFound(false);
    } else {
      setProduct(null);
      setNotFound(true);
    }
  }, [id]);

  const variants = product?.enableVariants;
  const activeVariant = variants?.[selectedVariantIndex];

  const displayName = product
    ? activeVariant
      ? `${product.name} — ${activeVariant.subname}`
      : product.name
    : "";

  const displayDescription = product
    ? activeVariant
      ? `${product.description}\n${activeVariant.description}`
      : product.description
    : "";

  const displayPrice = activeVariant?.price ?? product?.price ?? 0;

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.id !== product.id)
      .sort((a, b) => {
        const aSameGame =
          product.game && a.game && a.game === product.game ? 2 : 0;
        const bSameGame =
          product.game && b.game && b.game === product.game ? 2 : 0;
        const aSameCat = a.category === product.category ? 1 : 0;
        const bSameCat = b.category === product.category ? 1 : 0;
        return bSameGame + bSameCat - (aSameGame + aSameCat);
      })
      .slice(0, 4);
  }, [product]);

  const handleAddToCart = () => {
    if (!product) return;
    const colorName = product.showColorOption
      ? colors.find((c) => c.id === selectedColor)?.name || ""
      : "";
    const variantSuffix = activeVariant ? `__var_${selectedVariantIndex}` : "";
    let cartId = product.showColorOption
      ? `${product.id}${variantSuffix}__${selectedColor}`
      : `${product.id}${variantSuffix}`;
    if (customization.trim()) {
      cartId += `__custom_${customization.trim()}`;
    }
    const cartName = activeVariant
      ? `${product.name} — ${activeVariant.subname}`
      : product.name;
    const cartDisplayName = colorName ? `${cartName} (${colorName})` : cartName;
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: cartId,
        name: cartDisplayName,
        price: displayPrice,
        image: product.image,
        ...(customization.trim() && { customization: customization.trim() }),
      });
    }
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const fallbackSrc = product
    ? categoryFallbacks[product.category] || ""
    : "";

  const rawSrcs = activeVariant?.images?.length
    ? activeVariant.images
    : product?.images && product.images.length > 0
      ? product.images
      : product?.image
        ? [product.image]
        : fallbackSrc
          ? [fallbackSrc]
          : [];

  const allSlides: CarouselSlide[] = rawSrcs.map((src) =>
    isModelFile(src)
      ? { type: "model" as const, src }
      : { type: "image" as const, src: getImageSrc(src) }
  );

  const allImages = allSlides
    .filter((s): s is { type: "image"; src: string } => s.type === "image")
    .map((s) => s.src);

  const handleOpenLightbox = (index: number) => {
    setSelectedImageIndex(index);
    setLightboxOpen(true);
  };

  const handleLightboxNavigate = (index: number) => {
    setSelectedImageIndex(index);
  };

  const resolveImageSrc = (src: string) => {
    if (failedImages.has(src) && product) {
      return categoryFallbacks[product.category] || src;
    }
    return src;
  };

  const handleImageError = (src: string) => {
    setFailedImages((prev) => new Set(prev).add(src));
  };

  if (notFound) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="font-display text-3xl text-foreground mb-3">
            Product Not Found
          </h1>
          <p className="text-sm text-muted-foreground mb-6">
            This item may have been removed or renamed. Explore the full catalog
            or ask us for a custom print.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link
              href="/products"
              className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 smooth-transition"
            >
              Browse Catalog
            </Link>
            <button
              onClick={openRequest}
              className="px-5 py-2.5 rounded-xl bg-secondary text-foreground text-sm font-semibold hover:bg-secondary/80 smooth-transition"
            >
              Custom Request
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent mx-auto mb-3" />
          <p className="text-sm text-muted-foreground font-mono">Loading...</p>
        </div>
      </div>
    );
  }

  const categorySlug = categories.find((c) => c.name === product.category)?.id;
  const freeShippingRemaining = Math.max(
    0,
    config.freeShippingThreshold - displayPrice * quantity
  );

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-border/60 bg-secondary/30">
        <div className="page-container py-3">
          <nav className="flex items-center gap-1.5 text-xs sm:text-sm overflow-x-auto scrollbar-hide">
            <Link
              href="/"
              className="text-muted-foreground hover:text-foreground smooth-transition flex-shrink-0"
            >
              Home
            </Link>
            <ChevronRight
              size={14}
              strokeWidth={1.5}
              className="text-muted-foreground/50 flex-shrink-0"
            />
            <Link
              href="/products"
              className="text-muted-foreground hover:text-foreground smooth-transition flex-shrink-0"
            >
              Catalog
            </Link>
            {categorySlug && (
              <>
                <ChevronRight
                  size={14}
                  strokeWidth={1.5}
                  className="text-muted-foreground/50 flex-shrink-0"
                />
                <Link
                  href={`/products?category=${categorySlug}`}
                  className="text-muted-foreground hover:text-foreground smooth-transition flex-shrink-0"
                >
                  {product.category}
                </Link>
              </>
            )}
            <ChevronRight
              size={14}
              strokeWidth={1.5}
              className="text-muted-foreground/50 flex-shrink-0"
            />
            <span className="text-foreground font-medium truncate">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="page-container max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Sticky Media Gallery */}
            <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-3">
              {allSlides[selectedImageIndex]?.type === "model" ? (
                <div className="relative rounded-2xl overflow-hidden aspect-square border border-border/70 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 shadow-elevated">
                  <ModelViewer
                    src={allSlides[selectedImageIndex].src}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full"
                  />
                  <div className="absolute top-3.5 left-3.5 bg-primary text-primary-foreground text-[11px] font-mono font-bold px-3 py-1 rounded-full flex items-center gap-1.5 pointer-events-none shadow-sm">
                    <Box size={12} strokeWidth={2.5} />
                    3D INTERACTIVE
                  </div>
                  <div className="absolute bottom-3.5 left-0 right-0 flex justify-center pointer-events-none px-4">
                    <span className="bg-black/65 backdrop-blur-md border border-white/10 text-white text-xs font-medium px-3.5 py-1.5 rounded-full">
                      {modelLabel(allSlides[selectedImageIndex].src)} · Drag to
                      rotate
                    </span>
                  </div>
                </div>
              ) : (
                <div
                  className="relative bg-card border border-border/70 rounded-2xl overflow-hidden aspect-square cursor-zoom-in group shadow-card"
                  onClick={() => {
                    const imgIndex = allImages.indexOf(
                      allSlides[selectedImageIndex]?.src
                    );
                    handleOpenLightbox(imgIndex >= 0 ? imgIndex : 0);
                  }}
                >
                  <Image
                    src={resolveImageSrc(allSlides[selectedImageIndex]?.src)}
                    alt={product.name}
                    width={800}
                    height={800}
                    className="w-full h-full object-cover smooth-transition duration-300 group-hover:scale-[1.02]"
                    priority
                    onError={() =>
                      handleImageError(allSlides[selectedImageIndex]?.src)
                    }
                  />
                  <div className="absolute bottom-3.5 right-3.5 bg-background/90 backdrop-blur-md border border-border/70 text-foreground p-2.5 rounded-xl opacity-80 sm:opacity-0 sm:group-hover:opacity-100 smooth-transition shadow-sm">
                    <ZoomIn size={17} strokeWidth={1.75} />
                  </div>

                  {/* Quick Prev/Next on main stage */}
                  {allSlides.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedImageIndex((prev) =>
                            prev > 0 ? prev - 1 : allSlides.length - 1
                          );
                        }}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-background/85 backdrop-blur-md border border-border/70 text-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 smooth-transition hover:bg-background shadow-sm"
                        aria-label="Previous slide"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedImageIndex((prev) =>
                            prev < allSlides.length - 1 ? prev + 1 : 0
                          );
                        }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-background/85 backdrop-blur-md border border-border/70 text-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 smooth-transition hover:bg-background shadow-sm"
                        aria-label="Next slide"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* Thumbnails */}
              {allSlides.length > 1 && (
                <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide">
                  {allSlides.map((slide, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`relative w-18 h-18 sm:w-20 sm:h-20 flex-shrink-0 rounded-xl overflow-hidden smooth-transition border-2 ${
                        idx === selectedImageIndex
                          ? "border-primary opacity-100 shadow-sm"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      {slide.type === "model" ? (
                        <div className="w-full h-full bg-slate-800 flex flex-col items-center justify-center gap-1 px-1.5">
                          <Box
                            size={15}
                            strokeWidth={1.75}
                            className="text-emerald-400 flex-shrink-0"
                          />
                          <span className="text-[9px] leading-tight font-mono font-medium text-white text-center line-clamp-2">
                            {modelLabel(slide.src)}
                          </span>
                        </div>
                      ) : (
                        <Image
                          src={resolveImageSrc(slide.src)}
                          alt={`${product.name} - Image ${idx + 1}`}
                          fill
                          className="object-cover"
                          onError={() => handleImageError(slide.src)}
                        />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Info & Purchase Studio */}
            <div className="lg:col-span-6 flex flex-col">
              {/* Tags */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Link
                  href={
                    categorySlug
                      ? `/products?category=${categorySlug}`
                      : "/products"
                  }
                  className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-[11px] font-mono font-semibold uppercase tracking-wider hover:bg-primary/15 smooth-transition"
                >
                  {product.category}
                </Link>
                {product.game && (
                  <span className="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-[11px] font-medium border border-border/60">
                    For {product.game}
                  </span>
                )}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl text-foreground mb-4 leading-tight">
                {displayName}
              </h1>

              {/* Price + Shipping Status */}
              <div className="flex flex-wrap items-baseline justify-between gap-3 pb-6 mb-6 border-b border-border/70">
                <p className="text-3xl font-mono font-bold text-foreground tabular-nums">
                  ₹{displayPrice.toLocaleString("en-IN")}
                </p>
                {freeShippingRemaining === 0 ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 text-xs font-medium">
                    <Truck size={13} />
                    Qualifies for free shipping
                  </span>
                ) : (
                  <span className="text-xs text-muted-foreground">
                    Add{" "}
                    <span className="font-mono font-semibold text-foreground">
                      ₹{freeShippingRemaining.toLocaleString("en-IN")}
                    </span>{" "}
                    for free shipping
                  </span>
                )}
              </div>

              {/* Variant Selector */}
              {variants && variants.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-[11px] font-mono font-semibold text-foreground uppercase tracking-widest mb-2.5">
                    Select Variant
                  </h3>
                  {variants.length <= 5 ? (
                    <div className="flex flex-wrap gap-2">
                      {variants.map((v, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setSelectedVariantIndex(idx);
                            setSelectedImageIndex(0);
                          }}
                          className={`px-4 py-2.5 rounded-xl text-sm font-medium smooth-transition border ${
                            idx === selectedVariantIndex
                              ? "bg-primary text-primary-foreground border-primary shadow-sm"
                              : "bg-card text-foreground border-border hover:border-primary/40 hover:bg-secondary/60"
                          }`}
                        >
                          {v.subname}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <VariantCombobox
                      variants={variants}
                      selectedIndex={selectedVariantIndex}
                      onSelect={(idx) => {
                        setSelectedVariantIndex(idx);
                        setSelectedImageIndex(0);
                      }}
                    />
                  )}
                </div>
              )}

              {/* Description */}
              <div className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed space-y-2.5">
                {displayDescription
                  .split("\n")
                  .filter(Boolean)
                  .map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
              </div>

              {/* Color Selector */}
              {product.showColorOption && (
                <div className="mb-6 p-4 rounded-2xl bg-card border border-border/70">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-[11px] font-mono font-semibold text-foreground uppercase tracking-widest flex items-center gap-1.5">
                      <Palette size={13} className="text-primary" />
                      Filament Color
                    </h3>
                    <span className="text-xs font-semibold text-foreground">
                      {colors.find((c) => c.id === selectedColor)?.name}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {colors
                      .filter(
                        (color) =>
                          color.id !== "assorted" || product.showAssortedColor
                      )
                      .map((color) => {
                        const isGradient = color.hex.includes("gradient");
                        const active = selectedColor === color.id;
                        return (
                          <button
                            key={color.id}
                            type="button"
                            onClick={() => setSelectedColor(color.id)}
                            className={`relative w-9 h-9 flex-shrink-0 rounded-full smooth-transition ${
                              active
                                ? "ring-2 ring-primary ring-offset-2 ring-offset-card scale-110"
                                : "ring-1 ring-border hover:scale-105"
                            }`}
                            style={
                              isGradient
                                ? { background: color.hex }
                                : { backgroundColor: color.hex }
                            }
                            aria-label={`Select ${color.name}`}
                            title={color.name}
                          >
                            {active && (
                              <Check
                                size={14}
                                strokeWidth={3}
                                className={`absolute inset-0 m-auto ${
                                  color.id === "white" || color.id === "wood"
                                    ? "text-foreground"
                                    : "text-white"
                                }`}
                              />
                            )}
                          </button>
                        );
                      })}
                  </div>
                </div>
              )}

              {/* Customization Input */}
              {product.customizable && (
                <div className="mb-6">
                  <label
                    htmlFor="customization"
                    className="block text-[11px] font-mono font-semibold text-foreground uppercase tracking-widest mb-2"
                  >
                    Custom Notes / Personalization
                  </label>
                  <textarea
                    id="customization"
                    value={customization}
                    onChange={(e) => setCustomization(e.target.value)}
                    placeholder={product.customizable}
                    rows={3}
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary/50 smooth-transition resize-none"
                  />
                </div>
              )}

              {/* Add to Cart / Out of Stock */}
              {product.outOfStock ? (
                <div className="mb-6 space-y-3">
                  <div className="bg-destructive/10 border border-destructive/25 rounded-xl px-4 py-3 flex items-center gap-2">
                    <span className="text-sm font-semibold text-destructive">
                      Currently Out of Stock
                    </span>
                  </div>
                  <button
                    onClick={openRequest}
                    className="w-full py-3.5 rounded-xl text-sm font-semibold smooth-transition flex items-center justify-center gap-2 bg-secondary text-foreground hover:bg-secondary/80 border border-border"
                  >
                    <MessageCircle size={16} strokeWidth={2} />
                    Request Restock on WhatsApp
                  </button>
                </div>
              ) : (
                <div className="flex items-stretch gap-3 mb-6">
                  <div className="flex items-center border border-border bg-card rounded-xl">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3.5 py-3 text-muted-foreground hover:text-foreground hover:bg-secondary smooth-transition rounded-l-xl"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={15} />
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                      }
                      className="w-11 text-center py-3 border-x border-border bg-transparent text-foreground text-sm font-mono font-semibold tabular-nums focus:outline-none"
                      min="1"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3.5 py-3 text-muted-foreground hover:text-foreground hover:bg-secondary smooth-transition rounded-r-xl"
                      aria-label="Increase quantity"
                    >
                      <Plus size={15} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className={`flex-1 py-3.5 px-6 rounded-xl text-sm font-semibold smooth-transition flex items-center justify-center gap-2 shadow-glow ${
                      isAdded
                        ? "bg-emerald-600 text-white"
                        : "bg-primary text-primary-foreground hover:bg-primary/90"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check size={17} strokeWidth={2.5} />
                        Added to Cart
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={17} strokeWidth={2} />
                        Add to Cart — ₹
                        {(displayPrice * quantity).toLocaleString("en-IN")}
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Specifications Bento */}
              <div className="bg-card border border-border/70 rounded-2xl p-5 mb-5 shadow-card">
                <h3 className="text-[11px] font-mono font-semibold text-foreground uppercase tracking-widest mb-3.5">
                  Specifications
                </h3>
                <div className="divide-y divide-border/50">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div
                      key={key}
                      className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-0.5 sm:gap-4 text-sm"
                    >
                      <span className="text-muted-foreground capitalize flex-shrink-0">
                        {key}
                      </span>
                      <span className="font-medium text-foreground sm:text-right break-words">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust & Care Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-secondary/40 border border-border/60">
                  <ShieldCheck
                    size={16}
                    className="text-primary mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <p className="font-semibold text-foreground">
                      Ships in {config.shippingDays} business days
                    </p>
                    <p className="text-muted-foreground mt-0.5">
                      Safely packed for pan-India delivery
                    </p>
                  </div>
                </div>
                <Link
                  href="/guide"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-secondary/40 border border-border/60 hover:border-primary/40 smooth-transition"
                >
                  <BookOpen
                    size={16}
                    className="text-primary mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <p className="font-semibold text-foreground">
                      Insert Care Guide
                    </p>
                    <p className="text-muted-foreground mt-0.5">
                      Tips for storing &amp; cleaning PLA
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="section-padding border-t border-border/60 bg-secondary/20">
          <div className="page-container max-w-6xl">
            <div className="flex items-end justify-between gap-4 mb-7">
              <div>
                <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-widest text-primary mb-1.5">
                  More for your table
                </span>
                <h2 className="font-display text-2xl sm:text-3xl text-foreground">
                  You Might Also Like
                </h2>
              </div>
              <Link
                href="/products"
                className="text-sm font-semibold text-primary hover:text-primary/80 smooth-transition"
              >
                View catalog &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {relatedProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  price={item.price}
                  image={item.image}
                  category={item.category}
                  outOfStock={item.outOfStock}
                  has3d={item.images.some((s) => isModelFile(s))}
                  customizable={Boolean(item.customizable)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Custom Request CTA */}
      <div className="border-t border-border/60">
        <div className="page-container max-w-4xl py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-card border border-border/80 p-6 sm:p-10 text-center shadow-card">
            <div className="w-11 h-11 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Sparkles size={20} className="text-primary" strokeWidth={1.75} />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-3">
              Looking for Something Different?
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-lg mx-auto">
              Need a custom filament color, space for sleeved cards, or an
              insert for a game not listed yet? Message Rajat directly and
              we&apos;ll share a quote and timeline.
            </p>
            <button
              onClick={openRequest}
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-xl text-sm font-semibold smooth-transition shadow-sm"
            >
              <MessageCircle size={16} strokeWidth={2} />
              Send a Custom Request
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <LightboxModal
          images={allImages.map((img) => resolveImageSrc(img))}
          currentIndex={selectedImageIndex}
          onClose={() => setLightboxOpen(false)}
          onNavigate={handleLightboxNavigate}
        />
      )}
    </div>
  );
}
