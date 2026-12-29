import type { Metadata, Viewport } from "next";

export const viewport: Viewport = { themeColor: "#0b4f8c" };
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://haseeb-zahid-portfolio.vercel.app"),
  title: "Haseeb Zahid — Website Builder & Software Developer",
  description:
    "I build complete e-commerce stores with admin panels and business web apps in ASP.NET Core, Angular, React and Next.js. Preview first, direct with me, no agency.",
  openGraph: {
    title: "Haseeb Zahid — Website Builder & Software Developer",
    description: "Complete stores and business web apps. Preview first, direct with me.",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Haseeb Zahid — Website Builder & Software Developer" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Sora:wght@600;700;800&display=swap" rel="stylesheet" />
        <Header />
        <main>{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Haseeb Zahid",
              jobTitle: "Website Builder & Software Developer",
              url: "https://haseeb-zahid-portfolio.vercel.app",
              sameAs: ["https://www.linkedin.com/in/haseeb-zahid-dev/", "https://github.com/hzahid123"],
            }),
          }}
        />
      </body>
    </html>
  );
}
