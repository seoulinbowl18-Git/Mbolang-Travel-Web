import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Mbolang — Tour & Travel, Paket Trip Luar Negeri & Konsultasi Visa",
  description:
    "Mbolang: paket tour per negara (Singapura, Malaysia, Jepang, Korea, Thailand, Vietnam), pendampingan visa, dan cerita trip nyata. Pesan & konsultasi langsung via WhatsApp.",
  openGraph: {
    title: "Mbolang — Ayo, Mbolang Keliling Asia",
    description: "Paket trip per negara, konsultasi visa, dan cerita perjalanan nyata.",
    locale: "id_ID",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#f2140c",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <head>
        {/* Anton (display) + Inter Tight (text); also used by the hero (fontHref={null}). */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@500;600;700&display=swap"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
