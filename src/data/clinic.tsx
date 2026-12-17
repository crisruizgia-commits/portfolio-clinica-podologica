import React from "react";
import {
  Activity,
  Microscope,
  Stethoscope,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";

export const doctorPhoto =
  "https://vibe.filesafe.space/1797015582164881239/assets/32acf7e4-4a6f-46c5-b2b4-0f0b20ba0672.png";

export const clinicFacadePhoto =
  "https://vibe.filesafe.space/1797015582164881239/assets/d265c830-2836-44a9-8e94-811be6c8ea1b.png";

export const surgeryRoomPhoto =
  "https://vibe.filesafe.space/1797015582164881239/assets/ac37a1fc-75d2-47e7-a1a3-129e7ad96892.png";

export const heroPhoto =
  "https://vibe.filesafe.space/1797015582164881239/assets/d7917dd0-21c4-42e3-b4b8-f070e2c90977.png";

export const galleryImages = [
  {
    src: clinicFacadePhoto,
    title: "Clínica Podológica Avanza Antequera",
    desc: "Instalaciones sanitarias en Avenida Principal, 1, Antequera (Málaga).",
  },
  {
    src: "https://vibe.filesafe.space/1797015582164881239/assets/b8504e60-5e82-4ec1-80df-3472e5061de9.png",
    title: "Estudio Biomecánico y Plataforma 3D",
    desc: "Análisis dinámico del pie para un diagnóstico exacto y plantillas hechas a medida.",
  },
  {
    src: "https://vibe.filesafe.space/1797015582164881239/assets/592a9799-415c-4557-9c3d-b7f89495af17.png",
    title: "Atención Quirúrgica y Diagnóstica",
    desc: "Ecografía de alta frecuencia y radiología digital para valoración clínica inmediata.",
  },
];

export type Treatment = {
  id: string;
  title: string;
  badge: string;
  description: string;
  details: string[];
  icon: React.ReactNode;
};

export const treatments: Treatment[] = [
  {
    id: "cirugia",
    title: "Cirugía Podológica Avanzada",
    badge: "Especialidad Principal",
    description:
      "Cirugía mínimamente invasiva (MIS) con microincisiones para una recuperación rápida y sin dolor prolongado.",
    details: [
      "Tratamiento quirúrgico de Juanetes (Hallux Valgus)",
      "Dedos en garra, en martillo y mazo",
      "Espolón calcáneo y fascitis plantar persistente",
      "Anestesia local y alta el mismo día sin ingreso hospitalario",
    ],
    icon: <Activity className="w-6 h-6 text-primary" />,
  },
  {
    id: "biomecanica",
    title: "Estudio Biomecánico de la Pisada",
    badge: "Alta Tecnología",
    description:
      "Análisis digital avanzado de la marcha mediante plataforma de presiones y escáner 3D para prevenir lesiones.",
    details: [
      "Evaluación estática y dinámica con sensores de alta precisión",
      "Diseño y fabricación de plantillas ortopédicas personalizadas",
      "Prevención de sobrecargas articulares en rodilla, cadera y columna",
      "Estudios específicos para deportistas y niños",
    ],
    icon: <Microscope className="w-6 h-6 text-primary" />,
  },
  {
    id: "quiropodia",
    title: "Quiropodia Integral",
    badge: "Cuidado Diario",
    description:
      "Tratamiento preventivo y curativo de las afecciones más habituales de la piel y uñas del pie.",
    details: [
      "Eliminación de durezas, callosidades y helomas profundos",
      "Corte y fresado profesional de uñas engrosadas",
      "Hidratación y prevención del pie diabético",
      "Tratamiento de hiperhidrosis y sudoración excesiva",
    ],
    icon: <Stethoscope className="w-6 h-6 text-primary" />,
  },
  {
    id: "unas-encarnadas",
    title: "Uña Encarnada (Onoquilocriptosis)",
    badge: "Tratamiento Definitivo",
    description:
      "Soluciones inmediatas para aliviar el dolor e infecciones recurrentes por uñas encarnadas.",
    details: [
      "Técnicas matricectomías mínimamente invasivas en consulta",
      "Solución permanente para evitar reapariciones",
      "Procedimiento indoloro bajo anestesia local focalizada",
      "Retorno a la vida normal en 24-48 horas",
    ],
    icon: <ShieldCheck className="w-6 h-6 text-primary" />,
  },
  {
    id: "hongos-papilomas",
    title: "Hongos y Papilomas (Verrugas)",
    badge: "Láser & Dermopodología",
    description:
      "Diagnóstico preciso e intervención eficaz para eliminar infecciones fúngicas y papilomas virales.",
    details: [
      "Tratamiento de Onicomicosis (hongos en las uñas)",
      "Tratamiento eficaz para verrugas plantares (papilomas)",
      "Técnicas químicas, físicas y dermopodológicas avanzadas",
      "Protocolos de desinfección preventiva",
    ],
    icon: <Sparkles className="w-6 h-6 text-primary" />,
  },
  {
    id: "deportiva-infantil",
    title: "Podología Deportiva e Infantil",
    badge: "Para Toda la Familia",
    description:
      "Atención especializada para mejorar el rendimiento de deportistas y corregir la pisada en edad de desarrollo.",
    details: [
      "Revisión y seguimiento del desarrollo del pie infantil",
      "Prevención de tendinitis, fascitis y esguinces en deportistas",
      "Estudio del calzado deportivo según la disciplina",
      "Plantillas técnicas ultraligeras y de alto confort",
    ],
    icon: <UserCheck className="w-6 h-6 text-primary" />,
  },
];

export const reviews = [
  {
    author: "María del Carmen R.",
    rating: 5,
    date: "Hace 2 semanas",
    comment:
      "Me operó de un juanete bastante molesto con cirugía de mínima incisión y el resultado ha sido sensacional. Pude caminar desde el primer día con calzado especial y sin dolores insoportables. ¡Un 10 para todo el equipo de Clínica Podológica Avanza!",
  },
  {
    author: "José Manuel G.",
    rating: 5,
    date: "Hace 1 mes",
    comment:
      "Llevaba meses sufriendo de fascitis plantar por correr. Me hicieron un estudio biomecánico con plataforma de presiones y unas plantillas personalizadas. He vuelto a entrenar sin molestias. Trato cercano y muy profesional en Antequera.",
  },
  {
    author: "Elena Moreno S.",
    rating: 5,
    date: "Hace 3 semanas",
    comment:
      "Atendieron a mi hijo por un problema de uña encarnada muy doloroso. La solución fue rápida, prácticamente indolora y definitiva. El ambiente de la clínica transmite total limpieza y confianza.",
  },
];
