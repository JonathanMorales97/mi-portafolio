export default function Rocket() {
  return (
    <svg className="rocket" viewBox="0 0 24 24" aria-hidden="true">
      <path className="rocket-body" d="M12 2c3 2 5 5.5 5 9.5L14 15h-4L7 11.5C7 7.5 9 4 12 2z" />
      <circle className="rocket-window" cx="12" cy="9" r="2" />
      <path className="rocket-fin" d="M9 15l-2 5 4-2M15 15l2 5-4-2" />
      <path className="rocket-flame" d="M11 20h2l-1 3z" />
    </svg>
  );
}