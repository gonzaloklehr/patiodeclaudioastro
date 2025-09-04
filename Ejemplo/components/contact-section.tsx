import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, Clock, Users } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Ponete en Contacto</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Listo para planear tu fiesta perfecta? Contactanos hoy mismo para consultar disponibilidad y precios.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <Card className="bg-card border-border text-center">
            <CardContent className="p-6">
              <Phone className="h-8 w-8 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Teléfono</h3>
              <a href="tel:+549385411" className="text-primary font-medium hover:underline">
                (385) 411-2057
              </a>
            </CardContent>
          </Card>

          <Card className="bg-card border-border text-center">
            <CardContent className="p-6">
              <Mail className="h-8 w-8 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Email:</h3>
              <a href="mailto:info@quinchoparadise.com" className="text-primary font-medium hover:underline">
                elpatiodeclaudio@gmail.com
              </a>
            </CardContent>
          </Card>

          <Card className="bg-card border-border text-center">
            <CardContent className="p-6">
              <Clock className="h-8 w-8 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Horas</h3>
              <p className="text-muted-foreground text-sm">Desde: 08:00 AM - 23:00 PM</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border text-center">
            <CardContent className="p-6">
              <Users className="h-8 w-8 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Capacidad</h3>
              <p className="text-muted-foreground text-sm">Hasta 70 invitados</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
