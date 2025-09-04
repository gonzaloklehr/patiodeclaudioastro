import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ImageCarousel } from "@/components/image-carousel"
import { LocationSection } from "@/components/location-section"
import { ContactSection } from "@/components/contact-section"
import { ReservationsSection } from "@/components/reservations-section"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ImageCarousel />
        <LocationSection />
        <ContactSection />
        <ReservationsSection />
      </main>
      <WhatsAppButton />
    </div>
  )
}
