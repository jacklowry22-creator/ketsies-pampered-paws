import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, MessageCircle } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { StickyCallBar } from "@/components/StickyCallBar";
import { Reveal } from "@/components/Reveal";
import { reviews } from "@/components/Reviews";
import waitingForMom from "@/assets/waiting-for-mom.jpeg.asset.json";

const pageUrl = "https://www.ketsiesdoggrooming.com/one-on-one-dog-grooming";
const title = "One-on-One Dog Grooming in Pearl River, NY | Ketsie's";
const description = "Dedicated one-on-one grooming for nervous, anxious and senior dogs in Pearl River, NY. Your pup is the only dog in the room. Call or text 845-558-6870.";

const suitableFor = [
  "Nervous or anxious dogs",
  "Senior dogs",
  "Dogs who had a bad experience at another groomer",
  "Dogs who do better without other dogs around",
];

const steps = [
  { title: "Call or text us", text: "Tell us about your dog and what makes them nervous." },
  { title: "We find the right time", text: "We dedicate our first appointment each morning to one-on-one grooming, and on lighter days we can open up more. A little notice, usually a week or two, helps us find the best time." },
  { title: "The studio is all theirs", text: "Your pup is the only dog in the room. We ask that you stay for the first few minutes to help them settle in." },
  { title: "Pick up right away", text: "Please come as soon as the groom is done. Dogs can't wait here after a one-on-one appointment, because the next pup needs the room." },
];

const goodToKnow = [
  "A surcharge applies to one-on-one appointments.",
  "The final price depends on your dog's coat. If there's matting, the price may change once we see the condition in person.",
  "Most grooms take 60–90 minutes.",
  "Open Monday to Saturday, 7am to 4pm. Closed Sundays.",
];

const nervousDogReviews = ["Mikayla Cunney", "Jennifer Dalceredo", "John"].flatMap(
  (name) => reviews.filter((review) => review.name === name),
);

export const Route = createFileRoute("/one-on-one-dog-grooming")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: pageUrl },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: pageUrl },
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
          "@type": "Service",
          name: "One-on-One Dog Grooming",
          serviceType: "Dog grooming",
          provider: {
            "@type": "LocalBusiness",
            name: "Ketsie's Dog Grooming",
            url: "https://www.ketsiesdoggrooming.com",
            telephone: "+1-845-558-6870",
          },
          areaServed: "Pearl River, NY",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.ketsiesdoggrooming.com" },
            { "@type": "ListItem", position: 2, name: "One-on-One Grooming", item: pageUrl },
          ],
        }),
      },
    ],
  }),
  component: OneOnOneGrooming,
});

function CallAndText() {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <a
        href="tel:8455586870"
        className="inline-flex items-center justify-center gap-2 bg-gradient-gold text-charcoal px-8 py-4 rounded-full font-semibold tracking-wide shadow-gold hover:scale-105 transition-transform"
      >
        <Phone className="w-5 h-5 shrink-0" /> Call 845-558-6870
      </a>
      <a
        href="sms:8455586870"
        className="inline-flex items-center justify-center gap-2 border border-gold/60 text-cream px-8 py-4 rounded-full font-semibold tracking-wide hover:bg-gold/10 transition-colors"
      >
        <MessageCircle className="w-5 h-5 shrink-0" /> Text Us About Your Dog
      </a>
    </div>
  );
}

function OneOnOneGrooming() {
  return (
    <main className="bg-cream text-charcoal overflow-x-hidden pb-24 lg:pb-0">
      <Nav />
      <section id="top" className="bg-charcoal text-cream pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-gold uppercase tracking-[0.4em] text-xs mb-6">Pearl River, New York</p>
            <h1 className="font-display text-5xl md:text-7xl leading-tight">One-on-one grooming for nervous dogs</h1>
            <div className="gold-divider w-32 mt-8" />
            <p className="text-cream/80 text-lg leading-relaxed font-serif italic mt-8 mb-10">
              Some dogs do best with the room to themselves. With a dedicated one-on-one appointment, your pup is the only dog in the studio, and every pup still goes home in a handmade bandana or bowtie.
            </p>
            <CallAndText />
          </div>
          <img
            src={waitingForMom.url}
            alt="Golden retriever relaxing by the garden door while waiting for mom"
            fetchPriority="high"
            className="w-full aspect-[4/3] object-cover rounded-3xl shadow-luxe"
          />
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <h2 className="font-display text-4xl md:text-6xl leading-tight">Is one-on-one right for your dog?</h2>
            <div className="gold-divider w-32 mx-auto mt-8" />
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {suitableFor.map((item, i) => (
              <Reveal key={item} delay={i * 0.05} className="bg-card border border-gold/20 rounded-3xl p-8 shadow-luxe">
                <h3 className="font-display text-2xl leading-tight">{item}</h3>
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center text-charcoal/75 text-lg leading-relaxed max-w-3xl mx-auto mt-12">
            <p>Most dogs do great in our regular appointments. Not sure? Text us a photo and tell us a little about your pup, and we'll help you decide.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-charcoal text-cream py-24 md:py-36">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <h2 className="font-display text-4xl md:text-6xl leading-tight">How it works</h2>
            <div className="gold-divider w-32 mx-auto mt-8" />
          </Reveal>
          <ol className="grid md:grid-cols-2 gap-6">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.05} className="bg-cream/[0.03] border border-gold/15 rounded-3xl p-8 shadow-luxe">
                <span className="w-12 h-12 bg-gradient-gold rounded-full inline-flex items-center justify-center font-display text-2xl text-charcoal mb-6">{i + 1}</span>
                <h3 className="font-display text-3xl mb-3">{step.title}</h3>
                <p className="text-cream/75 leading-relaxed">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="max-w-4xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <h2 className="font-display text-4xl md:text-6xl leading-tight">Good to know</h2>
            <div className="gold-divider w-32 mx-auto mt-8" />
          </Reveal>
          <Reveal className="bg-card border border-gold/20 rounded-3xl p-8 md:p-12 shadow-luxe">
            <ul className="list-disc pl-5 space-y-5 text-charcoal/75 text-lg leading-relaxed marker:text-gold-deep">
              {goodToKnow.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-charcoal text-cream py-24 md:py-36">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <h2 className="font-display text-4xl md:text-6xl leading-tight">From owners of nervous dogs</h2>
            <div className="gold-divider w-32 mx-auto mt-8" />
          </Reveal>
          <div className="grid lg:grid-cols-3 gap-6">
            {nervousDogReviews.map((review, i) => (
              <Reveal as="figure" key={review.name} delay={i * 0.05} className="bg-cream/[0.03] border border-gold/15 rounded-3xl p-8 shadow-luxe">
                <blockquote className="font-serif italic text-cream/90 text-lg leading-relaxed">"{review.text}"</blockquote>
                <figcaption className="mt-6">
                  <span className="block text-gold uppercase tracking-widest text-xs">— {review.name}{review.loc ? `, ${review.loc}` : ""}</span>
                  <span className="block text-gold/50 text-[10px] uppercase tracking-widest mt-1">{review.date}</span>
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal text-cream py-24 md:py-36 border-t border-gold/20">
        <Reveal className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl md:text-6xl leading-tight">Let's find the right morning for your pup.</h2>
          <div className="gold-divider w-32 mx-auto mt-8 mb-10" />
          <div className="flex justify-center"><CallAndText /></div>
          <Link to="/" hash="services" hashScrollIntoView={{ behavior: "smooth" }} className="inline-block text-gold mt-8 hover:underline underline-offset-4">See all services</Link>
        </Reveal>
      </section>
      <Footer />
      <StickyCallBar />
    </main>
  );
}