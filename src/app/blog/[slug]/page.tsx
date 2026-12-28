import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { posts } = await getContent();
  const post = posts.find((p) => p.slug === slug && p.published);
  if (!post) notFound();
  return (
    <section style={{ paddingTop: 160 }}>
      <div className="wrap article">
        <p className="blog-meta">{post.date}</p>
        <h1>{post.title}</h1>
        <div className="tags" style={{ marginBottom: 28 }}>{post.tags.map((t) => <span key={t}>{t}</span>)}</div>
        {post.body.split(/\n{2,}/).map((para, i) => (
          <p key={i}>{para}</p>
        ))}
        <p style={{ marginTop: 36 }}>
          <Link className="card-link" href="/blog">← All articles</Link>
        </p>
      </div>
    </section>
  );
}
