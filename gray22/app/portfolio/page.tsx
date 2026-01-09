"use client"

import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function PortfolioPage() {
  const projects = [
    {
      name: "Bendito Cacau Resort",
      category: "Site Institucional",
      image: "/images/CACAURESORT.jpg",
      url: "https://www.benditocacaoresort.com.br/",
      description: "Site institucional completo para resort de luxo com sistema de reservas",
    },
    {
      name: "Natura",
      category: "E-commerce",
      image: "/images/NATURA1.jpg",
      url: "https://www.natura.com.br/",
      description: "Plataforma de e-commerce com catálogo completo de produtos",
    },
    {
      name: "Microlins",
      category: "Site Institucional",
      image: "/images/MICROLINS1.jpg",
      url: "https://microlins.com.br/",
      description: "Site institucional para rede de ensino profissionalizante",
    },
    {
      name: "DS Consultoria e Contabilidades",
      category: "Landing Page",
      image: "/images/DSCONTT1.jpg",
      url: "https://dscontabilidade.vercel.app/",
      description: "Landing page profissional para empresa de consultoria e contabilidade",
    },
    {
    name: "Sempre Verde",
      category: "Landing Page",
      image: "/images/SEMPREVERDE1.jpg",
      url: "https://sempreverdepg1.netlify.app/",
      description: "Landing page atraente para empresa de paisagismo e jardinagem",
    },
    
  ]
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-background via-primary/5 to-background">
        <div className="absolute inset-0 bg-grid-white/5 bg-[size:60px_60px]" />
        <div className="container px-6 mx-auto max-w-7xl relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
              Nosso <span className="text-primary">Portfólio</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Projetos que transformaram negócios e geraram resultados reais
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 md:py-32">
        <div className="container px-6 mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <Link
                key={idx}
                href={project.url}
                target="_blank"
                className="group bg-card border-2 border-border rounded-3xl overflow-hidden hover:border-primary transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <Button variant="secondary" size="sm">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Visitar Site
                    </Button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-sm text-primary font-semibold mb-2">{project.category}</div>
                  <h3 className="text-2xl font-bold mb-3">{project.name}</h3>
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container px-6 mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Quer ver seu projeto aqui?</h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Entre em contato e vamos criar algo incrível juntos
          </p>
          <Button asChild size="lg" className="text-base h-14 px-8">
            <Link href="/contato">Iniciar Projeto</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
