"use client"

import type React from "react"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Save, Eye, Trash2 } from "lucide-react"
import { useState } from "react"

const categories = ["Música", "Arte", "Estilo", "Tech", "Comunidad"]

// Mock data - en producción vendría de una base de datos
const mockPost = {
  id: 1,
  title: "El Arte Urbano Redefine las Calles de la Ciudad",
  category: "Arte",
  excerpt: "Cómo los artistas jóvenes están transformando espacios públicos en galerías al aire libre.",
  content: `El arte urbano ha dejado de ser considerado vandalismo para convertirse en una forma legítima de expresión cultural.

## Una Nueva Generación de Artistas

Esta nueva ola de creadores no solo busca embellecer espacios públicos, sino también contar historias y crear diálogos con la comunidad.

## El Impacto Social

El arte urbano ha demostrado tener un impacto positivo en las comunidades, revitalizando zonas olvidadas.`,
  image: process.env.NEXT_PUBLIC_IMG_URBAN_ART || "https://www.culturarecreacionydeporte.gov.co/sites/default/files/styles/1300/public/noticias/imagen/2022-08/arte_urbano_0.jpg?itok=DKifGgje",
  author: "María González",
  status: "Publicado",
}

export default async function EditarPublicacionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  return <EditarPublicacionPageClient postId={id} />
}

function EditarPublicacionPageClient({ postId }: { postId: string }) {
  const [formData, setFormData] = useState(mockPost)

  const handleSubmit = (e: React.FormEvent, status: string) => {
    e.preventDefault()
    // Aquí iría la lógica para actualizar la publicación en la base de datos
    console.log("Updating post:", { ...formData, status })
    alert(`Publicación actualizada exitosamente!`)
  }

  const handleDelete = () => {
    if (confirm("¿Estás seguro de que deseas eliminar esta publicación?")) {
      console.log("Deleting post:", postId)
      alert("Publicación eliminada")
      // Redirigir al admin
    }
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
          <div className="mb-8 flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Editar Publicación</h1>
              <p className="mt-2 text-muted-foreground">ID: {postId}</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleDelete} className="text-red-600 bg-transparent">
              <Trash2 className="mr-2 h-4 w-4" />
              Eliminar
            </Button>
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
                  <h3 className="mb-4 font-semibold">Actualizar</h3>
                  <div className="space-y-3">
                    <Button type="button" onClick={(e) => handleSubmit(e, "Publicado")} className="w-full">
                      <Save className="mr-2 h-4 w-4" />
                      Actualizar
                    </Button>
                    <Button
                      type="button"
                      onClick={(e) => handleSubmit(e, "Borrador")}
                      variant="outline"
                      className="w-full"
                    >
                      Guardar como borrador
                    </Button>
                    <Button type="button" variant="ghost" className="w-full">
                      <Eye className="mr-2 h-4 w-4" />
                      Vista previa
                    </Button>
                  </div>
                </Card>

                {/* Status */}
                <Card className="rounded-2xl border-2 border-border p-6">
                  <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Estado actual</h3>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${formData.status === "Publicado"
                      ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                      : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                      }`}
                  >
                    {formData.status}
                  </span>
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
