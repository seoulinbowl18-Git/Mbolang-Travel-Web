"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, Quote, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/sections/section-heading"
import { trips, type GalleryPhoto, type TripStory } from "@/data/trips"
import { waLink, waMessages } from "@/lib/whatsapp"
import { cn } from "@/lib/utils"

export function TripStorySection() {
  const trip = trips[0]
  return (
    <section id="cerita" className="border-b-2 border-ink bg-ink py-20 text-paper md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          index="02"
          label="Cerita & galeri trip"
          tone="paper"
          title={
            <>
              Bukan brosur.
              <br />
              <span className="text-brand">Ini trip kami.</span>
            </>
          }
          lede={trip.summary}
        />
        <TripFacts trip={trip} />
        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <DayLog trip={trip} />
          <Quotes trip={trip} />
        </div>
        <Gallery photos={trip.gallery} />
        <div className="mt-12 flex flex-col items-start gap-4 border-t-2 border-paper/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-3xl uppercase leading-none md:text-4xl">Mau ikut trip berikutnya?</p>
          <Button href={waLink(waMessages.firstTrip)} variant="primary" size="lg">
            Daftar lewat WhatsApp
          </Button>
        </div>
      </div>
    </section>
  )
}

function TripFacts({ trip }: { trip: TripStory }) {
  const facts = [
    { k: "Destinasi", v: trip.route },
    { k: "Waktu", v: trip.date },
    { k: "Durasi", v: `${trip.days} hari ${trip.nights} malam` },
    { k: "Peserta", v: `${trip.participants} orang` },
  ]
  return (
    <dl className="mt-12 grid grid-cols-2 border-2 border-paper lg:grid-cols-4">
      {facts.map((f, i) => (
        <div
          key={f.k}
          className={cn(
            "p-5",
            i % 2 === 1 && "border-l-2 border-paper",
            i >= 2 && "border-t-2 border-paper lg:border-t-0",
            i === 2 && "lg:border-l-2",
          )}
        >
          <dt className="text-xs font-bold uppercase tracking-widest opacity-60">{f.k}</dt>
          <dd className="mt-2 font-display text-2xl uppercase leading-tight md:text-3xl">{f.v}</dd>
        </div>
      ))}
    </dl>
  )
}

function DayLog({ trip }: { trip: TripStory }) {
  return (
    <div className="lg:col-span-7">
      <h3 className="mb-6 text-xs font-bold uppercase tracking-widest opacity-60">Catatan perjalanan</h3>
      <ol className="border-l-2 border-brand">
        {trip.days_log.map((d) => (
          <li key={d.day} className="relative pb-8 pl-6 last:pb-0">
            <span className="absolute -left-[7px] top-1.5 size-3 bg-brand" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-widest text-brand">{d.day}</p>
            <p className="mt-1 font-display text-2xl uppercase">{d.title}</p>
            <p className="mt-1 max-w-prose font-medium opacity-80">{d.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Quotes({ trip }: { trip: TripStory }) {
  return (
    <div className="space-y-6 lg:col-span-5">
      <h3 className="text-xs font-bold uppercase tracking-widest opacity-60">Kata peserta</h3>
      {trip.quotes.map((q) => (
        <figure key={q.name} className="border-2 border-paper p-6">
          <Quote className="size-8 text-brand" aria-hidden="true" />
          <blockquote className="mt-3 text-lg font-semibold leading-snug">“{q.text}”</blockquote>
          <figcaption className="mt-4 text-xs font-bold uppercase tracking-widest opacity-60">
            {q.name} · {q.from}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

const shapeClass: Record<GalleryPhoto["shape"], string> = {
  landscape: "aspect-[3/2]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
}

function Gallery({ photos }: { photos: GalleryPhoto[] }) {
  const [open, setOpen] = React.useState<number | null>(null)
  const close = React.useCallback(() => setOpen(null), [])
  const step = React.useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length])

  React.useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      if (e.key === "ArrowRight") step(1)
      if (e.key === "ArrowLeft") step(-1)
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, close, step])

  return (
    <div className="mt-20">
      <div className="mb-6 flex items-end justify-between">
        <h3 className="font-display text-4xl uppercase md:text-5xl">Galeri trip</h3>
        <p className="text-xs font-bold uppercase tracking-widest opacity-60">{photos.length} foto</p>
      </div>
      {/* CSS columns keep each photo at its own ratio, nothing gets cropped oddly */}
      <div className="columns-2 gap-3 md:columns-3 md:gap-4">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setOpen(i)}
            className="group mb-3 block w-full break-inside-avoid text-left md:mb-4"
            aria-label={`Buka foto: ${p.caption}`}
          >
            <span className={cn("relative block overflow-hidden border-2 border-paper bg-paper/10", shapeClass[p.shape])}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.alt} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
            </span>
            <span className="mt-2 flex justify-between text-[11px] font-bold uppercase tracking-wide">
              <span>{p.caption}</span>
              <span className="opacity-60">
                {i + 1}/{photos.length}
              </span>
            </span>
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[open].caption}
          className="fixed inset-0 z-[60] flex flex-col bg-ink/95 p-4 text-paper sm:p-8"
          onClick={close}
        >
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest">
            <span>
              {open + 1}/{photos.length} · {photos[open].caption}
            </span>
            <button type="button" onClick={close} className="grid size-10 place-items-center border-2 border-paper" aria-label="Tutup galeri" autoFocus>
              <X className="size-5" />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center py-4" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photos[open].src} alt={photos[open].alt} className="max-h-full max-w-full border-2 border-paper object-contain" />
          </div>
          <div className="flex justify-center gap-3" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => step(-1)} className="grid size-12 place-items-center border-2 border-paper hover:bg-paper hover:text-ink" aria-label="Foto sebelumnya">
              <ChevronLeft />
            </button>
            <button type="button" onClick={() => step(1)} className="grid size-12 place-items-center border-2 border-paper hover:bg-paper hover:text-ink" aria-label="Foto berikutnya">
              <ChevronRight />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
