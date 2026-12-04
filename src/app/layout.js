import { Inter, Outfit, Great_Vibes, Cormorant_Garamond } from "next/font/google";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  variable: "--font-calligraphy",
  weight: "400",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-luxury",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

export const metadata = {
  title: "Mahek Events - Premium Decoration Services",
  description: "Elevating your celebrations with breathtaking decorations.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} ${greatVibes.variable} ${cormorant.variable}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
