"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, TrendingUp, Zap, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  const [currentService, setCurrentService] = useState(0)
  const [isVisible, setIsVisible] = useState<Record<string, boolean>>({})

  const services = [
    {
      title: "Marketing Digital",
      description: "Estratégias completas para alavancar sua presença online",
      icon: <TrendingUp className="w-12 h-12" />,
    },
    {
      title: "Web Design",
      description: "Sites, Landing Pages e Sistemas de Faturamento",
      icon: <Sparkles className="w-12 h-12" />,
    },
    {
      title: "Tráfego Pago",
      description: "Google Ads, Meta Ads e campanhas de alto ROI",
      icon: <Zap className="w-12 h-12" />,
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentService((prev) => (prev + 1) % services.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }))
          }
        })
      },
      { threshold: 0.1 },
    )

    document.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const clients = [
    { name: "Natura", logo: "/images/natura11.jpg" },
    { name: "Bendito Cacau Resort", logo: "/images/logobendito.jpg" },
    { name: "Sempre Verde", logo: "/images/sempre1.jpg" },
    { name: "High Vision", logo: "/images/highvision.jpg" },
    { name: "Microlins", logo: "/images/pngmicrolins.png" },
    { name: "DS Contabilidade", logo: "/images/dsconstabilidade.jpg" },
  ]

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-primary/5 to-background">
        <div className="absolute inset-0 bg-grid-white/5 bg-[size:60px_60px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

        <div className="container px-6 mx-auto max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight text-balance">
                Estratégias Digitais que <span className="text-primary">Multiplicam</span> seu Faturamento
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Transformamos empresas através de marketing digital orientado a performance, design premium e tecnologia
                de ponta. Domine o mercado digital.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button asChild size="lg" className="text-base h-14 px-8 shadow-lg shadow-primary/25">
                  <Link href="/contato">
                    Solicitar Orçamento
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-base h-14 px-8 bg-transparent">
                  <Link href="/portfolio">Ver Portfólio</Link>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="relative h-[400px] lg:h-[500px]">
                {services.map((service, idx) => (
                  <div
                    key={idx}
                    className={`absolute inset-0 transition-all duration-700 ${
                      currentService === idx
                        ? "opacity-100 scale-100 rotate-0"
                        : "opacity-0 scale-95 -rotate-6 pointer-events-none"
                    }`}
                  >
                    <div className="bg-card border-2 border-primary/20 rounded-3xl p-8 md:p-10 shadow-2xl backdrop-blur-sm h-full flex flex-col justify-center items-center text-center">
                      <div className="text-primary mb-6">{service.icon}</div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-4">{service.title}</h3>
                      <p className="text-muted-foreground text-base md:text-lg">{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center gap-2 mt-6">
                {services.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentService(idx)}
                    aria-label={`Selecionar serviço ${idx + 1}`}
                    aria-pressed={currentService === idx}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentService === idx ? "w-8 bg-primary" : "w-2 bg-primary/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section
        id="clients"
        data-animate
        className={`py-16 md:py-20 bg-muted/30 transition-all duration-1000 ${
          isVisible["clients"] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container px-6 mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Empresas que <span className="text-primary">Confiam</span> na GrayCoder
            </h2>
            <p className="text-muted-foreground">Parceiros de sucesso que cresceram conosco</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
            {clients.map((client, idx) => (
              <div
                key={idx}
                className="bg-background border rounded-2xl p-6 flex items-center justify-center hover:border-primary transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                <Image
                  src={client.logo || "/placeholder.svg"}
                  alt={client.name}
                  width={120}
                  height={80}
                  className="object-contain transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        id="why"
        data-animate
        className={`py-20 md:py-32 transition-all duration-1000 ${
          isVisible["why"] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container px-6 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Por que escolher a <span className="text-primary">GrayCoder</span>?
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Somos especialistas em transformar desafios em oportunidades através de estratégias digitais orientadas a
              resultados
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Estratégia Personalizada",
                desc: "Cada projeto recebe uma estratégia única baseada em dados e análises profundas do mercado",
              },
              {
                title: "Resultados Mensuráveis",
                desc: "Foco total em métricas e KPIs que realmente importam para o crescimento do seu negócio",
              },
              {
                title: "Equipe Especializada",
                desc: "Profissionais com anos de experiência em marketing digital, design e desenvolvimento",
              },
              {
                title: "Tecnologia de Ponta",
                desc: "Utilizamos as melhores ferramentas e frameworks para garantir performance máxima",
              },
              {
                title: "Suporte Dedicado",
                desc: "Acompanhamento contínuo e suporte completo em todas as etapas do projeto",
              },
              {
                title: "Inovação Constante",
                desc: "Sempre atualizados com as últimas tendências e melhores práticas do mercado digital",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-card border-2 border-border rounded-2xl p-8 hover:border-primary transition-all duration-300 group hover:scale-105 hover:shadow-xl"
              >
                <CheckCircle2 className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="text-base h-14 px-8">
              <Link href="/agencia">
                Conheça Nossa História
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container px-6 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Nossos <span className="text-primary">Serviços</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Soluções completas em marketing digital para impulsionar seu negócio
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              { title: "Marketing Digital", desc: "Estratégias completas de inbound e outbound marketing" },
              { title: "Web Design & Desenvolvimento", desc: "Sites, landing pages e sistemas sob medida" },
              { title: "Tráfego Pago", desc: "Google Ads e Meta Ads com foco em conversão" },
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-card border-2 border-border rounded-2xl p-8 hover:border-primary transition-all duration-300 hover:scale-105"
              >
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.desc}</p>
                <Button asChild variant="ghost" className="group">
                  <Link href="/servicos">
                    Saiba mais
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button asChild size="lg" variant="outline" className="text-base h-14 px-8 bg-transparent">
              <Link href="/servicos">Ver Todos os Serviços</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 via-primary/5 to-background">
        <div className="container px-6 mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Pronto para <span className="text-primary">Transformar</span> seu Negócio?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Agende uma consultoria gratuita e descubra como podemos acelerar seu crescimento digital
          </p>
          <Button asChild size="lg" className="text-base h-14 px-8 shadow-lg shadow-primary/25">
            <Link href="/contato">
              Falar com Especialista
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
