"use client"

import Image from "next/image"

export default function ClientesPage() {
  const testimonials = [
    {
      company: "Natura",
      logo: "/images/NATURA1.jpg",
      service: "Site Institucional",
      testimonial:
        "A GrayCoder entregou um projeto excepcional que superou nossas expectativas. Equipe extremamente profissional e comprometida com resultados.",
    },
    {
      company: "Bendito Cacau Resort",
      logo: "/images/logobendito.jpg",
      service: "Site Institucional",
      testimonial:
        "Trabalho impecável do início ao fim. O site ficou exatamente como imaginávamos e os resultados em reservas foram imediatos.",
    },
    {
      company: "Sempre Verde",
      logo: "/images/sempre1.jpg",
      service: "Site Institucional",
      testimonial:
        "Profissionalismo e dedicação em cada detalhe. Nossa presença digital foi completamente transformada.",
    },
    {
      company: "High Vision",
      logo: "/images/highvision.jpg",
      service: "Tráfego Pago",
      testimonial:
        "Além do site excepcional, as campanhas de tráfego pago trouxeram resultados acima do esperado. ROI excelente.",
    },
    {
      company: "Microlins",
      logo: "/images/pngmicrolins.png",
      service: "Site Institucional",
      testimonial: "Parceria de confiança que entregou um projeto robusto e escalável. Recomendamos fortemente.",
    },
    {
      company: "DS Consultoria e Contabilidade",
      logo: "/images/dsconstabilidade.jpg",
      service: "Site Institucional",
      testimonial:
        "Equipe técnica altamente qualificada. Nosso site profissional transmite exatamente a credibilidade que precisávamos.",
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
              Nossos <span className="text-primary">Clientes</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Empresas que confiaram na GrayCoder e alcançaram resultados excepcionais
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 md:py-32">
        <div className="container px-6 mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((item, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-background border flex items-center justify-center">
                    <Image
                      src={item.logo || "/placeholder.svg"}
                      alt={item.company}
                      fill
                      className="object-contain p-1"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-base">{item.company}</h3>
                    <p className="text-sm text-primary">{item.service}</p>
                  </div>
                </div>

                {/* Mantém apenas logo, nome e serviço conforme solicitado */}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
