import { WHATSAPP_URL } from "@/lib/contacto";
  
export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container">
        <h1>Desarrollo software que hace crecer <span>tu negocio.</span></h1>
        <p>
          Soy Jonathan Morales, programador full stack en Quito. Creo CRM, ERP,
          páginas web y aplicaciones que digitalizan tu empresa para que
          trabajes menos y vendas más.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href={WHATSAPP_URL}
             target="_blank" rel="noopener noreferrer">
            Hablemos por WhatsApp
          </a>
          <a className="button button-secondary" href="#servicios">Ver servicios</a>
        </div>
      </div>
    </section>
  );
}