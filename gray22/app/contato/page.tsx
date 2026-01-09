"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    servico: "",
    mensagem: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const whatsappNumber = "5532988192438"
    const message = `*Nova Solicitação de Orçamento*%0A%0A*Nome:* ${formData.nome}%0A*Email:* ${formData.email}%0A*Serviço:* ${formData.servico}%0A*Mensagem:* ${formData.mensagem}`
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank")
  }

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-background via-primary/5 to-background">
        <div className="absolute inset-0 bg-grid-white/5 bg-[size:60px_60px]" />
        <div className="container px-6 mx-auto max-w-7xl relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
              Entre em <span className="text-primary">Contato</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Vamos conversar sobre como podemos impulsionar seu negócio digital
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 md:py-32">
        <div className="container px-6 mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-card border-2 border-border rounded-3xl p-8 md:p-10">
              <h2 className="text-3xl font-bold mb-6">Solicite um Orçamento</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="nome">Nome Completo</Label>
                  <Input
                    id="nome"
                    placeholder="Seu nome"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="servico">Serviço Desejado</Label>
                  <Select
                    value={formData.servico}
                    onValueChange={(value) => setFormData({ ...formData, servico: value })}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Selecione um serviço" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="marketing-digital">Marketing Digital</SelectItem>
                      <SelectItem value="web-design">Web Design & Desenvolvimento</SelectItem>
                      <SelectItem value="trafego-pago">Tráfego Pago</SelectItem>
                      <SelectItem value="seo">SEO</SelectItem>
                      <SelectItem value="e-commerce">E-commerce</SelectItem>
                      <SelectItem value="sistemas">Desenvolvimento de Sistemas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="mensagem">Mensagem</Label>
                  <Textarea
                    id="mensagem"
                    placeholder="Conte-nos sobre seu projeto..."
                    value={formData.mensagem}
                    onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                    required
                    rows={5}
                    className="mt-2"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  <Send className="w-5 h-5 mr-2" />
                  Enviar via WhatsApp
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-6">Informações de Contato</h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Estamos prontos para atender você e transformar suas ideias em realidade. Entre em contato através de
                  qualquer um dos canais abaixo.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Telefone</h3>
                    <a
                      href="https://wa.me/5532988192438"
                      target="_blank"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      rel="noreferrer"
                    >
                      (32) 98819-2438
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">E-mail</h3>
                    <a
                      href="mailto:contato@graycoder.com"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      contato@graycoder.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Localização</h3>
                    <p className="text-muted-foreground">Atendimento em todo Brasil</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20 rounded-2xl p-8 mt-8">
                <h3 className="text-xl font-bold mb-3">Horário de Atendimento</h3>
                <p className="text-muted-foreground">Segunda a Sexta: 9h às 18h</p>
                <p className="text-muted-foreground">Sábado: 9h às 13h</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
