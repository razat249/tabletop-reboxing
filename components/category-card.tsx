"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Package,
  Sparkles,
  Briefcase,
  Layers,
  Dices,
  Printer,
  Shapes,
} from "lucide-react";
import { useState } from "react";
import { getImageSrc } from "@/app/assets/images";

interface CategoryCardProps {
  id: string;
  name: string;
  description: string;
  image: string;
  defaultImage?: string;
  productCount: number;
  icon: string;
  featured?: boolean;
}

const categoryIcons: Record<string, typeof Package> = {
  "board-game-inserts": Package,
  "board-game-upgrades": Sparkles,
  "travel-boxes": Briefcase,
  "card-and-resource-trays": Layers,
  "dice-tower-and-trays": Dices,
  "pnp-board-games": Printer,
  "other-accessories": Shapes,
};

export default function CategoryCard({
  id,
  name,
  description,
  image,
  defaultImage,
  productCount,
  featured = false,
}: CategoryCardProps) {
  const resolvedImage = getImageSrc(image);
  const resolvedDefault = defaultImage ? getImageSrc(defaultImage) : undefined;
  const [imgSrc, setImgSrc] = useState(resolvedImage);
  const Icon = categoryIcons[id] ?? Package;

  const handleImageError = () => {
    if (resolvedDefault && imgSrc !== resolvedDefault) {
      setImgSrc(resolvedDefault);
    }
  };

  return (
    <Link href={`/products?category=${id}`} className="group block h-full">
      <div className="h-full flex flex-col bg-card rounded-2xl border border-border/70 overflow-hidden shadow-card hover:shadow-card-hover hover:border-primary/35 hover:-translate-y-0.5 smooth-transition">
        <div
          className={`relative overflow-hidden bg-secondary ${
            featured ? "aspect-[16/9]" : "aspect-[16/10]"
          }`}
        >
          <Image
            src={imgSrc}
            alt={name}
            fill
            className="object-cover smooth-transition duration-500 group-hover:scale-[1.04]"
            onError={handleImageError}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-background/90 text-foreground border border-border/60 backdrop-blur-md text-[11px] font-mono font-semibold shadow-sm">
              <Icon size={12} className="text-primary" />
              {productCount > 0 ? `${productCount} items` : "Coming soon"}
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-5 flex-1 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary smooth-transition mb-1">
              {name}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
              {description}
            </p>
          </div>
          <div className="w-8 h-8 rounded-full bg-secondary border border-border/60 text-foreground flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary smooth-transition">
            <ArrowRight size={14} strokeWidth={2.25} />
          </div>
        </div>
      </div>
    </Link>
  );
}
