import ScrambleText from "./ScrambleText";

const productos = [
  { nombre: "Laptop Pro", stock: 12, estado: "OK" },
  { nombre: 'Monitor 24"', stock: 4, estado: "Bajo" },
  { nombre: "Teclado mecánico", stock: 28, estado: "OK" },
  { nombre: "Silla oficina", stock: 2, estado: "Crítico" },
];

const barras = [45, 70, 38, 88, 55, 72];

export default function ErpMockup() {
  return (
    <div className="mock">
      <aside className="mock-side">
        <span className="mock-logo"><ScrambleText text="ERP" /></span>
        <span className="mock-nav active">Inventario</span>
        <span className="mock-nav">Contabilidad</span>
        <span className="mock-nav">Pedidos</span>
        <span className="mock-nav">Reportes</span>
      </aside>

      <div className="mock-main">
        <div className="mock-top">
          <h3>Inventario</h3>
          <span className="mock-btn">+ Producto</span>
        </div>

        <div className="mock-stats">
          <div className="mock-stat"><small>Productos</small><b>184</b></div>
          <div className="mock-stat"><small>Stock bajo</small><b>6</b></div>
          <div className="mock-stat"><small>Utilidad</small><b>$8.2k</b></div>
        </div>

        <div className="mock-table">
          {productos.map((p, i) => (
            <div
              className="mock-row"
              key={p.nombre}
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <span>{p.nombre}</span>
              <span className={`mock-tag ${p.estado === "OK" ? "" : "alerta"}`}>
                {p.estado} · {p.stock}
              </span>
            </div>
          ))}
        </div>

        <div className="mock-bars">
          {barras.map((alto, i) => (
            <span key={i} className="mock-bar" style={{ height: `${alto}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}