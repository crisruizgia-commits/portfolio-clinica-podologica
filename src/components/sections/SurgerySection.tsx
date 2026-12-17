import { Phone, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { surgeryRoomPhoto } from "@/data/clinic";

const SurgerySection = () => (
  <section
    id="cirugia"
    className="py-20 bg-slate-900 text-white relative overflow-hidden"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <Badge className="bg-sky-500/20 text-sky-300 border-sky-400/30 font-semibold px-3 py-1">
            Especialización Quirúrgica
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Cirugía Podológica en Antequera con Quirófano Equipado
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Nos dedicamos a la corrección de deformidades estructurales del pie
            mediante anestesia local y técnicas avanzadas. Poseemos sala de
            cirugía adaptada para garantizar el máximo confort y estándares
            sanitarios de asepsia.
          </p>

          <div className="space-y-4 pt-2">
            <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700 flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-sky-400 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-white text-sm">
                  Juanetes y Hallux Valgus
                </h4>
                <p className="text-xs text-slate-300 mt-0.5">
                  Corrección alineada del primer metatarsiano sin dolor
                  prolongado y con deambulación inmediata postoperatoria.
                </p>
              </div>
            </div>

            <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700 flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-teal-400 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-white text-sm">
                  Dedos en Garra, Martillo y Mazo
                </h4>
                <p className="text-xs text-slate-300 mt-0.5">
                  Eliminación del roce doloroso con el calzado y recuperación de
                  la forma anatómica natural.
                </p>
              </div>
            </div>

            <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700 flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-white text-sm">
                  Espolón Calcáneo y Fascitis Plantar
                </h4>
                <p className="text-xs text-slate-300 mt-0.5">
                  Procedimientos liberadores para casos rebeldes al tratamiento
                  conservador.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <a href="#contacto">
              <Button className="bg-sky-500 hover:bg-sky-600 text-white font-semibold h-11 px-6 rounded-xl">
                Solicitar Valoración Quirúrgica
              </Button>
            </a>
            <a
              href="tel:+34952841234"
              className="text-sm text-slate-300 hover:text-white flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-sky-400" />
              Consulta directa: 952 84 12 34
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700 group">
            <img
              src={surgeryRoomPhoto}
              alt="Gabinete y sala quirúrgica de la Clínica Podológica Avanza"
              className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-sky-400 font-bold text-xs uppercase tracking-wider block mb-1">
                Instalaciones Sanitarias Homologadas
              </span>
              <h3 className="text-lg font-bold text-white">
                Gabinete y Sala Quirúrgica en Antequera
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Ambiente esterilizado con aparatología médica de alta precisión.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default SurgerySection;
