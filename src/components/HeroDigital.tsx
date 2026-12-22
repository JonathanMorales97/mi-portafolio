'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { WhatsappLink } from './Analytics';

type Fila = {
  name: string;
  detalle: string;
  row: [number, number, number, number];
  chip: [number, number, number, number];
  mod: [number, number, number, number];
};

const modulos: Record<'CRM' | 'ERP', Fila[]> = {
  CRM: [
    { name: 'Clientes', detalle: 'Nombre · Correo · Estado', row: [1.5, 1.2, 23, 4], chip: [1, 2, 11.5, 4.4], mod: [1.5, 1.5, 14.5, 8.5] },
    { name: 'Ventas', detalle: 'Pedido · Total · Estado', row: [1.5, 6.2, 23, 4], chip: [21.5, 4, 11.5, 4.4], mod: [18, 1.5, 14.5, 8.5] },
    { name: 'Seguimiento', detalle: 'Tareas y recordatorios', row: [1.5, 11.2, 23, 4], chip: [2, 16.5, 11.5, 4.4], mod: [1.5, 11.5, 14.5, 8.5] },
    { name: 'Reportes', detalle: 'Métricas claras', row: [1.5, 16.2, 23, 4], chip: [20, 19, 11.5, 4.4], mod: [18, 11.5, 14.5, 8.5] },
  ],
  ERP: [
    { name: 'Inventario', detalle: 'Producto · Stock · Costo', row: [1.5, 1.2, 23, 4], chip: [1, 2, 11.5, 4.4], mod: [1.5, 1.5, 14.5, 8.5] },
    { name: 'Contabilidad', detalle: 'Costos e ingresos', row: [1.5, 6.2, 23, 4], chip: [21.5, 4, 11.5, 4.4], mod: [18, 1.5, 14.5, 8.5] },
    { name: 'Pedidos', detalle: 'Flujo conectado', row: [1.5, 11.2, 23, 4], chip: [2, 16.5, 11.5, 4.4], mod: [1.5, 11.5, 14.5, 8.5] },
    { name: 'Reportes', detalle: 'Métricas claras', row: [1.5, 16.2, 23, 4], chip: [20, 19, 11.5, 4.4], mod: [18, 11.5, 14.5, 8.5] },
  ],
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (k: number) => k * k * (3 - 2 * k);

export default function HeroDigital() {
  const ref = useRef<HTMLDivElement>(null);
  const goal = useRef(0);
  const cur = useRef(0);
  const raf = useRef(0);
  const [s, setS] = useState(0);
  const [esc, setEsc] = useState(1);
  const [producto, setProducto] = useState<'CRM' | 'ERP'>('CRM');
  const [activo, setActivo] = useState<string | null>(null);
  const [movil, setMovil] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const act = () => setMovil(mq.matches);
    act();
    mq.addEventListener('change', act);
    return () => mq.removeEventListener('change', act);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateGoal = () => {
      const el = ref.current;
      if (!el) return;
      const pantallas = -el.getBoundingClientRect().top / window.innerHeight;
      goal.current = Math.min(2.45, Math.max(0, pantallas));
      if (reduce) {
        cur.current = goal.current >= 2.15 ? 2.45 : 0;
        setS(cur.current);
      }
    };

    updateGoal();
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const g = goal.current;
      cur.current += (g - cur.current) * (1 - Math.exp(-dt / 0.16));
      if (Math.abs(g - cur.current) < 0.0004) cur.current = g;
      setS(cur.current);
      raf.current = requestAnimationFrame(tick);
    };

    if (!reduce) raf.current = requestAnimationFrame(tick);
    window.addEventListener('scroll', updateGoal, { passive: true });
    window.addEventListener('resize', updateGoal);
    return () => {
      window.removeEventListener('scroll', updateGoal);
      window.removeEventListener('resize', updateGoal);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  // Escala global de todo el sistema de coordenadas (34rem = 544px a 16px/rem)
  useEffect(() => {
    const medir = () => {
      const disponible = window.innerWidth - 32;
      setEsc(Math.min(1, disponible / (34 * 16)));
    };
    medir();
    window.addEventListener('resize', medir);
    return () => window.removeEventListener('resize', medir);
  }, []);

  const fase = (a: number, b: number) => smooth(clamp((s - a) / (b - a)));
  const antes = fase(0.1, 0.65);
  const salirAntes = fase(0.8, 1.0);
  const escribir = fase(1.0, 1.55);
  const separar = fase(1.7, 2.05);
  const remolinar = fase(2.15, 2.45);

  const evolutionStyle = {
    width: `${34 * esc}rem`,
    height: `${29 * esc}rem`,
    minHeight: 0,
  } as CSSProperties;

  const marcoStyle = {
    width: `${mix(26, 34, remolinar) * esc}rem`,
    minHeight: `${26 * esc}rem`,
    transform: `rotate(${-2 * (1 - remolinar)}deg) scale(${mix(0.98, 1, remolinar)})`,
    pointerEvents: salirAntes > 0.5 ? 'auto' : 'none',
  } as CSSProperties;

  const headStyle = { height: `${3.2 * esc}rem` } as CSSProperties;
  const bodyStyle = { height: `${23 * esc}rem` } as CSSProperties;

  return (
    <section ref={ref} id="inicio" className="digital-wrap">
      <div className="digital-stage">
        <div className="container digital-grid">
          <div className="digital-copy">
            <h1 className="hero-stair" aria-label="Digitalizá cualquier proceso de tu negocio">
              <span>DIGITALIZA</span>
              <span>CUALQUIER</span>
              <span>PROCESO</span>
              <span className="indent">DE TU</span>
              <span className="indent accent">NEGOCIO</span>
            </h1>
            <p className="hero-lead">
              Del papel y el Excel a un sistema hecho a medida para tu negocio. En Quito.
            </p>
            <div className="hero-actions">
              <WhatsappLink className="button button-primary button-chamfer" origin="hero">
                Hablemos de tu proyecto
              </WhatsappLink>
            </div>
          </div>

          {movil ? (
            <div className="hero-movil">
              {/* ACTO 0 — Antes / Después apilado */}
              <div className="m-ba" style={{ opacity: 1 - salirAntes }}>
                <div className="m-card m-before">
                  <span className="ba-label">ANTES · HERRAMIENTAS SUELTAS</span>
                  <div className="m-cuadro">
                    <span className="m-mess">Papel<small>Anotaciones</small></span>
                    <span className="m-mess">Excel<small>Stock y ventas</small></span>
                    <span className="m-mess">WhatsApp<small>Pedidos</small></span>
                  </div>
                </div>
                <div
                  className="m-card m-after"
                  style={{ clipPath: `inset(0 ${100 - antes * 100}% 0 0)` }}
                >
                  <span className="ba-label">DESPUÉS · UN SOLO SISTEMA</span>
                  <div className="m-grid">
                    {modulos[producto].map((f) => (
                      <div className="m-mini" key={f.name}>
                        <strong>{f.name}</strong>
                        <small>{f.detalle}</small>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ACTOS 1–3 — Hoja en flujo normal, sin posiciones absolutas */}
              <div className="m-sheet" style={{ opacity: salirAntes }}>
                <div className="m-head">
                  <span className="obj-tag" style={{ opacity: 1 - remolinar }}>EXCEL</span>
                  <div
                    className="product-switch"
                    style={{ opacity: remolinar, pointerEvents: remolinar > 0.7 ? 'auto' : 'none' }}
                    role="group"
                    aria-label="Elegir producto"
                  >
                    {(['CRM', 'ERP'] as const).map((item) => (
                      <button
                        key={item}
                        className={producto === item ? 'on' : ''}
                        aria-pressed={producto === item}
                        onClick={() => { setProducto(item); setActivo(null); }}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="m-rows">
                  {modulos[producto].map((f, i) => {
                    const ang = remolinar * Math.PI * 2 + i * 0.5;
                    const intensidad = Math.sin(remolinar * Math.PI);
                    const radio = intensidad * 34;
                    const x = Math.cos(ang) * radio;
                    const y = Math.sin(ang) * radio;
                    const escala = 1 - intensidad * 0.05;

                    return (
                      <div
                        className="m-row"
                        key={f.name}
                        style={{
                          opacity: clamp((escribir - i * 0.16) * 4),
                          transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(remolinar * 360).toFixed(1)}deg) scale(${escala.toFixed(3)})`,
                        }}
                      >
                        <strong>{f.name}</strong>
                        <small>{f.detalle}</small>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="evolution" style={evolutionStyle}>
              {/* ACTO 0: Antes / Después */}
              <div
                className="ba-panel"
                style={{ opacity: 1 - salirAntes, transform: `translateY(${-24 * salirAntes}px)` }}
                aria-hidden="true"
              >
                <div className="ba-card ba-before">
                  <span className="ba-label">ANTES · HERRAMIENTAS SUELTAS</span>
                  <div className="ba-cuadro">
                    <div className="ba-hoja" aria-hidden="true">
                      <span /><span /><span /><span /><span /><span />
                    </div>
                    <span className="ba-mess m1">Papel<small>Anotaciones</small></span>
                    <span className="ba-mess m2">Excel<small>Stock y ventas</small></span>
                    <span className="ba-mess m3">WhatsApp<small>Pedidos</small></span>
                  </div>
                </div>
                <div className="ba-card ba-after" style={{ clipPath: `inset(0 ${100 - antes * 100}% 0 0)` }}>
                  <span className="ba-label">DESPUÉS · UN SOLO SISTEMA</span>
                  <div className="ba-mini-grid">
                    {modulos[producto].map((f) => (
                      <div className="ba-mini" key={f.name}>
                        <strong>{f.name}</strong>
                        <small>{f.detalle}</small>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="ba-line" style={{ left: `${antes * 100}%` }} />
              </div>

              {/* ACTOS 1–3: Excel → filas → remolino → CRM */}
              <div className="evo-object" style={{ ...marcoStyle, opacity: salirAntes }}>
                <div className="obj-head" style={headStyle}>
                  <span className="obj-tag" style={{ opacity: 1 - remolinar }}>EXCEL</span>
                  <div
                    className="product-switch"
                    style={{ opacity: remolinar, pointerEvents: remolinar > 0.7 ? 'auto' : 'none' }}
                    role="group"
                    aria-label="Elegir producto"
                  >
                    {(['CRM', 'ERP'] as const).map((item) => (
                      <button
                        key={item}
                        className={producto === item ? 'on' : ''}
                        aria-pressed={producto === item}
                        onClick={() => { setProducto(item); setActivo(null); }}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="obj-body" style={bodyStyle}>
                  {modulos[producto].map((fila, i) => {
                    const base = [0, 1, 2, 3].map((j) =>
                      mix(mix(fila.row[j], fila.chip[j], separar), fila.mod[j], remolinar)
                    );
                    // Cálculo del remolino en el espacio sin escalar, luego * esc
                    const centroX = mix(26, 34, remolinar) / 2;
                    const centroY = 11.5;
                    const angulo = remolinar * Math.PI * 2;
                    const vx = base[0] + base[2] / 2 - centroX;
                    const vy = base[1] + base[3] / 2 - centroY;
                    const x = centroX + vx * Math.cos(angulo) - vy * Math.sin(angulo) - base[2] / 2;
                    const y = centroY + vx * Math.sin(angulo) + vy * Math.cos(angulo) - base[3] / 2;
                    const revelado = clamp((escribir - i * 0.16) * 4);

                    const itemStyle = {
                      left: `${x * esc}rem`,
                      top: `${y * esc}rem`,
                      width: `${base[2] * esc}rem`,
                      height: `${base[3] * esc}rem`,
                      transform: `rotate(${remolinar * 360 + i * 20 * Math.sin(remolinar * Math.PI)}deg)`,
                      pointerEvents: remolinar > 0.7 ? 'auto' : 'none',
                    } as CSSProperties;

                    return (
                      <button
                        key={fila.name}
                        className={`obj-item${activo === fila.name ? ' on' : ''}`}
                        style={itemStyle}
                        onMouseEnter={() => setActivo(fila.name)}
                        onMouseLeave={() => setActivo(null)}
                        onFocus={() => setActivo(fila.name)}
                        onBlur={() => setActivo(null)}
                        onClick={() => setActivo(activo === fila.name ? null : fila.name)}
                      >
                        <span className="obj-row">
                          <span className="obj-label" style={{ clipPath: `inset(0 ${100 - revelado * 100}% 0 0)` }}>
                            {fila.name}
                          </span>
                          <span className="obj-dash" style={{ transform: `scaleX(${revelado})`, opacity: 1 - remolinar }} />
                        </span>
                        <span className="obj-detalle" style={{ clipPath: `inset(0 ${100 - revelado * 100}% 0 0)` }}>
                          {fila.detalle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}