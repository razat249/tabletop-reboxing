"use client";

import { useCart } from "@/lib/cart-context";
import Link from "next/link";
import Image from "next/image";
import { X, Minus, Plus, ShoppingBag, Truck, ArrowRight } from "lucide-react";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { items, removeFromCart, updateQuantity, total } = useCart();
  const FREE_SHIPPING_THRESHOLD = 1000;
  const SHIPPING_CHARGE = 120;
  const shipping = total >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_CHARGE;
  const grandTotal = total + shipping;
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - total);
  const progress = Math.min(100, (total / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/45 backdrop-blur-sm z-40 smooth-transition"
          onClick={onClose}
        />
      )}

      <div
        className={`fixed right-0 top-0 h-dvh w-full max-w-md bg-background border-l border-border z-50 flex flex-col smooth-transition transform shadow-2xl ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 sm:px-6 border-b border-border/80">
          <div>
            <h2 className="font-display text-xl text-foreground">Your Cart</h2>
            <p className="text-[11px] font-mono text-muted-foreground">
              {items.reduce((s, i) => s + i.quantity, 0)} item(s)
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-xl smooth-transition text-muted-foreground hover:text-foreground"
            aria-label="Close cart"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-4">
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center">
                <ShoppingBag
                  size={28}
                  strokeWidth={1.5}
                  className="text-muted-foreground"
                />
              </div>
              <div>
                <p className="font-display text-lg text-foreground mb-1">
                  Your cart is empty
                </p>
                <p className="text-xs text-muted-foreground">
                  Explore inserts, travel boxes, and tabletop upgrades.
                </p>
              </div>
              <Link
                href="/products"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 smooth-transition"
              >
                Browse Catalog
                <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 bg-card border border-border/70 rounded-2xl p-3 shadow-card"
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-secondary border border-border/50">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col">
                  <h4 className="text-sm font-semibold text-foreground line-clamp-1">
                    {item.name}
                  </h4>
                  {item.customization && (
                    <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2 italic">
                      Note: {item.customization}
                    </p>
                  )}
                  <p className="text-sm font-mono font-semibold text-foreground mt-0.5 tabular-nums">
                    ₹{item.price.toLocaleString("en-IN")}
                  </p>
                  <div className="flex items-center gap-1.5 mt-auto pt-2">
                    <div className="inline-flex items-center rounded-lg border border-border bg-secondary/40">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 hover:bg-secondary rounded-l-lg smooth-transition text-muted-foreground hover:text-foreground"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} strokeWidth={2.25} />
                      </button>
                      <span className="w-7 text-center text-xs font-mono font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 hover:bg-secondary rounded-r-lg smooth-transition text-muted-foreground hover:text-foreground"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} strokeWidth={2.25} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-auto p-1.5 hover:bg-destructive/10 rounded-lg smooth-transition text-muted-foreground hover:text-destructive"
                      aria-label="Remove item"
                    >
                      <X size={14} strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border/80 bg-card/60 px-5 py-4 sm:px-6 sm:py-5 space-y-4">
            {/* Free shipping progress */}
            {amountToFreeShipping > 0 ? (
              <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-3.5 py-2.5 space-y-2">
                <div className="flex items-center gap-2">
                  <Truck
                    size={14}
                    className="text-amber-600 dark:text-amber-400 flex-shrink-0"
                    strokeWidth={2}
                  />
                  <p className="text-xs text-amber-800 dark:text-amber-200 leading-snug">
                    Add{" "}
                    <span className="font-mono font-semibold">
                      ₹{amountToFreeShipping.toLocaleString("en-IN")}
                    </span>{" "}
                    more for <span className="font-semibold">free shipping</span>
                  </p>
                </div>
                <div className="w-full h-1.5 rounded-full bg-amber-500/20 overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full smooth-transition"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-3.5 py-2.5">
                <Truck
                  size={14}
                  className="text-emerald-600 dark:text-emerald-400 flex-shrink-0"
                  strokeWidth={2}
                />
                <p className="text-xs text-emerald-700 dark:text-emerald-300 font-semibold">
                  Free shipping unlocked!
                </p>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs text-muted-foreground">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs text-muted-foreground">
                <span>Shipping</span>
                {shipping === 0 ? (
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    Free
                  </span>
                ) : (
                  <span className="font-mono tabular-nums">
                    ₹{shipping.toLocaleString("en-IN")}
                  </span>
                )}
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-border/70">
                <span className="text-sm font-semibold text-foreground">
                  Total
                </span>
                <span className="text-lg font-mono font-bold text-foreground tabular-nums">
                  ₹{grandTotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <Link
              href="/checkout"
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground py-3.5 rounded-xl text-sm font-semibold hover:bg-primary/90 smooth-transition shadow-glow"
            >
              Proceed to Checkout
              <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
