import { Instagram, Linkedin, Mail, Phone } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-6 max-w-7xl py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="text-3xl font-bold mb-4">
              Gray<span className="text-primary">Coder</span>
            </div>
            <p className="text-foreground/90 text-base mb-4 font-medium">
              Transformamos ideias em crescimento: estratégia orientada a dados, design que encanta e tecnologia
              que escala negócios.
            </p>
            <p className="text-foreground/80 text-sm mb-6">
              <Link href="/agencia" className="hover:text-primary font-semibold">
                Conheça nossa história e metodologia →
              </Link>
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/graycoderofc/"
                title="Instagram — GrayCoder"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com"
                title="LinkedIn — GrayCoder"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-foreground">Serviços</h3>
            <ul className="space-y-3 text-foreground/80 font-medium">
              <li>
                <Link href="/servicos#marketing-digital" className="hover:text-primary transition-colors">
                  Marketing Digital 360°
                </Link>
              </li>
              <li>
                <Link href="/servicos#performance-marketing" className="hover:text-primary transition-colors">
                  Performance Marketing
                </Link>
              </li>
              <li>
                <Link href="/servicos#branding-design" className="hover:text-primary transition-colors">
                  Branding & Design
                </Link>
              </li>
              <li>
                <Link href="/servicos#growth-hacking" className="hover:text-primary transition-colors">
                  Growth Hacking
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-foreground">Empresa</h3>
            <ul className="space-y-3 text-foreground/80 font-medium">
              <li>
                <Link href="/agencia" className="hover:text-primary transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/clientes" className="hover:text-primary transition-colors">
                  Cases de Sucesso
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              
              <li>
                <Link href="/politica-privacidade" className="hover:text-primary transition-colors">
                  Política e Privacidade
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-foreground">Contato</h3>
            <ul className="space-y-3 text-foreground/80 font-medium">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>(32) 98819-2438</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>contato@graycoder.com</span>
              </li>
            </ul>
            <a
              href="https://wa.me/5532988192438?text=Olá!%20Vim%20pelo%20site%20da%20GrayCoder"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:scale-105 transition-transform block text-center"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-base text-foreground/70 font-medium">
          <p>© 2026 GrayCoder. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
