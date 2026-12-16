import Hero from "@/components/Hero";
import Servicios from "@/components/Servicios";
import Proceso from "@/components/Proceso";
import Contacto from "@/components/Contacto";
import CrmMockup from "@/components/CrmMockup";
import Reveal from "@/components/Reveal";


export default function Home() {
  return (
    <>
      <Hero />
      <Servicios />
      <section id="demo" className="section container">
        <h2>Así se vería tu CRM</h2>
        <p className="section-lead">Una vista real de lo que podemos construir para tu negocio.</p>
        <Reveal><CrmMockup /></Reveal>
      </section>
      <Proceso />
      <Contacto />
    </>
  );
}