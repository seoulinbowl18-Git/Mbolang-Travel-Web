"use client"

import * as React from "react"
import { CalendarDays, Check, FileCheck2, MessageCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/sections/section-heading"
import { openPrivatePlanner } from "@/components/sections/private-tour"
import { countries, formatRupiah, packages, packagesByCountry, type Country, type TourPackage } from "@/data/packages"
import { waLink, waMessages } from "@/lib/whatsapp"
import { cn } from "@/lib/utils"

const ALL = "semua"

export function PackagesSection() {
  const [active, setActive] = React.useState<string>(ALL)
  const shown = active === ALL ? countries : countries.filter((c) => c.slug === active)
  // running number across all cards, editorial "01/07" style
  const order = new Map(packages.map((p, i) => [p.id, i + 1]))

  return (
    <section id="paket" className="border-b-2 border-ink bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          index="01"
          label="Paket per negara"
          title={
            <>
              Pilih negara,
              <br />
              <span className="text-brand">kami atur sisanya.</span>
            </>
          }
          lede="Semua paket bisa disesuaikan: tanggal, jumlah peserta, hotel, sampai trip private untuk keluarga atau kantor. Harga di bawah adalah estimasi — detail terbaru kami kirim lewat WhatsApp."
        />

        {/* country filter */}
        <div className="sticky top-16 z-20 -mx-4 mt-12 border-y-2 border-ink bg-paper px-4 sm:-mx-6 sm:px-6">
          <div className="no-scrollbar flex gap-2 overflow-x-auto py-3" role="tablist" aria-label="Filter negara">
            {[{ slug: ALL, name: "Semua" }, ...countries].map((c) => {
              const count = c.slug === ALL ? packages.length : packagesByCountry(c.slug).length
              const on = active === c.slug
              return (
                <button
                  key={c.slug}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(c.slug)}
                  className={cn(
                    "shrink-0 border-2 border-ink px-4 py-2 text-xs font-bold uppercase tracking-wide transition-colors",
                    on ? "bg-ink text-paper" : "bg-transparent hover:bg-sand",
                  )}
                >
                  {c.name} <span className="opacity-60">({count})</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-12 space-y-20">
          {shown.map((country) => (
            <CountryBlock key={country.slug} country={country} order={order} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CountryBlock({ country, order }: { country: Country; order: Map<string, number> }) {
  const list = packagesByCountry(country.slug)
  return (
    <div id={`negara-${country.slug}`}>
      <div className="mb-6 flex flex-col gap-4 border-b-2 border-ink pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="font-display text-5xl uppercase leading-none md:text-7xl">{country.name}</h3>
          <p className="mt-3 max-w-xl font-medium opacity-80">{country.tagline}</p>
        </div>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <p className="inline-flex items-center gap-2 text-sm font-semibold">
            <FileCheck2 className="size-4 text-brand" /> {country.docNote}
          </p>
          <a
            href={waLink(waMessages.country(country.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold uppercase underline decoration-2 underline-offset-4 hover:text-brand"
          >
            Tanya trip ke {country.name} →
          </a>
        </div>
      </div>

      {list.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <PackageCard key={p.id} pkg={p} country={country} n={order.get(p.id) ?? 0} />
          ))}
          <CustomCard country={country} />
        </div>
      ) : (
        <CustomCard country={country} wide />
      )}
    </div>
  )
}

function PackageCard({ pkg, country, n }: { pkg: TourPackage; country: Country; n: number }) {
  const duration = `${pkg.days}H${pkg.nights}M`
  return (
    <article className="group flex flex-col border-2 border-ink bg-white">
      <div className="relative aspect-[3/2] overflow-hidden border-b-2 border-ink bg-sand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pkg.image}
          alt={`${pkg.title} — ${country.name}`}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {pkg.badge && (
          <span className="absolute left-3 top-3 bg-brand px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-paper">
            {pkg.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wide">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4" /> {pkg.days} hari {pkg.nights} malam
          </span>
          <span className="opacity-60">
            {String(n).padStart(2, "0")}/{String(packages.length).padStart(2, "0")}
          </span>
        </div>
        <h4 className="mt-3 font-display text-3xl uppercase leading-[0.95]">{pkg.title}</h4>

        <ul className="mt-4 space-y-1.5 text-sm font-medium">
          {pkg.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-brand" /> {h}
            </li>
          ))}
        </ul>

        <details className="mt-4 border-t border-ink/15 pt-3 text-sm">
          <summary className="cursor-pointer select-none font-bold uppercase tracking-wide hover:text-brand">
            Itinerary & sudah termasuk
          </summary>
          <ol className="mt-3 space-y-1">
            {pkg.itinerary.map((d, i) => (
              <li key={i} className="flex gap-3">
                <span className="w-12 shrink-0 font-bold">Hari {i + 1}</span>
                <span className="opacity-80">{d}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 font-bold">Termasuk:</p>
          <p className="opacity-80">{pkg.includes.join(" · ")}</p>
        </details>

        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3 border-t-2 border-ink pt-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wide opacity-60">Mulai dari</p>
              <p className="font-display text-3xl leading-none">{pkg.priceFrom ? formatRupiah(pkg.priceFrom) : "Hubungi kami"}</p>
            </div>
            <span className="text-right text-[11px] font-bold uppercase opacity-60">/ orang*</span>
          </div>
          <p className="mt-2 text-xs leading-snug opacity-60">*{pkg.priceNote}</p>
          <Button
            href={waLink(waMessages.package(pkg.title, country.name, duration))}
            variant="whatsapp"
            className="mt-4 w-full"
          >
            <MessageCircle /> Tanya paket via WA
          </Button>
        </div>
      </div>
    </article>
  )
}

function CustomCard({ country, wide }: { country: Country; wide?: boolean }) {
  return (
    <article className={cn("flex flex-col justify-between gap-6 border-2 border-ink bg-brand p-6 text-paper", wide && "sm:col-span-2 lg:col-span-3")}>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest opacity-80">Trip private / custom</p>
        <h4 className="mt-3 font-display text-4xl uppercase leading-[0.95]">
          Mau ke {country.name} dengan jadwal sendiri?
        </h4>
        <p className="mt-3 font-medium opacity-90">
          Rombongan keluarga, kantor, atau komunitas — kami susun itinerary, hotel, dan dokumen sesuai kebutuhan dan budget.
        </p>
      </div>
      <Button
        href="#private-tour"
        onClick={(e) => {
          e.preventDefault()
          openPrivatePlanner({ destination: country.name })
        }}
        variant="paper"
        className="w-full"
      >
        Rancang private tour
      </Button>
    </article>
  )
}
