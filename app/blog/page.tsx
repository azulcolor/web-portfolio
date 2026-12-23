import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog de Diseño Web | Eduardo Leal",
  description: "Guías, estrategias y casos de estudio sobre diseño web, SEO y cómo hacer que tu página web genere clientes en México. Escrito por Eduardo Leal, desarrollador web en Mérida.",
  alternates: { canonical: "https://lealpastelin.com/blog" },
  openGraph: {
    title: "Blog de Diseño Web | Eduardo Leal",
    description: "Guías y estrategias de diseño web y SEO para negocios en México.",
    url: "https://lealpastelin.com/blog",
  },
};

const CATEGORY_COLORS: Record<string, string> = {
  "Precios y Presupuestos": "bg-caramel/20 text-mocha",
  "E-commerce y Ventas": "bg-mint/30 text-forest",
  "Estrategia Digital": "bg-sage/20 text-forest-dark",
  "SEO": "bg-mint/30 text-forest",
  "Diseño Web": "bg-sage/20 text-forest-dark",
  "Casos de Éxito": "bg-forest/10 text-forest",
  "General": "bg-sand text-text-secondary",
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Hero del Blog */}
        <section className="relative py-28 md:py-36 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-mint/15 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 right-[10%] w-[300px] h-[300px] bg-caramel/10 rounded-full blur-[80px]" />
          </div>
          <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
            <span className="font-accent text-2xl md:text-3xl text-forest inline-block mb-4">
              Recursos gratuitos
            </span>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-charcoal-light tracking-tight leading-[1.05] mb-6">
              Blog de{" "}
              <span className="text-forest">Diseño Web</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-text-secondary leading-relaxed">
              Guías prácticas, estrategias de SEO y lecciones reales de proyectos para dueños de negocios en México que quieren que su web trabaje por ellos.
            </p>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="pb-24 md:pb-32">
          <div className="max-w-6xl mx-auto px-6">
            {posts.length === 0 ? (
              <div className="text-center py-20 text-text-secondary">
                <p className="text-xl font-display">Próximamente...</p>
                <p className="mt-2 text-sm">Los primeros artículos están en camino.</p>
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group block bg-white rounded-3xl border border-sand hover:border-forest/30 shadow-sm hover:shadow-xl hover:shadow-forest/5 transition-all duration-500 overflow-hidden"
                  >
                    {/* Thumbnail placeholder with gradient */}
                    {post.image ? (
                      <div className="relative aspect-[16/9] overflow-hidden bg-sand">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[16/9] bg-gradient-to-br from-mint/20 via-sage/10 to-caramel/20 flex items-center justify-center">
                        <span className="text-4xl opacity-60">📝</span>
                      </div>
                    )}

                    <div className="p-6 md:p-8 flex flex-col gap-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                            CATEGORY_COLORS[post.category] ?? "bg-sand text-text-secondary"
                          }`}
                        >
                          {post.category}
                        </span>
                        <span className="text-xs text-text-muted">·</span>
                        <span className="text-xs text-text-muted">{post.readingTime}</span>
                      </div>

                      <h2 className="font-display text-xl md:text-2xl font-bold text-charcoal-light leading-snug group-hover:text-forest transition-colors">
                        {post.title}
                      </h2>

                      <p className="text-text-secondary text-sm leading-relaxed line-clamp-3">
                        {post.description}
                      </p>

                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-sand">
                        <span className="text-xs text-text-muted">
                          {new Date(post.date).toLocaleDateString("es-MX", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </span>
                        <span className="flex items-center gap-1.5 text-forest text-sm font-medium group-hover:gap-2.5 transition-all">
                          Leer
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

