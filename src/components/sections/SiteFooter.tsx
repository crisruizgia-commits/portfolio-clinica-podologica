import { Stethoscope } from "lucide-react";

const SiteFooter = () => (
  <footer className="bg-slate-950 text-slate-400 text-xs py-12 border-t border-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <Stethoscope className="w-5 h-5 text-sky-400" />
            <span>CLÍNICA PODOLÓGICA AVANZA</span>
          </div>
          <p className="text-slate-400 leading-relaxed text-xs">
            Clínica podológica especializada en cirugía del pie, ecografía
            avanzada y estudios biomecánicos de la pisada en Antequera (Málaga).
          </p>
        </div>

        <div>
          <h4 className="text-slate-200 font-bold text-sm mb-3">
            Especialidades
          </h4>
          <ul className="space-y-2">
            <li>
              <a href="#cirugia" className="hover:text-white transition-colors">
                Cirugía Podológica Avanzada
              </a>
            </li>
            <li>
              <a
                href="#tratamientos"
                className="hover:text-white transition-colors"
              >
                Estudio Biomecánico 3D
              </a>
            </li>
            <li>
              <a
                href="#tratamientos"
                className="hover:text-white transition-colors"
              >
                Tratamiento de Uña Encarnada
              </a>
            </li>
            <li>
              <a
                href="#tratamientos"
                className="hover:text-white transition-colors"
              >
                Quiropodia y Dermopodología
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-slate-200 font-bold text-sm mb-3">
            Contacto Antequera
          </h4>
          <ul className="space-y-2">
            <li>
              Teléfono:{" "}
              <a
                href="tel:+34952000000"
                className="text-sky-400 hover:underline"
              >
                952 00 00 00
              </a>
            </li>
            <li>
              WhatsApp:{" "}
              <a
                href="https://wa.me/34600000000"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:underline"
              >
                600 000 000
              </a>
            </li>
            <li>Email: info@clinicapodologicaavanza.com</li>
            <li>Ubicación: Avenida Principal 1, 29200 Antequera (Málaga)</li>
          </ul>
        </div>

        <div id="aviso-legal">
          <h4 className="text-slate-200 font-bold text-sm mb-3">
            Información Legal
          </h4>
          <p className="text-slate-400 text-[11px] leading-relaxed">
            Los datos personales recogidos serán tratados conforme a la
            normativa de Protección de Datos para atender sus consultas y
            gestión de citas. Puedes ejercer tus derechos de acceso,
            rectificación y supresión.
          </p>
        </div>
      </div>

      <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">
        <p>
          © {new Date().getFullYear()} Clínica Podológica Avanza Antequera.
          Todos los derechos reservados.
        </p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-slate-400">
            Aviso Legal
          </a>
          <a href="#" className="hover:text-slate-400">
            Política de Privacidad
          </a>
          <a href="#" className="hover:text-slate-400">
            Cookies
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
