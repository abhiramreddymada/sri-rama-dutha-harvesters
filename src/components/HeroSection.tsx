import { useLanguage } from "@/i18n/LanguageContext";
import { Phone } from "lucide-react";
import heroImg from "@/assets/hero-harvest.jpg";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <img src={heroImg} alt="Harvester in paddy field" className="absolute inset-0 w-full h-full object-cover" loading="eager" />
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
      <div className="relative z-10 container text-center px-4 py-20">
        <h1 className="text-4xl md:text-6xl font-heading font-900 text-primary-foreground text-shadow-hero mb-4 animate-fade-in-up">
          {t.hero.title}
        </h1>
        <p className="text-lg md:text-2xl text-primary-foreground/90 max-w-2xl mx-auto mb-8 text-shadow-hero" style={{ animationDelay: "0.2s" }}>
          {t.hero.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4" style={{ animationDelay: "0.4s" }}>
          <a
            href="#booking"
            className="gradient-gold text-secondary-foreground font-bold px-8 py-4 rounded-lg text-lg shadow-lg hover:scale-105 transition-transform"
          >
            {t.hero.cta}
          </a>
          <a
            href="tel:9848130980"
            className="flex items-center gap-2 gradient-harvest text-primary-foreground font-bold px-8 py-4 rounded-lg text-lg shadow-lg hover:scale-105 transition-transform"
          >
            <Phone className="h-5 w-5" />
            {t.hero.callNow}
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
