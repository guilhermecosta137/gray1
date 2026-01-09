"use client"

import Link from "next/link"

export default function BlogPage() {
  const posts = [
    {
      title: "Como escalar suas campanhas com Performance Marketing",
      href: "/blog/performance-marketing",
      excerpt: "Boas práticas, métricas e cases para melhorar o ROI das suas campanhas.",
    },
    {
      title: "Branding que converte: do propósito à experiência",
      href: "/blog/branding-que-converte",
      excerpt: "Como construir uma marca memorável que gera preferência e fidelidade.",
    },
  ]

  return (
    <main className="min-h-screen">
      <section className="py-20 md:py-32">
        <div className="container px-6 mx-auto max-w-5xl">
          <h1 className="text-4xl font-bold mb-6">Blog</h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Insights, cases e guias práticos sobre marketing, design e tecnologia para ajudar seu negócio a crescer.
          </p>

          <div className="grid gap-6">
            {posts.map((post, idx) => (
              <Link key={idx} href={post.href} className="block bg-card border border-border rounded-lg p-6 hover:border-primary">
                <h2 className="text-2xl font-semibold mb-2">{post.title}</h2>
                <p className="text-muted-foreground">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
