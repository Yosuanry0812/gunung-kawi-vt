import type { MediaKey } from "./media";

// Etika umum kunjungan pura di Bali yang berlaku di kawasan suci Gunung Kawi.
// Tidak memuat harga tiket atau jam buka karena belum diverifikasi dari pengelola.
export type VisitorIcon = "shirt" | "moon" | "hands" | "landmark" | "footprints" | "camera";

export type VisitorGuideline = {
  image: MediaKey;
  icon: VisitorIcon;
  content: Record<
    "id" | "en",
    {
      label: string;
      title: string;
      paragraphs: string[];
      tips: string[];
    }
  >;
};

export const visitorGuidelines: VisitorGuideline[] = [
  {
    image: "historyWorship",
    icon: "shirt",
    content: {
      id: {
        label: "Busana",
        title: "Berpakaian sopan dan mengenakan kain",
        paragraphs: [
          "Gunung Kawi bukan sekadar situs purbakala, melainkan kawasan suci yang masih digunakan untuk persembahyangan. Setiap pengunjung diharapkan mengenakan pakaian yang sopan, rapi, dan menutup bahu serta lutut.",
          "Kain (kamen) dan selendang yang diikat di pinggang menjadi bentuk penghormatan terhadap kesucian pura, sekaligus tanda bahwa pengunjung memahami nilai adat yang dijunjung masyarakat setempat.",
        ],
        tips: [
          "Kenakan atasan yang menutup bahu dan bawahan hingga lutut.",
          "Gunakan kamen dan selendang sebelum memasuki area pura.",
          "Tanyakan ketersediaan kain di pintu masuk bila belum membawa.",
        ],
      },
      en: {
        label: "Attire",
        title: "Dress modestly and wear a sarong",
        paragraphs: [
          "Gunung Kawi is not only an archaeological site but a sacred area that is still used for worship. Visitors are expected to wear neat, modest clothing that covers the shoulders and knees.",
          "A sarong (kamen) with a sash tied around the waist is a sign of respect for the sanctity of the temple and shows an understanding of the customs upheld by the local community.",
        ],
        tips: [
          "Wear a top that covers your shoulders and clothing to the knee.",
          "Put on a sarong and sash before entering the temple area.",
          "Ask at the entrance about sarongs if you did not bring one.",
        ],
      },
    },
  },
  {
    image: "historyNiches",
    icon: "moon",
    content: {
      id: {
        label: "Kesucian",
        title: "Memahami masa cuntaka",
        paragraphs: [
          "Dalam tradisi Hindu Bali, seseorang yang berada dalam masa cuntaka atau sebel tidak diperkenankan memasuki tempat suci. Masa ini antara lain berlaku bagi wanita yang sedang menstruasi, serta bagi mereka yang memiliki luka terbuka atau sedang berduka karena kematian keluarga.",
          "Aturan ini merupakan bagian dari keyakinan masyarakat untuk menjaga kesucian pura, sehingga pengunjung diharapkan menghormatinya dengan kesadaran pribadi.",
        ],
        tips: [
          "Wanita yang sedang menstruasi tidak memasuki area pura.",
          "Hindari masuk dengan luka yang masih terbuka atau berdarah.",
          "Bila ragu, tanyakan kepada petugas atau pemangku setempat.",
        ],
      },
      en: {
        label: "Purity",
        title: "Understanding cuntaka",
        paragraphs: [
          "In Balinese Hindu tradition, a person in a state of cuntaka (sebel) may not enter a sacred place. This applies to women during menstruation, as well as to anyone with an open, bleeding wound or in mourning after a death in the family.",
          "The rule reflects the community's belief in keeping the temple pure, and visitors are asked to respect it on their own initiative.",
        ],
        tips: [
          "Women who are menstruating do not enter the temple area.",
          "Avoid entering with an open or bleeding wound.",
          "If you are unsure, ask the staff or the local temple priest.",
        ],
      },
    },
  },
  {
    image: "introduction",
    icon: "hands",
    content: {
      id: {
        label: "Sikap",
        title: "Menjaga sikap, ucapan, dan perilaku",
        paragraphs: [
          "Di area pura, setiap orang diharapkan menjaga sikap, ucapan, dan perilaku sebagai bentuk rasa hormat terhadap tempat suci. Tidak diperbolehkan berkata kasar, berbicara dengan nada tinggi, atau berperilaku tidak pantas di dalam maupun di sekitar pura.",
          "Bila sedang berlangsung upacara, beri ruang bagi umat yang bersembahyang dan jangan memotong jalur prosesi.",
        ],
        tips: [
          "Berbicara dengan suara pelan dan bahasa yang santun.",
          "Jangan berdiri lebih tinggi dari pemangku yang memimpin doa.",
          "Hindari menginjak canang atau sesajen di jalan dan tangga.",
        ],
      },
      en: {
        label: "Conduct",
        title: "Mind your manners, words, and behaviour",
        paragraphs: [
          "In the temple area everyone is expected to watch their manners, words, and behaviour as a sign of respect for a sacred place. Rude language, raised voices, and inappropriate behaviour are not permitted inside or around the temple.",
          "When a ceremony is taking place, give worshippers space and do not cut across a procession.",
        ],
        tips: [
          "Speak quietly and courteously.",
          "Do not stand higher than the priest leading the prayer.",
          "Avoid stepping on canang offerings on paths and steps.",
        ],
      },
    },
  },
  {
    image: "historyTemples",
    icon: "landmark",
    content: {
      id: {
        label: "Pelestarian",
        title: "Merawat candi tebing yang berusia ratusan tahun",
        paragraphs: [
          "Candi-candi di Gunung Kawi dipahat langsung pada dinding cadas di tepi Sungai Pakerisan dan merupakan cagar budaya yang dilindungi. Permukaannya rapuh terhadap sentuhan, coretan, dan beban.",
          "Menjaga jarak dari pahatan, tidak memanjat, serta membawa kembali sampah adalah cara sederhana agar warisan ini tetap dapat dinikmati generasi berikutnya.",
        ],
        tips: [
          "Jangan menyentuh, memanjat, atau mencoret permukaan candi.",
          "Jaga kebersihan sungai dan pancuran air suci.",
          "Bawa kembali sampah Anda dan gunakan tempat yang tersedia.",
        ],
      },
      en: {
        label: "Preservation",
        title: "Caring for centuries-old rock-cut shrines",
        paragraphs: [
          "The shrines of Gunung Kawi were carved directly into the cliff face beside the Pakerisan River and are a protected cultural heritage site. Their surfaces are fragile and easily damaged by touch, graffiti, and weight.",
          "Keeping your distance from the carvings, not climbing them, and taking your rubbish with you are simple ways to keep this heritage for future generations.",
        ],
        tips: [
          "Do not touch, climb, or mark the surface of the shrines.",
          "Keep the river and holy water spouts clean.",
          "Take your rubbish with you or use the bins provided.",
        ],
      },
    },
  },
  {
    image: "terraces",
    icon: "footprints",
    content: {
      id: {
        label: "Perjalanan",
        title: "Bersiap menuruni lembah",
        paragraphs: [
          "Untuk mencapai candi, pengunjung menuruni ratusan anak tangga batu yang melintasi persawahan berundak menuju lembah Sungai Pakerisan, lalu menaikinya kembali saat pulang.",
          "Jalur ini dapat licin setelah hujan. Persiapkan kondisi tubuh, alas kaki, dan waktu yang cukup agar perjalanan tetap aman dan nyaman.",
        ],
        tips: [
          "Gunakan alas kaki yang nyaman dan tidak licin.",
          "Bawa air minum, terutama saat siang hari.",
          "Berkunjung pagi hari agar udara lebih sejuk dan suasana tenang.",
        ],
      },
      en: {
        label: "The journey",
        title: "Prepare to walk down into the valley",
        paragraphs: [
          "To reach the shrines, visitors walk down hundreds of stone steps past terraced rice fields into the Pakerisan River valley, then climb back up on the way out.",
          "The path can be slippery after rain. Plan for your fitness, footwear, and enough time so the visit stays safe and comfortable.",
        ],
        tips: [
          "Wear comfortable shoes with good grip.",
          "Bring drinking water, especially around midday.",
          "Visit in the morning for cooler air and a quieter atmosphere.",
        ],
      },
    },
  },
  {
    image: "hermitage",
    icon: "camera",
    content: {
      id: {
        label: "Dokumentasi",
        title: "Memotret dengan penuh hormat",
        paragraphs: [
          "Keindahan tebing, sungai, dan persawahan di Gunung Kawi mengundang untuk diabadikan. Namun, kegiatan persembahyangan dan umat yang sedang berdoa bukan objek tontonan.",
          "Utamakan izin sebelum memotret orang, jauhi pose yang tidak pantas di depan bangunan suci, dan ikuti arahan pengelola terkait penggunaan drone atau peralatan khusus.",
        ],
        tips: [
          "Minta izin sebelum memotret umat atau upacara.",
          "Hindari pose tidak pantas di depan candi dan pelinggih.",
          "Ikuti arahan pengelola untuk drone dan peralatan khusus.",
        ],
      },
      en: {
        label: "Photography",
        title: "Take photographs respectfully",
        paragraphs: [
          "The cliffs, river, and rice fields of Gunung Kawi invite you to take photographs. Prayers and the people taking part in them, however, are not a spectacle.",
          "Ask before photographing people, avoid inappropriate poses in front of sacred structures, and follow the site management's guidance on drones or special equipment.",
        ],
        tips: [
          "Ask permission before photographing worshippers or ceremonies.",
          "Avoid inappropriate poses in front of shrines and pelinggih.",
          "Follow the management's guidance on drones and special equipment.",
        ],
      },
    },
  },
];
