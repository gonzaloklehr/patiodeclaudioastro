"use client"

import { Button } from "@/components/ui/button"

export function HeroSection() {
  const scrollToReservations = () => {
    const element = document.getElementById("reservations")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10"
    >
      <div className="absolute inset-0 bg-[url('/beautiful-pool-party-venue-with-inflatables-and-ou.webp')] bg-cover bg-center opacity-20"></div>
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
          Tu Fiesta Perfecta
          <span className="block text-primary">Espera</span>
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                Vive la mejor celebración en nuestro quincho, con una impresionante pileta, emocionantes inflables y todo lo necesario para 
                una fiesta inolvidable.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={scrollToReservations}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-3"
          >
            Reserva tu fiesta
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })}
            className="text-lg px-8 py-3 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            Ver Galeria
          </Button>
        </div>
      </div>
    </section>
  )
}
