import type { Metadata } from "next";
import { Gilda_Display, Jost } from "next/font/google";
import "./globals.css";
import DisclaimerBanner from "./components/DisclaimerBanner";
import Header from "./components/Header";
import Footer from "./components/Footer";
import RevealObserver from "./components/Reveal";

const gildaDisplay = Gilda_Display({
  variable: "--ff-display",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const jost = Jost({
  variable: "--ff-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Hair Spa — Head spa coréen & soins capillaires à Villefranche-sur-Saône",
  description:
    "Le seul head spa coréen 14 étapes de Villefranche-sur-Saône. Espace 100% féminin sur rendez-vous. Charline, Mounia, Ines & Mallaury. 4,9/5 · 191 avis. Démo Corvio.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${gildaDisplay.variable} ${jost.variable}`}>
      <body className="flex min-h-[100dvh] flex-col bg-foret">
        <DisclaimerBanner />
        <Header />
        <main className="relative z-10 flex-1">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
