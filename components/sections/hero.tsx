"use client"

import { MessageCircle, ArrowDown } from "lucide-react"

import HelixRibbonHero, { type HelixProject } from "@/components/ui/helix-ribbon-hero"
import { Button } from "@/components/ui/button"
import { countries, packages } from "@/data/packages"
import { trips } from "@/data/trips"
import { nav } from "@/lib/site"
import { waLink, waMessages } from "@/lib/whatsapp"

// The first six land in the closing grid; edit this list to change which
// countries are featured there. The others ride the ribbon with trip photos.
const GRID = ["singapura", "jepang", "korea-selatan", "turki", "prancis", "spanyol"]
// Grid caption when it should differ from the country name.
const GRID_TITLE: Record<string, string> = { prancis: "Paris" }

const featured = GRID.map((slug) => countries.find((c) => c.slug === slug)).filter((c) => c !== undefined)
const others = countries.filter((c) => !GRID.includes(c.slug))
const photos = trips[0].gallery.filter((g) => g.shape === "landscape")

const projects: HelixProject[] = [
  ...featured.map((c) => ({ src: c.image, title: GRID_TITLE[c.slug] ?? c.name })),
  ...others.map((c) => ({ src: c.image, title: c.name })),
  ...photos.map((g) => ({ src: g.src, title: g.caption })),
].slice(0, 12)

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
