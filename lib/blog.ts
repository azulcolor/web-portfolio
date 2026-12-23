import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

const POSTS_DIR = path.join(process.cwd(), "content/blog");

export interface PostFaq {
  question: string;
  answer: string;
}

export interface PostMeta {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  date: string;
  updatedAt?: string;
  author: string;
  category: string;
  tags: string[];
  readingTime: string;
  image?: string;
  featured?: boolean;
  faqs?: PostFaq[];
}

export interface Post extends PostMeta {
  content: string;
}

function formatReadingTimeEs(minutes: number): string {
  const rounded = Math.max(1, Math.round(minutes));
  return `${rounded} min de lectura`;
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];

  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  return files
    .map((filename) => {
      const slug = filename.replace(/\.(mdx|md)$/, "");
      const filePath = path.join(POSTS_DIR, filename);
      const raw = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(raw);
      const stats = readingTime(content);

      return {
        slug,
        title: data.title ?? "",
        seoTitle: data.seoTitle,
        description: data.description ?? "",
        date: data.date ?? "",
        updatedAt: data.updatedAt,
        author: data.author ?? "Eduardo Leal",
        category: data.category ?? "General",
        tags: data.tags ?? [],
        readingTime: formatReadingTimeEs(stats.minutes),
        image: data.image,
        featured: data.featured ?? false,
        faqs: data.faqs,
      } as PostMeta;
    })
    .sort((a, b) => new Date(b.updatedAt ?? b.date).getTime() - new Date(a.updatedAt ?? a.date).getTime());
}

export function getPostBySlug(slug: string): Post | null {
  const extensions = ["mdx", "md"];
  let filePath: string | null = null;

  for (const ext of extensions) {
    const candidate = path.join(POSTS_DIR, `${slug}.${ext}`);
    if (fs.existsSync(candidate)) {
      filePath = candidate;
      break;
    }
  }

  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const stats = readingTime(content);

  return {
    slug,
    title: data.title ?? "",
    seoTitle: data.seoTitle,
    description: data.description ?? "",
    date: data.date ?? "",
    updatedAt: data.updatedAt,
    author: data.author ?? "Eduardo Leal",
    category: data.category ?? "General",
    tags: data.tags ?? [],
    readingTime: formatReadingTimeEs(stats.minutes),
    image: data.image,
    featured: data.featured ?? false,
    faqs: data.faqs,
    content,
  };
}

