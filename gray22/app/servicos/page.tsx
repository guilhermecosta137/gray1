"use client"

import { Button } from "@/components/ui/button"
import { TrendingUp, Palette, Megaphone, Search, ShoppingCart, Code, ArrowRight, Zap } from "lucide-react"
import Link from "next/link"

export default function ServicosPage() {
  const services = [
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Marketing Digital",
      description: "Estratégias completas de marketing digital orientadas a performance e ROI",
      features: ["Planejamento Estratégico", "Inbound Marketing", "Email Marketing", "Marketing de Conteúdo"],
    },
    {
      icon: <Palette className="w-12 h-12" />,
      title: "Web Design & Desenvolvimento",
      description: "Sites institucionais, landing pages e sistemas de faturamento sob medida",
      features: ["Sites Institucionais", "Landing Pages", "Sistemas Internos", "Web Apps"],
    },
    {
      icon: <Megaphone className="w-12 h-12" />,
      title: "Tráfego Pago",
      description: "Campanhas de Google Ads e Meta Ads com foco em conversão e ROI",
      features: ["Google Ads", "Meta Ads (Facebook/Instagram)", "LinkedIn Ads", "Remarketing"],
    },
    {
      icon: <Search className="w-12 h-12" />,
      title: "SEO",
      description: "Otimização para mecanismos de busca e ranqueamento orgânico",
      features: ["SEO On-Page", "SEO Off-Page", "SEO Técnico", "Link Building"],
    },
    {
      icon: <ShoppingCart className="w-12 h-12" />,
      title: "E-commerce",
      description: "Desenvolvimento e otimização de lojas virtuais de alta conversão",
      features: [
        "Desenvolvimento de E-commerce",
        "Otimização de Conversão",
        "Integração de Pagamentos",
        "Gestão de Produtos",
      ],
    },
    {
      icon: <Code className="w-12 h-12" />,
      title: "Desenvolvimento de Sistemas",
      description: "Sistemas personalizados para automação e gestão empresarial",
      features: ["Sistemas de Faturamento", "CRM Personalizado", "ERP", "Integrações API"],
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Growth Hacking",
      description: "Táticas experimentais e aceleradas para expansão rápida e escalável",
      features: ["Experimentação Rápida", "Medição e Otimização", "Canais Não Convencionais", "Automação de Crescimento"],
    },
  ]

  const slugify = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")


  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-background via-primary/5 to-background">
        <div className="absolute inset-0 bg-grid-white/5 bg-[size:60px_60px]" />
        <div className="container px-6 mx-auto max-w-7xl relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
              Nossos <span className="text-primary">Serviços</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Soluções completas em marketing digital, design e tecnologia para impulsionar seu negócio
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-32">
        <div className="container px-6 mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                id={slugify(service.title)}
                className="bg-card border-2 border-border rounded-3xl p-8 hover:border-primary transition-all duration-300 group hover:scale-105 hover:shadow-xl"
              >
                <div className="text-primary mb-6 group-hover:scale-110 transition-transform">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 to-background">
        <div className="container px-6 mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Vamos <span className="text-primary">Conversar</span> sobre seu Projeto?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Entre em contato e descubra como podemos ajudar seu negócio a crescer
          </p>
          <Button asChild size="lg" className="text-base h-14 px-8">
            <Link href="/contato">
              Solicitar Orçamento
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
