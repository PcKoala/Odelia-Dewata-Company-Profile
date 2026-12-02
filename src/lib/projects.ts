import type { Locale } from "./i18n";
import { photo } from "./site";

export type ProjectType = "construction" | "interior" | "both";

export type Project = {
  slug: string;
  name: string;
  type: ProjectType;
  location: string;
  year: number;
  cover: string;
  gallery: string[];
  summary: Record<Locale, string>;
  scope: Record<Locale, string[]>;
};

// SAMPLE DATA: names, text and Unsplash photos are placeholders.
// Replace with Odelia Dewata's real projects and photos (put photos in /public/projects/).
export const projects: Project[] = [
  {
    slug: "villa-umalas",
    name: "Villa Umalas",
    type: "construction",
    location: "Canggu",
    year: 2025,
    cover: photo("1512917774080-9991f1c4c750"),
    gallery: [photo("1613490493576-7fde63acd811"), photo("1600596542815-ffad4c1539a9")],
    summary: {
      en: "A two-storey private villa with an open living area facing the pool, built on a narrow plot in Umalas.",
      id: "Vila pribadi dua lantai dengan ruang keluarga terbuka menghadap kolam, dibangun di lahan sempit di Umalas.",
    },
    scope: {
      en: ["Structure and foundation", "Pool and landscape", "Roof and facade", "Mechanical and electrical"],
      id: ["Struktur dan pondasi", "Kolam dan lanskap", "Atap dan fasad", "Mekanikal dan elektrikal"],
    },
  },
  {
    slug: "renon-residence",
    name: "Renon Residence",
    type: "interior",
    location: "Denpasar",
    year: 2024,
    cover: photo("1618221195710-dd6b41faaea6"),
    gallery: [photo("1586023492125-27b2c045efd7"), photo("1600607687939-ce8a6c25118c")],
    summary: {
      en: "A full interior for a family home in Renon, with custom joinery in teak and a calm, low palette.",
      id: "Interior lengkap untuk rumah keluarga di Renon, dengan furnitur custom dari kayu jati dan warna yang tenang.",
    },
    scope: {
      en: ["Space planning", "Custom furniture", "Lighting design", "Styling"],
      id: ["Tata ruang", "Furnitur custom", "Desain pencahayaan", "Styling"],
    },
  },
  {
    slug: "tegallalang-house",
    name: "Tegallalang House",
    type: "construction",
    location: "Ubud",
    year: 2023,
    cover: photo("1600585154340-be6161a56a0c"),
    gallery: [photo("1600566753190-17f0baa2a6c3"), photo("1600047509807-ba8f99d2cdde")],
    summary: {
      en: "A house set around an existing tree, with timber cladding and glass walls opening to the garden.",
      id: "Rumah yang dibangun mengelilingi pohon yang sudah ada, dengan dinding kayu dan kaca yang terbuka ke taman.",
    },
    scope: {
      en: ["Structure", "Timber cladding", "Glazing", "Landscape"],
      id: ["Struktur", "Pelapis kayu", "Kaca", "Lanskap"],
    },
  },
  {
    slug: "sanur-beach-house",
    name: "Sanur Beach House",
    type: "interior",
    location: "Sanur",
    year: 2024,
    cover: photo("1600210492486-724fe5c67fb0"),
    gallery: [photo("1600607687939-ce8a6c25118c"), photo("1586023492125-27b2c045efd7")],
    summary: {
      en: "A bright, relaxed interior for a holiday home a short walk from Sanur beach.",
      id: "Interior yang terang dan santai untuk rumah liburan yang dekat dengan pantai Sanur.",
    },
    scope: {
      en: ["Concept", "Furniture selection", "Soft furnishing", "Art and styling"],
      id: ["Konsep", "Pemilihan furnitur", "Tekstil dan kain", "Seni dan styling"],
    },
  },
  {
    slug: "uluwatu-cliff-villa",
    name: "Uluwatu Cliff Villa",
    type: "both",
    location: "Uluwatu",
    year: 2023,
    cover: photo("1582268611958-ebfd161ef9cf"),
    gallery: [photo("1571003123894-1f0594d2b5d9"), photo("1613490493576-7fde63acd811")],
    summary: {
      en: "A clifftop villa we built and furnished from empty land to the first guest stay.",
      id: "Vila di atas tebing yang kami bangun dan isi dari lahan kosong sampai tamu pertama menginap.",
    },
    scope: {
      en: ["Construction", "Interior design", "Custom furniture", "Pool and landscape"],
      id: ["Konstruksi", "Desain interior", "Furnitur custom", "Kolam dan lanskap"],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function matchesFilter(project: Pick<Project, "type">, filter: "all" | "construction" | "interior") {
  if (filter === "all") return true;
  return project.type === filter || project.type === "both";
}
