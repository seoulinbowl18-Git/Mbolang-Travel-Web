"use client"

import * as React from "react"
import { Menu, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { nav, site } from "@/lib/site"
import { waLink, waMessages } from "@/lib/whatsapp"
import { cn } from "@/lib/utils"

/**
 * Compact header that slides in once the hero (which has its own top bar)
 * has scrolled away, so navigation is always one tap from anywhere.
 */
export function SiteHeader() {
  const [shown, setShown] = React.useState(false)
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const target = document.getElementById("konten")
    if (!target) return
    const onScroll = () => {
      const past = target.getBoundingClientRect().top <= 80
      setShown(past)
      if (!past) setOpen(false)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b-2 border-ink bg-paper transition-transform duration-300",
        shown ? "translate-y-0" : "-translate-y-full",
      )}
      aria-hidden={!shown}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#" className="font-display text-2xl uppercase tracking-tight" tabIndex={shown ? 0 : -1}>
          {site.name}
        </a>
        <nav className="hidden items-center gap-2 text-sm font-bold uppercase lg:flex" aria-label="Navigasi utama">
          {nav.map((n, i) => (
            <React.Fragment key={n.href}>
              {i > 0 && <span className="text-ink/40">/</span>}
              <a href={n.href} className="hover:text-brand" tabIndex={shown ? 0 : -1}>
                {n.label}
              </a>
            </React.Fragment>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button href={waLink(waMessages.consult)} size="sm" className="hidden sm:inline-flex" tabIndex={shown ? 0 : -1}>
            Konsultasi WA
          </Button>
          <button
            type="button"
            className="grid size-10 place-items-center border-2 border-ink lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            tabIndex={shown ? 0 : -1}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t-2 border-ink bg-paper lg:hidden" aria-label="Navigasi seluler">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-ink/15 px-4 py-4 font-display text-2xl uppercase"
            >
              {n.label}
            </a>
          ))}
          <div className="p-4">
            <Button href={waLink(waMessages.consult)} variant="whatsapp" className="w-full">
              Konsultasi via WhatsApp
            </Button>
          </div>
        </nav>
      )}
    </header>
  )
}
