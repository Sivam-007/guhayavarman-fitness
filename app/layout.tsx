import ScrollProgress from "@/components/ui/ScrollProgress";
import Navbar from "@/components/layout/Navbar";
import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";
import BackToTop from "@/components/ui/BackToTop";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  openGraph: {
  title: "Guhayavarman Fitness | Premium Gym",
  description:
    "Transform your body with certified trainers and premium fitness coaching.",
  type: "website",
},

twitter: {
  card: "summary_large_image",
  title: "Guhayavarman Fitness",
  description:
    "Premium Gym • Personal Training • Weight Loss • Strength Training",
},
  title: "Guhayavarman Fitness | Premium Gym",

  description:
    "Transform your body with certified trainers, premium equipment, personalized fitness coaching, weight loss, muscle building, and strength training.",

  keywords: [
    "Gym",
    "Fitness",
    "Personal Trainer",
    "Weight Loss",
    "Muscle Building",
    "Strength Training",
    "Ramanathapuram Gym",
  ],

  authors: [{ name: "Guhayavarman Fitness" }],

  creator: "Guhayavarman Fitness",

  applicationName: "Guhayavarman Fitness",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={manrope.variable + " " + sora.variable}>
  <ScrollProgress />
  <Navbar />
  {children}
  <FloatingWhatsApp />
  <BackToTop />
</body>
    </html>
  );
}
