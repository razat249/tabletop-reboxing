"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import {
  Check,
  ChevronRight,
  Lock,
  MessageCircle,
  Mail,
  Clock,
  ShieldCheck,
  Phone,
  ShoppingBag,
  Copy,
  Info,
  AlertTriangle,
  Wrench,
  AlertOctagon,
} from "lucide-react";
import { phonepeQr } from "@/app/assets/images";
import { config } from "@/app/assets/data";

const FREE_SHIPPING_THRESHOLD = 1000;
const SHIPPING_CHARGE = 120;

const EMAILJS_SERVICE_ID = "service_k00i427";
const EMAILJS_TEMPLATE_ID = "template_order";
const EMAILJS_PUBLIC_KEY = "A5xzuca3qOi9L7JUT";
const UPI_ID = "tabletop-reboxing@ybl";

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function generateOrderId(): string {
  const now = new Date();
  const datePart = now.toISOString().slice(2, 10).replace(/-/g, "");
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `TRB-${datePart}-${randomPart}`;
}

/* ─── Payment QR Modal ─── */

function PaymentModal({
  total,
  onConfirmPayment,
  onCancel,
  isProcessing,
}: {
  total: number;
  onConfirmPayment: () => void;
  onCancel: () => void;
  isProcessing: boolean;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center sm:justify-center sm:p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200" />

      <div className="relative bg-background w-full h-dvh sm:h-auto sm:max-h-[90dvh] sm:max-w-md sm:border sm:border-border sm:rounded-2xl sm:shadow-2xl flex flex-col animate-in slide-in-from-bottom-4 sm:zoom-in-95 fade-in duration-200">
        <div className="flex-1 overflow-y-auto px-5 pt-5 pb-4 sm:px-7 sm:pt-6 sm:pb-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display text-xl text-foreground">
                Complete Payment
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Pay via any UPI app
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider font-medium">
                Total
              </p>
              <p className="text-xl font-mono font-bold text-foreground tabular-nums">
                {formatINR(total)}
              </p>
            </div>
          </div>

          <div className="bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-3.5 py-2.5 mb-3 space-y-1.5">
            <div className="flex items-center gap-1.5">
              <Lock
                size={12}
                className="text-emerald-600 dark:text-emerald-400 flex-shrink-0"
                strokeWidth={2.5}
              />
              <p className="text-[11px] text-emerald-800 dark:text-emerald-200 font-semibold">
                Your payment is safe with us
              </p>
            </div>
            <p className="text-[11px] text-emerald-800/80 dark:text-emerald-200/80 leading-relaxed">
              We personally confirm every order via WhatsApp and email within a
              few hours. Handcrafted and shipped within 4–5 business days with
              tracking.
            </p>
            <p className="text-[11px] text-emerald-800/80 dark:text-emerald-200/80 leading-relaxed">
              Questions? Message{" "}
              <a
                href="https://wa.me/917014186406"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-700 dark:text-emerald-300 underline underline-offset-2"
              >
                +91 70141 86406
              </a>
            </p>
          </div>

          {config.banner?.message &&
            (() => {
              const bannerIcons = {
                info: Info,
                warning: AlertTriangle,
                maintenance: Wrench,
                critical: AlertOctagon,
              } as const;
              const bannerColors = {
                info: "bg-blue-500/10 border-blue-500/25 text-blue-700 dark:text-blue-300",
                warning:
                  "bg-amber-500/10 border-amber-500/25 text-amber-800 dark:text-amber-300",
                maintenance:
                  "bg-purple-500/10 border-purple-500/25 text-purple-800 dark:text-purple-300",
                critical:
                  "bg-red-500/10 border-red-500/25 text-red-800 dark:text-red-300",
              } as const;
              const type = config.banner.type ?? "info";
              const BannerIcon = bannerIcons[type] ?? Info;
              const bannerClass = bannerColors[type] ?? bannerColors.info;
              return (
                <div
                  className={`${bannerClass} border rounded-xl px-3.5 py-2.5 mb-3 flex items-start gap-2`}
                >
                  <BannerIcon
                    size={14}
                    className="flex-shrink-0 mt-0.5"
                    strokeWidth={2.5}
                  />
                  <p className="text-[11px] leading-relaxed font-medium">
                    {config.banner.message}
                  </p>
                </div>
              );
            })()}

          <div className="flex gap-2 mb-3">
            <a
              href={`upi://pay?pa=${UPI_ID}&am=${total}&cu=INR`}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold smooth-transition bg-primary/10 text-primary border border-primary/25 hover:bg-primary/15"
            >
              Pay via UPI App
            </a>
            <button
              type="button"
              onClick={handleCopyUpi}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-mono font-semibold bg-secondary text-foreground border border-border hover:bg-secondary/80 smooth-transition"
              title="Copy UPI ID"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-emerald-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={13} />
                  UPI ID
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <div className="flex-1 border-t border-border/60" />
            <span className="text-[11px] font-mono text-muted-foreground">
              or scan QR
            </span>
            <div className="flex-1 border-t border-border/60" />
          </div>

          <div className="flex justify-center mb-4">
            <div className="bg-white rounded-2xl p-2.5 border border-border shadow-card">
              <Image
                src={phonepeQr}
                alt="Scan to pay via UPI"
                width={196}
                height={196}
                className="rounded-xl"
                priority
              />
            </div>
          </div>

          <div className="bg-secondary/50 border border-border/60 rounded-xl px-3.5 py-3 space-y-2">
            <div className="flex gap-2 items-start">
              <ShieldCheck
                size={13}
                className="text-primary mt-0.5 flex-shrink-0"
                strokeWidth={2}
              />
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Order ships after payment confirmation (within a few hours).
              </p>
            </div>
            <div className="flex gap-2 items-start">
              <Clock
                size={13}
                className="text-primary mt-0.5 flex-shrink-0"
                strokeWidth={2}
              />
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Confirmation via email &amp; WhatsApp within{" "}
                <span className="font-semibold text-foreground">1–3 hours</span>.
              </p>
            </div>
            <div className="flex gap-2 items-start">
              <MessageCircle
                size={13}
                className="text-primary mt-0.5 flex-shrink-0"
                strokeWidth={2}
              />
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Questions? WhatsApp{" "}
                <a
                  href="https://wa.me/917014186406"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary hover:underline"
                >
                  +91 70141 86406
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="flex-shrink-0 border-t border-border bg-background px-5 py-3.5 sm:px-6 space-y-2 sm:rounded-b-2xl">
          <button
            onClick={onConfirmPayment}
            disabled={isProcessing}
            className="w-full bg-primary text-primary-foreground py-3 rounded-xl text-sm font-semibold hover:bg-primary/90 smooth-transition disabled:opacity-60 flex items-center justify-center gap-2 shadow-glow"
          >
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent" />
                Confirming your order...
              </>
            ) : (
              <>
                <Check size={16} strokeWidth={2.5} />
                I&apos;ve Completed the Payment
              </>
            )}
          </button>

          {!isProcessing && (
            <button
              onClick={onCancel}
              className="w-full py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary smooth-transition"
            >
              Cancel Order
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Order Confirmed View ─── */

function OrderConfirmed({
  email,
  customerName,
  orderId,
}: {
  email: string;
  customerName: string;
  orderId: string;
}) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <Check
              size={28}
              className="text-emerald-600 dark:text-emerald-400"
              strokeWidth={2.25}
            />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl text-foreground mb-2">
            Thank You, {customerName}!
          </h1>
          <p className="text-sm text-muted-foreground">
            Your order{" "}
            <span className="font-mono font-semibold text-foreground">
              {orderId}
            </span>{" "}
            has been placed successfully.
          </p>
        </div>

        <div className="bg-card border border-border/70 rounded-2xl p-5 sm:p-6 shadow-card mb-5">
          <h2 className="text-[11px] font-mono font-semibold text-foreground uppercase tracking-widest mb-4">
            What Happens Next
          </h2>
          <div className="space-y-4">
            {[
              {
                step: "1",
                title: "Payment Verification",
                desc: "We'll verify your UPI payment. This usually takes just a few hours.",
              },
              {
                step: "2",
                title: "Order Confirmation & Printing",
                desc: "Once confirmed, we prepare and quality-check your items in-house.",
              },
              {
                step: "3",
                title: "Shipping & Delivery",
                desc: "Packed carefully and shipped within 4–5 business days with tracking.",
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-3 items-start">
                <div className="w-7 h-7 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-mono font-bold text-primary">
                    {item.step}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-0.5">
                    {item.title}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-secondary/50 border border-border/60 rounded-2xl p-5 mb-6 space-y-3">
          <div className="flex gap-3 items-start">
            <Mail
              size={16}
              className="text-primary mt-0.5 flex-shrink-0"
              strokeWidth={1.75}
            />
            <p className="text-xs text-muted-foreground leading-relaxed">
              A confirmation email will be sent to{" "}
              <span className="font-semibold text-foreground">{email}</span>{" "}
              within 1–3 hours of payment verification.
            </p>
          </div>
          <div className="flex gap-3 items-start">
            <MessageCircle
              size={16}
              className="text-primary mt-0.5 flex-shrink-0"
              strokeWidth={1.75}
            />
            <p className="text-xs text-muted-foreground leading-relaxed">
              You&apos;ll also receive a WhatsApp confirmation with tracking
              details.
            </p>
          </div>
          <div className="flex gap-3 items-start">
            <Phone
              size={16}
              className="text-primary mt-0.5 flex-shrink-0"
              strokeWidth={1.75}
            />
            <p className="text-xs text-muted-foreground leading-relaxed">
              Need help? Message{" "}
              <a
                href="https://wa.me/917014186406"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:underline"
              >
                +91 70141 86406
              </a>
              .
            </p>
          </div>
        </div>

        <div className="text-center space-y-3">
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-primary text-primary-foreground px-8 py-3 rounded-xl text-sm font-semibold hover:bg-primary/90 smooth-transition shadow-glow"
          >
            <ShoppingBag size={16} strokeWidth={2} />
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ─── Checkout Page ─── */

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const shipping = total >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_CHARGE;
  const grandTotal = total + shipping;
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - total);

  const [isLoading, setIsLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setShowPaymentModal(true);
  };

  const handleCancelPayment = () => {
    setShowPaymentModal(false);
  };

  const handleConfirmPayment = async () => {
    setIsLoading(true);
    setError("");

    try {
      const orderId = generateOrderId();
      const orderDate = new Date().toLocaleString("en-IN", {
        dateStyle: "full",
        timeStyle: "short",
        timeZone: "Asia/Kolkata",
      });

      const itemsText = items
        .map(
          (item) =>
            `${item.name} x${item.quantity} — ${formatINR(
              item.price
            )} each = ${formatINR(item.price * item.quantity)}${
              item.customization ? `\n  → Note: ${item.customization}` : ""
            }`
        )
        .join("\n");

      const itemsHtml = items
        .map(
          (item) => `
          <tr>
            <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-size:14px;color:#1f2937;">${
              item.name
            }${
              item.customization
                ? `<br/><span style="font-size:12px;color:#6b7280;font-style:italic;">Note: ${item.customization}</span>`
                : ""
            }</td>
            <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;text-align:center;font-size:14px;color:#6b7280;">${
              item.quantity
            }</td>
            <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;text-align:right;font-size:14px;color:#6b7280;">${formatINR(
              item.price
            )}</td>
            <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;text-align:right;font-size:14px;color:#1f2937;font-weight:600;">${formatINR(
              item.price * item.quantity
            )}</td>
          </tr>`
        )
        .join("");

      const templateParams = {
        order_id: orderId,
        order_date: orderDate,
        customer_name: `${formData.firstName} ${formData.lastName}`,
        customer_email: formData.email,
        customer_phone: formData.phone,
        shipping_address: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}`,
        items_text: itemsText,
        items_html: itemsHtml,
        order_total: formatINR(grandTotal),
        to_email: "razat249@gmail.com",
      };

      try {
        const response = await fetch(
          "https://api.emailjs.com/api/v1.0/email/send",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              service_id: EMAILJS_SERVICE_ID,
              template_id: EMAILJS_TEMPLATE_ID,
              user_id: EMAILJS_PUBLIC_KEY,
              template_params: templateParams,
            }),
          }
        );

        if (!response.ok) {
          const errorText = await response.text();
          console.error("EmailJS response:", response.status, errorText);
        }
      } catch (emailErr) {
        console.error("Email send failed (order still placed):", emailErr);
      }

      setShowPaymentModal(false);
      setConfirmedOrderId(orderId);
      setOrderPlaced(true);
      clearCart();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(
        "Something went wrong. Please try again or contact us on WhatsApp."
      );
      setShowPaymentModal(false);
      console.error("Order error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const inputClasses =
    "w-full px-3.5 py-2.5 bg-background border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary/50 smooth-transition";

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-display text-3xl text-foreground mb-3">
            Your cart is empty
          </h1>
          <p className="text-sm text-muted-foreground mb-6">
            Add some products before checking out.
          </p>
          <Link
            href="/products"
            className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-xl text-sm font-semibold hover:bg-primary/90 smooth-transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <OrderConfirmed
        email={formData.email}
        customerName={formData.firstName}
        orderId={confirmedOrderId}
      />
    );
  }

  return (
    <div>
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
            <span className="text-foreground font-medium">Checkout</span>
          </nav>
        </div>
      </div>

      <div className="section-padding">
        <div className="page-container max-w-5xl">
          <div className="mb-8">
            <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-widest text-primary mb-1.5">
              UPI Express Checkout
            </span>
            <h1 className="font-display text-3xl sm:text-4xl text-foreground">
              Checkout
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <form onSubmit={handlePlaceOrder} className="space-y-6">
                <div className="bg-card border border-border/70 rounded-2xl p-5 sm:p-6 shadow-card">
                  <h2 className="text-[11px] font-mono font-semibold text-foreground uppercase tracking-widest mb-5">
                    01 / Personal Information
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-3.5">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        First Name
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        placeholder="Rahul"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        className={inputClasses}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        placeholder="Sharma"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        className={inputClasses}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="rahul.sharma@gmail.com"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className={inputClasses}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+91 98765 43210"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className={inputClasses}
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-card border border-border/70 rounded-2xl p-5 sm:p-6 shadow-card">
                  <h2 className="text-[11px] font-mono font-semibold text-foreground uppercase tracking-widest mb-5">
                    02 / Shipping Address
                  </h2>
                  <div className="mb-3.5">
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                      Street Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      placeholder="42, MG Road, Indiranagar"
                      required
                      value={formData.address}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        City
                      </label>
                      <input
                        type="text"
                        name="city"
                        placeholder="Bengaluru"
                        required
                        value={formData.city}
                        onChange={handleChange}
                        className={inputClasses}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        State
                      </label>
                      <input
                        type="text"
                        name="state"
                        placeholder="Karnataka"
                        required
                        value={formData.state}
                        onChange={handleChange}
                        className={inputClasses}
                      />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        PIN Code
                      </label>
                      <input
                        type="text"
                        name="zipCode"
                        placeholder="560038"
                        required
                        value={formData.zipCode}
                        onChange={handleChange}
                        className={inputClasses}
                      />
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="bg-destructive/10 border border-destructive/25 text-destructive px-4 py-3 rounded-xl text-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl text-sm font-semibold hover:bg-primary/90 smooth-transition flex items-center justify-center gap-2 shadow-glow"
                >
                  <Lock size={15} strokeWidth={2} />
                  Proceed to Pay &mdash; {formatINR(grandTotal)}
                </button>
              </form>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-card border border-border/70 rounded-2xl p-5 sticky top-24 shadow-card">
                <h2 className="text-[11px] font-mono font-semibold text-foreground uppercase tracking-widest mb-5">
                  Order Summary
                </h2>

                <div className="space-y-3 mb-5">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3 pb-3 border-b border-border/50 last:border-b-0 last:pb-0"
                    >
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-secondary border border-border/50">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground line-clamp-1">
                          {item.name}
                        </p>
                        {item.customization && (
                          <p className="text-[11px] text-muted-foreground italic line-clamp-2">
                            Note: {item.customization}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground">
                          Qty: {item.quantity}
                        </p>
                        <p className="text-sm font-mono font-semibold text-foreground mt-0.5 tabular-nums">
                          ₹
                          {(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border/70 pt-4 space-y-2">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="font-mono tabular-nums">
                      {formatINR(total)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Shipping</span>
                    {shipping === 0 ? (
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                        Free
                      </span>
                    ) : (
                      <span className="font-mono tabular-nums">
                        {formatINR(shipping)}
                      </span>
                    )}
                  </div>
                  <div className="flex justify-between text-base font-bold text-foreground pt-2.5 border-t border-border/70">
                    <span>Total</span>
                    <span className="font-mono tabular-nums">
                      {formatINR(grandTotal)}
                    </span>
                  </div>
                </div>

                {amountToFreeShipping > 0 && (
                  <div className="mt-4 bg-amber-500/10 border border-amber-500/25 rounded-xl px-3.5 py-2.5">
                    <p className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
                      Add{" "}
                      <span className="font-mono font-semibold">
                        {formatINR(amountToFreeShipping)}
                      </span>{" "}
                      more to unlock free shipping!
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showPaymentModal && (
        <PaymentModal
          total={grandTotal}
          onConfirmPayment={handleConfirmPayment}
          onCancel={handleCancelPayment}
          isProcessing={isLoading}
        />
      )}
    </div>
  );
}
