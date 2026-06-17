import { useLanguage } from "@/i18n/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary py-8">
      <div className="container text-center text-primary-foreground">
        <p className="font-heading font-bold text-lg mb-1">🌾 Sri Rama Dutha Harvesters</p>
        <p className="text-sm opacity-80 mb-3">{t.footer.tagline}</p>
        <p className="text-xs opacity-60">{t.footer.rights}</p>
      </div>
    </footer>
  );
};

export default Footer;
