import { AtSign, Clock, Mail, MapPin, MessageCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { nav, site } from "@/lib/site"
import { waLink, waMessages } from "@/lib/whatsapp"

export function ContactFooter() {
  const items = [
    { icon: MessageCircle, label: "WhatsApp", value: site.whatsappDisplay, href: waLink(waMessages.general) },
    { icon: AtSign, label: "Instagram", value: "@" + site.instagram, href: `https://instagram.com/${site.instagram}` },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Kantor", value: site.address },
    { icon: Clock, label: "Jam layanan", value: site.hours },
  ]

  return (
    <footer id="kontak" className="bg-paper">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-widest">
              <span className="bg-ink px-2 py-1 text-paper">05</span>Kontak
            </p>
            <h2 className="font-display text-[clamp(3rem,9vw,7.5rem)] uppercase leading-[0.9] tracking-tight">
              Sudah kebayang
              <br />
              <span className="text-brand">mau ke mana?</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg font-medium opacity-80">
              Kirim pesan, kami balas di jam layanan. Belum punya tujuan pasti juga nggak apa-apa — kita cari bareng.
            </p>
            <Button href={waLink(waMessages.consult)} variant="whatsapp" size="lg" className="mt-8">
              <MessageCircle /> Konsultasi gratis via WA
            </Button>
          </div>

          <ul className="border-2 border-ink lg:col-span-5">
            {items.map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <>
                  <Icon className="size-5 shrink-0 text-brand" />
                  <span className="flex-1">
                    <span className="block text-[11px] font-bold uppercase tracking-widest opacity-60">{label}</span>
                    <span className="block font-semibold">{value}</span>
                  </span>
                </>
              )
              return (
                <li key={label} className="border-ink [&:not(:first-child)]:border-t-2">
                  {href ? (
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-4 p-5 hover:bg-sand">
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 p-5">{inner}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="bg-ink text-paper">
        <div className="mx-auto max-w-7xl px-4 pb-28 pt-10 sm:px-6 md:pb-10">
          <p className="font-display text-[clamp(4.5rem,22vw,18rem)] uppercase leading-[0.8] tracking-tight text-brand">{site.name}</p>
          <div className="mt-8 flex flex-col gap-4 text-xs font-bold uppercase tracking-widest md:flex-row md:items-center md:justify-between">
            <nav className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Navigasi footer">
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="hover:text-brand">
                  {n.label}
                </a>
              ))}
            </nav>
            <p className="opacity-60">
              © {site.year} {site.name} · {site.tagline}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
