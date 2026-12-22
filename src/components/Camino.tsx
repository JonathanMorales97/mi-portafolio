'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

const serpiente =
  "M120 40 C 120 180 880 220 880 360 C 880 500 120 540 120 680 C 120 820 880 860 880 960";

export default function Camino({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progreso, setProgreso] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = ref.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const total = rect.height;
        const recorrido = window.innerHeight - rect.top;
        setProgreso(total > 0 ? Math.min(Math.max(recorrido / total, 0), 1) : 0);
      }
      raf = 0;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const inicioOpacity = Math.min(1, 0.65 + progreso * 3.5);
  const metaOpacity = Math.max(0, Math.min(1, 0.55 + (progreso - 0.7) * 3.5));

  return (
    <div ref={ref} className="camino">
      <svg className="camino-svg" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="camino-fondo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f1faee" />
            <stop offset="1" stopColor="#e6394614" stopOpacity="0.25" />
          </linearGradient>
          <clipPath id="camino-recorte" clipPathUnits="userSpaceOnUse">
            <rect x="0" y="0" width="1000" height={progreso * 1000} />
          </clipPath>
        </defs>

        <g clipPath="url(#camino-recorte)"
          style={{
            opacity: 0.25 + progreso * 0.75,
            transition: 'opacity .15s linear',
          }}>
          <rect width="1000" height="1000" fill="url(#camino-fondo)" />
          <path className="camino-borde" d={serpiente} />
          <path className="camino-asfalto" d={serpiente} />
          <path className="camino-centro" d={serpiente} />
        </g>
      </svg>

      <div className="camino-ruta">{children}</div>

      <div className="camino-arco inicio" style={{ opacity: inicioOpacity }} aria-hidden="true">
        <span className="arco-poste" />
        <span className="arco-banner">INICIO</span>
        <span className="arco-poste" />
      </div>

      <div className="camino-arco meta" style={{ opacity: metaOpacity }} aria-hidden="true">
        <span className="arco-poste" />
        <span className="arco-banner">META</span>
        <span className="arco-poste" />
      </div>
    </div>
  );
}