import type { Metadata } from "next";
import { BookingProvider } from "@/lib/booking-context";
import { AuthProvider } from "@/lib/auth-context";
import { CartProvider } from "@/lib/cart-context";
import { ItineraryProvider } from "@/lib/itinerary-context";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import RoomConfigModal from "@/components/RoomConfigModal";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grand Hotel Paradise — Book Direct & Save",
  description: "Experience luxury beachfront living. Book direct for the best rates, free upgrades, and exclusive perks.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&family=Cormorant+Garamond:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&family=Josefin+Sans:wght@400;500;600;700&family=DM+Serif+Display&family=Mukta:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen">
        <AuthProvider>
          <BookingProvider>
            <CartProvider>
              <ItineraryProvider>
                {children}
                <RoomConfigModal />
                <ThemeSwitcher />
              </ItineraryProvider>
            </CartProvider>
          </BookingProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
