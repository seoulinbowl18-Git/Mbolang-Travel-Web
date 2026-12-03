/**
 * Business details in one place. Change these and the whole site follows.
 * TODO (Mbolang): replace the placeholder Instagram, email and address.
 */
export const site = {
  name: "Mbolang",
  tagline: "Tour & travel, konsultasi perjalanan, dan cerita trip yang nyata.",
  /** International format, digits only (62 = Indonesia). */
  whatsapp: "6281992690305",
  whatsappDisplay: "+62 819-9269-0305",
  instagram: "mbolang.trip",
  email: "halo@mbolang.id",
  address: "Jl. Contoh No. 12, Yogyakarta",
  hours: "Senin–Sabtu, 09.00–20.00 WIB",
  /** Shown in the footer copyright. */
  year: 2026,
} as const

export const nav = [
  { label: "Paket Negara", href: "#paket" },
  { label: "Private Tour", href: "#private-tour" },
  { label: "Cerita Trip", href: "#cerita" },
  { label: "Cara Pesan", href: "#cara-pesan" },
  { label: "Kontak", href: "#kontak" },
] as const
