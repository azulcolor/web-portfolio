import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import PricingComparison from "@/components/blog/PricingComparison";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { SITE_CONFIG } from "@/lib/constants";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const fullImageUrl = post.image ? `https://lealpastelin.com${post.image}` : undefined;
  const metaTitle = post.seoTitle ?? `${post.title} | Eduardo Leal`;

  return {
    title: metaTitle,
    description: post.description,
    alternates: { canonical: `https://lealpastelin.com/blog/${slug}` },
    openGraph: {
      title: metaTitle,
      description: post.description,
      url: `https://lealpastelin.com/blog/${slug}`,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updatedAt ?? post.date,
      authors: [post.author],
      images: fullImageUrl ? [{ url: fullImageUrl, width: 1200, height: 675, alt: post.title }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: post.description,
      images: fullImageUrl ? [fullImageUrl] : [],
    },
  };
}

const mdxComponents = {
  PricingComparison,
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="font-display text-2xl md:text-3xl font-bold text-charcoal-light mt-14 mb-5 leading-snug" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="font-display text-xl md:text-2xl font-bold text-charcoal-light mt-10 mb-4" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="text-text-secondary leading-relaxed text-base md:text-lg mb-6" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="space-y-2 mb-6 ml-5 list-disc text-text-secondary text-base md:text-lg leading-relaxed" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="space-y-2 mb-6 ml-5 list-decimal text-text-secondary text-base md:text-lg leading-relaxed" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props} />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-charcoal" {...props} />
  ),
  a: ({ href = "", children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const isInternal = href.startsWith("/") || href.startsWith("#");
    if (isInternal) {
      return (
        <Link
          href={href}
          className="text-forest font-medium underline underline-offset-2 hover:text-forest-dark transition-colors"
        >
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        className="text-forest font-medium underline underline-offset-2 hover:text-forest-dark transition-colors"
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {children}
      </a>
    );
  },
  hr: () => <hr className="my-12 border-sand" />,
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="border-l-4 border-forest pl-6 italic text-text-secondary my-8 text-lg leading-relaxed" {...props} />
  ),
  table: (props: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="overflow-x-auto my-8 rounded-2xl border border-sand">
      <table className="w-full text-sm text-left" {...props} />
    </div>
  ),
  thead: (props: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead className="bg-sand/60 text-charcoal-light font-semibold" {...props} />
  ),
  th: (props: React.ThHTMLAttributes<HTMLTableHeaderCellElement>) => (
    <th className="px-5 py-3 font-display text-sm font-bold whitespace-nowrap" {...props} />
  ),
  td: (props: React.TdHTMLAttributes<HTMLTableDataCellElement>) => (
    <td className="px-5 py-3 border-t border-sand text-text-secondary" {...props} />
  ),
  tr: (props: React.HTMLAttributes<HTMLTableRowElement>) => (
    <tr className="hover:bg-sand/30 transition-colors" {...props} />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code className="bg-sand px-2 py-0.5 rounded-lg text-sm font-mono text-mocha" {...props} />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre className="bg-charcoal text-cream rounded-2xl p-6 overflow-x-auto text-sm my-8 leading-relaxed" {...props} />
  ),
};

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const relatedPosts = getAllPosts()
    .filter((p) => p.slug !== slug)
    .slice(0, 2);

  const whatsappUrl = `${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
    `¡Hola Eduardo! Leí tu artículo "${post.title}" y me gustaría platicar sobre mi proyecto.`
  )}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    inLanguage: "es-MX",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://lealpastelin.com/blog/${slug}`,
    },
    author: {
      "@type": "Person",
      name: post.author,
      url: "https://lealpastelin.com",
      jobTitle: "Desarrollador Web",
    },
    datePublished: post.date,
    dateModified: post.updatedAt ?? post.date,
    publisher: {
      "@type": "Person",
      name: "Eduardo Leal",
      url: "https://lealpastelin.com",
    },
    ...(post.image && { image: `https://lealpastelin.com${post.image}` }),
  };

  const faqSchema =
    post.faqs && post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <Navbar />
      <main>
        {/* Article Header */}
        <header className="relative pt-28 pb-12 md:pt-36 md:pb-16 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-mint/10 rounded-full blur-[100px]" />
          </div>
          <div className="max-w-3xl mx-auto px-6 relative z-10">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-forest transition-colors mb-8"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Volver al blog
            </Link>

            <div className="flex items-center gap-2 flex-wrap mb-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-mint/30 text-forest">
                {post.category}
              </span>
              <span className="text-xs text-text-muted">·</span>
              <span className="text-xs text-text-muted">{post.readingTime}</span>
              <span className="text-xs text-text-muted">·</span>
              <time className="text-xs text-text-muted" dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("es-MX", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal-light leading-[1.08] tracking-tight mb-6">
              {post.title}
            </h1>

            <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-8">
              {post.description}
            </p>

            <div className="flex items-center gap-3 pt-6 border-t border-sand">
              <div className="w-10 h-10 rounded-full bg-forest/10 flex items-center justify-center text-forest font-bold font-display text-lg">
                E
              </div>
              <div>
                <p className="text-sm font-semibold text-charcoal">{post.author}</p>
                <p className="text-xs text-text-muted">Desarrollador Web · Mérida, Yucatán</p>
              </div>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        {post.image && (
          <div className="max-w-4xl mx-auto px-6 mb-12">
            <div className="rounded-3xl overflow-hidden aspect-[16/9] bg-sand">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>
          </div>
        )}

        {/* Article Body */}
        <article className="max-w-3xl mx-auto px-6 pb-16">
          <MDXRemote
            source={post.content}
            components={mdxComponents}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
              },
            }}
          />

          {post.faqs && post.faqs.length > 0 && (
            <section className="mt-16 pt-12 border-t border-sand" aria-labelledby="faq-heading">
              <h2
                id="faq-heading"
                className="font-display text-2xl md:text-3xl font-bold text-charcoal-light mb-8"
              >
                Preguntas frecuentes
              </h2>
              <div className="space-y-4">
                {post.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-sand bg-cream/60 p-6 transition-colors open:bg-sand/30"
                  >
                    <summary className="cursor-pointer list-none font-display text-lg md:text-xl font-bold text-charcoal-light flex items-center justify-between gap-4">
                      <span>{faq.question}</span>
                      <span className="text-forest text-xl leading-none transition-transform duration-300 group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-4 text-text-secondary leading-relaxed text-base">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {relatedPosts.length > 0 && (
            <section className="mt-16 pt-12 border-t border-sand">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-charcoal-light mb-6">
                También te puede interesar
              </h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="group block rounded-2xl border border-sand bg-white p-6 hover:border-forest/30 hover:shadow-md transition-all duration-300"
                  >
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-mint/30 text-forest mb-3">
                      {related.category}
                    </span>
                    <h3 className="font-display text-lg font-bold text-charcoal-light group-hover:text-forest transition-colors leading-snug mb-2">
                      {related.title}
                    </h3>
                    <p className="text-xs text-text-muted">{related.readingTime}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* CTA Block */}
        <section className="py-16 bg-gradient-to-b from-cream to-sand/40 border-t border-sand">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <span className="font-accent text-2xl text-forest inline-block mb-3">¿Listo para dar el siguiente paso?</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal-light mb-4">
              Cotiza tu página web sin compromiso
            </h2>
            <p className="text-text-secondary leading-relaxed mb-8">
              Cuéntame tu proyecto por WhatsApp y te respondo con una propuesta clara en menos de 24 horas. Sin formularios largos ni llamadas de ventas.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-forest text-cream font-medium rounded-full hover:bg-forest-dark transition-all duration-300 hover:shadow-xl hover:shadow-forest/20 hover:-translate-y-0.5 text-base"
            >
              <span>Escribirle a Eduardo</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>

            <div className="mt-8 pt-8 border-t border-sand">
              <Link href="/blog" className="text-sm text-text-muted hover:text-forest transition-colors">
                ← Ver más artículos del blog
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

