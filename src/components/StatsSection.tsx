import { useLanguage } from "@/i18n/LanguageContext";
import { Clock, Tractor, Wheat, Users } from "lucide-react";

const StatsSection = () => {
  const { t } = useLanguage();
  const stats = [
    { icon: Clock, label: t.stats.experience, value: "10+" },
    { icon: Tractor, label: t.stats.harvesters, value: "4" },
    { icon: Wheat, label: t.stats.acres, value: "5000+" },
    { icon: Users, label: t.stats.farmers, value: "500+" },
  ];

  return (
    <section className="bg-primary py-12">
      <div className="container grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="text-center text-primary-foreground">
            <s.icon className="h-8 w-8 mx-auto mb-2 text-harvest-gold" />
            <div className="text-3xl font-heading font-900">{s.value}</div>
            <div className="text-sm opacity-90">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
