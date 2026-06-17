import { useLanguage } from "@/i18n/LanguageContext";
import { Target } from "lucide-react";

const AboutSection = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 bg-harvest-green-light">
      <div className="container max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-heading font-900 text-primary text-center mb-10">{t.about.title}</h2>
        <div className="space-y-4 text-foreground text-lg leading-relaxed">
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <p>{t.about.p3}</p>
        </div>
        <p className="mt-6 font-bold text-primary text-xl">{t.about.owner}</p>

        <div className="mt-10 bg-card rounded-xl p-6 shadow-md border border-border">
          <div className="flex items-center gap-3 mb-3">
            <Target className="h-6 w-6 text-accent" />
            <h3 className="text-xl font-heading font-bold text-primary">{t.about.mission}</h3>
          </div>
          <p className="text-muted-foreground text-lg">{t.about.missionText}</p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
