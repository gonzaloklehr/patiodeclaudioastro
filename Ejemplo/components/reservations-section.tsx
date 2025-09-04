"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Users, Sparkles } from "lucide-react"

export function ReservationsSection() {
  const openWhatsApp = () => {
    const message = encodeURIComponent(
       "Hola! Me interesa reservar el Patio de Claudio para una evento. Me podrías dar información sobre disponibilidad y precios?",
    )
    window.open(`https://wa.me/5493855863258?text=${message}`, "_blank")
  }

  return (
    <section id="reservations" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Reserva tu fiesta hoy</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Listo para crear recuerdos inolvidables? Escribinos por WhatsApp al instante y recibir una atención personalizada.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-card border-border text-center">
              <CardContent className="p-6">
                <Calendar className="h-8 w-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-card-foreground mb-2">Horarios Flexibles</h3>
                <p className="text-muted-foreground text-sm">
                Disponible los 7 días de la semana con franjas horarias flexibles para adaptarse a sus necesidades.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border text-center">
              <CardContent className="p-6">
                <Users className="h-8 w-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-card-foreground mb-2">Todos los tamaños de grupos</h3>
                <p className="text-muted-foreground text-sm">
                  Perfecto para reuniones familiares o celebraciones más grandes de hasta 70 invitados.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border text-center">
              <CardContent className="p-6">
                <Sparkles className="h-8 w-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-card-foreground mb-2">Paquete Completo</h3>
                <p className="text-muted-foreground text-sm">
                  Metegol, Inflables, Tejo Eléctrico, Pileta, Parrilla, Cocina, Baño para Hombres y Mujeres y todas las comodidades incluidas en su reserva.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Button
              onClick={openWhatsApp}
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8 py-4"
            >
              Reserva via WhatsApp
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              Obtenga respuestas instantaneas y servicio personalizado a traves de WhatsApp
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
