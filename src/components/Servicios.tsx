import { WHATSAPP_URL } from "@/lib/contacto";
import Reveal from "./Reveal";
import Rocket from "./Rocket";
import CrmIcon from "./icons/CrmIcon";
import ErpIcon from "./icons/ErpIcon";
import WebIcon from "./icons/WebIcon";
import FullStackIcon from "./icons/FullStackIcon";
import SplitText from "@/component/SplitText";

function Icono({ id }: { id: string }) {
  if (id === "crm") return <CrmIcon />;
  if (id === "erp") return <ErpIcon />;
  if (id === "web") return <WebIcon />;
  if (id === "full") return <FullStackIcon />;
  if (id === "digital") return <Rocket />;
  return <Rocket />;
}

const servicios = [
  { id: "crm", titulo: "CRM a medida", texto: "Clientes, ventas y seguimiento en un solo lugar. Adiós a las hojas de cálculo perdidas. Ideal para comercios que quieren dejar de perder clientes." },
  { id: "erp", titulo: "ERP para tu negocio", texto: "Inventario, contabilidad y operaciones conectados para decidir con datos reales." },
  { id: "web", titulo: "Páginas web", texto: "Sitios rápidos, responsivos y listos para Google. Se ven bien en cualquier celular." },
  { id: "full", titulo: "Apps full stack", texto: "Frontend, backend y base de datos trabajando juntos en una sola aplicación." },
  { id: "digital", titulo: "Digitalización", texto: "Convertimos procesos manuales en flujos digitales: menos papeleo, más tiempo para vender." },
];

export default function Servicios() {
  return (
    <section id="servicios" className="section container">
      <h2>¿Qué necesitas hoy?</h2>
      <p className="section-lead">Toca uno y te llevo directo a cómo lo construyo.</p>

      <div className="bento-grid">
        {servicios.map((s, i) => (
          <Reveal
            key={s.titulo}
            className={`bento ${s.id}`}
            delay={i * 80}
          >
            <article className="card">
              <span className="card-icon"><Icono id={s.id} /></span>
              <SplitText
                text={s.titulo}
                tag="h3"
                splitType="chars"
                trigger="hover"
                hoverEffect="wave"
                accentColor="#ff8a3d"
                className="card-title"
              />
              <p>{s.texto}</p>
              <a
                className="card-link"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Quiero esto →
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}