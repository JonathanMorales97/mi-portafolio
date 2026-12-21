import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Jonathan Morales — Desarrollador Full Stack en Quito";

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
          background: "#0a0a0b",
          color: "#f2f2f3",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#3d9eaa" }}>
          QUITO · ECUADOR
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 82, fontWeight: 700, lineHeight: 1.05 }}>
            Jonathan Morales
          </div>
          <div style={{ display: "flex", fontSize: 36, color: "#ff8a3d", marginTop: 24 }}>
            CRM · ERP · Web · Full stack
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#9a9aa2" }}>
          Digitalizo negocios con software a medida
        </div>
      </div>
    ),
    size
  );
}