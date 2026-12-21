import ScrambleText from "./ScrambleText";

const clientes = ["Ana Pérez", "Carlos Ruiz", "Lucía Mora", "Jorge Tapia"];

export default function CrmMockup() {
  return (
    <div className="mock">
      <aside className="mock-side">
        <span className="mock-logo"><ScrambleText text="CRM" /></span>
        <span className="mock-nav active">Clientes</span>
        <span className="mock-nav">Ventas</span>
        <span className="mock-nav">Reportes</span>
      </aside>
      <div className="mock-main">
        <div className="mock-top">
          <h3>Clientes</h3>
          <span className="mock-btn">+ Nuevo</span>
        </div>
        <div className="mock-stats">
          <div className="mock-stat"><small>Clientes</small><b>248</b></div>
          <div className="mock-stat"><small>Ventas</small><b>$12.4k</b></div>
          <div className="mock-stat"><small>Conversión</small><b>86%</b></div>
        </div>
        <div className="mock-table">
          {clientes.map((nombre, i) => (
            <div className="mock-row" key={nombre} style={{ animationDelay: `${i * 90}ms` }}>
              <span>{nombre}</span>
              <span className="mock-tag">Activo</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}