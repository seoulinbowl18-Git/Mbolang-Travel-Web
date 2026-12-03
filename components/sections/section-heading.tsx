import { cn } from "@/lib/utils"

/** Editorial section head: small index label, huge display title, optional lede. */
export function SectionHeading({
  index,
  label,
  title,
  lede,
  className,
  tone = "ink",
}: {
  index: string
  label: string
  title: React.ReactNode
  lede?: React.ReactNode
  className?: string
  tone?: "ink" | "paper"
}) {
  return (
    <div className={cn("grid gap-6 md:grid-cols-12 md:items-end", className)}>
      <div className="md:col-span-8">
        <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-widest">
          <span className={cn("px-2 py-1", tone === "ink" ? "bg-ink text-paper" : "bg-paper text-ink")}>{index}</span>
          {label}
        </p>
        <h2 className="font-display text-[clamp(2.75rem,8vw,6.5rem)] uppercase leading-[0.92] tracking-tight">{title}</h2>
      </div>
      {lede && <p className="text-base font-medium leading-relaxed opacity-80 md:col-span-4 md:text-lg">{lede}</p>}
    </div>
  )
}
