import { Card, CardContent } from "@/components/ui/card";
import { galleryImages } from "@/data/clinic";

const GallerySection = () => (
  <section id="clinica" className="py-20 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-teal-700 text-xs sm:text-sm font-bold uppercase tracking-wider block mb-2">
          Nuestra Clínica
        </span>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Tecnología e Instalaciones en Antequera
        </h2>
        <p className="text-slate-600 mt-2 text-sm sm:text-base">
          Espacio diseñado para tu comodidad y seguridad sanitaria con salas de
          diagnóstico y tratamiento avanzado.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {galleryImages.map((img, index) => (
          <Card
            key={index}
            className="bg-white border-slate-200 overflow-hidden rounded-2xl shadow-sm hover:shadow-md transition-all"
          >
            <div className="h-56 overflow-hidden">
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <CardContent className="p-6">
              <h3 className="font-bold text-slate-900 text-base mb-1">
                {img.title}
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                {img.desc}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
