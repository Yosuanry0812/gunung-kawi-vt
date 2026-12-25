// Temporary, licensed Gunung Kawi photographs; replace src with your own verified documentation.
// Keep dedicated slots empty when the matching subject or panorama has not been photographed.
export const media = {
  hero: {
    src: "/images/reference/gunung-kawi-07.webp",
    path: "/images/home/hero-gunung-kawi.jpg",
    id: "GK01",
  },
  introduction: {
    src: "/images/reference/gunung-kawi-02.webp",
    path: "/images/home/pakerisan-valley.jpg",
    id: "GK02",
  },
  east: {
    src: "/images/reference/gunung-kawi-07.webp",
    path: "/images/home/candi-timur.jpg",
    id: "P05",
  },
  west: {
    src: "/images/reference/gunung-kawi-01.webp",
    path: "/images/home/candi-barat.jpg",
    id: "P04",
  },
  river: {
    src: null,
    path: "/images/location/sungai-pakerisan.jpg",
    id: "P03",
  },
  hermitage: {
    src: "/images/history/ceruk-pertapaan.webp",
    path: "/images/history/pertapaan.jpg",
    id: "P06",
    alt: {
      id: "Ceruk pertapaan yang dipahat pada tebing cadas di Gunung Kawi.",
      en: "A hermitage niche carved into the rock cliff at Gunung Kawi.",
    },
  },
  rice: {
    src: "/images/reference/gunung-kawi-rice-fields.webp",
    path: "/images/location/persawahan.jpg",
    id: "P08",
  },
  history: {
    src: "/images/history/latar-belakang-sejarah.webp",
    path: "/images/history/candi-tebing.jpg",
    id: "GK03",
    alt: {
      id: "Lima candi tebing Gunung Kawi di dalam ceruk pahatan, dengan pancuran air dan taman di depannya.",
      en: "Five rock-cut shrines of Gunung Kawi in carved niches, with water spouts and a garden in front.",
    },
  },
  historyTemples: {
    src: "/images/reference/gunung-kawi-08.webp",
    path: "/images/history/kelompok-candi.jpg",
    id: "GK04",
  },
  historyNiches: {
    src: "/images/reference/gunung-kawi-05.webp",
    path: "/images/history/ceruk-candi.jpg",
    id: "GK05",
  },
  historyWorship: {
    src: "/images/reference/gunung-kawi-06.webp",
    path: "/images/history/pancuran-air.jpg",
    id: "GK06",
  },
  location: {
    src: "/images/location/latar-belakang-lokasi.webp",
    path: "/images/location/latar.jpg",
    id: "GK08",
  },
  tourBackdrop: {
    src: "/images/virtual-tour/latar-belakang-vt.webp",
    path: "/images/virtual-tour/latar.jpg",
    id: "GK09",
  },
  locationPhoto: {
    src: "/images/location/jalur-menuju-pura.webp",
    path: "/images/location/jalur-pura.jpg",
    id: "GK10",
    alt: {
      id: "Jalan setapak di tepi kolam berpancuran menuju bangunan pura beratap ijuk di kawasan Gunung Kawi.",
      en: "A stone path beside a spouted water channel leading to thatch-roofed temple buildings at Gunung Kawi.",
    },
  },
  templePath: {
    src: "/images/information/jalur-pura-terang.webp",
    path: "/images/information/jalur-pura.jpg",
    id: "GK11",
    alt: {
      id: "Jalan setapak dan kolam berpancuran di depan bangunan pura beratap ijuk, dengan pohon tinggi di bawah langit biru.",
      en: "A stone path and spouted water channel before thatch-roofed temple buildings, with a tall tree under a blue sky.",
    },
  },
  terraces: {
    src: "/images/reference/gunung-kawi-terraces.webp",
    path: "/images/location/sawah-berundak.jpg",
    id: "GK07",
  },
  tour: { src: null, path: "/images/virtual-tour/preview.jpg", id: "360°" },
} satisfies Record<
  string,
  {
    src: string | null;
    path: string;
    id: string;
    alt?: { id: string; en: string };
  }
>;
export type MediaKey = keyof typeof media;

// Latar khusus layar potret: tajam di ponsel tanpa mengunduh versi lanskap penuh.
const phone = "(max-aspect-ratio: 3/5)";
const anyPortrait = "(orientation: portrait)";
const fullPortrait = "(max-width: 600px) 390px, 100vw";
export const portraitBackdrops: Partial<
  Record<MediaKey, { src: string; media: string; sizes: string }>
> = {
  hero: {
    src: "/images/reference/gunung-kawi-07-portrait.webp",
    media: phone,
    sizes: "60vh",
  },
  history: {
    src: "/images/history/latar-belakang-sejarah-portrait.webp",
    media: phone,
    sizes: "60vh",
  },
  historyTemples: {
    src: "/images/reference/gunung-kawi-08-portrait.webp",
    media: phone,
    sizes: "60vh",
  },
  location: {
    src: "/images/location/latar-belakang-lokasi.webp",
    media: anyPortrait,
    sizes: fullPortrait,
  },
  tourBackdrop: {
    src: "/images/virtual-tour/latar-belakang-vt.webp",
    media: anyPortrait,
    sizes: fullPortrait,
  },
};
