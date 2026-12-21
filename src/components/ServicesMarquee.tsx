const servicios = ["CRM", "ERP", "PÁGINAS WEB", "APPS FULL STACK", "DIGITALIZACIÓN"];

export default function ServicesMarquee() {
  const items = [...servicios, ...servicios];

  return (
    <div className="marquee" aria-label="Servicios digitales">
      <div className="marquee-track">
        {items.map((s, i) => (
          <span key={i}>
            {s}<i aria-hidden="true">✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}