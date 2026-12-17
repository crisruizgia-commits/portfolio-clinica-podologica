import { Phone, Mail, MapPin, Clock } from "lucide-react";

const TopBar = () => (
  <div className="bg-slate-900 text-slate-200 text-xs sm:text-sm py-2 px-4 border-b border-slate-800">
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6">
        <a
          href="tel:+34952000000"
          className="flex items-center gap-1.5 hover:text-sky-400 transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-sky-400" />
          <span className="font-semibold">952 00 00 00</span>
        </a>
        <a
          href="https://wa.me/34600000000"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-semibold">WhatsApp: 600 000 000</span>
        </a>
        <a
          href="mailto:info@clinicapodologicaavanza.com"
          className="flex items-center gap-1.5 hover:text-sky-400 transition-colors"
        >
          <Mail className="w-3.5 h-3.5 text-sky-400" />
          <span>info@clinicapodologicaavanza.com</span>
        </a>
        <div className="flex items-center gap-1.5 text-slate-300 hidden md:flex">
          <MapPin className="w-3.5 h-3.5 text-sky-400" />
          <span>Avenida Principal, 1, Antequera (Málaga)</span>
        </div>
      </div>
      <div className="flex items-center gap-4 text-xs text-slate-300">
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-sky-400" />
          Atención Presencial y Cita Previa
        </span>
      </div>
    </div>
  </div>
);

export default TopBar;
