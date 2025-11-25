"use client"

import type React from "react"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Save, Eye } from "lucide-react"
import { useState } from "react"

const categories = ["Música", "Arte", "Estilo", "Tech", "Comunidad"]

export default function NuevaPublicacionPage() {
  const [formData, setFormData] = useState({
    title: "",
    category: "Arte",
    excerpt: "",
    content: "",
    author: "",
    image: "",
    status: "Borrador",
  })

  const handleSubmit = (e: React.FormEvent, status: string) => {
    e.preventDefault()
    // Aquí iría la lógica para guardar la publicación en la base de datos
    console.log("[v0] Saving post:", { ...formData, status })
    alert(`Publicación ${status === "Publicado" ? "publicada" : "guardada como borrador"} exitosamente!`)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4 md:px-6">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            JOVEN<span className="text-primary">.</span>
            <span className="ml-2 text-sm font-normal text-muted-foreground">Admin</span>
          </Link>

          <Button variant="outline" size="sm" asChild>
            <Link href="/admin">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver
            </Link>
          </Button>
        </nav>
      </header>

      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="mx-auto max-w-4xl">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold tracking-tight">Nueva Publicación</h1>
            <p className="mt-2 text-muted-foreground">Crea un nuevo artículo para la revista</p>
          </div>

          <form>
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Main Form */}
              <div className="space-y-6 lg:col-span-2">
                <Card className="rounded-2xl border-2 border-border p-6">
                  <div className="space-y-6">
                    {/* Title */}
                    <div className="space-y-2">
                      <label htmlFor="title" className="text-sm font-semibold">
                        Título *
                      </label>
                      <input
                        id="title"
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="Escribe un título atractivo..."
                        className="w-full rounded-lg border border-border bg-background px-4 py-3 text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                      />
                    </div>

                    {/* Excerpt */}
                    <div className="space-y-2">
                      <label htmlFor="excerpt" className="text-sm font-semibold">
                        Descripción corta *
                      </label>
                      <textarea
                        id="excerpt"
                        value={formData.excerpt}
                        onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                        placeholder="Resume el artículo en 1-2 líneas..."
                        rows={3}
                        className="w-full rounded-lg border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                      />
                    </div>

                    {/* Content */}
                    <div className="space-y-2">
                      <label htmlFor="content" className="text-sm font-semibold">
                        Contenido *
                      </label>
                      <textarea
                        id="content"
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        placeholder="Escribe el contenido completo del artículo..."
                        rows={15}
                        className="w-full rounded-lg border border-border bg-background px-4 py-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                      />
                      <p className="text-xs text-muted-foreground">
                        Usa ## para títulos de sección. Ejemplo: ## Introducción
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Publish Card */}
                <Card className="rounded-2xl border-2 border-border p-6">
                  <h3 className="mb-4 font-semibold">Publicar</h3>
                  <div className="space-y-3">
                    <Button type="button" onClick={(e) => handleSubmit(e, "Publicado")} className="w-full">
                      <Save className="mr-2 h-4 w-4" />
                      Publicar ahora
                    </Button>
                    <Button
                      type="button"
                      onClick={(e) => handleSubmit(e, "Borrador")}
                      variant="outline"
                      className="w-full"
                    >
                      Guardar borrador
                    </Button>
                    <Button type="button" variant="ghost" className="w-full">
                      <Eye className="mr-2 h-4 w-4" />
                      Vista previa
                    </Button>
                  </div>
                </Card>

                {/* Category */}
                <Card className="rounded-2xl border-2 border-border p-6">
                  <h3 className="mb-4 font-semibold">Categoría *</h3>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </Card>

                {/* Author */}
                <Card className="rounded-2xl border-2 border-border p-6">
                  <h3 className="mb-4 font-semibold">Autor *</h3>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="Nombre del autor"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </Card>

                {/* Featured Image */}
                <Card className="rounded-2xl border-2 border-border p-6">
                  <h3 className="mb-4 font-semibold">Imagen destacada *</h3>
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      placeholder="URL de la imagen"
                      className="w-full rounded-lg border border-border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                    {formData.image && (
                      <div className="overflow-hidden rounded-lg">
                        <img
                          src={formData.image || "/placeholder.svg"}
                          alt="Preview"
                          className="h-32 w-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
