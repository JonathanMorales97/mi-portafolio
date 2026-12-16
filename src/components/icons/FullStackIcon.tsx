export default function FullStackIcon() {
  return (
    <svg className="icon icon-full" viewBox="0 0 64 24" aria-hidden="true">
      <g className="fs-node">
        <rect x="1" y="6" width="12" height="11" rx="1.5" />
        <path d="M1 9.5h12" />
      </g>
      <path className="fs-arrow a1" d="M14 11.5h5 m-2-2 2 2-2 2" />
      <g className="fs-node">
        <rect x="20" y="6" width="10" height="11" rx="1.5" />
        <path d="M23 10l-2 1.5 2 1.5 M27 10l2 1.5-2 1.5" />
      </g>
      <path className="fs-arrow a2" d="M31 11.5h5 m-2-2 2 2-2 2" />
      <g className="fs-node">
        <rect x="37" y="6" width="10" height="11" rx="1.5" />
        <path d="M39 9h6 M39 12h6 M39 15h6" />
      </g>
      <path className="fs-arrow a3" d="M48 11.5h5 m-2-2 2 2-2 2" />
      <g className="fs-node">
        <ellipse cx="59" cy="8" rx="4" ry="1.6" />
        <path d="M55 8v8c0 1 1.8 1.6 4 1.6s4-.6 4-1.6V8" />
        <path d="M55 12c0 1 1.8 1.6 4 1.6s4-.6 4-1.6" />
      </g>
    </svg>
  );
}