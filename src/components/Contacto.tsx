import { WHATSAPP_URL } from "@/lib/contacto";
import FormularioContacto from "./FormularioContacto";

export default function Contacto() {
  return (
    <section id="contacto" className="section container">
      <span className="section-num">05 / CONTACTO</span>
      <h2>Hablemos</h2>
      <p className="section-lead">Cuéntame qué necesitas y te respondo por WhatsApp o correo.</p>

      <a
        className="button button-primary"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Escribirme por WhatsApp
      </a>

      <div className="contacto-form-wrap">
        <h3>O escríbeme aquí</h3>
        <FormularioContacto />
      </div>
    </section>
  );
}