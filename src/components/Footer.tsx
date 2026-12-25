import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { Phone, MapPin, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream pt-16 pb-8 border-t border-gold/20">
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
        <p className="text-center text-[11px] text-cream/50 mt-6 font-serif italic tracking-wide">
          Website designed by{" "}
          <a
            href="https://celticrivermarketing.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:text-gold-light transition-colors underline-offset-4 hover:underline"
          >
            Celtic River Marketing
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
