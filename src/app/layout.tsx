import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
    default: "Jonathan Morales | Desarrollador de Aplicaciones en formación, Quito",
    template: "%s | Jonathan Morales",
  },
  description:
    "Ingeniero en telecomunicaciones y desarrollador de aplicaciones en formación. Busco mi oportunidad como programador, ya sea presencial, en remoto o en el extranjero.",
  keywords: [
    "desarrollador de aplicaciones Quito",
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
    title: "Jonathan Morales | Desarrollador de Aplicaciones en formación, Quito",
    description:
      "Ingeniero en telecomunicaciones y desarrollador de aplicaciones en formación. Busco mi oportunidad como programador, ya sea presencial, en remoto o en el extranjero.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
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
        <div className="load-line" aria-hidden="true" />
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