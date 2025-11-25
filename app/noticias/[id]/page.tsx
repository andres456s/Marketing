import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Calendar, User, ArrowLeft, Share2 } from "lucide-react"

// Mock data - en producción vendría de una base de datos
const article = {
  id: 1,
  title: "El Arte Urbano Redefine las Calles de la Ciudad",
  category: "Arte",
  image: "https://www.culturarecreacionydeporte.gov.co/sites/default/files/styles/1300/public/noticias/imagen/2022-08/arte_urbano_0.jpg?itok=DKifGgje",
  date: "15 Mar 2024",
  author: "María González",
  readTime: "5 min",
  content: `
    El arte urbano ha dejado de ser considerado vandalismo para convertirse en una forma legítima de expresión cultural. En las calles de nuestras ciudades, jóvenes artistas están transformando muros grises en vibrantes galerías al aire libre.

    ## Una Nueva Generación de Artistas

    Esta nueva ola de creadores no solo busca embellecer espacios públicos, sino también contar historias, denunciar injusticias y crear diálogos con la comunidad. Cada mural es una declaración, cada grafiti una voz que busca ser escuchada.

    Las técnicas han evolucionado significativamente. Ya no se trata solo de aerosoles y plantillas; los artistas contemporáneos incorporan técnicas mixtas, instalaciones y hasta elementos digitales en sus obras.

    ## El Impacto Social

    El arte urbano ha demostrado tener un impacto positivo en las comunidades. Barrios que antes eran considerados peligrosos ahora atraen a visitantes de todo el mundo, generando economía local y revitalizando zonas olvidadas.

    Además, estos espacios se han convertido en puntos de encuentro donde la comunidad se reúne, organiza eventos y crea lazos sociales más fuertes.

    ## Voces Emergentes

    Hablamos con varios artistas urbanos locales que están liderando este movimiento. Sus historias son inspiradoras: desde autodidactas que empezaron pintando en cuadernos hasta graduados de bellas artes que encontraron en las calles su verdadero lienzo.

    "El arte no debe estar encerrado en museos", nos dice uno de ellos. "Debe ser accesible para todos, estar donde la gente vive y respira".

    ## El Futuro del Arte Urbano

    Con el apoyo creciente de instituciones culturales y gobiernos locales, el futuro del arte urbano parece prometedor. Se están creando programas de residencias artísticas, festivales dedicados al muralismo y espacios legales donde los artistas pueden crear sin restricciones.

    Esta es solo el comienzo de una revolución cultural que está redefiniendo cómo entendemos el arte público y el espacio urbano.
  `,
}

const relatedArticles = [
  {
    id: 2,
    title: "La Nueva Ola del Hip-Hop Latino",
    category: "Música",
    image: process.env.NEXT_PUBLIC_IMG_HIP_HOP || "/young-hip-hop-artists.jpg",
    date: "14 Mar 2024",
  },
  {
    id: 5,
    title: "Colectivos Juveniles: Crear Juntos",
    category: "Comunidad",
    image: process.env.NEXT_PUBLIC_IMG_YOUTH_COLLECTIVE || "/youth-collective-creative.jpg",
    date: "11 Mar 2024",
  },
]

export default function ArticlePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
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
        </nav>
      </header>

      <article className="container mx-auto px-4 py-8 md:px-6">
        {/* Back Button */}
        <Button variant="ghost" size="sm" asChild className="mb-6">
          <Link href="/noticias">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a noticias
          </Link>
        </Button>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Main Content */}
          <div className="lg:col-span-8">
            {/* Article Header */}
            <div className="mb-8 space-y-6">
              <div className="inline-block rounded-full bg-accent px-4 py-1.5 text-sm font-bold uppercase tracking-wide text-accent-foreground">
                {article.category}
              </div>

              <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{article.author}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{article.date}</span>
                </div>
                <span>•</span>
                <span>{article.readTime} de lectura</span>
              </div>

              <Button variant="outline" size="sm">
                <Share2 className="mr-2 h-4 w-4" />
                Compartir
              </Button>
            </div>

            {/* Featured Image */}
            <div className="mb-12 overflow-hidden rounded-3xl">
              <img
                src={article.image || "/placeholder.svg"}
                alt={article.title}
                className="h-auto w-full object-cover"
              />
            </div>

            {/* Article Content */}
            <div className="prose prose-lg max-w-none">
              {article.content.split("\n\n").map((paragraph, index) => {
                if (paragraph.startsWith("##")) {
                  return (
                    <h2 key={index} className="mb-4 mt-8 text-2xl font-bold">
                      {paragraph.replace("## ", "")}
                    </h2>
                  )
                }
                return (
                  <p key={index} className="mb-6 leading-relaxed text-foreground">
                    {paragraph}
                  </p>
                )
              })}
            </div>

            {/* Author Card */}
            <Card className="mt-12 rounded-2xl border-2 border-border p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent text-2xl font-bold text-accent-foreground">
                  {article.author.charAt(0)}
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold">{article.author}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Periodista cultural y amante del arte urbano. Explorando las nuevas formas de expresión juvenil en
                    América Latina.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-8">
              <div>
                <h3 className="mb-4 text-xl font-bold">Artículos Relacionados</h3>
                <div className="space-y-4">
                  {relatedArticles.map((related) => (
                    <Card
                      key={related.id}
                      className="overflow-hidden rounded-xl border-2 border-border transition-all hover:shadow-lg"
                    >
                      <Link href={`/noticias/${related.id}`}>
                        <div className="relative h-32 overflow-hidden">
                          <img
                            src={related.image || "/placeholder.svg"}
                            alt={related.title}
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute left-2 top-2 rounded-full bg-accent px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-accent-foreground">
                            {related.category}
                          </div>
                        </div>
                        <div className="space-y-2 p-4">
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            <span>{related.date}</span>
                          </div>
                          <h4 className="text-balance text-sm font-bold leading-tight hover:text-primary">
                            {related.title}
                          </h4>
                        </div>
                      </Link>
                    </Card>
                  ))}
                </div>
              </div>

              <Card className="rounded-2xl border-2 border-border bg-secondary p-6">
                <h3 className="mb-3 text-lg font-bold">Newsletter</h3>
                <p className="mb-4 text-sm text-muted-foreground">Recibe las últimas historias en tu inbox.</p>
                <div className="space-y-2">
                  <input
                    type="email"
                    placeholder="tu@email.com"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-sm"
                  />
                  <Button size="sm" className="w-full">
                    Suscribirse
                  </Button>
                </div>
              </Card>
            </div>
          </aside>
        </div>
      </article>
    </div>
  )
}
