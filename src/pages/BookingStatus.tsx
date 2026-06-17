import React, { useState } from "react";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useLanguage } from "@/i18n/LanguageContext";
import { useNavigate } from "react-router-dom";
import { Phone, MapPin, Tractor, Calendar, CheckCircle, XCircle, Clock, Search, ArrowLeft } from "lucide-react";

interface Booking {
  id: string;
  name: string;
  phone: string;
  village: string;
  cropType: string;
  paddyVariety: string;
  acres: string;
  date: string;
  harvesterType: string;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: any;
}

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
  confirmed: "bg-green-100 text-green-800 border-green-300",
  cancelled: "bg-red-100 text-red-800 border-red-300",
};

const statusIcons: Record<string, React.ReactNode> = {
  pending: <Clock className="h-4 w-4" />,
  confirmed: <CheckCircle className="h-4 w-4" />,
  cancelled: <XCircle className="h-4 w-4" />,
};

const BookingStatus = () => {
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const labels = {
    en: {
      title: "Check Booking Status",
      subtitle: "Enter your phone number to see your bookings",
      phonePlaceholder: "Enter your 10-digit phone number",
      search: "Check Status",
      noBookings: "No bookings found for this number",
      call: "Call us to book",
      acres: "acres",
      notSet: "Date not set",
      booked: "Booked on",
      back: "Back to Home",
    },
    te: {
      title: "బుకింగ్ స్థితి తనిఖీ చేయండి",
      subtitle: "మీ బుకింగ్‌లు చూడటానికి మీ ఫోన్ నంబర్ నమోదు చేయండి",
      phonePlaceholder: "మీ 10 అంకెల ఫోన్ నంబర్ నమోదు చేయండి",
      search: "స్థితి తనిఖీ చేయండి",
      noBookings: "ఈ నంబర్‌కు బుకింగ్‌లు కనుగొనబడలేదు",
      call: "బుక్ చేయడానికి మాకు కాల్ చేయండి",
      acres: "ఎకరాలు",
      notSet: "తేదీ నిర్ణయించబడలేదు",
      booked: "బుక్ చేసిన తేదీ",
      back: "హోమ్‌కు తిరిగి వెళ్ళండి",
    },
    hi: {
      title: "बुकिंग स्थिति जांचें",
      subtitle: "अपनी बुकिंग देखने के लिए अपना फोन नंबर दर्ज करें",
      phonePlaceholder: "अपना 10 अंकों का फोन नंबर दर्ज करें",
      search: "स्थिति जांचें",
      noBookings: "इस नंबर के लिए कोई बुकिंग नहीं मिली",
      call: "बुक करने के लिए हमें कॉल करें",
      acres: "एकड़",
      notSet: "तारीख तय नहीं",
      booked: "बुकिंग तारीख",
      back: "होम पर वापस जाएं",
    },
  };

  const l = labels[lang];

  const handleSearch = async () => {
    if (!phone || phone.length < 10) return;
    setLoading(true);
    setSearched(false);
    try {
      const q = query(
        collection(db, "bookings"),
        where("phone", "==", phone),
        orderBy("createdAt", "desc")
      );
      const snap = await getDocs(q);
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Booking));
      setBookings(data);
      setSearched(true);
    } catch (error) {
      console.error("Search error:", error);
      setSearched(true);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card shadow-md border-b border-border sticky top-0 z-50">
        <div className="container flex items-center justify-between h-16">
          <h1 className="font-heading font-900 text-lg text-primary">🌾 Sri Rama Dutha Harvesters</h1>
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> {l.back}
          </button>
        </div>
      </header>

      <div className="container max-w-xl py-10 space-y-6">
        {/* Title */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-heading font-900 text-primary">{l.title}</h2>
          <p className="text-muted-foreground">{l.subtitle}</p>
        </div>

        {/* Search Box */}
        <div className="bg-card rounded-xl border border-border p-6 shadow-sm space-y-4">
          <input
            type="tel"
            value={phone}
            onChange={(e) => {
              const val = e.target.value.replace(/\D/g, "").slice(0, 10);
              setPhone(val);
            }}
            placeholder={l.phonePlaceholder}
            maxLength={10}
            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-primary outline-none transition text-base"
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button
            onClick={handleSearch}
            disabled={loading || phone.length < 10}
            className="w-full gradient-gold text-secondary-foreground font-bold py-3 rounded-lg text-base hover:scale-[1.02] transition-transform shadow-md disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2"
          >
            <Search className="h-4 w-4" />
            {loading ? "..." : l.search}
          </button>
        </div>

        {/* No Results */}
        {searched && bookings.length === 0 && (
          <div className="text-center py-10 space-y-3">
            <div className="text-5xl">🌾</div>
            <p className="text-muted-foreground font-semibold">{l.noBookings}</p>
            
             <a href="tel:6303739101"
              className="inline-flex items-center gap-2 text-primary font-bold hover:underline"
            >
              <Phone className="h-4 w-4" /> {l.call}: 6303739101
            </a>
          </div>
        )}

        {/* Results */}
        {bookings.length > 0 && (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b.id} className="bg-card rounded-xl border border-border p-5 shadow-sm space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading font-bold text-lg text-foreground">{b.name}</h3>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-1">
                      <Phone className="h-3.5 w-3.5" /> {b.phone}
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${statusColors[b.status]}`}>
                    {statusIcons[b.status]} {b.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" /> {b.village}
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Tractor className="h-3.5 w-3.5" /> {b.harvesterType}
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" /> {b.date || l.notSet}
                  </div>
                  <div className="text-muted-foreground">
                    🌾 {b.acres} {l.acres}
                    {b.paddyVariety && ` · ${b.paddyVariety}`}
                  </div>
                </div>

                {b.createdAt && (
                  <div className="text-xs text-muted-foreground border-t border-border pt-2">
                    {l.booked}: {b.createdAt.toDate?.()?.toLocaleDateString("en-IN", {
                      day: "numeric", month: "short", year: "numeric",
                      hour: "2-digit", minute: "2-digit"
                    }) || "—"}
                  </div>
                )}

                <div className={`rounded-lg px-4 py-2.5 text-sm font-semibold text-center ${statusColors[b.status]}`}>
                  {b.status === "confirmed" && (
                    lang === "te" ? "✅ మీ బుకింగ్ నిర్ధారించబడింది! హార్వెస్టర్ సమయానికి వస్తుంది 🙏"
                    : lang === "hi" ? "✅ आपकी बुकिंग कन्फर्म हो गई! हार्वेस्टर समय पर आएगा 🙏"
                    : "✅ Your booking is confirmed! Harvester will arrive on time 🙏"
                  )}
                  {b.status === "pending" && (
                    lang === "te" ? "⏳ మీ బుకింగ్ సమీక్షలో ఉంది. మేము త్వరలో సంప్రదిస్తాము."
                    : lang === "hi" ? "⏳ आपकी बुकिंग समीक्षाधीन है। हम जल्द संपर्क करेंगे।"
                    : "⏳ Your booking is under review. We will contact you soon."
                  )}
                  {b.status === "cancelled" && (
                    lang === "te" ? "❌ మీ బుకింగ్ రద్దు చేయబడింది. మళ్ళీ బుక్ చేయడానికి కాల్ చేయండి."
                    : lang === "hi" ? "❌ आपकी बुकिंग रद्द कर दी गई। दोबारा बुक करने के लिए कॉल करें।"
                    : "❌ Your booking was cancelled. Please call us to rebook."
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingStatus;