import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Mail, Instagram, Twitter } from "lucide-react"

const team = [
  {
    name: "Sofía Reyes",
    role: "Editora en Jefe",
    bio: "Periodista cultural apasionada por las nuevas formas de expresión juvenil.",
    image: process.env.NEXT_PUBLIC_IMG_EDITOR || "/young-woman-editor-creative.jpg",
    social: { instagram: "@sofiareyes", twitter: "@sofiareyes" },
  },
  {
    name: "Marco Díaz",
    role: "Director de Arte",
    bio: "Diseñador gráfico y artista urbano con amor por el color y la tipografía.",
    image: "/placeholder.svg?height=300&width=300",
    social: { instagram: "@marcodiaz", twitter: "@marcodiaz" },
  },
  {
    name: "Luna Martínez",
    role: "Editora de Música",
    bio: "DJ y productora musical explorando los nuevos sonidos latinoamericanos.",
    image: "/placeholder.svg?height=300&width=300",
    social: { instagram: "@lunabeats", twitter: "@lunabeats" },
  },
  {
    name: "Andrés Vega",
    role: "Editor de Comunidad",
    bio: "Fotógrafo documental enfocado en historias de colectivos juveniles.",
    image: "/placeholder.svg?height=300&width=300",
    social: { instagram: "@andresvega", twitter: "@andresvega" },
  },
]

export default function SobrePage() {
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
            <Link href="/comunidad" className="text-sm font-medium transition-colors hover:text-primary">
              Comunidad
            </Link>
            <Link href="/sobre" className="text-sm font-medium text-primary">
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

          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">Sobre JOVEN</h1>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Una revista digital hecha por jóvenes, para jóvenes.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="container mx-auto px-4 py-16 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Nuestra Misión</h2>
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                JOVEN nació de la necesidad de crear un espacio donde la cultura juvenil contemporánea pueda expresarse
                sin filtros ni censura. Somos una plataforma dedicada a amplificar las voces de una nueva generación de
                creadores, pensadores y soñadores.
              </p>
              <p>
                Creemos que el arte, la música y la creatividad son herramientas poderosas para el cambio social. Por
                eso, nos enfocamos en historias que importan, artistas que inspiran y movimientos que están
                transformando nuestra sociedad.
              </p>
              <p>
                No somos solo una revista; somos una comunidad. Un lugar donde puedes descubrir nuevas perspectivas,
                conectar con otros creadores y compartir tu propia voz.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="rounded-2xl border-2 border-border bg-secondary p-6">
                <div className="text-4xl font-bold text-primary">500+</div>
                <div className="mt-2 text-sm font-medium">Artículos publicados</div>
              </Card>
              <Card className="rounded-2xl border-2 border-border bg-secondary p-6">
                <div className="text-4xl font-bold text-primary">10K+</div>
                <div className="mt-2 text-sm font-medium">Lectores mensuales</div>
              </Card>
              <Card className="rounded-2xl border-2 border-border bg-secondary p-6">
                <div className="text-4xl font-bold text-primary">150+</div>
                <div className="mt-2 text-sm font-medium">Colaboradores</div>
              </Card>
              <Card className="rounded-2xl border-2 border-border bg-secondary p-6">
                <div className="text-4xl font-bold text-primary">3</div>
                <div className="mt-2 text-sm font-medium">Años online</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="container mx-auto px-4 py-16 md:px-6">
        <div className="mb-12 space-y-4 text-center">
          <h2 className="text-3xl font-bold">Conoce al Equipo</h2>
          <p className="text-lg text-muted-foreground">Las personas detrás de JOVEN</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <Card
              key={member.name}
              className="overflow-hidden rounded-3xl border-2 border-border text-center transition-all hover:shadow-lg"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-3 p-6">
                <div>
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-sm text-primary">{member.role}</p>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">{member.bio}</p>

                <div className="flex justify-center gap-3 pt-2">
                  <a
                    href={`https://instagram.com/${member.social.instagram.replace("@", "")}`}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href={`https://twitter.com/${member.social.twitter.replace("@", "")}`}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Values Section */}
      <section className="border-y border-border bg-muted/30">
        <div className="container mx-auto px-4 py-16 md:px-6">
          <h2 className="mb-12 text-center text-3xl font-bold">Nuestros Valores</h2>

          <div className="grid gap-8 md:grid-cols-3">
            <Card className="rounded-2xl border-2 border-border p-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-3xl">
                ✨
              </div>
              <h3 className="mb-3 text-xl font-bold">Autenticidad</h3>
              <p className="leading-relaxed text-muted-foreground">
                Creemos en la honestidad y en contar historias reales sin filtros artificiales.
              </p>
            </Card>

            <Card className="rounded-2xl border-2 border-border p-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-3xl">
                🤝
              </div>
              <h3 className="mb-3 text-xl font-bold">Comunidad</h3>
              <p className="leading-relaxed text-muted-foreground">
                Construimos espacios seguros donde todos pueden compartir y crecer juntos.
              </p>
            </Card>

            <Card className="rounded-2xl border-2 border-border p-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-3xl">
                🎨
              </div>
              <h3 className="mb-3 text-xl font-bold">Creatividad</h3>
              <p className="leading-relaxed text-muted-foreground">
                Celebramos la innovación y apoyamos a quienes se atreven a pensar diferente.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto px-4 py-16 md:px-6">
        <Card className="mx-auto max-w-2xl rounded-3xl border-2 border-border p-8 text-center md:p-12">
          <div className="space-y-6">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent">
              <Mail className="h-10 w-10 text-accent-foreground" />
            </div>

            <h2 className="text-3xl font-bold">¿Tienes una historia que contar?</h2>

            <p className="text-lg leading-relaxed text-muted-foreground">
              Estamos siempre buscando nuevas voces y perspectivas. Si tienes una idea para un artículo o quieres
              colaborar con nosotros, nos encantaría escucharte.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" asChild>
                <a href="mailto:hola@joven.com">Contáctanos</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/comunidad">Envía tu trabajo</Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </div>
  )
}
