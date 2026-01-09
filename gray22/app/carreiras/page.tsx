"use client"

import Link from "next/link"

export default function CarreirasPage() {
  const vagas = [
    { title: "Analista de Marketing Digital", type: "Pleno/Sênior" },
    { title: "Designer UI/UX", type: "Pleno" },
    { title: "Desenvolvedor Frontend", type: "Júnior/Pleno" },
  ]

  return (
    <main className="min-h-screen">
      <section className="py-20 md:py-32">
        <div className="container px-6 mx-auto max-w-5xl">
          <h1 className="text-4xl font-bold mb-6">Carreiras</h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Junte-se a uma equipe que combina criatividade, tecnologia e foco em resultados. Valorizamos autonomia,
            aprendizado contínuo e impacto real.
          </p>

          <div className="grid gap-4 mb-8">
            {vagas.map((vaga, idx) => (
              <div key={idx} className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">{vaga.title}</h3>
                    <p className="text-sm text-muted-foreground">{vaga.type}</p>
                  </div>
                  <Link href="/contato" className="text-primary font-semibold">
                    Candidatar-se
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm text-muted-foreground">
            Não encontrou sua vaga? Envie seu currículo para <strong>contato@graycoder.com</strong> com o assunto
            "Candidatura – Carreiras".
          </p>
        </div>
      </section>
    </main>
  )
}
