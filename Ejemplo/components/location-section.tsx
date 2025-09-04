"use client"

import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Navigation } from "lucide-react"

export function LocationSection() {
  const coordinates = {
    lat: -27.820042644508504,
    lng: -64.23241710540438,
  }

  const googleMapsUrl = `https://www.google.com/maps?q=${coordinates.lat},${coordinates.lng}&z=15`
  const embedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3570.123456789!2d${coordinates.lng}!3d${coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDQ5JzEyLjIiUyA2NMKwMTMnNTYuNyJX!5e0!3m2!1sen!2sar!4v1234567890123!5m2!1sen!2sar`

  return (
    <section id="location" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Encuentranos</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estrategicamente ubicado y de fácil acceso para su experiencia de fiesta perfecta.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary mt-1" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-2">Nuestra Dirección</h3>
                  <p className="text-muted-foreground mb-4">
                    Av. Victor Alcorta 3506 "A"
                    <br />
                    B° Los Flores
                    <br />
                    Santiago del Estero, CP 4200
                  </p>
                  <div className="flex items-center space-x-2 text-primary">
                    <Navigation className="h-4 w-4" />
                    <a
                      href={googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium hover:underline"
                    >
                      Ver en Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="relative overflow-hidden rounded-lg shadow-lg border border-border">
            <div className="aspect-video">
              <iframe
                src={embedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
                title="Ubicación del Quincho"
              />
            </div>
            <div
              className="absolute inset-0 bg-transparent cursor-pointer"
              onClick={() => window.open(googleMapsUrl, "_blank")}
            >
              <div className="sr-only">Abrir ubicación en Google Maps</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
