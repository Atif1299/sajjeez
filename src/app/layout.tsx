import type { Metadata } from "next";
import { DM_Sans, Outfit, Baloo_2 } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { CartDrawer } from "@/components/CartDrawer";
import { CustomizeModal } from "@/components/CustomizeModal";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const baloo = Baloo_2({
  subsets: ["latin"],
  variable: "--font-baloo",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sajjeez: Authentic, Arabic Sajji | Garhi Shahu, Lahore",
  description:
    "Authentic Arabic rotisserie chicken sajji in Garhi Shahu, Lahore. Slow-roasted, 100% halal, free delivery over Rs. 2,000.",
  icons: {
    icon: "/sajjeez_logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${outfit.variable} ${baloo.variable} scroll-smooth`}
    >
      <body className="bg-[#FFFBF5] font-sans text-[#2A1D0D] antialiased">
        <CartProvider>
          {children}
          <CartDrawer />
          <CustomizeModal />
        </CartProvider>
      </body>
    </html>
  );
}
