export const SITE_URL = "https://casadocondedental.es";

export const clinic = {
  name: "Clínica Dental Casado Conde",
  shortName: "Casado Conde",
  legalName: "Casado Conde Dental, S.L.",
  taxId: "B21960984",
  healthRegistry: "NICA 67600",
  url: `${SITE_URL}/`,
  phone: {
    display: "629 63 58 75",
    e164: "+34629635875",
  },
  whatsappNumber: "34629635875",
  email: "info@casadocondedental.es",
  address: {
    street: "Paseo Independencia 41",
    postalCode: "21002",
    locality: "Huelva",
    region: "Huelva",
    country: "ES",
  },
  geo: {
    latitude: 37.263,
    longitude: -6.9529,
  },
  mapsUrl:
    "https://maps.google.com/?q=Paseo+Independencia+41,+21002+Huelva,+España",
  googleProfileUrl: "https://share.google/JokvR7MehsOLQkmDZ",
  instagramUrl: "https://www.instagram.com/casadocondedental",
  logoUrl: `${SITE_URL}/apple-touch-icon.png`,
  ogImage: {
    url: "https://res.cloudinary.com/dvjb4do4c/image/upload/v1784631635/featured.png",
    width: 1200,
    height: 630,
  },
  hours: [
    {
      label: "Lunes a Jueves",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      ranges: [
        ["09:30", "13:30"],
        ["16:00", "20:00"],
      ],
    },
    {
      label: "Viernes",
      days: ["Friday"],
      ranges: [["09:00", "15:00"]],
    },
  ],
} as const;

export const analytics = {
  gtmId: "GTM-T46KZ2PT",
  ga4Id: "G-NQLL9RFCVP",
  adsId: "AW-18215916125",
  adsWhatsappConversion: "AW-18215916125/IZv5CImPgcgcEN2kg-5D",
} as const;

export type DoctorId = "carmen" | "gema";

export interface Doctor {
  id: DoctorId;
  name: string;
  jobTitle: string;
  specialties: string;
  bio: string;
  education: string;
  image: string;
  imageAlt: string;
  knowsAbout: string[];
}

export const doctors: Record<DoctorId, Doctor> = {
  carmen: {
    id: "carmen",
    name: "Dra. Carmen Casado Conde",
    jobTitle: "Odontóloga y Cirujana Oral",
    specialties: "Odontología General. Cirugía Oral",
    bio: "Especialista en odontología conservadora, familiar y comunitaria. Cirujana oral e implantóloga.",
    education:
      "Grado en Odontología y Máster en Cirugía Bucal, Universidad de Sevilla.",
    image: "v1754848803/carmen_qwyzs3.jpg",
    imageAlt: "Dra. Carmen Casado Conde - Odontóloga y Cirujana Oral en Huelva",
    knowsAbout: [
      "Odontología general",
      "Cirugía oral",
      "Implantología",
      "Odontología conservadora",
    ],
  },
  gema: {
    id: "gema",
    name: "Dra. Gema Casado Conde",
    jobTitle: "Odontóloga, Endodoncista y Estética Dental",
    specialties: "Odontología General. Estética Dental. Endodoncia",
    bio: "Experta en endodoncia y tratamientos estéticos avanzados.",
    education:
      "Licenciada en Odontología, Universidad de Sevilla. Experta en Endodoncia y Estética Dental.",
    image: "v1754848803/Gema_fjrfwz.jpg",
    imageAlt:
      "Dra. Gema Casado Conde - Especialista en Endodoncia y Estética Dental en Huelva",
    knowsAbout: [
      "Odontología general",
      "Endodoncia",
      "Estética dental",
      "Carillas dentales",
    ],
  },
};

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${clinic.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function formatHours(ranges: readonly (readonly string[])[]): string {
  return ranges.map(([from, to]) => `${from} a ${to}`).join(" y ");
}

const CLOUDINARY_BASE = "https://res.cloudinary.com/dvjb4do4c/image/upload";

export function cloudinary(path: string, transforms = "f_auto,q_auto"): string {
  return `${CLOUDINARY_BASE}/${transforms}/${path}`;
}

export const clinicImages = {
  waitingRoom: {
    path: "v1754731152/P1222138_ctrixw.jpg",
    alt: "Sala de espera de la Clínica Dental Casado Conde en Huelva",
  },
  office: {
    path: "v1754731151/P1222083_idaa2v.jpg",
    alt: "Despacho de dirección de la clínica dental en Huelva",
  },
  facilities: {
    path: "v1754731151/P1222154_fx5knp.jpg",
    alt: "Instalaciones modernas de la clínica dental Casado Conde",
  },
  surgery: {
    path: "v1754849293/gabinete_occh7o.jpg",
    alt: "Gabinete dental equipado con tecnología avanzada",
  },
  xray: {
    path: "v1754731150/P1222073_glxb3z.jpg",
    alt: "Equipo de rayos X dental de última generación",
  },
  team: {
    path: "v1754732647/P1211574_lsdrk4.jpg",
    alt: "Equipo profesional de la Clínica Dental Casado Conde",
  },
} as const;

export type ClinicImageKey = keyof typeof clinicImages;
