'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export default function Camino({ children }: { children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const [progreso, setProgreso] = useState(0);

    useEffect(() => {
        let raf = 0;
        const update = () => {
            const el = ref.current;
            if (el) {
                const rect = el.getBoundingClientRect();
                const total = window.innerHeight + rect.height;
                const recorrido = Math.min(Math.max(window.innerHeight - rect.top, 0), total);
                setProgreso(total > 0 ? recorrido / total : 0);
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

    return (
        <div ref={ref} className="camino">
            <svg className="camino-svg" viewBox="0 0 1000 2" preserveAspectRatio="none" aria-hidden="true">
                <path className="camino-base" d="M0 1 H1000" />
                <path
                    className="camino-linea"
                    d="M0 1 H1000"
                    pathLength={100}
                    style={{ strokeDashoffset: 100 - progreso * 100 }}
                />
            </svg>
            <div className="grid-pasos">{children}</div>
        </div>
    );
}