import Reveal from "./Reveal";
import Camino from "./Camino";

const pasos = [
    { numero: "01", titulo: "Conversamos", texto: "Cuéntame tu problema por WhatsApp. Sin compromiso." },
    { numero: "02", titulo: "Diagnóstico", texto: "Analizamos tu negocio y definimos qué digitalizar primero." },
    { numero: "03", titulo: "Propuesta", texto: "Te presento el plan, los tiempos y el costo. Manos a la obra." },
    { numero: "04", titulo: "Entrega y soporte", texto: "Publicamos, te capacito y te acompaño después del lanzamiento." },
];

export default function Proceso() {
    return (
        <section id="proceso" className="section container">
            <h2>Cómo trabajamos</h2>
            <p className="section-lead">Cuatro pasos claros, sin sorpresas.</p>
            <Camino>
                {pasos.map((paso, i) => (
                    <Reveal key={paso.numero} delay={i * 80}>
                        <article className="paso">
                            <span className="paso-numero">{paso.numero}</span>
                            <h3>{paso.titulo}</h3>
                            <p>{paso.texto}</p>
                        </article>
                    </Reveal>
                ))}
            </Camino>
        </section>
    );
}