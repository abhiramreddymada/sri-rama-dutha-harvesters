import { useState, useEffect } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { toast } from "sonner";
import { collection, addDoc, serverTimestamp, doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

const BookingSection = () => {
  const { t, lang } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [blockedDates, setBlockedDates] = useState<string[]>([]);
  const [form, setForm] = useState({
    name: "", phone: "", village: "", cropType: t.booking.paddy,
    paddyVariety: "", acres: "", date: "", harvesterType: "",
  });

  const varieties = Object.values(t.paddyVarieties);
  const harvesterOptions = [
    { value: "GAM Chain Harvester", label: lang === "te" ? "GAM Chain హార్వెస్టర్ (₹3500/గంట)" : lang === "hi" ? "GAM Chain हार्वेस्टर (₹3500/घंटा)" : "GAM Chain Harvester (₹3500/hr)" },
    { value: "John Deere Harvester", label: lang === "te" ? "John Deere హార్వెస్టర్ (₹2500/గంట)" : lang === "hi" ? "John Deere हार्वेस्टर (₹2500/घंटा)" : "John Deere Harvester (₹2500/hr)" },
  ];

  // Fetch blocked dates
  useEffect(() => {
    const fetchBlocked = async () => {
      try {
        const snap = await getDoc(doc(db, "availability", "blocked"));
        if (snap.exists()) {
          setBlockedDates(snap.data().dates || []);
        }
      } catch (e) {
        console.error(e);
      }
    };
    fetchBlocked();
  }, []);

  // Inline cost estimate
  const getEstimate = () => {
    if (!form.acres || !form.harvesterType) return null;
    const rate = form.harvesterType.includes("GAM") ? 3500 : 2500;
    const a = parseFloat(form.acres);
    const minCost = a * 1.2 * rate;
    const maxCost = a * 1.5 * rate;
    return { minCost, maxCost };
  };

  const estimate = getEstimate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.village || !form.acres || !form.harvesterType) return;

    if (form.phone.length !== 10) {
      toast.error(
        lang === "te" ? "10 అంకెల ఫోన్ నంబర్ నమోదు చేయండి"
        : lang === "hi" ? "10 अंकों का फोन नंबर दर्ज करें"
        : "Please enter a valid 10-digit phone number"
      );
      return;
    }

    if (form.date && blockedDates.includes(form.date)) {
      toast.error(
        lang === "te" ? "ఈ తేదీ అందుబాటులో లేదు. వేరే తేదీ ఎంచుకోండి."
        : lang === "hi" ? "यह तारीख उपलब्ध नहीं है। कोई और तारीख चुनें।"
        : "This date is not available. Please choose another date."
      );
      return;
    }

    setLoading(true);

    try {
      await addDoc(collection(db, "bookings"), {
        ...form,
        language: lang,
        status: "pending",
        createdAt: serverTimestamp(),
      });

      const message = `🌾 New Booking Request:\n\n👤 Name: ${form.name}\n📞 Phone: ${form.phone}\n📍 Village: ${form.village}\n🌿 Crop: ${form.cropType}\n🌾 Variety: ${form.paddyVariety}\n📐 Acres: ${form.acres}\n📅 Date: ${form.date}\n🚜 Harvester: ${form.harvesterType}`;
      const waUrl = `https://wa.me/916303739101?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank");

      toast.success(t.booking.success);
      setForm({ name: "", phone: "", village: "", cropType: t.booking.paddy, paddyVariety: "", acres: "", date: "", harvesterType: "" });
    } catch (error) {
      console.error("Booking error:", error);
      toast.error("Failed to submit booking. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-primary outline-none transition text-base";
  const labelClass = "block text-sm font-semibold text-foreground mb-1";

  const today = new Date().toISOString().split("T")[0];

  return (
    <section id="booking" className="py-20 bg-harvest-green-light">
      <div className="container max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-heading font-900 text-primary text-center mb-3">{t.booking.title}</h2>
        <p className="text-center text-muted-foreground mb-10">{t.booking.subtitle}</p>

        <form onSubmit={handleSubmit} className="bg-card rounded-xl shadow-lg p-6 md:p-8 space-y-5 border border-border">
          {/* Name */}
          <div>
            <label className={labelClass}>{t.booking.name} *</label>
            <input name="name" value={form.name} onChange={handleChange} className={inputClass} required />
          </div>

          {/* Phone with validation */}
          <div>
            <label className={labelClass}>{t.booking.phone} *</label>
            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                setForm({ ...form, phone: val });
              }}
              className={`${inputClass} ${form.phone && form.phone.length < 10 ? "border-red-500" : ""}`}
              maxLength={10}
              required
            />
            {form.phone && form.phone.length < 10 && (
              <p className="text-red-500 text-xs mt-1">
                {lang === "te" ? "⚠️ 10 అంకెల ఫోన్ నంబర్ నమోదు చేయండి"
                : lang === "hi" ? "⚠️ 10 अंकों का फोन नंबर दर्ज करें"
                : "⚠️ Please enter a 10-digit phone number"}
              </p>
            )}
          </div>

          {/* Village */}
          <div>
            <label className={labelClass}>{t.booking.village} *</label>
            <input name="village" value={form.village} onChange={handleChange} className={inputClass} required />
          </div>

          {/* Crop + Variety */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>{t.booking.cropType}</label>
              <input name="cropType" value={form.cropType} onChange={handleChange} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>{t.booking.paddyVariety}</label>
              <select name="paddyVariety" value={form.paddyVariety} onChange={handleChange} className={inputClass}>
                <option value=""disabled>{t.booking.selectVariety}</option>
                {varieties.map((v) => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
          </div>

          {/* Acres + Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>{t.booking.acres} *</label>
              <input name="acres" type="number" min="0.5" step="0.5" value={form.acres} onChange={handleChange} className={inputClass} required />
            </div>
            <div>
              <label className={labelClass}>{t.booking.date}</label>
              <input
                name="date"
                type="date"
                value={form.date}
                min={today}
                onChange={handleChange}
                className={`${inputClass} ${form.date && blockedDates.includes(form.date) ? "border-red-500" : ""}`}
              />
              {form.date && blockedDates.includes(form.date) && (
                <p className="text-red-500 text-xs mt-1">
                  {lang === "te" ? "⚠️ ఈ తేదీ అందుబాటులో లేదు"
                  : lang === "hi" ? "⚠️ यह तारीख उपलब्ध नहीं है"
                  : "⚠️ This date is not available"}
                </p>
              )}
            </div>
          </div>

          {/* Harvester */}
          <div>
            <label className={labelClass}>{t.booking.harvesterType} *</label>
            <select name="harvesterType" value={form.harvesterType} onChange={handleChange} className={inputClass} required>
              <option value=""disabled>{t.booking.selectHarvester}</option>
              {harvesterOptions.map((h) => <option key={h.value} value={h.value}>{h.label}</option>)}
            </select>
          </div>

          {/* Inline Cost Estimate */}
          {estimate && (
            <div className="bg-primary/10 rounded-lg px-4 py-3 border border-primary/20 text-sm text-center">
              <span className="font-semibold text-primary">
                💰 {lang === "te" ? "అంచనా ఖర్చు" : lang === "hi" ? "अनुमानित लागत" : "Estimated Cost"}:
              </span>{" "}
              <span className="font-bold text-foreground">
                ₹{estimate.minCost.toLocaleString()} - ₹{estimate.maxCost.toLocaleString()}
              </span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full gradient-gold text-secondary-foreground font-bold py-4 rounded-lg text-lg hover:scale-[1.02] transition-transform shadow-md disabled:opacity-50 disabled:hover:scale-100"
          >
            {loading ? "Submitting..." : t.booking.submit}
          </button>
        </form>
      </div>
    </section>
  );
};

export default BookingSection;