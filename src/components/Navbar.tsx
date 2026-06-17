import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { Language } from "@/i18n/translations";
import { Menu, X, Globe, Lock, ClipboardList } from "lucide-react";
import { useNavigate } from "react-router-dom";

const langLabels: Record<Language, string> = { en: "English", te: "తెలుగు", hi: "हिन्दी" };

const Navbar = () => {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const myBookingsLabel = lang === "te" ? "నా బుకింగ్‌లు" : lang === "hi" ? "मेरी बुकिंग" : "My Bookings";

  const links = [
    { id: "home", label: t.nav.home },
    { id: "about", label: t.nav.about },
    { id: "services", label: t.nav.services },
    { id: "booking", label: t.nav.booking },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm shadow-md">
      <div className="container flex items-center justify-between h-16 px-4">
        <button onClick={() => scrollTo("home")} className="font-heading font-900 text-lg text-primary">
          🌾 Sri Rama Dutha
        </button>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-3">
          {links.map((l) => (
            <button key={l.id} onClick={() => scrollTo(l.id)} className="text-sm font-semibold text-foreground hover:text-primary transition-colors">
              {l.label}
            </button>
          ))}

          {/* My Bookings Button */}
          <button
            onClick={() => navigate("/status")}
            className="flex items-center gap-1 text-xs font-semibold bg-primary text-primary-foreground px-2 py-1 rounded-lg hover:opacity-90 transition-opacity"
          >
            <ClipboardList className="h-4 w-4" /> {myBookingsLabel}
          </button>

          {/* Language Switcher */}
          <div className="flex items-center gap-1 border border-border rounded-lg px-2 py-1">
            <Globe className="h-4 w-4 text-muted-foreground" />
            {(Object.keys(langLabels) as Language[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-2 py-0.5 text-xs rounded font-semibold transition-colors ${lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {langLabels[l]}
              </button>
            ))}
          </div>

          {/* Lock Icon */}
          <button
            onClick={() => navigate("/dashboard/login")}
            className="text-muted-foreground hover:text-primary transition-colors"
            title="Owner Login"
          >
            <Lock className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-card border-t border-border pb-4">
          {links.map((l) => (
            <button key={l.id} onClick={() => scrollTo(l.id)} className="block w-full text-left px-6 py-3 text-foreground font-semibold hover:bg-muted transition-colors">
              {l.label}
            </button>
          ))}

          {/* My Bookings Mobile */}
          <button
            onClick={() => { navigate("/status"); setOpen(false); }}
            className="flex items-center gap-2 w-full text-left px-6 py-3 text-primary font-semibold hover:bg-muted transition-colors"
          >
            <ClipboardList className="h-4 w-4" /> {myBookingsLabel}
          </button>

          {/* Lock Icon Mobile */}
          <button
            onClick={() => { navigate("/dashboard/login"); setOpen(false); }}
            className="flex items-center gap-2 w-full text-left px-6 py-3 text-muted-foreground font-semibold hover:bg-muted transition-colors"
          >
            <Lock className="h-4 w-4" /> Owner Login
          </button>

          <div className="flex items-center gap-2 px-6 pt-2">
            <Globe className="h-4 w-4 text-muted-foreground" />
            {(Object.keys(langLabels) as Language[]).map((l) => (
              <button
                key={l}
                onClick={() => { setLang(l); setOpen(false); }}
                className={`px-3 py-1 text-sm rounded font-semibold transition-colors ${lang === l ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
              >
                {langLabels[l]}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;