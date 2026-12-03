/**
 * Cerita trip nyata. Ini yang membuktikan Mbolang benar-benar jalan.
 * PENTING: semua isi di bawah adalah CONTOH. Ganti dengan data, foto, dan
 * kutipan asli peserta (dengan izin mereka) sebelum website dipublikasikan.
 * Untuk menambah trip berikutnya, tambahkan objek baru ke `trips`.
 */

export type GalleryPhoto = {
  src: string
  alt: string
  caption: string
  /** Orientation decides the tile shape in the gallery. */
  shape: "landscape" | "portrait" | "square"
}

export type TripStory = {
  id: string
  title: string
  route: string
  date: string
  days: number
  nights: number
  participants: number
  summary: string
  /** One short paragraph per day. */
  days_log: { day: string; title: string; text: string }[]
  quotes: { text: string; name: string; from: string }[]
  gallery: GalleryPhoto[]
}

export const trips: TripStory[] = [
  {
    id: "trip-perdana-sg-my",
    title: "Trip Perdana Mbolang",
    route: "Singapura → Kuala Lumpur",
    date: "Agustus 2026",
    days: 5,
    nights: 4,
    participants: 14,
    summary:
      "Empat belas orang, sebagian besar baru pertama kali ke luar negeri. Kami berangkat dari Jakarta, menyeberang dari Singapura ke Malaysia lewat jalur darat, dan pulang dengan grup WhatsApp yang sampai sekarang masih ramai.",
    days_log: [
      { day: "Hari 1", title: "Mendarat di Changi", text: "Briefing singkat di bandara, check-in hotel, lalu sore santai di Merlion Park dan Marina Bay sampai lampu kota menyala." },
      { day: "Hari 2", title: "Gardens & Chinatown", text: "Pagi di Gardens by the Bay, siang makan di hawker center, malamnya jalan kaki keliling Chinatown." },
      { day: "Hari 3", title: "Lintas negara via darat", text: "Naik bus melewati imigrasi Woodlands–Johor. Kami dampingi tiap peserta sampai semua lolos, lalu makan malam di Jalan Alor." },
      { day: "Hari 4", title: "Batu Caves & KLCC", text: "Naik 272 anak tangga Batu Caves, foto grup di depan Petronas, dan waktu bebas untuk belanja." },
      { day: "Hari 5", title: "Pulang bareng", text: "Sarapan di kopitiam, cek ulang bagasi, dan terbang pulang dari KLIA dengan semua oleh-oleh aman." },
    ],
    quotes: [
      { text: "Pertama kali ke luar negeri dan sama sekali nggak bingung. Imigrasi, transport, makan — semua sudah diatur.", name: "Peserta 1", from: "Jakarta" },
      { text: "Yang paling berkesan itu suasananya. Datang sebagai orang asing, pulang rasanya kayak keluarga.", name: "Peserta 2", from: "Bekasi" },
    ],
    gallery: [
      { src: "/images/trip/merlion-grup.svg", alt: "Foto grup peserta di Merlion Park", caption: "Foto grup di Merlion Park", shape: "landscape" },
      { src: "/images/trip/gardens-by-the-bay.svg", alt: "Peserta di Gardens by the Bay", caption: "Gardens by the Bay", shape: "portrait" },
      { src: "/images/trip/makan-jalan-alor.svg", alt: "Makan malam bersama di Jalan Alor", caption: "Makan malam di Jalan Alor", shape: "landscape" },
      { src: "/images/trip/sarapan-kopitiam.svg", alt: "Sarapan di kopitiam", caption: "Sarapan kopitiam", shape: "square" },
      { src: "/images/trip/petronas-malam.svg", alt: "Menara Petronas di malam hari", caption: "KLCC malam hari", shape: "portrait" },
      { src: "/images/trip/batu-caves.svg", alt: "Rombongan di Batu Caves", caption: "Batu Caves", shape: "landscape" },
      { src: "/images/trip/chinatown-sg.svg", alt: "Jalan-jalan di Chinatown Singapura", caption: "Chinatown Singapura", shape: "landscape" },
      { src: "/images/trip/changi-berangkat.svg", alt: "Tiba di Bandara Changi", caption: "Tiba di Changi", shape: "landscape" },
      { src: "/images/trip/pulang-bareng.svg", alt: "Rombongan pulang bersama", caption: "Pulang bareng", shape: "landscape" },
    ],
  },
]
