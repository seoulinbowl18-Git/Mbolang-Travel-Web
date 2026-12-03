"use client"

import * as React from "react"
import { Briefcase, Check, Heart, Send, UserRound, Users, UsersRound, type LucideIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/sections/section-heading"
import { countries } from "@/data/packages"
import { budgetOptions, privatePerks, privateTours, type PrivateTourType } from "@/data/private-tours"
import { waLink, waMessages } from "@/lib/whatsapp"
import { cn } from "@/lib/utils"

/** Other sections can open the planner pre-filled: dispatch this event with optional detail. */
export const PLAN_EVENT = "mbolang:plan-private"
export type PlanDetail = { type?: string; destination?: string }

export function openPrivatePlanner(detail: PlanDetail = {}) {
  window.dispatchEvent(new CustomEvent<PlanDetail>(PLAN_EVENT, { detail }))
}

const icons: Record<string, LucideIcon> = {
  keluarga: Users,
  honeymoon: Heart,
  korporat: Briefcase,
  komunitas: UsersRound,
}

const OTHER = "Lainnya / belum tahu"

export function PrivateTourSection() {
  const [type, setType] = React.useState(privateTours[0].id)
  const [destination, setDestination] = React.useState(countries[0].name)
  const plannerRef = React.useRef<HTMLDivElement>(null)

  const focusPlanner = React.useCallback((d: PlanDetail) => {
    if (d.type) setType(d.type)
    if (d.destination) setDestination(d.destination)
    plannerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [])

  // let package cards elsewhere on the page open the planner with a destination
  React.useEffect(() => {
    const on = (e: Event) => focusPlanner((e as CustomEvent<PlanDetail>).detail ?? {})
    window.addEventListener(PLAN_EVENT, on)
    return () => window.removeEventListener(PLAN_EVENT, on)
  }, [focusPlanner])

  return (
    <section id="private-tour" className="border-b-2 border-ink bg-sand py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          index="02"
          label="Private tour"
          title={
            <>
              Trip kamu,
              <br />
              <span className="text-brand">aturanmu sendiri.</span>
            </>
          }
          lede="Pilih tujuan, tanggal, dan teman perjalananmu. Kami susun itinerary, hotel, transport, sampai dokumen — khusus untuk rombonganmu."
        />

        <ul className="mt-10 grid grid-cols-2 border-2 border-ink bg-paper md:grid-cols-4">
          {privatePerks.map((perk, i) => (
            <li
              key={perk}
              className={cn(
                "flex items-center gap-2 p-3 text-xs font-bold uppercase tracking-wide sm:p-4 sm:text-sm",
                i % 2 === 1 && "border-l-2 border-ink",
                i >= 2 && "border-t-2 border-ink md:border-t-0",
                i === 2 && "md:border-l-2",
              )}
            >
              <Check className="size-4 shrink-0 text-brand" /> {perk}
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {privateTours.map((t) => (
            <PrivateCard key={t.id} tour={t} onPlan={() => focusPlanner({ type: t.id })} />
          ))}
        </div>

        <div ref={plannerRef} className="scroll-mt-20">
          <Planner type={type} setType={setType} destination={destination} setDestination={setDestination} />
        </div>
      </div>
    </section>
  )
}

const toneClass: Record<PrivateTourType["tone"], { card: string; muted: string; pip: string; btn: "primary" | "paper" }> = {
  paper: { card: "bg-paper text-ink", muted: "text-ink/60", pip: "text-ink", btn: "primary" },
  brand: { card: "bg-brand text-paper", muted: "text-paper/75", pip: "text-paper", btn: "paper" },
  ink: { card: "bg-ink text-paper", muted: "text-paper/65", pip: "text-brand", btn: "paper" },
}

function PrivateCard({ tour, onPlan }: { tour: PrivateTourType; onPlan: () => void }) {
  const Icon = icons[tour.id] ?? Users
  const tone = toneClass[tour.tone]
  return (
    <article className={cn("flex flex-col border-2 border-ink", tone.card)}>
      {/* group size is what sets these apart, so it leads */}
      <div className="border-b-2 border-current/20 p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="flex items-center gap-2 text-base font-bold leading-tight">
            <Icon className="size-5 shrink-0" strokeWidth={2.4} /> {tour.title}
          </h3>
        </div>
        <p className="mt-6 flex items-baseline gap-2">
          <span className="whitespace-nowrap font-display text-6xl leading-[0.85] xl:text-7xl">{tour.groupSize}</span>
          <span className={cn("text-sm font-semibold", tone.muted)}>orang</span>
        </p>
        <div className={cn("mt-4 flex flex-wrap", tone.pip)} aria-hidden="true">
          {Array.from({ length: tour.pips }, (_, i) => (
            <UserRound key={i} className="size-3.5" strokeWidth={2.8} />
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-semibold leading-snug">{tour.forWho}</p>
        <p className={cn("mt-2 text-sm leading-relaxed", tone.muted)}>{tour.description}</p>
        <ul className="mt-5 grid gap-1.5 text-sm font-medium">
          {tour.includes.map((x) => (
            <li key={x} className="flex gap-2.5">
              <Check className={cn("mt-0.5 size-4 shrink-0", tour.tone === "paper" ? "text-brand" : "")} /> {x}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <p className={cn("mb-3 text-sm", tone.muted)}>Harga disusun sesuai rencanamu.</p>
          <Button onClick={onPlan} variant={tone.btn} className="w-full normal-case tracking-normal">
            Rencanakan trip {tour.title.split(" ")[0].toLowerCase()}
          </Button>
        </div>
      </div>
    </article>
  )
}

const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"]
const fmtMonth = (v: string) => {
  const [y, m] = v.split("-").map(Number)
  return y && m ? `${MONTHS[m - 1]} ${y}` : ""
}

const field = "mt-1.5 h-12 w-full border-2 border-ink bg-white px-3 font-semibold text-ink outline-none focus:border-brand"
const label = "block text-xs font-bold uppercase tracking-widest"

function Planner({
  type,
  setType,
  destination,
  setDestination,
}: {
  type: string
  setType: (v: string) => void
  destination: string
  setDestination: (v: string) => void
}) {
  const [pax, setPax] = React.useState("4")
  const [month, setMonth] = React.useState("")
  const [days, setDays] = React.useState("")
  const [budget, setBudget] = React.useState(budgetOptions[budgetOptions.length - 1])
  const [notes, setNotes] = React.useState("")

  const typeTitle = privateTours.find((t) => t.id === type)?.title ?? type
  const href = waLink(
    waMessages.privateTour({ type: typeTitle, destination, pax: pax || "?", month: fmtMonth(month), days, budget, notes }),
  )

  return (
    <div className="mt-16 grid border-2 border-ink lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-8 border-b-2 border-ink bg-ink p-6 text-paper md:p-8 lg:col-span-5 lg:border-b-0 lg:border-r-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand">Perencana private tour</p>
          <h3 className="mt-3 font-display text-5xl uppercase leading-[0.92] md:text-6xl">
            Ceritakan rencanamu,
            <br />
            kami susun sisanya.
          </h3>
          <p className="mt-4 max-w-md font-medium opacity-80">
            Isi beberapa hal di samping. Tombol di bawah membuka WhatsApp dengan pesan yang sudah rapi — tinggal kirim.
          </p>
        </div>
        <ol className="space-y-3 text-sm font-semibold">
          {["Kirim rencana via WhatsApp", "Kami kirim draf itinerary & penawaran", "Revisi sampai pas, lalu DP"].map((s, i) => (
            <li key={s} className="flex items-center gap-3">
              <span className="grid size-8 shrink-0 place-items-center bg-brand font-display text-lg">{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      </div>

      <form
        className="grid grid-cols-2 gap-4 bg-paper p-5 sm:gap-5 sm:p-6 md:p-8 lg:col-span-7"
        onSubmit={(e) => {
          e.preventDefault()
          window.open(href, "_blank", "noopener,noreferrer")
        }}
      >
        <fieldset className="col-span-2">
          <legend className={label}>Jenis private tour</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {privateTours.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setType(t.id)}
                aria-pressed={type === t.id}
                className={cn(
                  "border-2 border-ink px-3 py-2 text-xs font-bold uppercase tracking-wide transition-colors",
                  type === t.id ? "bg-ink text-paper" : "bg-white hover:bg-sand",
                )}
              >
                {t.title}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="col-span-2">
          <span className={label}>Tujuan</span>
          <select className={field} value={destination} onChange={(e) => setDestination(e.target.value)}>
            {countries.map((c) => (
              <option key={c.slug}>{c.name}</option>
            ))}
            <option>{OTHER}</option>
          </select>
        </label>

        <label>
          <span className={label}>Jumlah peserta</span>
          <input className={field} type="number" inputMode="numeric" min={1} max={500} value={pax} onChange={(e) => setPax(e.target.value)} required />
        </label>
        <label>
          <span className={label}>Durasi (hari)</span>
          <input className={field} type="number" inputMode="numeric" min={1} max={60} placeholder="mis. 7" value={days} onChange={(e) => setDays(e.target.value)} />
        </label>
        <label className="col-span-2 sm:col-span-1">
          <span className={label}>Perkiraan berangkat</span>
          <input className={field} type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
        </label>
        <label className="col-span-2 sm:col-span-1">
          <span className={label}>Budget</span>
          <select className={field} value={budget} onChange={(e) => setBudget(e.target.value)}>
            {budgetOptions.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label className="col-span-2">
          <span className={label}>Catatan (opsional)</span>
          <textarea
            className={cn(field, "h-24 resize-none py-2")}
            placeholder="mis. ada lansia, mau lihat sakura, hotel dekat stasiun…"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            maxLength={500}
          />
        </label>

        <Button type="submit" variant="whatsapp" size="lg" className="col-span-2">
          <Send /> Kirim rencana via WhatsApp
        </Button>
      </form>
    </div>
  )
}
