import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

export default function BlogPreview() {
  const posts = getAllPosts().slice(0, 3);

  if (posts.length === 0) return null;

  return (
    <section id="blog-preview" className="py-20 md:py-28 bg-cream border-t border-sand/70">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-accent text-2xl text-forest inline-block mb-2">
              Guías y recursos
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-light tracking-tight">
              Artículos para tomar{" "}
              <span className="text-forest">mejores decisiones</span>
            </h2>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:text-forest-dark transition-colors shrink-0 group"
          >
            <span>Ver todos los artículos</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="group-hover:translate-x-1 transition-transform"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between rounded-3xl border border-sand bg-white/80 p-6 md:p-7 hover:border-forest/30 hover:shadow-lg hover:shadow-forest/5 transition-all duration-300"
            >
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-mint/25 text-forest">
                    {post.category}
                  </span>
                  <span className="text-xs text-text-muted">{post.readingTime}</span>
                </div>

                <h3 className="font-display text-xl md:text-2xl font-bold text-charcoal-light leading-snug group-hover:text-forest transition-colors mb-3">
                  {post.title}
                </h3>

                <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
                  {post.description}
                </p>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-sand/70">
                <span className="text-xs text-text-muted">Leer guía</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-forest group-hover:translate-x-1 transition-transform"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
