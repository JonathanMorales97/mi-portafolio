const dientes = [0, 45, 90, 135, 180, 225, 270, 315];

export default function ErpIcon() {
  return (
    <svg className="icon icon-erp" viewBox="0 0 36 24" aria-hidden="true">
      <g className="gear gear-a">
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="2.2" />
        {dientes.map((a) => (
          <line key={a} x1="12" y1="5" x2="12" y2="3" transform={`rotate(${a} 12 12)`} />
        ))}
      </g>
      <g className="gear gear-b">
        <circle cx="27" cy="12" r="6.5" />
        <circle cx="27" cy="12" r="2" />
        {dientes.map((a) => (
          <line key={a} x1="27" y1="5.5" x2="27" y2="3.5" transform={`rotate(${a} 27 12)`} />
        ))}
      </g>
    </svg>
  );
}