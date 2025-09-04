"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const images = [
  {
    src: "/IMG-20250827-WA0014.webp",
    alt: "Beautiful swimming pool",
  },
  {
    src: "/IMG-20250827-WA0020.webp",
    alt: "Exciting inflatables",
  },
  {
    src: "/IMG-20250827-WA0021.webp",
    alt: "Quincho party area",
  },
  {
    src: "/IMG-20250827-WA0023.webp",
    alt: "Kids enjoying the pool",
  },
  {
    src: "/IMG-20250827-WA0026.webp",
    alt: "Evening party setup",
  },
  {
    src: "/IMG-20250827-WA0027.webp",
    alt: "Evening party setup",
  },
    {
    src: "/Quincho-con-Bancos.webp",
    alt: "Evening party setup",
  },
]

export function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length)
  }

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Experimente nuestro lugar</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Eche un vistazo a nuestras hermosas instalaciones y vea por qué somos la elección perfecta para su próxima celebración.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-lg shadow-2xl">
            <div className="aspect-video bg-card">
              <img
                src={images[currentIndex].src || "/placeholder.svg"}
                alt={images[currentIndex].alt}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
            </div>

            {/* Navigation buttons */}
            <Button
              variant="ghost"
              size="sm"
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80 hover:bg-background/90 text-foreground"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80 hover:bg-background/90 text-foreground"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center mt-6 space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? "bg-primary" : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
