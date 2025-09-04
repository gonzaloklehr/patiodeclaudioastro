"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatsAppButton() {
  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hola! Me interesa reservar el Patio de Claudio para una evento. Me podrías dar información sobre disponibilidad y precios?",
    )
    window.open(`https://wa.me/5493855863258?text=${message}`, "_blank")
  }

  return (
    <Button
      onClick={openWhatsApp}
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110"
      size="lg"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="sr-only">Contacto via WhatsApp</span>
    </Button>
  )
}
