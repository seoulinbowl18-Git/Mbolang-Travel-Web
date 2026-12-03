import { Hero } from "@/components/sections/hero"
import { SiteHeader } from "@/components/sections/site-header"
import { PackagesSection } from "@/components/sections/packages-section"
import { PrivateTourSection } from "@/components/sections/private-tour"
import { TripStorySection } from "@/components/sections/trip-story"
import { HowToBook } from "@/components/sections/how-to-book"
import { ContactFooter } from "@/components/sections/contact-footer"
import { FloatingWhatsApp } from "@/components/sections/floating-whatsapp"

export default function Home() {
  return (
    // width: 100% keeps the full-bleed hero from shrinking inside any flex parent
    <main style={{ width: "100%" }}>
      <SiteHeader />
      <Hero />
      <div id="konten">
        <PackagesSection />
        <PrivateTourSection />
        <TripStorySection />
        <HowToBook />
      </div>
      <ContactFooter />
      <FloatingWhatsApp />
    </main>
  )
}
