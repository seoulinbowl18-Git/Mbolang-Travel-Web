"use client"

import { MessageCircle, ArrowDown } from "lucide-react"

import HelixRibbonHero, { type HelixProject } from "@/components/ui/helix-ribbon-hero"
import { Button } from "@/components/ui/button"
import { countries, packages } from "@/data/packages"
import { trips } from "@/data/trips"
import { nav } from "@/lib/site"
import { waLink, waMessages } from "@/lib/whatsapp"

// First six land in the closing grid (one per country); the rest ride the ribbon.
const projects: HelixProject[] = [
  ...countries.slice(0, 6).map((c) => ({ src: c.image, title: c.name })),
  ...trips[0].gallery.filter((g) => g.shape === "landscape").slice(0, 6).map((g) => ({ src: g.src, title: g.caption })),
]

export function Hero() {
  return (
    <HelixRibbonHero
      screens={4}
      greeting="Ayo, Mbolang"
      name="Keliling Asia"
      portrait="/images/trip/portrait.svg"
      portraitAlt="Peserta trip perdana Mbolang"
      projects={projects}
      brand="Mbolang"
      links={nav.map((n) => ({ label: n.label, href: n.href }))}
      cta={{ label: "Konsultasi WA", href: waLink(waMessages.consult) }}
      count={`( ${countries.length} negara · ${packages.length} paket )`}
      bio="Biro tour & travel yang beneran jalan: paket per negara, pendampingan visa, dan tour leader yang ikut dari berangkat sampai pulang."
      actions={
        <>
          <Button href="#paket" variant="paper" size="md">
            Lihat Paket <ArrowDown />
          </Button>
          <Button href={waLink(waMessages.general)} variant="ink" size="md">
            <MessageCircle /> Chat WhatsApp
          </Button>
        </>
      }
      scrollHint="Gulir ke bawah ↓"
      fontHref={null}
    />
  )
}
