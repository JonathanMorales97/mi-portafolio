'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import SplitText from '@/component/SplitText';
import DarkVeil from '@/component/DarkVeil';

export default function HeroZoom() {
    const ref = useRef<HTMLDivElement>(null);
    const [p, setP] = useState(0);
    const [salida, setSalida] = useState(0);

    useEffect(() => {
        let raf = 0;
        const update = () => {
            const el = ref.current;
            if (el) {
                const rect = el.getBoundingClientRect();
                const total = rect.height - window.innerHeight;
                setP(total > 0 ? Math.min(Math.max(-rect.top / total, 0), 1) : 0);
                setSalida(
                    total > 0
                        ? Math.min(Math.max((-rect.top - total) / window.innerHeight, 0), 1)
                        : 0
                );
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

    // Al cargar: 1.20 (pantalla gigante que se recorta). Al bajar: 0.55.
    const zoom = Math.max(0, 1.20 - p * 0.8 - salida * 0.4);


    // La base tiene altura 0 al inicio; el scroll la va "abriendo".
    const baseStyle = {
        height: `${3.2 * Math.min(1, p * 5)}rem`,
        opacity: Math.min(1, p * 4),
        transform: `perspective(900px) rotateX(${62 - p * 26}deg) translateY(${(1 - p) * -18}px)`,
    } as CSSProperties;

    return (
        <div ref={ref} id="inicio" className="zoom-wrap">
            <div className="zoom-stage" >
                <div className="hero-fondo">
                    <DarkVeil
                        color="#1f6f78"
                        speed={0.3}
                        opacity={0.16}
                        grain={0.012}
                        glow={0.2}
                        mouseInteraction={false}
                        intro={false}
                    />
                </div>
                <div
                    className="crt-zoom"
                    style={{
                        transform: `scale(${zoom})`,
                        opacity: 1 - salida,
                    } as CSSProperties}
                >
                    <div className="crt">
                        <div className="crt-pantalla">
                            <div className="crt-ui">
                                <div className="crt-lineas" />
                                <div className="crt-tabs">
                                    <span className="activo">PERFIL</span>
                                </div>

                                <div className="crt-cuerpo">
                                    <div className="crt-datos">
                                        <p className="crt-hi">Hi there.</p>
                                        <SplitText
                                            text="JONATHAN"
                                            tag="p"
                                            className="crt-nombre"
                                            splitType="chars"
                                            trigger="load"
                                            effect="rise"
                                            delay={45}
                                            duration={0.8}
                                            accentColor="#ff8a3d"
                                        />                                        
                                        <p className="crt-rol">SOFTWARE ENGINEER</p>
                                        <p className="crt-rol">FULL STACK DEVELOPER</p>
                                        <p className="crt-desc">Aquí escribes tu pequeña descripción de perfil.</p>
                                        <p className="crt-cmd">user:~$ <span className="crt-cursor" /></p>
                                    </div>

                                    <div className="crt-foto" role="img" aria-label="Foto de Jonathan" />
                                </div>

                                <div className="crt-stats">
                                    <div className="crt-stat">
                                        <span className="crt-stat-label">⚡ PWR</span>
                                        <span className="crt-barra"><i /></span>
                                        <span className="crt-stat-valor">100/100</span>
                                    </div>
                                    <div className="crt-stat">
                                        <span className="crt-stat-label">🧠 Inteligencia</span>
                                        <span className="crt-barra"><i /></span>
                                        <span className="crt-stat-valor">100/100</span>
                                    </div>
                                    <div className="crt-stat">
                                        <span className="crt-stat-label">🔧 Resolución</span>
                                        <span className="crt-barra"><i /></span>
                                        <span className="crt-stat-valor">100/100</span>
                                    </div>
                                    <div className="crt-stat">
                                        <span className="crt-stat-label">🎯 Efectividad</span>
                                        <span className="crt-barra"><i /></span>
                                        <span className="crt-stat-valor">100/100</span>
                                    </div>
                                    <div className="crt-stat">
                                        <span className="crt-stat-label">⏱️ Rapidez</span>
                                        <span className="crt-barra"><i /></span>
                                        <span className="crt-stat-valor">100/100</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="crt-base" style={baseStyle}>
                            <div className="crt-teclado" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}