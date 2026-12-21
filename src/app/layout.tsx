import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import LetterGlitch from "@/component/LetterGlitch";
import ServicesMarquee from "@/components/ServicesMarquee";
import { GoogleAnalytics } from "@next/third-parties/google";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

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
  metadataBase: new URL(siteUrl),
  title: {
    default: "Jonathan Morales | Desarrollador Full Stack en Quito",
    template: "%s | Jonathan Morales",
  },
  description:
    "Creo CRM, ERP, páginas web y aplicaciones full stack para digitalizar negocios en Quito, Ecuador.",
  keywords: [
    "desarrollador full stack Quito",
    "CRM Ecuador",
    "ERP para negocios",
    "páginas web Quito",
    "digitalización de negocios",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_EC",
    url: "/",
    siteName: "Jonathan Morales",
    title: "Jonathan Morales | Desarrollador Full Stack en Quito",
    description:
      "CRM, ERP, páginas web y apps full stack para digitalizar negocios en Quito.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Jonathan Morales",
              description: "Desarrollo CRM, ERP, páginas web y aplicaciones full stack en Quito, Ecuador.",
              url: siteUrl,
              areaServed: { "@type": "City", name: "Quito", addressCountry: "EC" },
              knowsAbout: ["CRM", "ERP", "Desarrollo web", "Aplicaciones full stack", "Digitalización"],
            }),
          }}
        />
        <Intro />
        <Navbar />
        <ServicesMarquee />
        <main>{children}</main>
        <Footer />
      </body>
      {process.env.NEXT_PUBLIC_GA_ID ? (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
      ) : null}
    </html>
  );
}