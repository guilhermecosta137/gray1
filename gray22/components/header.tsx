"use client"

import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { ArrowLeft, Menu, X } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useRouter, usePathname } from "next/navigation"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const isHome = pathname === "/"

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // marca que o componente está montado (necessário para criar portal com document)
    setMounted(true)
    return () => setMounted(false)
  }, [])

  useEffect(() => {
    // Previne o scroll do background quando o menu mobile está aberto
    if (isOpen) {
      document.body.style.overflow = "hidden"
      document.body.style.touchAction = "none"
    } else {
      document.body.style.overflow = ""
      document.body.style.touchAction = ""
    }

    return () => {
      document.body.style.overflow = ""
      document.body.style.touchAction = ""
    }
  }, [isOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-4">
            {!isHome && (
              <button
                onClick={() => router.back()}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
                aria-label="Voltar"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <Link href="/" className="relative h-20 w-80">
              <Image
                src="/images/graycoder-logo.png"
                alt="GrayCoder"
                fill
                className="object-contain object-left"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/servicos" className="text-sm font-medium hover:text-primary transition-colors">
              Serviços
            </Link>
            <Link href="/clientes" className="text-sm font-medium hover:text-primary transition-colors">
              Clientes
            </Link>
            <Link href="/portfolio" className="text-sm font-medium hover:text-primary transition-colors">
              Portfólio
            </Link>
            <Link href="/contato" className="text-sm font-medium hover:text-primary transition-colors">
              Contato
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://wa.me/5532988192438"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:scale-105 transition-transform"
            >
              Começar Agora
            </a>
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Abrir menu"
              className="p-2 rounded-md hover:bg-muted transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu + overlay (renderizado quando aberto) */}
      {isOpen && mounted &&
        createPortal(
          <div>
            <div
              className="fixed inset-0 bg-black/40 z-40"
              onClick={() => setIsOpen(false)}
              aria-hidden
            />

            <aside
              className="fixed top-0 right-0 h-full w-72 max-w-full bg-background z-50 shadow-lg p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <Link href="/" className="relative h-12 w-48">
                  <Image src="/images/graycoder-logo.png" alt="GrayCoder" fill className="object-contain object-left" />
                </Link>
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Fechar menu"
                  className="p-2 rounded-md hover:bg-muted transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex flex-col gap-4">
                <Link href="/servicos" className="text-sm font-medium hover:text-primary transition-colors">
                  Serviços
                </Link>
                <Link href="/clientes" className="text-sm font-medium hover:text-primary transition-colors">
                  Clientes
                </Link>
                <Link href="/portfolio" className="text-sm font-medium hover:text-primary transition-colors">
                  Portfólio
                </Link>
                <Link href="/contato" className="text-sm font-medium hover:text-primary transition-colors">
                  Contato
                </Link>
                <a
                  href="https://wa.me/5532988192438"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block px-6 py-3 bg-primary text-white rounded-lg font-semibold"
                >
                  Começar Agora
                </a>
              </nav>
            </aside>
          </div>,
          // renderiza direto no body para evitar problemas de posicionamento após transform/backdrop
          document.body
        )}
    </header>
  )
}
