type Props = {
  valores: Record<string, string>;
  enviado: boolean;
};

export default function FormPhone({ valores, enviado }: Props) {
  const activo = (nombre: string) => Boolean(valores[nombre]?.trim());

  const iniciales = valores.nombre
    ? valores.nombre
        .trim()
        .split(/\s+/)
        .map((p) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "··";

  return (
    <aside className="form-phone-wrap" aria-hidden="true">
      <div className="form-phone">
        <div className="fp-pantalla">
          <div className="fp-barra">
            <span className="fp-punto" />
            <span>{enviado ? "Enviado" : "CRM · Nuevo lead"}</span>
            <span className="fp-bateria" />
          </div>

          <div className="fp-contenido">
            <div className={`fp-tarjeta ${activo("nombre") ? "on" : ""}`}>
              <span className="fp-avatar">{iniciales}</span>
              <div>
                <strong>{valores.nombre || "Tu nombre"}</strong>
                <small>{valores.negocio || "Tu negocio"}</small>
              </div>
            </div>

            <div className={`fp-fila ${activo("correo") ? "on" : ""}`}>
              <span>✉</span>
              <span>{valores.correo || "correo@ejemplo.com"}</span>
            </div>

            <div className={`fp-chip ${activo("servicio") ? "on" : ""}`}>
              {valores.servicio || "Servicio"}
            </div>

            <div className={`fp-burbuja ${activo("mensaje") ? "on" : ""}`}>
              {valores.mensaje || "Tu mensaje aparecerá aquí..."}
            </div>

            <div className={`fp-estado ${enviado ? "on" : ""}`}>
              <span className="fp-check">✓</span>
              <span>Solicitud lista</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}