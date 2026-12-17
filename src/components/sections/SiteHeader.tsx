import { useState } from "react";
import { Phone, Stethoscope, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#tratamientos", label: "Tratamientos" },
  { href: "#cirugia", label: "Cirugía Podológica" },
  { href: "#clinica", label: "Instalaciones" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#contacto", label: "Contacto" },
];

const SiteHeader = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-600 to-teal-600 flex items-center justify-center text-white shadow-md shadow-sky-600/20 group-hover:scale-105 transition-transform">
            <Stethoscope className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 block leading-tight">
              CLÍNICA PODOLÓGICA{" "}
              <span className="text-sky-600 font-extrabold">AVANZA</span>
            </span>
            <span className="text-[11px] tracking-wider uppercase text-teal-700 font-semibold block">
              CIRUGÍA &amp; PODOLOGÍA AVANZADA ANTEQUERA
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-700">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-sky-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-3">
          <a href="tel:+34952841234">
            <Button className="bg-sky-600 hover:bg-sky-700 text-white shadow-md shadow-sky-600/20 font-semibold rounded-full px-5">
              <Phone className="w-4 h-4 mr-2" />
              Pedir Cita
            </Button>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Abrir menú"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-800 font-medium hover:text-sky-600"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a href="tel:+34952841234" className="w-full block">
              <Button className="w-full bg-sky-600 hover:bg-sky-700 text-white font-semibold">
                <Phone className="w-4 h-4 mr-2" />
                Llamar 952 84 12 34
              </Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default SiteHeader;
