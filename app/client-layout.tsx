"use client";

import { useState } from "react";
import { ThemeProvider } from "@/components/theme-provider";
import { CartProvider } from "@/lib/cart-context";
import { RequestProvider } from "@/lib/request-context";
import Header from "@/components/header";
import CustomRequestBar from "@/components/custom-request-bar";
import CartSidebar from "@/components/cart-sidebar";
import FloatingCartBar from "@/components/floating-cart-bar";
import Footer from "@/components/footer";
import RequestModal from "@/components/request-modal";
import AnimatedBackground from "@/components/animated-background";
import AnnouncementBanner from "@/components/announcement-banner";

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isRequestOpen, setIsRequestOpen] = useState(false);

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <CartProvider>
        <RequestProvider onOpen={() => setIsRequestOpen(true)}>
          <AnimatedBackground />
          <div className="relative z-[1] flex min-h-screen flex-col">
            <AnnouncementBanner />
            <CustomRequestBar onRequestClick={() => setIsRequestOpen(true)} />
            <Header
              onCartClick={() => setIsCartOpen(true)}
              onRequestClick={() => setIsRequestOpen(true)}
            />
            <CartSidebar
              isOpen={isCartOpen}
              onClose={() => setIsCartOpen(false)}
            />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingCartBar
              onCartClick={() => setIsCartOpen(true)}
              isHidden={isCartOpen}
            />
            <RequestModal
              isOpen={isRequestOpen}
              onClose={() => setIsRequestOpen(false)}
            />
          </div>
        </RequestProvider>
      </CartProvider>
    </ThemeProvider>
  );
}
