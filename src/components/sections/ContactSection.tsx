import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { postTrackingEvent } from "@/lib/tracking";

const ContactSection = () => {
  const { toast } = useToast();

  const [contactName, setContactName] = useState("");
  const [contactSurname, setContactNameSurname] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactAccepted, setContactAccepted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactPhone || !contactEmail) {
      toast({
        title: "Campos requeridos",
        description: "Por favor rellene nombre, teléfono y correo electrónico.",
        variant: "destructive",
      });
      return;
    }
    if (!contactAccepted) {
      toast({
        title: "Aviso Legal",
        description: "Por favor acepte las condiciones de protección de datos.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Mensaje recibido correctamente",
      description:
        "Nos pondremos en contacto con usted en breve para confirmar su cita.",
    });

    postTrackingEvent({
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "contact-form",
      formData: {
        first_name: contactName,
        last_name: contactSurname,
        phone: contactPhone,
        email: contactEmail,
        calendar_notes: contactMessage,
      },
      formLabels: {
        first_name: "Nombre",
        last_name: "Apellidos",
        phone: "Teléfono",
        email: "Correo Electrónico",
        calendar_notes: "Mensaje o Motivo de Consulta",
      },
      url: window.location.href,
      title: document.title,
      path: window.location.pathname,
      userAgent: navigator.userAgent,
      trackingId: "tk_f5155c0034d048d49a821797ab95dfe1",
      locationId: "ObS0FmfUjm0dgyh1JJpt",
      projectId: "1797015582164881239",
      sessionId: crypto.randomUUID(),
      properties: {
        deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent)
          ? "mobile"
          : "desktop",
        source: "ai_studio",
        projectId: "1797015582164881239",
        formName: "Contact Form",
      },
    });

    setContactName("");
    setContactNameSurname("");
    setContactPhone("");
    setContactEmail("");
    setContactMessage("");
    setContactAccepted(false);
  };

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950 text-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <Badge className="bg-sky-500/20 text-sky-300 border-sky-400/30 mb-2">
                  Atención Directa
                </Badge>
                <h2 className="text-3xl font-extrabold text-white tracking-tight">
                  Contactar con la Clínica
                </h2>
                <p className="text-slate-300 text-sm mt-2 leading-relaxed">
                  Estamos situados en el corazón de Antequera. Ponte en contacto
                  con nosotros para cualquier consulta o solicitud de cita
                  previa.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-800 rounded-xl text-sky-400 border border-slate-700">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-200 text-sm">
                      Dirección
                    </h4>
                    <p className="text-slate-300 text-xs mt-0.5">
                      Avenida Principal, 1
                    </p>
                    <p className="text-slate-400 text-xs">
                      29200 Antequera, Málaga
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-800 rounded-xl text-teal-400 border border-slate-700">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-200 text-sm">
                      Teléfono &amp; WhatsApp
                    </h4>
                    <a
                      href="tel:+34952000000"
                      className="text-sky-400 hover:underline font-semibold text-sm block mt-0.5"
                    >
                      952 00 00 00
                    </a>
                    <a
                      href="https://wa.me/34600000000"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 hover:underline font-semibold text-xs block mt-0.5"
                    >
                      WhatsApp: 600 000 000
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-800 rounded-xl text-emerald-400 border border-slate-700">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-200 text-sm">
                      Correo Electrónico
                    </h4>
                    <a
                      href="mailto:info@clinicapodologicaavanza.com"
                      className="text-slate-300 hover:text-white text-xs mt-0.5 block"
                    >
                      info@clinicapodologicaavanza.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-800 rounded-xl text-amber-400 border border-slate-700">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-200 text-sm">
                      Horario de Consulta
                    </h4>
                    <p className="text-slate-300 text-xs mt-0.5">
                      De Lunes a Viernes
                    </p>
                    <p className="text-slate-400 text-xs">
                      Mañanas: 09:00 - 13:30 h | Tardes: 16:30 - 20:00 h
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7 bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-xl">
              <h3 className="text-xl font-bold text-slate-900 mb-1">
                Formulario de Consulta o Cita
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                Rellene sus datos y nuestro equipo le responderá a la mayor
                brevedad.
              </p>

              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label htmlFor="c-name" className="text-xs font-semibold">
                      Nombre *
                    </Label>
                    <Input
                      id="c-name"
                      placeholder="Tu nombre"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="h-10 bg-slate-50"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label
                      htmlFor="c-surname"
                      className="text-xs font-semibold"
                    >
                      Apellidos
                    </Label>
                    <Input
                      id="c-surname"
                      placeholder="Tus apellidos"
                      value={contactSurname}
                      onChange={(e) => setContactNameSurname(e.target.value)}
                      className="h-10 bg-slate-50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label htmlFor="c-phone" className="text-xs font-semibold">
                      Teléfono *
                    </Label>
                    <Input
                      id="c-phone"
                      type="tel"
                      placeholder="Nº de teléfono"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="h-10 bg-slate-50"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="c-email" className="text-xs font-semibold">
                      Correo Electrónico *
                    </Label>
                    <Input
                      id="c-email"
                      type="email"
                      placeholder="tu@email.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="h-10 bg-slate-50"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <Label htmlFor="c-message" className="text-xs font-semibold">
                    Mensaje o Motivo de Consulta
                  </Label>
                  <textarea
                    id="c-message"
                    rows={3}
                    placeholder="Descríbanos brevemente su molestia o tratamiento de interés..."
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="w-full rounded-md border border-input bg-slate-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div className="flex items-start gap-2 pt-1">
                  <Checkbox
                    id="c-terms"
                    checked={contactAccepted}
                    onCheckedChange={(checked) =>
                      setContactAccepted(checked === true)
                    }
                    className="mt-0.5"
                  />
                  <Label
                    htmlFor="c-terms"
                    className="text-[11px] text-slate-600 leading-tight"
                  >
                    He leído y acepto el{" "}
                    <a href="#aviso-legal" className="text-sky-600 underline">
                      Aviso Legal y la Política de Privacidad
                    </a>{" "}
                    de protección de datos.
                  </Label>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-sky-600 hover:bg-sky-700 text-white font-semibold h-11 rounded-xl shadow-md"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Enviar Solicitud
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
