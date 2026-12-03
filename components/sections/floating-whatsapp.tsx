"use client"

import * as React from "react"
import { MessageCircle, X } from "lucide-react"

import { waLink, waMessages } from "@/lib/whatsapp"
import { cn } from "@/lib/utils"

const topics = [
  { label: "Tanya paket trip", message: waMessages.general },
  { label: "Konsultasi rencana perjalanan", message: waMessages.consult },
  { label: "Visa & dokumen", message: waMessages.visa },
  { label: "Trip private / rombongan", message: waMessages.custom },
]

/** Floating WhatsApp button; opens a small menu so each chat starts with the right topic. */
export function FloatingWhatsApp() {
  const [open, setOpen] = React.useState(false)
  // stays out of the way of the hero (which has its own WA buttons) until the visitor scrolls
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => {
      const v = window.scrollY > window.innerHeight * 0.5
      setVisible(v)
      if (!v) setOpen(false)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <div
      className={cn(
        "fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 transition-all duration-300 sm:bottom-6 sm:right-6",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
      aria-hidden={!visible}
    >
      <div
        id="wa-menu"
        className={cn(
          "w-72 origin-bottom-right border-2 border-ink bg-paper text-ink shadow-[6px_6px_0_0_var(--color-ink)] transition-all duration-200",
          open ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0",
        )}
        aria-hidden={!open}
      >
        <p className="border-b-2 border-ink bg-wa px-4 py-3 text-sm font-bold uppercase tracking-wide text-white">Chat Mbolang · mau bahas apa?</p>
        <ul>
          {topics.map((t) => (
            <li key={t.label} className="border-ink/15 [&:not(:first-child)]:border-t">
              <a
                href={waLink(t.message)}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between px-4 py-3 text-sm font-semibold hover:bg-sand"
              >
                {t.label} <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="wa-menu"
        aria-label={open ? "Tutup menu WhatsApp" : "Chat WhatsApp"}
        className="flex h-14 items-center gap-2 border-2 border-ink bg-wa px-5 font-bold uppercase tracking-wide text-white shadow-[4px_4px_0_0_var(--color-ink)] transition-transform hover:-translate-y-0.5"
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
        <span className="hidden text-sm sm:inline">{open ? "Tutup" : "Chat WA"}</span>
      </button>
    </div>
  )
}
