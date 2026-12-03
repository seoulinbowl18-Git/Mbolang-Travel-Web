import { site } from "@/lib/site"

/** wa.me link with a prefilled message. */
export function waLink(message: string, phone: string = site.whatsapp) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

/** Ready-made openers, so every CTA starts the chat with context. */
export const waMessages = {
  general: "Halo Mbolang! Saya mau tanya-tanya soal paket trip. 🙌",
  consult: "Halo Mbolang! Saya mau konsultasi rencana perjalanan saya.",
  visa: "Halo Mbolang! Saya mau konsultasi soal visa & dokumen perjalanan.",
  custom: "Halo Mbolang! Saya mau bikin trip private/custom untuk rombongan saya.",
  firstTrip: "Halo Mbolang! Saya lihat cerita trip perdananya. Kapan ada trip berikutnya?",
  package: (title: string, country: string, duration: string) =>
    `Halo Mbolang! Saya tertarik dengan paket *${title}* (${country}, ${duration}).\n\nBoleh minta info jadwal terdekat, harga terbaru, dan apa saja yang sudah termasuk? Terima kasih!`,
  privateTour: (d: {
    type: string
    destination: string
    pax: string
    month: string
    days: string
    budget: string
    notes: string
  }) =>
    [
      "Halo Mbolang! Saya mau rencanakan *Private Tour*.",
      "",
      `• Jenis: ${d.type}`,
      `• Tujuan: ${d.destination}`,
      `• Jumlah peserta: ${d.pax} orang`,
      `• Perkiraan berangkat: ${d.month || "belum pasti"}`,
      `• Durasi: ${d.days ? d.days + " hari" : "belum pasti"}`,
      `• Budget: ${d.budget}`,
      ...(d.notes.trim() ? [`• Catatan: ${d.notes.trim()}`] : []),
      "",
      "Mohon dibantu susun itinerary & penawarannya. Terima kasih!",
    ].join("\n"),
  country: (country: string) => `Halo Mbolang! Saya mau tanya paket trip ke ${country}. Ada jadwal terdekat?`,
}
