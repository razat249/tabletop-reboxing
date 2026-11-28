"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Check, Box, Sparkles } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { getImageSrc, categoryFallbacks } from "@/app/assets/images";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  outOfStock?: boolean;
  has3d?: boolean;
  customizable?: boolean;
  variant?: "grid" | "list";
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  category,
  outOfStock = false,
  has3d = false,
  customizable = false,
  variant = "grid",
}: ProductCardProps) {
  const { addToCart } = useCart();
  const fallback = categoryFallbacks[category] || "";
  const [imgSrc, setImgSrc] = useState(image ? getImageSrc(image) : fallback);
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (outOfStock) return;
    addToCart({ id, name, price, image });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleImageError = () => {
    const fb = categoryFallbacks[category];
    if (fb && imgSrc !== fb) {
      setImgSrc(fb);
    }
  };

  if (variant === "list") {
    return (
      <Link href={`/products/${id}`} className="group block">
        <div className="flex items-center gap-4 bg-card rounded-2xl border border-border/70 overflow-hidden shadow-card hover:shadow-card-hover hover:border-primary/30 smooth-transition p-3">
          <div
            className={`relative flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden bg-secondary ${
              outOfStock ? "opacity-60" : ""
            }`}
          >
            <Image
              src={imgSrc}
              alt={name}
              fill
              className="object-cover smooth-transition group-hover:scale-105"
              onError={handleImageError}
            />
            {has3d && !outOfStock && (
              <span className="absolute top-1.5 left-1.5 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-foreground/85 text-background text-[9px] font-mono font-bold">
                <Box size={9} strokeWidth={2.5} />
                3D
              </span>
            )}
            {outOfStock && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/45">
                <span className="text-white text-[10px] font-mono font-semibold uppercase tracking-wider">
                  Sold Out
                </span>
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0 flex flex-col justify-center">
            <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1 truncate">
              {category}
            </p>
            <h3 className="text-sm sm:text-base font-semibold text-foreground line-clamp-1 group-hover:text-primary smooth-transition leading-snug mb-1.5">
              {name}
            </h3>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <p
                  className={`text-base font-mono font-semibold tabular-nums ${
                    outOfStock ? "text-muted-foreground" : "text-foreground"
                  }`}
                >
                  ₹{price.toLocaleString("en-IN")}
                </p>
                {outOfStock && (
                  <span className="text-[11px] text-destructive font-medium">
                    Out of stock
                  </span>
                )}
              </div>

              {!outOfStock && (
                <button
                  onClick={handleAddToCart}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold smooth-transition ${
                    justAdded
                      ? "bg-emerald-600 text-white"
                      : "bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground"
                  }`}
                  aria-label={`Add ${name} to cart`}
                >
                  {justAdded ? (
                    <>
                      <Check size={13} strokeWidth={2.5} />
                      Added
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={13} strokeWidth={2} />
                      Add
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/products/${id}`} className="group block h-full">
      <div className="h-full flex flex-col bg-card rounded-2xl border border-border/70 overflow-hidden shadow-card hover:shadow-card-hover hover:border-primary/30 hover:-translate-y-0.5 smooth-transition">
        <div
          className={`relative overflow-hidden bg-secondary aspect-[4/3] ${
            outOfStock ? "opacity-65" : ""
          }`}
        >
          <Image
            src={imgSrc}
            alt={name}
            fill
            className="object-cover smooth-transition duration-300 group-hover:scale-[1.04]"
            onError={handleImageError}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 smooth-transition" />

          {/* Top badges */}
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
            {outOfStock && (
              <span className="bg-foreground/90 text-background text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-lg backdrop-blur-sm">
                Sold Out
              </span>
            )}
            {has3d && !outOfStock && (
              <span className="inline-flex items-center gap-1 bg-background/90 text-foreground border border-border/60 text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg backdrop-blur-md shadow-sm">
                <Box size={10} strokeWidth={2.5} className="text-primary" />
                3D
              </span>
            )}
            {customizable && !outOfStock && (
              <span className="inline-flex items-center gap-1 bg-background/90 text-foreground border border-border/60 text-[10px] font-mono font-medium px-2 py-0.5 rounded-lg backdrop-blur-md shadow-sm">
                <Sparkles size={10} className="text-accent" />
                Custom
              </span>
            )}
          </div>

          {/* Quick Add button */}
          {!outOfStock && (
            <button
              onClick={handleAddToCart}
              className={`absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold smooth-transition shadow-elevated backdrop-blur-md ${
                justAdded
                  ? "bg-emerald-600 text-white opacity-100 translate-y-0"
                  : "bg-background/95 text-foreground hover:bg-primary hover:text-primary-foreground sm:opacity-0 sm:translate-y-1.5 sm:group-hover:opacity-100 sm:group-hover:translate-y-0"
              }`}
              aria-label={`Add ${name} to cart`}
            >
              {justAdded ? (
                <>
                  <Check size={14} strokeWidth={2.5} />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={14} strokeWidth={2} />
                  <span className="hidden sm:inline">Add</span>
                </>
              )}
            </button>
          )}
        </div>

        <div className="p-4 flex flex-col flex-1">
          <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1.5 truncate">
            {category}
          </p>
          <h3 className="text-sm font-semibold text-foreground mb-3 line-clamp-2 group-hover:text-primary smooth-transition leading-snug">
            {name}
          </h3>
          <div className="mt-auto flex items-center justify-between gap-2 pt-2 border-t border-border/50">
            <p
              className={`text-base font-mono font-semibold tabular-nums ${
                outOfStock ? "text-muted-foreground line-through" : "text-foreground"
              }`}
            >
              ₹{price.toLocaleString("en-IN")}
            </p>
            {outOfStock ? (
              <span className="text-[11px] text-destructive font-medium">
                Unavailable
              </span>
            ) : (
              <span className="text-[11px] font-medium text-muted-foreground group-hover:text-primary smooth-transition">
                View &rarr;
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
