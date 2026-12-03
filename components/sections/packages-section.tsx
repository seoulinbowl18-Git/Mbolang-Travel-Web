"use client"

import * as React from "react"
import { FileCheck2, MessageCircle, Plus } from "lucide-react"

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
            <CountryBlock key={country.slug} country={country} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CountryBlock({ country }: { country: Country }) {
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
            <PackageCard key={p.id} pkg={p} country={country} />
          ))}
          <CustomCard country={country} />
        </div>
      ) : (
        <CustomCard country={country} wide />
      )}
    </div>
  )
}

/** Dashed route line with one dot per stop: the first and last are filled. */
function RouteLine({ stops, tone = "ink" }: { stops: string[]; tone?: "ink" | "paper" }) {
  const line = tone === "ink" ? "border-ink/40" : "border-paper/60"
  return (
    <ol className="relative flex justify-between" aria-label={"Rute: " + stops.join(", ")}>
      <span aria-hidden="true" className={cn("absolute inset-x-1.5 top-[5px] border-t-2 border-dashed", line)} />
      {stops.map((stop, i) => {
        const end = i === 0 || i === stops.length - 1
        return (
          <li
            key={stop + i}
            className={cn(
              "relative flex min-w-0 flex-col gap-1.5",
              i === 0 ? "items-start" : i === stops.length - 1 ? "items-end text-right" : "items-center text-center",
            )}
          >
            <span
              className={cn(
                "size-3 rounded-full border-2",
                tone === "ink" ? "border-ink" : "border-paper",
                end ? (tone === "ink" ? "bg-brand" : "bg-paper") : tone === "ink" ? "bg-white" : "bg-brand",
              )}
            />
            <span className="max-w-[6.5rem] text-xs font-semibold leading-tight">{stop}</span>
          </li>
        )
      })}
    </ol>
  )
}

/** Tear line across the card, with half-circle notches cut into both edges. */
function Perforation({ notch = "bg-paper" }: { notch?: string }) {
  return (
    <div aria-hidden="true" className="relative h-5">
      <span className={cn("absolute -left-2.5 top-0 size-5 rounded-full border-2 border-ink", notch)} />
      <span className="absolute inset-x-4 top-1/2 border-t-2 border-dashed border-ink/30" />
      <span className={cn("absolute -right-2.5 top-0 size-5 rounded-full border-2 border-ink", notch)} />
    </div>
  )
}

function PackageCard({ pkg, country }: { pkg: TourPackage; country: Country }) {
  const duration = `${pkg.days}H${pkg.nights}M`
  return (
    <article className="flex flex-col overflow-hidden border-2 border-ink bg-white">
      <div className="relative aspect-[3/2] border-b-2 border-ink bg-sand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={pkg.image} alt={`${pkg.title}, ${country.name}`} loading="lazy" className="absolute inset-0 size-full object-cover" />
        {pkg.badge && (
          <span className="absolute left-3 top-3 -rotate-2 border-2 border-ink bg-brand px-2.5 py-1 text-xs font-bold text-paper shadow-[3px_3px_0_0_var(--color-ink)]">
            {pkg.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-5">
        <h4 className="font-display text-[1.9rem] uppercase leading-[0.95]">{pkg.title}</h4>
        <div className="mt-5">
          <RouteLine stops={pkg.route} />
        </div>

        <ul className="mt-5 grid gap-1.5 text-sm font-medium">
          {pkg.highlights.map((h) => (
            <li key={h} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[7px] size-1.5 shrink-0 bg-brand" />
              {h}
            </li>
          ))}
        </ul>

        <details className="group/it mt-4 text-sm">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 border-y border-ink/15 py-2.5 font-bold marker:hidden hover:text-brand [&::-webkit-details-marker]:hidden">
            Itinerary {pkg.days} hari & yang sudah termasuk
            <Plus className="size-4 shrink-0 transition-transform group-open/it:rotate-45 motion-reduce:transition-none" />
          </summary>
          <ol className="mt-3 space-y-1.5">
            {pkg.itinerary.map((d, i) => (
              <li key={i} className="grid grid-cols-[3.25rem_1fr] gap-2">
                <span className="font-bold">Hari {i + 1}</span>
                <span className="opacity-80">{d}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 font-bold">Sudah termasuk</p>
          <ul className="mt-1 space-y-0.5 opacity-80">
            {pkg.includes.map((x) => (
              <li key={x}>+ {x}</li>
            ))}
          </ul>
        </details>
      </div>

      {/* ticket stub */}
      <div className="mt-auto">
        <Perforation />
        <div className="px-5 pb-5 pt-2">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6">
            <div>
              <dt className="text-xs font-semibold opacity-60">Durasi</dt>
              <dd className="font-display text-3xl leading-none">{duration}</dd>
            </div>
            <div className="text-right">
              <dt className="text-xs font-semibold opacity-60">Mulai dari, per orang</dt>
              <dd className="font-display text-3xl leading-none text-brand">{pkg.priceFrom ? formatRupiah(pkg.priceFrom) : "Hubungi kami"}</dd>
            </div>
          </dl>
          <p className="mt-2.5 text-xs leading-snug opacity-60">{pkg.priceNote}</p>
          <Button href={waLink(waMessages.package(pkg.title, country.name, duration))} variant="whatsapp" className="mt-4 w-full normal-case tracking-normal">
            <MessageCircle /> Tanya paket ini di WhatsApp
          </Button>
        </div>
      </div>
    </article>
  )
}

/** A blank ticket: the route is still question marks until the visitor plans it. */
function CustomCard({ country, wide }: { country: Country; wide?: boolean }) {
  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden border-2 border-ink bg-brand text-paper",
        wide && "sm:col-span-2 lg:col-span-3",
      )}
    >
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-semibold opacity-80">Private tour ke {country.name}</p>
        <h4 className="mt-3 font-display text-[2.6rem] uppercase leading-[0.92]">Rute versi kamu sendiri</h4>
        <div className="mt-8">
          <RouteLine stops={["Indonesia", "?", "?", country.name]} tone="paper" />
        </div>
        <p className="mt-8 font-medium leading-relaxed opacity-90">Cocok untuk keluarga, pasangan, kantor, atau komunitas. Kamu yang tentukan:</p>
        <ul className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
          {["Tanggal berangkat", "Tempat yang dikunjungi", "Hotel", "Jumlah peserta"].map((x) => (
            <li key={x} className="border-2 border-paper/70 px-2.5 py-1">
              {x}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-auto">
        <Perforation notch="bg-paper" />
        <div className="px-6 pb-6 pt-2">
          <Button
            href="#private-tour"
            onClick={(e) => {
              e.preventDefault()
              openPrivatePlanner({ destination: country.name })
            }}
            variant="paper"
            className="w-full normal-case tracking-normal"
          >
            Rancang private tour ke {country.name}
          </Button>
        </div>
      </div>
    </article>
  )
}
