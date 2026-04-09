import fs from "fs";
import path from "path";
import matter from "gray-matter";

const writingsDir = path.join(process.cwd(), "content/writings");

export interface WritingMeta {
  slug: string;
  title: string;
  tag: string;
  description: string;
  date: string;
  readTime: string;
  status: "live" | "draft";
}

export function getAllWritings(): WritingMeta[] {
  if (!fs.existsSync(writingsDir)) return [];

  const files = fs.readdirSync(writingsDir).filter((f) => f.endsWith(".mdx"));

  return files
    .map((filename) => {
      const slug = filename.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(writingsDir, filename), "utf-8");
      const { data } = matter(raw);
      return {
        slug,
        title: data.title ?? slug,
        tag: data.tag ?? "Writing",
        description: data.description ?? "",
        date: data.date ?? "",
        readTime: data.readTime ?? "",
        status: (data.status as "live" | "draft") ?? "live",
      };
    })
    .filter((w) => w.status === "live")
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getWritingBySlug(slug: string): { meta: WritingMeta; content: string } | null {
  const filePath = path.join(writingsDir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    meta: {
      slug,
      title: data.title ?? slug,
      tag: data.tag ?? "Writing",
      description: data.description ?? "",
      date: data.date ?? "",
      readTime: data.readTime ?? "",
      status: (data.status as "live" | "draft") ?? "live",
    },
    content,
  };
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(writingsDir)) return [];
  return fs
    .readdirSync(writingsDir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}
