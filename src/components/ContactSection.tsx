import { useLanguage } from "@/i18n/LanguageContext";
import { Phone, Mail, User, MessageCircle } from "lucide-react";

const ContactSection = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container max-w-3xl text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-900 text-primary mb-3">{t.contact.title}</h2>
        <p className="text-muted-foreground mb-10">{t.contact.subtitle}</p>

        <div className="bg-card rounded-xl shadow-lg p-8 border border-border space-y-6">
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="flex flex-col items-center gap-2">
              <User className="h-8 w-8 text-primary" />
              <span className="text-sm text-muted-foreground">{t.contact.owner}</span>
              <span className="font-bold text-foreground">Mada Raji Reddy</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Phone className="h-8 w-8 text-primary" />
              <span className="text-sm text-muted-foreground">{t.contact.phone}</span>
              <a href="tel:9848130980" className="font-bold text-foreground hover:text-primary transition-colors">9848130980</a>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Mail className="h-8 w-8 text-primary" />
              <span className="text-sm text-muted-foreground">{t.contact.email}</span>
              <a href="mailto:abhiramreddy5510@gmail.com" className="font-bold text-foreground hover:text-primary transition-colors text-sm">abhiramreddy5510@gmail.com</a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="https://wa.me/919848130980?text=Hello%2C%20I%20want%20to%20book%20a%20harvester"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[hsl(142,70%,40%)] text-primary-foreground font-bold px-8 py-4 rounded-lg text-lg hover:scale-105 transition-transform shadow-md"
            >
              <MessageCircle className="h-5 w-5" />
              {t.contact.whatsapp}
            </a>
            <a
              href="tel:9848130980"
              className="flex items-center gap-2 gradient-harvest text-primary-foreground font-bold px-8 py-4 rounded-lg text-lg hover:scale-105 transition-transform shadow-md"
            >
              <Phone className="h-5 w-5" />
              {t.contact.callUs}
            </a>
          </div>

          {/* Google Maps */}
          <div className="pt-6">
            <iframe
              title="Sri Rama Duthan Harvesters Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15200!2d79.1236!3d18.5894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bccd9a0a0a0a0a1%3A0x1234567890abcdef!2sKondapalkala%2C%20Manakondur%2C%20Karimnagar%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="300"
              style={{ border: 0, borderRadius: "0.75rem" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
