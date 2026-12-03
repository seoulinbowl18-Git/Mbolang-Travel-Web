import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/** shadcn-style button, tuned to Mbolang's hard-edged editorial look. */
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold uppercase tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-brand text-paper hover:bg-ink",
        ink: "bg-ink text-paper hover:bg-brand",
        paper: "bg-paper text-ink hover:bg-ink hover:text-paper",
        outline: "border-2 border-current bg-transparent hover:bg-ink hover:text-paper hover:border-ink",
        whatsapp: "bg-wa text-white hover:bg-ink",
      },
      size: {
        sm: "h-9 px-3 text-xs",
        md: "h-11 px-5 text-sm",
        lg: "h-14 px-7 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
)

type ButtonProps = VariantProps<typeof buttonVariants> &
  (
    | ({ href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>)
  )

/** Renders an <a> when given href, otherwise a <button>. */
export function Button({ className, variant, size, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className)
  if (props.href !== undefined) {
    const external = /^https?:/.test(props.href)
    return (
      <a
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        className={classes}
      />
    )
  }
  return <button {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)} className={classes} />
}
