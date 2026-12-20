import Hero from "@/components/Hero";
import Servicios from "@/components/Servicios";
import Proceso from "@/components/Proceso";
import Contacto from "@/components/Contacto";
import CrmMockup from "@/components/CrmMockup";
import Reveal from "@/components/Reveal";
import HeroZoom from "@/components/HeroZoom";
import ErpMockup from "@/components/ErpMockup";

export default function Home() {
  return (
    <>
      <HeroZoom />
      <Servicios />
      <section id="demo" className="section container">
        <span className="section-num">02 / CRM</span>
        <h2>Así se vería tu CRM</h2>
        <p className="section-lead">Una vista real de lo que podemos construir para tu negocio.</p>
        <Reveal><CrmMockup /></Reveal>
      </section>
      <section id="demo-erp" className="section container">
        <span className="section-num">03 / ERP</span>
        <h2>Así se vería tu ERP</h2>
        <p className="section-lead">Inventario, contabilidad y pedidos en un solo lugar.</p>
        <Reveal><ErpMockup /></Reveal>
      </section>
      <Proceso />
      <Contacto />
    </>
  );
}