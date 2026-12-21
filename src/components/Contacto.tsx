import { WHATSAPP_URL } from "@/lib/contacto";
import FormularioContacto from "./FormularioContacto";
import { WhatsappLink } from "./Analytics";

export default function Contacto() {
  return (
    <section id="contacto" className="section container">
      <h2>Hablemos</h2>
      <p className="section-lead">Cuéntame qué necesitas y te respondo por WhatsApp o correo.</p>

      <WhatsappLink className="button button-primary" origin="contacto">
        Escribirme por WhatsApp
      </WhatsappLink>

      <div className="contacto-form-wrap">
        <h3>O escríbeme aquí</h3>
        <FormularioContacto />
      </div>
    </section>
  );
}