import Reveal from "./Reveal";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/contacto";

// Para actualizar tu ficha, cambia solo estos textos.
const ficha = [
  { dato: "Estudio ahora", valor: "Desarrollo de Aplicaciones Multiplataforma, en el Centro de Formación Profesional CCC en Madrid, España (desde septiembre de 2026)" },
  { dato: "Título", valor: "Ingeniero en Telecomunicaciones, Universidad Tecnológica Israel (2023)" },
  { dato: "Nivel básico", valor: "SQL, Java, Flutter y Dart" },
  { dato: "Practicando", valor: "C#, con ejercicios publicados en GitHub" },
  { dato: "Idiomas", valor: "Español nativo, inglés intermedio" },
  { dato: "Vivo en", valor: "Quito, Ecuador" },
  { dato: "Disponible para", valor: "Trabajo remoto" },
];

const enlaces = [
  { texto: " Ver mi Linkedln", url: LINKEDIN_URL, clase: "button button-primary" },
  { texto: "Ver mi GitHub", url: GITHUB_URL, clase: "button button-secondary" }
]

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="section container">
      <h2>Sobre mí</h2>
      <div className="sobre-grid">
        <div className="sobre-texto">
          <p>
            Soy Jonathan Morales, Ingeniero en Telecomunicaciones y estudiante de Desarrollo de
            Aplicaciones Multiplataforma.
          </p>
          <p>
            Conozco los negocios desde dentro. Trabajé más de cuatro años en la administración de
            un centro geriátrico en Quito, donde hacía facturas y llevaba el control de ingresos,
            gastos, medicamentos y alimentos. También he trabajado en ventas y atención al cliente.
          </p>
          <p>
            Mi proyecto de titulación de la Universidad fue un sistema de control de acceso con reconocimiento facial.
            Ahora aprendo a crear software para resolver los problemas que viví en esos trabajos.
          </p>
          <div className="hero-actions">
            {enlaces.map((e) => (
              <a key={e.texto} className={e.clase} href={e.url} target="_blank" rel="noopener noreferrer">
                {e.texto}
              </a>
            ))}
          </div>
        </div>

        <Reveal>
          <dl className="card sobre-ficha">
            {ficha.map((f) => (
              <div key={f.dato}>
                <dt>{f.dato}</dt>
                <dd>{f.valor}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
