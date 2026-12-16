const dientes = [0, 45, 90, 135, 180, 225, 270, 315];

export default function ErpIcon() {
  return (
    <svg className="icon icon-erp" viewBox="0 0 32 24" aria-hidden="true">
      <g className="gear gear-a">
        <circle cx="8" cy="12" r="5.5" />
        <circle cx="8" cy="12" r="2" />
        {dientes.map((a) => (
          <line key={a} x1="8" y1="6.5" x2="8" y2="4.5" transform={`rotate(${a} 8 12)`} />
        ))}
      </g>
      <g className="gear gear-b">
        <circle cx="24" cy="12" r="4.5" />
        <circle cx="24" cy="12" r="1.6" />
        {dientes.map((a) => (
          <line key={a} x1="24" y1="7.5" x2="24" y2="6" transform={`rotate(${a} 24 12)`} />
        ))}
      </g>
    </svg>
  );
}