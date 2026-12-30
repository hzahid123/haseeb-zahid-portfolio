import type { Metadata, Viewport } from "next";
export const viewport: Viewport = { themeColor: "#0b4f8c" };
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getContent } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  return {
    metadataBase: new URL("https://haseeb-zahid-portfolio.vercel.app"),
    title: site.seo.title,
    description: site.seo.description,
    openGraph: {
      title: site.seo.ogTitle,
      description: site.seo.ogDescription,
      type: "website",
      images: [{ url: site.seo.ogImage, width: 1200, height: 630, alt: site.seo.ogTitle }],
    },
    twitter: { card: "summary_large_image", images: [site.seo.ogImage] },
    icons: { icon: "/icon.svg" },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { site } = await getContent();
  return (
    <html lang="en">
      <body>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Sora:wght@600;700;800&display=swap" rel="stylesheet" />
        <Header site={site} />
        <main>{children}</main>
        <Footer site={site} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: site.hero.name,
              jobTitle: site.seo.jobTitle,
              url: "https://haseeb-zahid-portfolio.vercel.app",
              sameAs: [site.contact.linkedinUrl, site.contact.githubUrl],
            }),
          }}
        />
      </body>
    </html>
  );
}
