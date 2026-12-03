import { MessageCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/sections/section-heading"
import { waLink, waMessages } from "@/lib/whatsapp"

const steps = [
  {
    title: "Pilih paket / negara",
    text: "Lihat paket per negara di atas, atau ceritakan rencana trip impianmu kalau mau custom.",
  },
  {
    title: "Diskusi via WhatsApp",
    text: "Kami jelaskan jadwal, harga final, dan apa saja yang termasuk. Tanya sepuasnya, tanpa biaya.",
  },
  {
    title: "DP & persiapan dokumen",
    text: "Bayar DP untuk kunci kursi. Kami bantu cek paspor, urus visa bila perlu, dan kirim checklist barang bawaan.",
  },
  {
    title: "Berangkat!",
    text: "Kumpul di bandara bersama tour leader Mbolang. Kamu tinggal menikmati perjalanan.",
  },
]

export function HowToBook() {
  return (
    <section id="cara-pesan" className="border-b-2 border-ink bg-brand py-20 text-paper md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          index="04"
          label="Cara pesan"
          title={
            <>
              Empat langkah,
              <br />
              tanpa ribet.
            </>
          }
          lede="Transparan dari awal: harga, apa yang termasuk, dan jadwal pembayaran dikirim tertulis sebelum kamu bayar apa pun."
          className="[&_h2]:text-paper"
        />

        <ol className="mt-14 grid gap-0 border-2 border-paper sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="flex flex-col border-paper p-6 [&:not(:first-child)]:border-t-2 sm:[&:nth-child(2)]:border-l-2 sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(4)]:border-l-2 lg:[&:not(:first-child)]:border-l-2 lg:[&:not(:first-child)]:border-t-0"
            >
              <span className="font-display text-7xl leading-none md:text-8xl">0{i + 1}</span>
              <h3 className="mt-6 font-display text-2xl uppercase leading-tight">{s.title}</h3>
              <p className="mt-2 font-medium opacity-90">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href={waLink(waMessages.general)} variant="ink" size="lg">
            <MessageCircle /> Mulai chat sekarang
          </Button>
          <Button href={waLink(waMessages.visa)} variant="outline" size="lg">
            Konsultasi visa & dokumen
          </Button>
        </div>
      </div>
    </section>
  )
}
