import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Calendar } from "lucide-react"

const featuredArticle = {
  id: 1,
  title: "El Arte Urbano Redefine las Calles de la Ciudad",
  category: "Arte",
  excerpt: "Cómo los artistas jóvenes están transformando espacios públicos en galerías al aire libre.",
  image: process.env.NEXT_PUBLIC_IMG_URBAN_ART || "https://media1.amarilo.com.co/website/s3fs-public/blog/2023-03/apertura-renovacion-urbana-blog.jpg",
  date: "15 Mar 2024",
  author: "María González",
}

const recentPosts = [
  {
    id: 2,
    title: "La Nueva Ola del Hip-Hop Latino",
    category: "Música",
    excerpt: "Exploramos el sonido fresco que está conquistando las plataformas.",
    image: process.env.NEXT_PUBLIC_IMG_HIP_HOP || "/young-hip-hop-artists-performing.jpg",
    date: "14 Mar 2024",
  },
  {
    id: 3,
    title: "Moda Sostenible: Tendencias que Importan",
    category: "Estilo",
    excerpt: "Las marcas emergentes que están cambiando la industria.",
    image: process.env.NEXT_PUBLIC_IMG_SUSTAINABLE_FASHION || "/sustainable-fashion-youth-style.jpg",
    date: "13 Mar 2024",
  },
  {
    id: 4,
    title: "Tecnología Creativa: Apps para Artistas",
    category: "Tech",
    excerpt: "Herramientas digitales que todo creador debería conocer.",
    image: process.env.NEXT_PUBLIC_IMG_CREATIVE_TECHNOLOGY || "/creative-technology-apps-design.jpg",
    date: "12 Mar 2024",
  },
  {
    id: 5,
    title: "Colectivos Juveniles: Crear Juntos",
    category: "Comunidad",
    excerpt: "Historias de grupos que están haciendo la diferencia.",
    image: process.env.NEXT_PUBLIC_IMG_YOUTH_COLLECTIVE || "/youth-collective-creative-group.jpg",
    date: "11 Mar 2024",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4 md:px-6">
          <Link href="/" className="flex items-center">
            <img src="/logo.png" alt="ALL time colombia" className="h-12 w-auto" />
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link href="/noticias" className="text-sm font-medium transition-colors hover:text-primary">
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

          <button className="md:hidden">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-8 md:px-6 md:py-12">
        <Card className="group relative overflow-hidden rounded-3xl border-2 border-border bg-card transition-all hover:shadow-2xl">
          <Link href={`/noticias/${featuredArticle.id}`}>
            <div className="grid gap-0 md:grid-cols-2">
              {/* Image */}
              <div className="relative h-[300px] overflow-hidden md:h-[500px]">
                <img
                  src={featuredArticle.image || "/placeholder.svg"}
                  alt={featuredArticle.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 rounded-full bg-accent px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-accent-foreground">
                  {featuredArticle.category}
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center gap-6 p-8 md:p-12">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{featuredArticle.date}</span>
                  <span className="mx-2">•</span>
                  <span>{featuredArticle.author}</span>
                </div>

                <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                  {featuredArticle.title}
                </h1>

                <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{featuredArticle.excerpt}</p>

                <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                  Leer más
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          </Link>
        </Card>
      </section>

      {/* Recent Posts Grid */}
      <section className="container mx-auto px-4 py-12 md:px-6">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight">Últimas Historias</h2>
          <Button variant="ghost" asChild>
            <Link href="/noticias">
              Ver todas
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {recentPosts.map((post) => (
            <Card
              key={post.id}
              className="group overflow-hidden rounded-2xl border-2 border-border transition-all hover:shadow-lg"
            >
              <Link href={`/noticias/${post.id}`}>
                <div className="relative h-[240px] overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent-foreground">
                    {post.category}
                  </div>
                </div>

                <div className="space-y-3 p-5">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>{post.date}</span>
                  </div>

                  <h3 className="text-balance text-xl font-bold leading-tight group-hover:text-primary">
                    {post.title}
                  </h3>

                  <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                </div>
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 md:px-6">
        <Card className="rounded-3xl border-2 border-border bg-secondary p-8 text-center md:p-12">
          <div className="mx-auto max-w-2xl space-y-6">
            <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">Únete a Nuestra Comunidad</h2>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              Comparte tu arte, tus historias y tu voz. Somos una plataforma hecha por jóvenes, para jóvenes.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" asChild>
                <Link href="/comunidad">Enviar tu trabajo</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/sobre">Conoce al equipo</Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 py-12 md:px-6">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="space-y-4">
              <h3 className="text-xl font-bold">
                JOVEN<span className="text-primary">.</span>
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Una revista digital para la cultura juvenil contemporánea.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Secciones</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/noticias" className="text-muted-foreground hover:text-primary">
                    Noticias
                  </Link>
                </li>
                <li>
                  <Link href="/comunidad" className="text-muted-foreground hover:text-primary">
                    Comunidad
                  </Link>
                </li>
                <li>
                  <Link href="/sobre" className="text-muted-foreground hover:text-primary">
                    Sobre Nosotros
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Categorías</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/noticias?cat=musica" className="text-muted-foreground hover:text-primary">
                    Música
                  </Link>
                </li>
                <li>
                  <Link href="/noticias?cat=arte" className="text-muted-foreground hover:text-primary">
                    Arte
                  </Link>
                </li>
                <li>
                  <Link href="/noticias?cat=estilo" className="text-muted-foreground hover:text-primary">
                    Estilo de Vida
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Síguenos</h4>
              <div className="flex gap-4">
                <a href="#" className="text-muted-foreground hover:text-primary">
                  IG
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  TW
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  TT
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>© 2025 JOVEN. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
