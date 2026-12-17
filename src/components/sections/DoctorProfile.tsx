import { Phone, MapPin, UserCheck, Award, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { doctorPhoto } from "@/data/clinic";

const DoctorProfile = () => (
  <section id="doctor" className="py-16 bg-white border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-4 flex justify-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-sky-600 to-teal-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
            <div className="relative rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-xl max-w-xs">
              <img
                src={doctorPhoto}
                alt="Dr. Nombre Apellido - Graduado en Podología en Antequera"
                className="w-full h-auto object-cover object-top"
              />
              <div className="p-4 bg-slate-900 text-white text-center">
                <h3 className="font-bold text-lg text-white">
                  Dr. Nombre Apellido
                </h3>
                <p className="text-xs text-sky-400 font-medium mt-0.5">
                  Graduado en Podología
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-semibold">
            <UserCheck className="w-3.5 h-3.5 text-sky-600" />
            <span>Especialista Titulado &amp; Colegiado</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Dirección Médica: Dr. Nombre Apellido
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Al frente de la <strong>Clínica Podológica Avanza</strong> en
            Avenida Principal 1 de Antequera, el Dr. Nombre Apellido cuenta con
            una sólida trayectoria en el diagnóstico y tratamiento quirúrgico de
            las afecciones del pie, ofreciendo un trato humano, riguroso y
            adaptado a cada paciente.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700 font-medium">
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center gap-3">
              <Award className="w-5 h-5 text-sky-600 shrink-0" />
              <div>
                <span className="text-slate-500 block text-[11px]">
                  Nº Colegiado
                </span>
                <span className="font-bold text-slate-900">000000000</span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0" />
              <div>
                <span className="text-slate-500 block text-[11px]">
                  N.I.C.A. (Registro Sanitario)
                </span>
                <span className="font-bold text-slate-900">00000</span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center gap-3">
              <Phone className="w-5 h-5 text-indigo-600 shrink-0" />
              <div>
                <span className="text-slate-500 block text-[11px]">
                  Teléfono Fijo / WhatsApp
                </span>
                <span className="font-bold text-slate-900">
                  952 00 00 00 / 600 000 000
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center gap-3">
              <MapPin className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <span className="text-slate-500 block text-[11px]">
                  Ubicación
                </span>
                <span className="font-bold text-slate-900">
                  Avenida Principal, 1, Antequera
                </span>
              </div>
            </div>
          </div>

          {/* Insurances badge block */}
          <div className="p-4 bg-sky-50/70 border border-sky-100 rounded-2xl space-y-2">
            <h4 className="text-xs font-bold text-sky-900 uppercase tracking-wide">
              Compañías Médicas Atendidas:
            </h4>
            <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-700">
              <Badge
                variant="secondary"
                className="bg-white border border-slate-200 text-slate-800"
              >
                Mapfre
              </Badge>
              <Badge
                variant="secondary"
                className="bg-white border border-slate-200 text-slate-800"
              >
                Previsión Médica
              </Badge>
              <Badge
                variant="secondary"
                className="bg-white border border-slate-200 text-slate-800"
              >
                Sanisur
              </Badge>
              <Badge
                variant="secondary"
                className="bg-white border border-slate-200 text-slate-800"
              >
                Canal Salud 24
              </Badge>
              <Badge
                variant="secondary"
                className="bg-white border border-slate-200 text-slate-800"
              >
                Santa Lucía
              </Badge>
              <Badge
                variant="secondary"
                className="bg-emerald-100 text-emerald-800 border-none"
              >
                English Spoken
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default DoctorProfile;
