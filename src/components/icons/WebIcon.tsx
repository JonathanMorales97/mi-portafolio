export default function WebIcon() {
  return (
    <svg className="icon icon-web" viewBox="0 0 32 30" aria-hidden="true">
      <g className="web-globe">
        <circle cx="16" cy="9" r="6.5" />
        <ellipse cx="16" cy="9" rx="2.8" ry="6.5" />
        <path d="M9.5 9h13 M11.5 4.7h9 M11.5 13.3h9" />
      </g>
      <path className="web-pointer" d="M16 17v4 m-2-2 2 2 2-2" />
      <text className="web-https" x="16" y="29" textAnchor="middle">&lt;https&gt;</text>
    </svg>
  );
}