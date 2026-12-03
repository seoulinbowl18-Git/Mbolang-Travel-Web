/**
 * Paket perjalanan per negara.
 * Tambah negara: tambahkan entri di `countries`.
 * Tambah paket: tambahkan entri di `packages` dengan `country` = slug negara.
 * Harga adalah estimasi per orang; perbarui sesuai penawaran terbaru.
 */

export type Country = {
  slug: string
  name: string
  /** Short line under the country name. */
  tagline: string
  /** Visa / document note for Indonesian passport holders (keep it short, verify before publishing). */
  docNote: string
  image: string
}

export type TourPackage = {
  id: string
  country: Country["slug"]
  title: string
  /** Main stops, in order. Shown as the route line on the card. */
  route: string[]
  days: number
  nights: number
  /** Estimated price per person in rupiah, or null for "hubungi kami". */
  priceFrom: number | null
  priceNote: string
  highlights: string[]
  itinerary: string[]
  includes: string[]
  image: string
  /** Shows a small tag on the card. */
  badge?: string
}

export const countries: Country[] = [
  {
    slug: "singapura",
    name: "Singapura",
    tagline: "Rapi, aman, dan pas buat trip luar negeri pertama.",
    docNote: "Paspor WNI bebas visa kunjungan singkat.",
    image: "/images/destinasi/singapura.svg",
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    tagline: "Kuliner juara dan kota yang ramah di kantong.",
    docNote: "Paspor WNI bebas visa kunjungan singkat.",
    image: "/images/destinasi/malaysia.svg",
  },
  {
    slug: "jepang",
    name: "Jepang",
    tagline: "Kota futuristik, kuil tua, dan Fuji di musim terbaiknya.",
    docNote: "Perlu visa / e-Paspor terdaftar — kami bantu urus.",
    image: "/images/destinasi/jepang.svg",
  },
  {
    slug: "korea-selatan",
    name: "Korea Selatan",
    tagline: "Hanbok di istana, jajanan Myeongdong, dan musim gugur Nami.",
    docNote: "Perlu visa — kami dampingi dari dokumen sampai jadwal.",
    image: "/images/destinasi/korea-selatan.svg",
  },
  {
    slug: "thailand",
    name: "Thailand",
    tagline: "Kuil berkilau, pasar malam, dan pantai yang bikin betah.",
    docNote: "Paspor WNI bebas visa kunjungan singkat.",
    image: "/images/destinasi/thailand.svg",
  },
  {
    slug: "vietnam",
    name: "Vietnam",
    tagline: "Teluk Ha Long, kopi susu, dan kota tua Hoi An.",
    docNote: "Paspor WNI bebas visa kunjungan singkat.",
    image: "/images/destinasi/vietnam.svg",
  },
  {
    slug: "turki",
    name: "Turki",
    tagline: "Istanbul dua benua, balon udara Cappadocia, dan teras putih Pamukkale.",
    docNote: "Perlu e-Visa Turki — kami bantu ajukan online.",
    image: "/images/destinasi/turki.svg",
  },
  {
    slug: "prancis",
    name: "Prancis",
    tagline: "Menara Eiffel, Louvre, dan sore santai di tepi Sungai Seine.",
    docNote: "Perlu visa Schengen — kami dampingi dari berkas sampai jadwal wawancara.",
    image: "/images/destinasi/prancis.svg",
  },
  {
    slug: "spanyol",
    name: "Spanyol",
    tagline: "Sagrada Familia, tapas Barcelona, dan megahnya Madrid.",
    docNote: "Perlu visa Schengen — kami dampingi dari berkas sampai jadwal wawancara.",
    image: "/images/destinasi/spanyol.svg",
  },
]

export const packages: TourPackage[] = [
  {
    id: "sg-my-5h4m",
    country: "singapura",
    title: "Singapura + Kuala Lumpur",
    route: ["Singapura", "Johor", "Kuala Lumpur"],
    days: 5,
    nights: 4,
    priceFrom: 6_900_000,
    priceNote: "Estimasi per orang, min. 10 peserta, belum termasuk tiket pesawat.",
    highlights: ["Merlion Park & Marina Bay", "Gardens by the Bay", "Bus lintas negara ke KL", "Petronas & Batu Caves"],
    itinerary: ["Tiba di Changi, Merlion & Marina Bay", "Sentosa & Gardens by the Bay", "Bus ke Kuala Lumpur, Jalan Alor", "Batu Caves, KLCC, belanja", "Pulang dari KLIA"],
    includes: ["Hotel bintang 3", "Bus lintas negara", "Tour leader Mbolang", "Tiket masuk sesuai itinerary"],
    image: "/images/trip/merlion-grup.svg",
    badge: "Rute trip perdana",
  },
  {
    id: "sg-3h2m",
    country: "singapura",
    title: "Singapura Hemat",
    route: ["Marina Bay", "Sentosa", "Chinatown"],
    days: 3,
    nights: 2,
    priceFrom: 3_900_000,
    priceNote: "Estimasi per orang, belum termasuk tiket pesawat.",
    highlights: ["Merlion & Esplanade", "Chinatown & Little India", "Universal Studios (opsional)"],
    itinerary: ["Tiba, city tour sore", "Sentosa / USS (opsional)", "Belanja oleh-oleh, pulang"],
    includes: ["Hotel 2 malam", "Kartu transportasi", "Tour leader"],
    image: "/images/destinasi/singapura.svg",
  },
  {
    id: "my-4h3m",
    country: "malaysia",
    title: "Kuala Lumpur – Genting – Melaka",
    route: ["Kuala Lumpur", "Genting", "Melaka"],
    days: 4,
    nights: 3,
    priceFrom: 4_500_000,
    priceNote: "Estimasi per orang, belum termasuk tiket pesawat.",
    highlights: ["Menara Petronas", "Genting Highlands", "Kota tua Melaka", "Kuliner Jalan Alor"],
    itinerary: ["Tiba di KL, KLCC malam", "Batu Caves & Genting", "Day trip Melaka", "Belanja, pulang"],
    includes: ["Hotel bintang 3", "Transport privat", "Tour leader"],
    image: "/images/destinasi/malaysia.svg",
  },
  {
    id: "jp-7h6m",
    country: "jepang",
    title: "Golden Route Tokyo – Fuji – Kyoto – Osaka",
    route: ["Tokyo", "Fuji", "Kyoto", "Osaka"],
    days: 7,
    nights: 6,
    priceFrom: 18_500_000,
    priceNote: "Estimasi per orang, belum termasuk tiket pesawat & visa.",
    highlights: ["Asakusa & Shibuya", "Danau Kawaguchiko (view Fuji)", "Fushimi Inari & Gion", "Dotonbori Osaka"],
    itinerary: ["Tiba di Tokyo", "Tokyo city tour", "Kawaguchiko & Fuji", "Shinkansen ke Kyoto", "Kyoto & Nara", "Osaka", "Pulang dari Kansai"],
    includes: ["Hotel 6 malam", "Tiket Shinkansen", "Bantuan dokumen visa", "Tour leader"],
    image: "/images/destinasi/jepang.svg",
    badge: "Favorit musim semi",
  },
  {
    id: "kr-6h5m",
    country: "korea-selatan",
    title: "Seoul – Nami – Everland",
    route: ["Seoul", "Nami", "Everland"],
    days: 6,
    nights: 5,
    priceFrom: 14_900_000,
    priceNote: "Estimasi per orang, belum termasuk tiket pesawat & visa.",
    highlights: ["Gyeongbokgung pakai hanbok", "Pulau Nami", "Everland", "Myeongdong & Hongdae"],
    itinerary: ["Tiba di Incheon", "Istana & Bukchon", "Nami & Petite France", "Everland", "Belanja & kuliner", "Pulang"],
    includes: ["Hotel 5 malam", "Sewa hanbok", "Pendampingan visa", "Tour leader"],
    image: "/images/destinasi/korea-selatan.svg",
  },
  {
    id: "th-4h3m",
    country: "thailand",
    title: "Bangkok – Pattaya",
    route: ["Bangkok", "Pattaya"],
    days: 4,
    nights: 3,
    priceFrom: 4_900_000,
    priceNote: "Estimasi per orang, belum termasuk tiket pesawat.",
    highlights: ["Grand Palace & Wat Arun", "Pasar terapung", "Pantai Pattaya", "Pasar malam"],
    itinerary: ["Tiba, Asiatique", "Grand Palace & Wat Arun", "Pattaya & Coral Island", "Belanja, pulang"],
    includes: ["Hotel bintang 3", "Transport privat", "Tour leader"],
    image: "/images/destinasi/thailand.svg",
  },
  {
    id: "vn-5h4m",
    country: "vietnam",
    title: "Hanoi – Ha Long Bay",
    route: ["Hanoi", "Ha Long", "Ninh Binh"],
    days: 5,
    nights: 4,
    priceFrom: 7_500_000,
    priceNote: "Estimasi per orang, belum termasuk tiket pesawat.",
    highlights: ["Menginap di kapal Ha Long", "Old Quarter Hanoi", "Ninh Binh", "Egg coffee"],
    itinerary: ["Tiba di Hanoi", "Ha Long Bay cruise", "Kembali ke Hanoi", "Ninh Binh", "Pulang"],
    includes: ["Hotel + 1 malam kapal", "Transport privat", "Tour leader"],
    image: "/images/destinasi/vietnam.svg",
  },
  {
    id: "tr-9h7m",
    country: "turki",
    title: "Istanbul – Cappadocia – Pamukkale",
    route: ["Istanbul", "Cappadocia", "Pamukkale", "Efesus"],
    days: 9,
    nights: 7,
    priceFrom: 14_900_000,
    priceNote: "Estimasi per orang, belum termasuk tiket pesawat & e-Visa. Balon udara opsional.",
    highlights: ["Hagia Sophia & Blue Mosque", "Cruise Selat Bosphorus", "Balon udara Cappadocia (opsional)", "Pamukkale & Efesus"],
    itinerary: [
      "Tiba di Istanbul",
      "Hagia Sophia, Blue Mosque, Grand Bazaar",
      "Bosphorus cruise, terbang ke Cappadocia",
      "Cappadocia: Göreme & kota bawah tanah",
      "Balon udara (opsional), menuju Konya",
      "Pamukkale & Hierapolis",
      "Efesus & Kuşadası",
      "Kembali ke Istanbul, belanja",
      "Pulang dari Istanbul",
    ],
    includes: ["Hotel bintang 4 + 1 malam hotel gua", "Penerbangan domestik Istanbul–Cappadocia", "Bantuan e-Visa", "Tour leader"],
    image: "/images/destinasi/turki.svg",
    badge: "Baru",
  },
  {
    id: "eu-paris-spanyol-10h8m",
    country: "prancis",
    title: "Eropa: Paris – Barcelona – Madrid",
    route: ["Paris", "Barcelona", "Madrid"],
    days: 10,
    nights: 8,
    priceFrom: 32_900_000,
    priceNote: "Estimasi per orang, belum termasuk tiket pesawat internasional & visa Schengen.",
    highlights: ["Menara Eiffel & cruise Sungai Seine", "Museum Louvre", "Sagrada Familia & Park Güell", "Plaza Mayor & Istana Kerajaan Madrid"],
    itinerary: [
      "Tiba di Paris",
      "Eiffel, Arc de Triomphe, Champs-Élysées",
      "Louvre & cruise Sungai Seine",
      "Versailles / waktu bebas",
      "Terbang ke Barcelona",
      "Sagrada Familia, Park Güell, La Rambla",
      "Kereta cepat ke Madrid",
      "Istana Kerajaan & Plaza Mayor",
      "Day trip Toledo / belanja",
      "Pulang dari Madrid",
    ],
    includes: ["Hotel bintang 3–4", "Penerbangan Paris–Barcelona", "Kereta cepat Barcelona–Madrid", "Pendampingan visa Schengen", "Tour leader"],
    image: "/images/destinasi/prancis.svg",
    badge: "Eropa 2 negara",
  },
  {
    id: "fr-paris-6h4m",
    country: "prancis",
    title: "Paris Romantis",
    route: ["Paris", "Versailles"],
    days: 6,
    nights: 4,
    priceFrom: 21_500_000,
    priceNote: "Estimasi per orang, belum termasuk tiket pesawat & visa Schengen.",
    highlights: ["Menara Eiffel", "Louvre & Montmartre", "Istana Versailles", "Cruise Sungai Seine"],
    itinerary: ["Tiba di Paris", "Eiffel & Champs-Élysées", "Louvre & Montmartre", "Versailles", "Belanja, pulang"],
    includes: ["Hotel bintang 3", "Tiket masuk sesuai itinerary", "Pendampingan visa Schengen", "Tour leader"],
    image: "/images/destinasi/prancis.svg",
  },
  {
    id: "es-7h5m",
    country: "spanyol",
    title: "Spanyol: Barcelona – Madrid – Toledo",
    route: ["Barcelona", "Madrid", "Toledo"],
    days: 7,
    nights: 5,
    priceFrom: 24_500_000,
    priceNote: "Estimasi per orang, belum termasuk tiket pesawat & visa Schengen.",
    highlights: ["Sagrada Familia", "Park Güell & La Rambla", "Istana Kerajaan Madrid", "Kota tua Toledo"],
    itinerary: ["Tiba di Barcelona", "Sagrada Familia & Park Güell", "La Rambla & Gothic Quarter", "Kereta cepat ke Madrid", "Madrid city tour", "Day trip Toledo", "Pulang dari Madrid"],
    includes: ["Hotel bintang 3–4", "Kereta cepat Barcelona–Madrid", "Pendampingan visa Schengen", "Tour leader"],
    image: "/images/destinasi/spanyol.svg",
  },
]

export const formatRupiah = (n: number) =>
  "Rp " + (n >= 1_000_000 ? (n / 1_000_000).toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " jt" : n.toLocaleString("id-ID"))

export const packagesByCountry = (slug: string) => packages.filter((p) => p.country === slug)
