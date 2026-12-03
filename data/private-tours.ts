/**
 * Layanan Private Tour: trip dengan jadwal, itinerary, dan rombongan sendiri.
 * Tambah / ubah jenis layanan di `privateTours`. Isi masih CONTOH — sesuaikan
 * dengan layanan dan ketentuan Mbolang yang sebenarnya.
 */

export type PrivateTourType = {
  id: string
  title: string
  /** One line: who it is for. */
  forWho: string
  /** Group size, shown large on the card (unit "orang" is added). */
  groupSize: string
  /** How many person icons to draw: a quick sense of scale. */
  pips: number
  description: string
  includes: string[]
  /** Card accent: "brand" (red), "ink" (dark) or "paper" (light). */
  tone: "brand" | "ink" | "paper"
}

export const privateTours: PrivateTourType[] = [
  {
    id: "keluarga",
    title: "Keluarga",
    forWho: "Liburan bareng anak, orang tua, atau keluarga besar",
    groupSize: "2–15",
    pips: 5,
    description: "Ritme santai, hotel kamar keluarga, dan itinerary yang ramah anak maupun lansia.",
    includes: ["Itinerary sesuai usia peserta", "Hotel family room", "Kendaraan & driver privat", "Tour leader khusus rombongan"],
    tone: "paper",
  },
  {
    id: "honeymoon",
    title: "Honeymoon",
    forWho: "Bulan madu atau perjalanan berdua",
    groupSize: "2",
    pips: 2,
    description: "Hotel pilihan, transfer privat, dan momen spesial yang diatur tanpa kalian repot.",
    includes: ["Hotel romantis pilihan", "Transfer bandara privat", "Dinner / pengalaman spesial", "Jadwal bebas & fleksibel"],
    tone: "brand",
  },
  {
    id: "korporat",
    title: "Korporat & Incentive",
    forWho: "Outing kantor, incentive trip, atau perjalanan bisnis",
    groupSize: "10–100+",
    pips: 12,
    description: "Dari tiket sampai gala dinner, satu PIC Mbolang mengurus semuanya untuk tim Anda.",
    includes: ["Penawaran & invoice resmi", "Gala dinner / team building", "Seragam & kit perjalanan (opsional)", "Koordinator lapangan"],
    tone: "ink",
  },
  {
    id: "komunitas",
    title: "Komunitas & Rombongan",
    forWho: "Komunitas, sekolah, arisan, atau grup teman",
    groupSize: "8–50",
    pips: 9,
    description: "Trip rombongan dengan tujuan dan tanggal pilihan kalian sendiri, bisa sambil menabung.",
    includes: ["Itinerary sesuai minat grup", "Skema pembayaran bertahap", "Bantuan dokumen & visa massal", "Tour leader Mbolang"],
    tone: "paper",
  },
]

/** What every private tour gets, shown above the cards. */
export const privatePerks = [
  "Tanggal berangkat bebas",
  "Itinerary disusun khusus",
  "Hanya rombonganmu",
  "Visa & dokumen dibantu",
]

export const budgetOptions = [
  "< Rp 10 jt / orang",
  "Rp 10–20 jt / orang",
  "Rp 20–35 jt / orang",
  "> Rp 35 jt / orang",
  "Belum tahu, minta saran",
]
