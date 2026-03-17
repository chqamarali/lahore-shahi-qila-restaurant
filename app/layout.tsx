import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { Toaster } from "react-hot-toast";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lahore Shahi Qila Restaurant | Taste the Royal Tradition of Lahore",
  description: "Experience the royal heritage of Lahore at Shahi Qila Restaurant. Authentic Pakistani cuisine with traditional Mughal recipes, premium spices, and an elegant dining ambiance. From signature biryanis to succulent kebabs.",
  keywords: "Lahore Shahi Qila, Pakistani restaurant, Lahore food, biryani, Mughal cuisine, halal food, Pakistani food, authentic cuisine, royal dining",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased bg-[var(--background)] text-[var(--foreground)]`}
        suppressHydrationWarning
      >
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 2000,
          }}
        />
        <CartDrawer />
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
