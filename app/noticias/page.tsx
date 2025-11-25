"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Calendar, ArrowLeft } from "lucide-react"
import { useState } from "react"

const categories = ["Todas", "Música", "Arte", "Estilo", "Tech", "Comunidad"]

const allNews = [
  {
    id: 1,
    title: "El Arte Urbano Redefine las Calles de la Ciudad",
    category: "Arte",
    excerpt: "Cómo los artistas jóvenes están transformando espacios públicos en galerías al aire libre.",
    image: process.env.NEXT_PUBLIC_IMG_URBAN_MURAL || "/urban-street-art-colorful-mural.jpg",
    date: "15 Mar 2024",
    author: "María González",
  },
  {
    id: 2,
    title: "La Nueva Ola del Hip-Hop Latino",
    category: "Música",
    excerpt: "Exploramos el sonido fresco que está conquistando las plataformas.",
    image: process.env.NEXT_PUBLIC_IMG_HIP_HOP || "/young-hip-hop-artists-performing.jpg",
    date: "14 Mar 2024",
    author: "Carlos Ramírez",
  },
  {
    id: 3,
    title: "Moda Sostenible: Tendencias que Importan",
    category: "Estilo",
    excerpt: "Las marcas emergentes que están cambiando la industria.",
    image: process.env.NEXT_PUBLIC_IMG_SUSTAINABLE_FASHION || "/sustainable-fashion-youth-style.jpg",
    date: "13 Mar 2024",
    author: "Ana Martínez",
  },
  {
    id: 4,
    title: "Tecnología Creativa: Apps para Artistas",
    category: "Tech",
    excerpt: "Herramientas digitales que todo creador debería conocer.",
    image: process.env.NEXT_PUBLIC_IMG_CREATIVE_TECHNOLOGY || "/creative-technology-apps-design.jpg",
    date: "12 Mar 2024",
    author: "Diego López",
  },
  {
    id: 5,
    title: "Colectivos Juveniles: Crear Juntos",
    category: "Comunidad",
    excerpt: "Historias de grupos que están haciendo la diferencia.",
    image: process.env.NEXT_PUBLIC_IMG_YOUTH_COLLECTIVE || "/youth-collective-creative-group.jpg",
    date: "11 Mar 2024",
    author: "Laura Torres",
  },
  {
    id: 6,
    title: "Festivales de Verano: Guía Completa",
    category: "Música",
    excerpt: "Los mejores eventos musicales que no te puedes perder.",
    image: process.env.NEXT_PUBLIC_IMG_SUMMER_FESTIVAL || "/summer-music-festival-crowd.jpg",
    date: "10 Mar 2024",
    author: "Pablo Sánchez",
  },
]

export default function NoticiasPage() {
  const [selectedCategory, setSelectedCategory] = useState("Todas")

  const filteredNews =
    selectedCategory === "Todas" ? allNews : allNews.filter((news) => news.category === selectedCategory)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4 md:px-6">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            JOVEN<span className="text-primary">.</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link href="/noticias" className="text-sm font-medium text-primary">
              Noticias
            </Link>
            <Link href="/comunidad" className="text-sm font-medium transition-colors hover:text-primary">
              Comunidad
            </Link>
            <Link href="/sobre" className="text-sm font-medium transition-colors hover:text-primary">
              Sobre Nosotros
            </Link>
          </div>

          <Button size="sm" className="hidden md:flex">
            Únete
          </Button>
        </nav>
      </header>

      {/* Page Header */}
      <section className="border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 py-12 md:px-6">
          <Button variant="ghost" size="sm" asChild className="mb-6">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver al inicio
            </Link>
          </Button>

          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">Todas las Noticias</h1>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Descubre las últimas historias sobre cultura, arte y estilo juvenil.
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="sticky top-[73px] z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 md:px-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="shrink-0"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredNews.map((news) => (
            <Card
              key={news.id}
              className="group overflow-hidden rounded-2xl border-2 border-border transition-all hover:shadow-lg"
            >
              <Link href={`/noticias/${news.id}`}>
                <div className="relative h-[240px] overflow-hidden">
                  <img
                    src={news.image || "/placeholder.svg"}
                    alt={news.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent-foreground">
                    {news.category}
                  </div>
                </div>

                <div className="space-y-3 p-5">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>{news.date}</span>
                    <span className="mx-1">•</span>
                    <span>{news.author}</span>
                  </div>

                  <h3 className="text-balance text-xl font-bold leading-tight group-hover:text-primary">
                    {news.title}
                  </h3>

                  <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{news.excerpt}</p>
                </div>
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
