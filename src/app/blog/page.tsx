import Link from "next/link";
import { getContent } from "@/lib/store";
import Tilt from "@/components/Tilt";

export const dynamic = "force-dynamic";
export const metadata = { title: "Blog — Haseeb Zahid" };

export default async function BlogPage() {
  const { posts } = await getContent();
  const published = posts.filter((p) => p.published);
  return (
    <section style={{ paddingTop: 160 }}>
      <div className="wrap">
        <div className="sec-head center">
          <span className="eyebrow">My Blog</span>
          <h2>Notes on building <span className="grad-text">websites that sell</span></h2>
        </div>
        <div className="grid grid-3">
          {published.map((p) => (
            <Tilt key={p.id}>
              <article className="card">
                <p className="blog-meta">{p.date}</p>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <Link className="card-link" href={`/blog/${p.slug}`}>Read article →</Link>
              </article>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
