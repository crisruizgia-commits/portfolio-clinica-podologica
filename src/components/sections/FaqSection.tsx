import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FaqSection = () => (
  <section className="py-16 bg-slate-50 border-y border-slate-200">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Preguntas Frecuentes
        </h2>
        <p className="text-slate-600 text-sm mt-1">
          Respuestas a las dudas más comunes sobre la atención podológica y
          cirugía del pie.
        </p>
      </div>

      <Accordion type="single" collapsible className="space-y-3">
        <AccordionItem
          value="item-1"
          className="bg-white border border-slate-200 rounded-xl px-5"
        >
          <AccordionTrigger className="font-bold text-slate-900 text-sm sm:text-base hover:no-underline">
            ¿La cirugía podológica requiere ingreso hospitalario?
          </AccordionTrigger>
          <AccordionContent className="text-slate-600 text-xs sm:text-sm leading-relaxed pb-4">
            En la inmensa mayoría de casos se trata de cirugía ambulatoria bajo
            anestesia local. El paciente regresa a su domicilio el mismo día
            caminando con un calzado posquirúrgico especial.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="item-2"
          className="bg-white border border-slate-200 rounded-xl px-5"
        >
          <AccordionTrigger className="font-bold text-slate-900 text-sm sm:text-base hover:no-underline">
            ¿En qué consiste el estudio biomecánico de la pisada?
          </AccordionTrigger>
          <AccordionContent className="text-slate-600 text-xs sm:text-sm leading-relaxed pb-4">
            Realizamos una exploración articular y muscular minuciosamente en
            camilla, seguida del análisis de presiones en plataforma digital 3D
            tanto en estático como en carrera/marcha para detectar
            descompensaciones.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="item-3"
          className="bg-white border border-slate-200 rounded-xl px-5"
        >
          <AccordionTrigger className="font-bold text-slate-900 text-sm sm:text-base hover:no-underline">
            ¿Cómo puedo solicitar mi cita previa en Antequera?
          </AccordionTrigger>
          <AccordionContent className="text-slate-600 text-xs sm:text-sm leading-relaxed pb-4">
            Puedes llamarnos directamente al 952 00 00 00 o al WhatsApp 600 000
            000, utilizar el formulario de llamada o enviar tus datos a través
            de nuestro formulario web.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  </section>
);

export default FaqSection;
