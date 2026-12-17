import { Phone, CheckCircle2, Calendar, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroPhoto } from "@/data/clinic";

const HeroSection = () => (
  <section
    id="inicio"
    className="relative bg-slate-900 text-white overflow-hidden py-16 lg:py-24 group"
  >
    <div className="absolute inset-0 z-0">
      <img
        src={heroPhoto}
        alt="Clínica Podológica Avanza en Antequera"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/85 via-slate-900/75 to-sky-950/80 transition-opacity duration-700 group-hover:from-slate-900/50 group-hover:via-slate-900/35 group-hover:to-sky-950/40"></div>
    </div>
    <div className="absolute -top-40 -right-40 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl pointer-events-none"></div>
    <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl pointer-events-none"></div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-12 space-y-6 text-center lg:text-left max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/20 text-sky-300 text-xs sm:text-sm font-medium">
          <Award className="w-4 h-4 text-sky-400" />
          <span>Clínica de Podología de Referencia en Antequera</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Cirugía Podológica Avanzada y{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400">
            Salud Integral del Pie
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
          Especialistas dedicados exclusivamente al estudio, diagnóstico
          ecográfico y tratamiento definitivo de las patologías del pie en
          Antequera. Mínima incisión, rápida recuperación y atención médica
          personalizada.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <a href="#contacto">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-sky-500 to-teal-600 hover:from-sky-600 hover:to-teal-700 text-white font-semibold text-base px-8 h-12 rounded-xl shadow-lg shadow-sky-500/25"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Solicitar Cita Previa
            </Button>
          </a>
          <a href="tel:+34952000000">
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-slate-700 hover:bg-slate-800 text-slate-100 font-semibold text-base px-8 h-12 rounded-xl"
            >
              <Phone className="w-5 h-5 mr-2 text-sky-400" />
              Llamar: 952 00 00 00
            </Button>
          </a>
        </div>

        {/* Badges / Benefits Grid */}
        <div className="pt-8 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 gap-4 text-left">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-slate-200">
                Quirófano Propio
              </h4>
              <p className="text-[11px] text-slate-400">Equipamiento moderno</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-slate-200">
                Ecografía Avanzada
              </h4>
              <p className="text-[11px] text-slate-400">
                Diagnóstico en directo
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5 col-span-2 sm:col-span-1">
            <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-slate-200">
                Radiología Digital
              </h4>
              <p className="text-[11px] text-slate-400">Máxima precisión</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
