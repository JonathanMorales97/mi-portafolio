import type { ReactNode } from "react";
import type { Metadata } from "next";
import "@/styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Intro  from "@/components/Intro";


export const metadata: Metadata = {
  title: "Jonathan Morales | Desarrollador Full Stack en Quito",
  description:
    "Creo CRM, ERP, páginas web y aplicaciones full stack para digitalizar negocios en Quito, Ecuador.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Intro />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}