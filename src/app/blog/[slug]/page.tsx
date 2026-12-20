import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/blog";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) return { title: "Artículo no encontrado" };

  return {
    title: `${post.titulo} | Jonathan Morales`,
    description: post.resumen,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  const parrafos = post.contenido.split(/\n\n+/).filter(Boolean);

  return (
    <article className="section container blog-articulo">
      <Link href="/blog" className="blog-volver">← Volver al blog</Link>

      <span className="section-num">06 / BLOG</span>
      <h1>{post.titulo}</h1>
      <p className="blog-meta">{post.fecha}</p>
      <p className="section-lead">{post.resumen}</p>

      <div className="blog-cuerpo">
        {parrafos.map((parrafo, i) => (
          <p key={i}>{parrafo}</p>
        ))}
      </div>
    </article>
  );
}