import HeroDigital from "@/components/HeroDigital";
import SobreMi from "@/components/SobreMi";
import Servicios from "@/components/Servicios";
import Proceso from "@/components/Proceso";
import Contacto from "@/components/Contacto";
import CrmMockup from "@/components/CrmMockup";
import Reveal from "@/components/Reveal";
import ErpMockup from "@/components/ErpMockup";

export default function Home() {
  return (
    <>
      <HeroDigital />
      <SobreMi />
      <Servicios />
      <section id="demo" className="section container">
        <h2>Así se vería tu CRM</h2>
        <p className="section-lead">Una vista real de lo que podemos construir para tu negocio.</p>
        <Reveal><CrmMockup /></Reveal>
      </section>
      <section id="demo-erp" className="section container">
        <h2>Así se vería tu ERP</h2>
        <p className="section-lead">Inventario, contabilidad y pedidos en un solo lugar.</p>
        <Reveal><ErpMockup /></Reveal>
      </section>
      <Proceso />
      <Contacto />
    </>
  );
}