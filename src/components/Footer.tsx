import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { Phone, MapPin, Facebook } from "lucide-react";
import celticRiverCrest from "@/assets/celtic-river-crest.png.asset.json";

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream pt-16 pb-[calc(7rem+env(safe-area-inset-bottom))] lg:pb-8 border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <Logo className="text-5xl" />
            <p className="mt-4 text-cream/60 text-sm leading-relaxed font-serif italic max-w-xs">
              A boutique grooming experience for the dogs of Pearl River and beyond.
            </p>
            <div className="flex gap-4 mt-4">
              <a
                href="https://www.facebook.com/ketsiesdoggrooming"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-cream/50 hover:text-gold transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <p className="text-gold uppercase tracking-widest text-xs mb-4">Visit</p>
            <p className="flex items-start gap-2 text-cream/80 text-sm">
              <MapPin className="w-4 h-4 mt-1 text-gold shrink-0" />
              <span>
                110 Mountain View Ave<br />Pearl River, NY 10965
                <br /><span className="text-cream/60">Mon–Sat 7–4 · Closed Sundays</span>
              </span>
            </p>
          </div>
          <div>
            <p className="text-gold uppercase tracking-widest text-xs mb-4">Contact</p>
            <a href="tel:8455586870" className="flex items-center gap-2 text-cream/80 text-sm hover:text-gold transition-colors">
              <Phone className="w-4 h-4 text-gold" /> 845-558-6870
            </a>
            <p className="text-cream/60 text-xs mt-2">Closed Sundays</p>
          </div>
          <div>
            <p className="text-gold uppercase tracking-widest text-xs mb-4">Quick Links</p>
            <nav className="flex flex-col gap-2">
              {["#about", "#services", "#gallery", "#reviews", "#faq", "#contact"].map((href) => (
                <Link
                  key={href}
                  to="/"
                  hash={href.slice(1)}
                  hashScrollIntoView={{ behavior: "smooth" }}
                  className="text-cream/60 text-sm hover:text-gold transition-colors capitalize"
                >
                  {href.replace("#", "")}
                </Link>
              ))}
              <Link
                to="/one-on-one-dog-grooming"
                className="text-cream/60 text-sm hover:text-gold transition-colors"
              >
                One-on-One Grooming
              </Link>
            </nav>
          </div>
        </div>
        <div className="gold-divider mb-6" />
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-cream/50 gap-2">
          <p>© {new Date().getFullYear()} Ketsie's Dog Grooming. All rights reserved.</p>
          <p className="font-serif italic">Made with love for every pup.</p>
        </div>
        <div className="flex justify-center mt-6">
          <a
            href="https://celticrivermarketing.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3"
          >
            <img src={celticRiverCrest.url} alt="" width={132} height={135} loading="lazy" className="h-11 w-auto shrink-0 group-hover:scale-105 transition-transform" />
            <span className="text-left">
              <span className="block text-[11px] text-cream/60">Website designed by</span>
              <span className="block text-gold font-display text-lg group-hover:text-gold-light transition-colors">Celtic River Marketing</span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
