import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ValueSection = () => (
  <section className="py-16 bg-slate-50 border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <Badge
          variant="outline"
          className="text-sky-700 border-sky-300 bg-sky-50 mb-2"
        >
          Excelencia Médica en Antequera
        </Badge>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          ¿Por qué elegir Clínica Podológica Avanza?
        </h2>
        <p className="text-slate-600 mt-2 text-sm sm:text-base">
          Aportamos una experiencia consolidada en el diagnóstico y tratamiento
          quirúrgico de las dolencias del pie con instalaciones de última
          generación.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="bg-white border-slate-200/80 shadow-sm hover:shadow-md transition-shadow rounded-2xl p-6">
          <div className="w-12 h-11 rounded-xl bg-sky-100 flex items-center justify-center text-sky-700 font-bold text-lg mb-4">
            01
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">
            Cirugía Mínimamente Invasiva
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Intervenciones con microincisiones sin necesidad de fijación
            metálica en la mayoría de casos. Menos dolor postoperatorio y rápida
            incorporación a la actividad diaria.
          </p>
        </Card>

        <Card className="bg-white border-slate-200/80 shadow-sm hover:shadow-md transition-shadow rounded-2xl p-6">
          <div className="w-12 h-11 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-lg mb-4">
            02
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">
            Ecografía &amp; Radiología Digital
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Contamos con tecnología diagnóstica por imagen integrada en la
            propia consulta para valorar ligamentos, tendones, articulaciones y
            espolones al instante.
          </p>
        </Card>

        <Card className="bg-white border-slate-200/80 shadow-sm hover:shadow-md transition-shadow rounded-2xl p-6">
          <div className="w-12 h-11 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-lg mb-4">
            03
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">
            Tratamiento 100% Personalizado
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            No aplicamos soluciones genéricas. Cada paciente recibe un estudio
            riguroso de la marcha y un plan terapéutico adaptado a su ritmo de
            vida y edad.
          </p>
        </Card>
      </div>
    </div>
  </section>
);

export default ValueSection;
