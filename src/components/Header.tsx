import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo-header.webp";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Menú", href: "#menu" },
  { label: "Galería", href: "#galeria" },
  { label: "Opiniones", href: "#opiniones" },
  { label: "Contacto", href: "#contacto" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur shadow-md">
      <div className="container flex items-center justify-between py-3">
        <a href="#inicio" className="flex items-center gap-3">
          <img
            src={logo}
            alt=""
            width={56}
            height={56}
            className="h-11 w-11 shrink-0 object-contain md:h-14 md:w-14"
          />
          <span className="flex flex-col leading-none">
            <span className="font-heading text-xl md:text-2xl font-bold text-primary tracking-tight">
              Bodegón Delicia
            </span>
            <span className="font-script text-sm text-muted-foreground">Buenos Aires</span>
          </span>
        </a>

        <a
          href="https://lrg-web-developer.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:block ml-auto mr-6 text-xs text-muted-foreground hover:text-primary transition-colors"
        >
          Web diseñada por lrg-web-developer.vercel.app
        </a>

        <nav className="hidden md:flex gap-6">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-body text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          className="md:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-border bg-background pb-4">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
