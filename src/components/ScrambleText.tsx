'use client';

import { useEffect, useState } from 'react';

const chars = '01<>/\[]{}#$%&*+=';

export default function ScrambleText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const [salida, setSalida] = useState(text);

  useEffect(() => {
    let pasada = 0;
    const id = window.setInterval(() => {
      setSalida(
        text
          .split('')
          .map((letra, i) =>
            i < pasada ? letra : chars[Math.floor(Math.random() * chars.length)]
          )
          .join('')
      );
      pasada += 1 / 3;
      if (pasada >= text.length) {
        window.clearInterval(id);
        setSalida(text);
      }
    }, 45);
    return () => window.clearInterval(id);
  }, [text]);

  return <span className={className}>{salida}</span>;
}