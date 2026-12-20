import Link from "next/link";

const links = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#proceso", label: "Proceso" },
  { href: "/#contacto", label: "Contacto" },
  { href: "/blog", label: "Blog" },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="brand">Jonathan Morales</Link>
        <nav className="site-nav" aria-label="Navegación principal">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}