import { useLanguage } from "@/i18n/LanguageContext";
import gamImg from "@/assets/harvester-gam.png";
import deereImg from "@/assets/harvester-deere.png";

const ServicesSection = () => {
  const { t } = useLanguage();

  const harvesters = [
    { img: gamImg, title: t.services.gamTitle, desc: t.services.gamDesc, price: t.services.gamPrice },
    { img: deereImg, title: t.services.deereTitle, desc: t.services.deereDesc, price: t.services.deerePrice },
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-heading font-900 text-primary text-center mb-12">{t.services.title}</h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-10">
          {harvesters.map((h, i) => (
            <div key={i} className="bg-card rounded-xl overflow-hidden shadow-lg border border-border hover:shadow-xl transition-shadow">
              <div className="bg-harvest-green-light p-6 flex items-center justify-center h-56">
                <img src={h.img} alt={h.title} className="max-h-full object-contain" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">{h.title}</h3>
                <p className="text-muted-foreground mb-4">{h.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-900 text-primary">{h.price}</span>
                  <span className="text-sm bg-accent/20 text-accent px-3 py-1 rounded-full font-semibold">{t.services.qty}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto space-y-3 text-center">
          <p className="text-lg font-semibold text-secondary-foreground bg-secondary/30 rounded-lg py-3 px-4">{t.services.timeNote}</p>
          <p className="text-lg font-semibold text-primary">{t.services.cropType}</p>
          <p className="text-lg text-muted-foreground">{t.services.drivers}</p>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
