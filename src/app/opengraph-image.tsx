import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Jonathan Morales — Desarrollador de Aplicaciones Multiplataforma en formación, Quito";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f1faee",
          color: "#1d3557",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#457b9d" }}>
          QUITO · ECUADOR
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 82, fontWeight: 700, lineHeight: 1.05 }}>
            Jonathan Morales
          </div>
          <div style={{ display: "flex", fontSize: 36, color: "#e63946", marginTop: 24 }}>
            Desarrollador de Aplicaciones Multiplataforma en formación
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#2a4d6e" }}>
          Digitalizo negocios con software a medida
        </div>
      </div>
    ),
    size
  );
}