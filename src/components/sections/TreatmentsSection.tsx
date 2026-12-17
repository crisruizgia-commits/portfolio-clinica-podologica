import { CheckCircle2, ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { treatments } from "@/data/clinic";

const TreatmentsSection = () => (
  <section id="tratamientos" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sky-600 text-xs sm:text-sm font-bold uppercase tracking-wider block mb-2">
          Nuestros Servicios Podológicos
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Especialidades y Tratamientos del Pie
        </h2>
        <p className="text-slate-600 mt-3 text-base">
          Atención clínica integral desde el cuidado quiropódico preventivo
          hasta las intervenciones quirúrgicas avanzadas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {treatments.map((treatment) => (
          <Card
            key={treatment.id}
            className="bg-slate-50/70 border border-slate-200/80 rounded-2xl hover:border-sky-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            <CardHeader className="p-6 pb-4">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                  {treatment.icon}
                </div>
                <Badge
                  variant="secondary"
                  className="bg-sky-100 text-sky-800 border-none font-semibold text-[11px]"
                >
                  {treatment.badge}
                </Badge>
              </div>
              <CardTitle className="text-xl font-bold text-slate-900">
                {treatment.title}
              </CardTitle>
              <CardDescription className="text-slate-600 text-sm mt-2 leading-relaxed">
                {treatment.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 pt-0 space-y-3">
              <ul className="space-y-2 border-t border-slate-200/60 pt-4">
                {treatment.details.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <a
                  href="#contacto"
                  className="inline-flex items-center text-xs font-bold text-sky-700 hover:text-sky-800"
                >
                  Pedir información sobre {treatment.title.toLowerCase()}
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default TreatmentsSection;
