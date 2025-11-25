"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus, Edit, Trash2, Search, Calendar } from "lucide-react"
import { useState } from "react"

const categories = ["Todas", "Música", "Arte", "Estilo", "Tech", "Comunidad"]

// Mock data - en producción vendría de una base de datos
const initialPosts = [
  {
    id: 1,
    title: "El Arte Urbano Redefine las Calles de la Ciudad",
    category: "Arte",
    excerpt: "Cómo los artistas jóvenes están transformando espacios públicos en galerías al aire libre.",
    image: process.env.NEXT_PUBLIC_IMG_URBAN_MURAL || "/urban-street-art-colorful-mural.jpg",
    date: "15 Mar 2024",
    author: "María González",
    status: "Publicado",
  },
  {
    id: 2,
    title: "La Nueva Ola del Hip-Hop Latino",
    category: "Música",
    excerpt: "Exploramos el sonido fresco que está conquistando las plataformas.",
    image: process.env.NEXT_PUBLIC_IMG_HIP_HOP || "/young-hip-hop-artists-performing.jpg",
    date: "14 Mar 2024",
    author: "Carlos Ramírez",
    status: "Publicado",
  },
  {
    id: 3,
    title: "Moda Sostenible: Tendencias que Importan",
    category: "Estilo",
    excerpt: "Las marcas emergentes que están cambiando la industria.",
    image: process.env.NEXT_PUBLIC_IMG_SUSTAINABLE_FASHION || "/sustainable-fashion-youth-style.jpg",
    date: "13 Mar 2024",
    author: "Ana Martínez",
    status: "Publicado",
  },
  {
    id: 4,
    title: "Tecnología Creativa: Apps para Artistas",
    category: "Tech",
    excerpt: "Herramientas digitales que todo creador debería conocer.",
    image: process.env.NEXT_PUBLIC_IMG_CREATIVE_TECHNOLOGY || "/creative-technology-apps-design.jpg",
    date: "12 Mar 2024",
    author: "Diego López",
    status: "Borrador",
  },
  {
    id: 5,
    title: "Colectivos Juveniles: Crear Juntos",
    category: "Comunidad",
    excerpt: "Historias de grupos que están haciendo la diferencia.",
    image: process.env.NEXT_PUBLIC_IMG_YOUTH_COLLECTIVE || "/youth-collective-creative-group.jpg",
    date: "11 Mar 2024",
    author: "Laura Torres",
    status: "Publicado",
  },
  {
    id: 6,
    title: "Festivales de Verano: Guía Completa",
    category: "Música",
    excerpt: "Los mejores eventos musicales que no te puedes perder.",
    image: process.env.NEXT_PUBLIC_IMG_SUMMER_FESTIVAL || "/summer-music-festival-crowd.jpg",
    date: "10 Mar 2024",
    author: "Pablo Sánchez",
    status: "Publicado",
  },
]

export default function AdminPage() {
  const [posts, setPosts] = useState(initialPosts)
  const [selectedCategory, setSelectedCategory] = useState("Todas")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredPosts = posts.filter((post) => {
    const matchesCategory = selectedCategory === "Todas" || post.category === selectedCategory
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleDelete = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar esta publicación?")) {
      setPosts(posts.filter((post) => post.id !== id))
    }
  }

  const stats = {
    total: posts.length,
    published: posts.filter((p) => p.status === "Publicado").length,
    drafts: posts.filter((p) => p.status === "Borrador").length,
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

          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" asChild>
              <Link href="/">Ver sitio</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/admin/nueva">
                <Plus className="mr-2 h-4 w-4" />
                Nueva publicación
              </Link>
            </Button>
          </div>
        </nav>
      </header>

      <div className="container mx-auto px-4 py-8 md:px-6">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">Panel de Administración</h1>
          <p className="mt-2 text-muted-foreground">Gestiona todas tus publicaciones desde un solo lugar</p>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <Card className="rounded-2xl border-2 border-border p-6">
            <div className="text-sm font-medium text-muted-foreground">Total Publicaciones</div>
            <div className="mt-2 text-3xl font-bold">{stats.total}</div>
          </Card>
          <Card className="rounded-2xl border-2 border-border p-6">
            <div className="text-sm font-medium text-muted-foreground">Publicadas</div>
            <div className="mt-2 text-3xl font-bold text-primary">{stats.published}</div>
          </Card>
          <Card className="rounded-2xl border-2 border-border p-6">
            <div className="text-sm font-medium text-muted-foreground">Borradores</div>
            <div className="mt-2 text-3xl font-bold text-accent">{stats.drafts}</div>
          </Card>
        </div>

        {/* Filters & Search */}
        <Card className="mb-6 rounded-2xl border-2 border-border p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Search */}
            <div className="relative flex-1 md:max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar por título o autor..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-border bg-background py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto">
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
        </Card>

        {/* Posts Table */}
        <Card className="overflow-hidden rounded-2xl border-2 border-border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border bg-muted/50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Publicación</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Categoría</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Autor</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Fecha</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Estado</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredPosts.map((post) => (
                  <tr key={post.id} className="transition-colors hover:bg-muted/30">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                          <img
                            src={post.image || "/placeholder.svg"}
                            alt={post.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate font-semibold">{post.title}</div>
                          <div className="truncate text-sm text-muted-foreground">{post.excerpt}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent-foreground">
                        {post.category}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">{post.author}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {post.date}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${post.status === "Publicado"
                          ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                          }`}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/admin/editar/${post.id}`}>
                            <Edit className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(post.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredPosts.length === 0 && (
            <div className="py-12 text-center text-muted-foreground">
              <p>No se encontraron publicaciones</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
