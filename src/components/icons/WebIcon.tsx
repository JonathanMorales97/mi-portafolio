export default function WebIcon() {
    const meridianos = [0, -1, -2, -3, -4];

  return (
    <svg className="icon icon-web" viewBox="0 0 96 28" aria-hidden="true">
      <g transform="rotate(-12 14 14)">
        <circle className="web-circulo" cx="14" cy="14" r="9" />

        {meridianos.map((delay, i) => (
          <ellipse
            key={i}
            className="web-meridiano"
            cx="14" cy="14" rx="9" ry="9"
            style={{ animationDelay: `${delay}s` }}
          />
        ))}

        <path className="web-lineas" d="M5 14h18 M7 9h14 M7 19h14" />
      </g>

      <path className="web-pointer" d="M26 14h8 m-3-3 3 3-3 3" />
      <text className="web-https" x="66" y="19" textAnchor="middle">&lt;https&gt;</text>
    </svg>
  );
}