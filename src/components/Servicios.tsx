import { WHATSAPP_URL } from "@/lib/contacto";
import Reveal from "./Reveal";
import Rocket from "./Rocket";
import CrmIcon from "./icons/CrmIcon";
import ErpIcon from "./icons/ErpIcon";
import WebIcon from "./icons/WebIcon";
import FullStackIcon from "./icons/FullStackIcon";


function Icono({ id }: { id: string }) {
  if (id === "crm") return <CrmIcon />;
  if (id === "erp") return <ErpIcon />;
  if (id === "web") return <WebIcon />;
  if (id === "full") return <FullStackIcon />;
  return <Rocket />;
}

const servicios = [
  { id: "crm", titulo: "CRM a medida", texto: "Clientes, ventas y seguimiento en un solo lugar. Adiós a las hojas de cálculo perdidas." },
  { id: "erp", titulo: "ERP para tu negocio", texto: "Inventario, contabilidad y operaciones conectados para decidir con datos reales." },
  { id: "web", titulo: "Páginas web", texto: "Sitios rápidos, responsivos y listos para Google. Se ven bien en cualquier celular." },
  { id: "full", titulo: "Apps full stack", texto: "Frontend, backend y base de datos trabajando juntos en una sola aplicación." },
  { id: "rocket", titulo: "Digitalización", texto: "Convertimos procesos manuales en flujos digitales: menos papeleo, más tiempo para vender." },
];

export default function Servicios() {
  return (
    <section id="servicios" className="section container">
      <h2>Servicios</h2>
      <p className="section-lead">Soluciones digitales para negocios que quieren crecer en Quito.</p>
      <div className="grid-cards">
        {servicios.map((s, i) => (
  <Reveal key={s.titulo} delay={i * 80}>
    <article className="card">
      <span className="card-icon"><Icono id={s.id} /></span>
      <h3>{s.titulo}</h3>
      <p>{s.texto}</p>
      <a className="card-link" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
        Quiero esto →
      </a>
    </article>
  </Reveal>
))}
      </div>
    </section>
  );
}