import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Jonathan Morales",
  description: "Ideas y notas sobre desarrollo web, CRM, ERP y digitalización.",
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <section className="section container">
      <span className="section-num">06 / BLOG</span>
      <h1>Blog</h1>
      <p className="section-lead">Ideas para llevar tu negocio al siguiente nivel digital.</p>

      <div className="blog-list">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card">
            <span className="blog-fecha">{post.fecha}</span>
            <h2>{post.titulo}</h2>
            <p>{post.resumen}</p>
            <span className="blog-leer">Leer artículo →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}