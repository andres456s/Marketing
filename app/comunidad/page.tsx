"use client"

import type React from "react"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Upload, Heart, MessageCircle } from "lucide-react"
import { useState } from "react"

const communitySubmissions = [
  {
    id: 1,
    title: "Retrato Digital",
    author: "Ana Silva",
    type: "Arte",
    image: process.env.NEXT_PUBLIC_IMG_DIGITAL_PORTRAIT || "/digital-portrait-art-colorful.jpg",
    likes: 234,
    comments: 18,
  },
  {
    id: 2,
    title: "Mi Primera Canción Original",
    author: "Lucas Medina",
    type: "Música",
    image: process.env.NEXT_PUBLIC_IMG_MUSIC_STUDIO || "/music-production-studio-young.jpg",
    likes: 189,
    comments: 24,
  },
  {
    id: 3,
    title: "Serie Fotográfica: Mi Barrio",
    author: "Carmen Ruiz",
    type: "Fotografía",
    image: process.env.NEXT_PUBLIC_IMG_URBAN_NEIGHBORHOOD || "/urban-neighborhood-photography.jpg",
    likes: 312,
    comments: 31,
  },
  {
    id: 4,
    title: "Poesía Urbana",
    author: "Miguel Torres",
    type: "Literatura",
    image: process.env.NEXT_PUBLIC_IMG_POETRY || "/poetry-writing-notebook-urban.jpg",
    likes: 156,
    comments: 12,
  },
  {
    id: 5,
    title: "Diseño de Moda Sostenible",
    author: "Valentina Castro",
    type: "Moda",
    image: process.env.NEXT_PUBLIC_IMG_FASHION_SKETCH || "/sustainable-fashion-design-sketch.jpg",
    likes: 278,
    comments: 22,
  },
  {
    id: 6,
    title: "Mural Comunitario",
    author: "Diego Vargas",
    type: "Arte",
    image: process.env.NEXT_PUBLIC_IMG_COMMUNITY_MURAL || "/community-mural-painting-street.jpg",
    likes: 421,
    comments: 35,
  },
]

export default function ComunidadPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    title: "",
    type: "Arte",
    description: "",
    link: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Formulario enviado:", formData)
    // Aquí iría la lógica para enviar el formulario
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4 md:px-6">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            JOVEN<span className="text-primary">.</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link href="/noticias" className="text-sm font-medium transition-colors hover:text-primary">
              Noticias
            </Link>
            <Link href="/comunidad" className="text-sm font-medium text-primary">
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

          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">Comunidad Creativa</h1>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Comparte tu arte y descubre el talento de otros jóvenes creadores.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Submission Form */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <Card className="rounded-3xl border-2 border-border p-8">
                <div className="mb-6 space-y-2">
                  <h2 className="text-2xl font-bold">Envía tu Trabajo</h2>
                  <p className="text-sm text-muted-foreground">
                    Comparte tu arte, música, escritura o cualquier proyecto creativo.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Tu Nombre</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Nombre completo"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="tu@email.com"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Título del Trabajo</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Dale un título a tu obra"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Tipo de Trabajo</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option>Arte</option>
                      <option>Música</option>
                      <option>Fotografía</option>
                      <option>Literatura</option>
                      <option>Moda</option>
                      <option>Video</option>
                      <option>Otro</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Descripción</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Cuéntanos sobre tu trabajo..."
                      rows={4}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Enlace o Archivo</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={formData.link}
                        onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                        className="flex-1 rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="URL o enlace"
                      />
                      <Button type="button" variant="outline" size="icon">
                        <Upload className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Enviar Trabajo
                  </Button>

                  <p className="text-xs text-muted-foreground">
                    Revisaremos tu envío y lo publicaremos si cumple con nuestras pautas comunitarias.
                  </p>
                </form>
              </Card>
            </div>
          </div>

          {/* Community Gallery */}
          <div className="lg:col-span-7">
            <div className="mb-8">
              <h2 className="text-2xl font-bold">Trabajos de la Comunidad</h2>
              <p className="mt-2 text-muted-foreground">Explora las creaciones de otros jóvenes artistas.</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {communitySubmissions.map((submission) => (
                <Card
                  key={submission.id}
                  className="group overflow-hidden rounded-2xl border-2 border-border transition-all hover:shadow-lg"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={submission.image || "/placeholder.svg"}
                      alt={submission.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent-foreground">
                      {submission.type}
                    </div>
                  </div>

                  <div className="space-y-3 p-5">
                    <h3 className="text-balance text-lg font-bold leading-tight">{submission.title}</h3>
                    <p className="text-sm text-muted-foreground">por {submission.author}</p>

                    <div className="flex items-center gap-4 pt-2 text-sm text-muted-foreground">
                      <button className="flex items-center gap-1.5 transition-colors hover:text-primary">
                        <Heart className="h-4 w-4" />
                        <span>{submission.likes}</span>
                      </button>
                      <button className="flex items-center gap-1.5 transition-colors hover:text-primary">
                        <MessageCircle className="h-4 w-4" />
                        <span>{submission.comments}</span>
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
