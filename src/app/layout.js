import { Inter, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "@/component/LayoutWrapper";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata = {
  metadataBase: new URL("https://www.nirvananuts.in"),
  title: "Nirvana Nuts | Buy Premium Flavored Makhana & Bulk Whey Protein Online",
  description: "Shop premium flavored makhana (Plain Classic, Modern Spicy, Sweet Gourmet, Fusion Spicy) and buy 20kg bulk whey protein online in India at the best prices from Nirvana Nuts.",
  keywords: "buy makhana online, flavored fox nuts India, bulk whey protein supplier, healthy snacks, gym supplements India, premium makhana brand",
  openGraph: {
    title: "Nirvana Nuts | Buy Premium Flavored Makhana & Bulk Whey Protein Online",
    description: "Shop premium flavored makhana and buy 20kg bulk whey protein online in India at the best prices from Nirvana Nuts.",
    url: "https://www.nirvananuts.in",
    siteName: "Nirvana Nuts",
    images: [
      {
        url: "/hero-page-banner.png",
        width: 1200,
        height: 630,
        alt: "Nirvana Nuts — Premium Roasted Makhana & Bulk Food Ingredients",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nirvana Nuts | Buy Premium Flavored Makhana & Bulk Whey Protein",
    description: "Shop premium flavored makhana and buy 20kg bulk whey protein online in India.",
    images: ["/hero-page-banner.png"],
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${geistMono.variable} ${playfairDisplay.variable} antialiased`}>
        <LayoutWrapper>
          {children}
        </LayoutWrapper>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </body>
    </html>
  );
}