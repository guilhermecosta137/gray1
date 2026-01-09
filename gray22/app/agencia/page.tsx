"use client"

import { Button } from "@/components/ui/button"
import { Target, Users, Award, TrendingUp, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function AgenciaPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-background via-primary/5 to-background">
        <div className="absolute inset-0 bg-grid-white/5 bg-[size:60px_60px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

        <div className="container px-6 mx-auto max-w-7xl relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
              Sobre a <span className="text-primary">GrayCoder</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Somos uma agência de marketing digital focada em resultados reais. Nossa missão é transformar empresas
              através de estratégias inovadoras, design excepcional e tecnologia de ponta.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 md:py-32">
        <div className="container px-6 mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Target className="w-10 h-10" />,
                title: "Nossa Missão",
                desc: "Impulsionar o crescimento digital de empresas através de estratégias orientadas a dados e resultados mensuráveis",
              },
              {
                icon: <Users className="w-10 h-10" />,
                title: "Nossa Equipe",
                desc: "Profissionais especializados em marketing, design, desenvolvimento e análise de dados",
              },
              {
                icon: <Award className="w-10 h-10" />,
                title: "Nossa Experiência",
                desc: "Anos de mercado desenvolvendo projetos de sucesso para empresas de diversos segmentos",
              },
              {
                icon: <TrendingUp className="w-10 h-10" />,
                title: "Nossos Resultados",
                desc: "Crescimento consistente nos indicadores de performance dos nossos clientes",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-card border-2 border-border rounded-2xl p-8 hover:border-primary transition-all duration-300"
              >
                <div className="text-primary mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container px-6 mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-center">
            Nossa <span className="text-primary">História</span>
          </h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
            <p className="text-lg leading-relaxed">
              A GrayCoder nasceu da paixão por transformar negócios através da tecnologia e do marketing digital. Com
              uma equipe multidisciplinar de especialistas, desenvolvemos soluções personalizadas que geram impacto real
              no faturamento e crescimento das empresas.
            </p>
            <p className="text-lg leading-relaxed">
              Nosso diferencial está na combinação única de expertise técnica, criatividade e visão estratégica de
              negócios. Não apenas entregamos projetos - criamos parcerias de longo prazo focadas em resultados
              sustentáveis e crescimento contínuo.
            </p>
            <p className="text-lg leading-relaxed">
              Trabalhamos com empresas de diversos segmentos, desde startups até grandes corporações, sempre com o mesmo
              compromisso: entregar excelência e superar expectativas.
            </p>
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="text-base h-14 px-8">
              <Link href="/contato">
                Vamos Conversar
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
