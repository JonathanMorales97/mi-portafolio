import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import LetterGlitch from "@/component/LetterGlitch";
import ServicesMarquee from "@/components/ServicesMarquee";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jonathan Morales | Desarrollador Full Stack en Quito",
  description:
    "Creo CRM, ERP, páginas web y aplicaciones full stack para digitalizar negocios en Quito, Ecuador.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <div className="site-matrix" aria-hidden="true">
          <LetterGlitch
            glitchColors={["#1f6f78", "#ff8a3d"]}
            baseColor="#2f4346"
            characters="01<>/\[]{}CRMERPWEB#$%&*+="
            fontSize={12}
            spacing={0.8}
            density={0.45}
            baseOpacity={0.1}
            glitchAmount={0.25}
            speed={0.35}
            flow={0.25}
            interactive={false}
            clickEffect="none"
            edgeFade={0.12}
            centerFade={0.55}
            intro={false}
          />
        </div>
        <Intro />
        <Navbar />
        <ServicesMarquee />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}