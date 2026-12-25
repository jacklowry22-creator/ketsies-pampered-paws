import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { ReviewMarquee } from "@/components/ReviewMarquee";
import { About } from "@/components/About";
import { WhyUs } from "@/components/WhyUs";
import { Safety } from "@/components/Safety";
import { Services } from "@/components/Services";
import { Gallery } from "@/components/Gallery";
import { Reviews } from "@/components/Reviews";
import { FAQ, faqs } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { StickyCallBar } from "@/components/StickyCallBar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dog Grooming Pearl River NY | Ketsie's Dog Grooming" },
      {
        name: "description",
        content:
          "Ketsie's Dog Grooming is a boutique home grooming studio in Pearl River, NY, founded by Colette. 70+ five-star reviews. Call or text 845-558-6870.",
      },
      {
        name: "keywords",
        content:
          "dog grooming Pearl River NY, dog groomer Pearl River, Ketsies dog grooming, Colette groomer, boutique dog grooming Rockland County",
      },
      { property: "og:title", content: "Ketsie's Dog Grooming | Pearl River, NY" },
      {
        property: "og:description",
        content: "Full-service dog grooming in a calm home studio with gardens and a koi pond. 70+ five-star reviews in Pearl River, NY.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.ketsiesdoggrooming.com" },
      { name: "twitter:title", content: "Ketsie's Dog Grooming | Pearl River, NY" },
      {
        name: "twitter:description",
        content: "Full-service dog grooming in a calm home studio with gardens and a koi pond. 70+ five-star reviews in Pearl River, NY.",
      },
      { property: "og:image", content: "https://www.ketsiesdoggrooming.com/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "https://www.ketsiesdoggrooming.com/og-image.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.ketsiesdoggrooming.com" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-cream text-charcoal overflow-x-hidden">
      <Nav />
      <Hero />
      <ReviewMarquee />
      <About />
      <WhyUs />
      <Safety />
      <Services />
      <Gallery />
      <Reviews />
      <FAQ />
      <Contact />
      <Footer />
      <StickyCallBar />
    </main>
  );
}
