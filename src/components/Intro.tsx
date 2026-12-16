'use client';

import { useEffect, useState } from 'react';

const DURACION = 1800; // ms

export default function Intro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const yaVisto = sessionStorage.getItem('portafolio-intro') === '1';
    if (yaVisto) {
      setVisible(false);
      return;
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tiempo = reduce ? 400 : DURACION;

    const timer = window.setTimeout(() => {
      sessionStorage.setItem('portafolio-intro', '1');
      setVisible(false);
    }, tiempo);

    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="intro" role="status" aria-label="Iniciando portafolio">
      <div className="intro-grid" />
      <div className="intro-core">
        <div className="intro-ring" />
        <span className="intro-chip">&lt;desarrollador/&gt;</span>
      </div>
      <p className="intro-text">
        <span>&gt; iniciando sistema</span><span className="intro-dots">...</span>
      </p>
      <div className="intro-bar"><span /></div>
    </div>
  );
}