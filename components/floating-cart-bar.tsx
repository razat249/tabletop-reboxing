"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart-context";
import { ShoppingBag, ChevronRight } from "lucide-react";

const FREE_SHIPPING_THRESHOLD = 1000;
const SHIPPING_CHARGE = 120;

interface FloatingCartBarProps {
  onCartClick: () => void;
  isHidden?: boolean;
}

export default function FloatingCartBar({
  onCartClick,
  isHidden = false,
}: FloatingCartBarProps) {
  const { items, total } = useCart();
  const pathname = usePathname();

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shipping = total >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_CHARGE;
  const grandTotal = total + shipping;
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - total);

  if (items.length === 0 || pathname === "/checkout" || isHidden) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 px-3 pb-3 sm:px-4 sm:pb-4 pointer-events-none animate-in slide-in-from-bottom-4 fade-in duration-300">
      <div className="max-w-xl mx-auto pointer-events-auto">
        {amountToFreeShipping > 0 && (
          <div className="bg-amber-950/90 dark:bg-amber-900/90 text-amber-100 border border-amber-500/30 border-b-0 rounded-t-2xl px-4 py-1.5 text-center backdrop-blur-md">
            <p className="text-[11px]">
              Add{" "}
              <span className="font-mono font-semibold">
                ₹{amountToFreeShipping.toLocaleString("en-IN")}
              </span>{" "}
              more for <span className="font-semibold">free shipping</span>
            </p>
          </div>
        )}

        <div
          className={`bg-foreground/95 backdrop-blur-xl text-background border border-border/20 flex items-center gap-3 px-4 py-3 shadow-elevated ${
            amountToFreeShipping > 0 ? "rounded-b-2xl" : "rounded-2xl"
          }`}
        >
          <button
            onClick={onCartClick}
            className="flex items-center gap-3 flex-1 min-w-0 text-left"
          >
            <div className="relative flex-shrink-0 w-9 h-9 rounded-xl bg-background/10 flex items-center justify-center">
              <ShoppingBag
                size={17}
                strokeWidth={1.75}
                className="text-background"
              />
              <span className="absolute -top-1.5 -right-1.5 bg-primary text-primary-foreground text-[10px] font-mono font-bold w-4 h-4 rounded-full flex items-center justify-center leading-none">
                {itemCount}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-mono font-bold tabular-nums">
                ₹{grandTotal.toLocaleString("en-IN")}
              </p>
              {shipping > 0 ? (
                <p className="text-[10px] text-background/60 leading-tight">
                  incl. ₹{shipping} shipping
                </p>
              ) : (
                <p className="text-[10px] text-emerald-400 leading-tight font-medium">
                  Free shipping unlocked
                </p>
              )}
            </div>
          </button>

          <Link
            href="/checkout"
            className="flex items-center gap-1.5 bg-primary text-primary-foreground px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold hover:bg-primary/90 smooth-transition flex-shrink-0"
          >
            Checkout
            <ChevronRight size={14} strokeWidth={2.5} />
          </Link>
        </div>
      </div>
    </div>
  );
}
