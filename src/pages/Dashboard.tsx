import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, onSnapshot, doc, updateDoc, deleteDoc, query, orderBy, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { LogOut, Phone, MapPin, Tractor, Calendar, Filter, CheckCircle, XCircle, Clock, Trash2, ChevronLeft, ChevronRight } from "lucide-react";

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
  language?: string;
  createdAt: any;
}

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
  confirmed: "bg-green-100 text-green-800 border-green-300",
  cancelled: "bg-red-100 text-red-800 border-red-300",
};

const statusIcons = {
  pending: <Clock className="h-4 w-4" />,
  confirmed: <CheckCircle className="h-4 w-4" />,
  cancelled: <XCircle className="h-4 w-4" />,
};

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

const Dashboard = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<"all" | "pending" | "confirmed" | "cancelled">("all");
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"bookings" | "calendar">("bookings");
  const [blockedDates, setBlockedDates] = useState<string[]>([]);
  const [calMonth, setCalMonth] = useState(new Date().getMonth());
  const [calYear, setCalYear] = useState(new Date().getFullYear());
  const navigate = useNavigate();

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      if (!user) navigate("/dashboard/login");
      else setAuthenticated(true);
    });
    return () => unsubAuth();
  }, [navigate]);

  useEffect(() => {
    if (!authenticated) return;
    const q = query(collection(db, "bookings"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Booking));
      setBookings(data);
      setLoading(false);
    });
    return () => unsub();
  }, [authenticated]);

  useEffect(() => {
    if (!authenticated) return;
    const fetchBlocked = async () => {
      try {
        const snap = await getDoc(doc(db, "availability", "blocked"));
        if (snap.exists()) setBlockedDates(snap.data().dates || []);
      } catch (e) { console.error(e); }
    };
    fetchBlocked();
  }, [authenticated]);

  const toggleDate = async (dateStr: string) => {
    const today = new Date();
    today.setHours(0,0,0,0);
    if (new Date(dateStr) < today) return;

    const newBlocked = blockedDates.includes(dateStr)
      ? blockedDates.filter((d) => d !== dateStr)
      : [...blockedDates, dateStr];

    setBlockedDates(newBlocked);
    try {
      await setDoc(doc(db, "availability", "blocked"), { dates: newBlocked });
      toast.success(blockedDates.includes(dateStr) ? "Date unblocked!" : "Date blocked!");
    } catch {
      toast.error("Failed to update availability");
    }
  };

  const getWhatsAppMessage = (booking: Booking, newStatus: "confirmed" | "cancelled") => {
    const lang = booking.language || "en";
    if (newStatus === "confirmed") {
      if (lang === "te") return `✅ మీ హార్వెస్టర్ బుకింగ్ నిర్ధారించబడింది!\n\n🚜 హార్వెస్టర్: ${booking.harvesterType}\n📅 తేదీ: ${booking.date || "నిర్ణయించబడుతుంది"}\n📐 ఎకరాలు: ${booking.acres}\n\nమేము మీ స్థానానికి వస్తాము. ధన్యవాదాలు!\n- శ్రీ రామ దూత హార్వెస్టర్స్`;
      if (lang === "hi") return `✅ आपकी हार्वेस्टर बुकिंग कन्फर्म हो गई!\n\n🚜 हार्वेस्टर: ${booking.harvesterType}\n📅 तारीख: ${booking.date || "तय की जाएगी"}\n📐 एकड़: ${booking.acres}\n\nहम आपके स्थान पर आएंगे। धन्यवाद!\n- श्री राम दूत हार्वेस्टर्स`;
      return `✅ Your harvesting booking has been CONFIRMED!\n\n🚜 Harvester: ${booking.harvesterType}\n📅 Date: ${booking.date || "To be decided"}\n📐 Acres: ${booking.acres}\n\nWe will arrive at your location. Thank you!\n- Sri Rama Dutha Harvesters`;
    } else {
      if (lang === "te") return `❌ మీ హార్వెస్టర్ బుకింగ్ రద్దు చేయబడింది.\n\nఅసౌకర్యానికి క్షమించండి. మళ్ళీ బుక్ చేయడానికి సంప్రదించండి.\n📞 6303739101\n- శ్రీ రామ దూత హార్వెస్టర్స్`;
      if (lang === "hi") return `❌ आपकी हार्वेस्टर बुकिंग रद्द कर दी गई।\n\nअसुविधा के लिए खेद है। दोबारा बुक करने के लिए संपर्क करें।\n📞 6303739101\n- श्री राम दूत हार्वेस्टर्स`;
      return `❌ Your harvesting booking has been CANCELLED.\n\nWe apologize for the inconvenience. Please contact us for rebooking.\n📞 6303739101\n- Sri Rama Dutha Harvesters`;
    }
  };

  const updateStatus = async (booking: Booking, newStatus: "confirmed" | "cancelled") => {
    try {
      await updateDoc(doc(db, "bookings", booking.id), { status: newStatus });
      const message = getWhatsAppMessage(booking, newStatus);
      const waUrl = `https://wa.me/91${booking.phone}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank");
      toast.success(`Booking ${newStatus}!`);
    } catch {
      toast.error("Failed to update booking");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, "bookings", id));
      toast.success("Booking deleted!");
      setDeleteConfirm(null);
    } catch {
      toast.error("Failed to delete booking");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/dashboard/login");
  };

  // Calendar helpers
  const getDaysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDay = (month: number, year: number) => new Date(year, month, 1).getDay();

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(calMonth, calYear);
    const firstDay = getFirstDay(calMonth, calYear);
    const today = new Date();
    today.setHours(0,0,0,0);
    const confirmedDates = bookings.filter((b) => b.status === "confirmed").map((b) => b.date);
    const cells = [];

    for (let i = 0; i < firstDay; i++) cells.push(<div key={`e${i}`} />);

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const isPast = new Date(dateStr) < today;
      const isBlocked = blockedDates.includes(dateStr);
      const hasBooking = confirmedDates.includes(dateStr);
      const isToday = dateStr === today.toISOString().split("T")[0];

      let cellClass = "rounded-lg p-2 text-center text-sm font-semibold cursor-pointer transition-colors ";
      if (isPast) cellClass += "bg-muted text-muted-foreground cursor-not-allowed";
      else if (hasBooking) cellClass += "bg-yellow-200 text-yellow-800 border border-yellow-400";
      else if (isBlocked) cellClass += "bg-red-200 text-red-800 border border-red-400 hover:bg-red-300";
      else cellClass += "bg-green-100 text-green-800 border border-green-300 hover:bg-green-200";

      if (isToday) cellClass += " ring-2 ring-primary";

      cells.push(
        <div key={d} className={cellClass} onClick={() => !isPast && toggleDate(dateStr)}>
          {d}
        </div>
      );
    }
    return cells;
  };

  const filtered = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);
  const counts = {
    total: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
  };

  if (!authenticated || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-primary font-heading text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card shadow-md border-b border-border sticky top-0 z-50">
        <div className="container flex items-center justify-between h-16">
          <h1 className="font-heading font-900 text-lg text-primary">🌾 Owner Dashboard</h1>
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-destructive transition-colors">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </header>

      <div className="container py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total", value: counts.total, color: "bg-primary/10 text-primary" },
            { label: "Pending", value: counts.pending, color: "bg-yellow-50 text-yellow-700" },
            { label: "Confirmed", value: counts.confirmed, color: "bg-green-50 text-green-700" },
            { label: "Cancelled", value: counts.cancelled, color: "bg-red-50 text-red-700" },
          ].map((s) => (
            <div key={s.label} className={`rounded-xl p-4 text-center border border-border ${s.color}`}>
              <div className="text-3xl font-900 font-heading">{s.value}</div>
              <div className="text-sm font-semibold mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-border">
          <button
            onClick={() => setActiveTab("bookings")}
            className={`px-4 py-2 font-semibold text-sm border-b-2 transition-colors ${activeTab === "bookings" ? "border-primary text-primary" : "border-transparent text-muted-foreground"}`}
          >
            📋 Bookings
          </button>
          <button
            onClick={() => setActiveTab("calendar")}
            className={`px-4 py-2 font-semibold text-sm border-b-2 transition-colors ${activeTab === "calendar" ? "border-primary text-primary" : "border-transparent text-muted-foreground"}`}
          >
            📅 Availability Calendar
          </button>
        </div>

        {/* Bookings Tab */}
        {activeTab === "bookings" && (
          <>
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="h-4 w-4 text-muted-foreground" />
              {(["all", "pending", "confirmed", "cancelled"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
                    filter === f ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary"
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">No bookings found</div>
            ) : (
              <div className="grid gap-4">
                {filtered.map((b) => (
                  <div key={b.id} className="bg-card rounded-xl border border-border p-5 shadow-sm space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-heading font-bold text-lg text-foreground">{b.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <Phone className="h-3.5 w-3.5" />
                          <a href={`tel:${b.phone}`} className="hover:text-primary">{b.phone}</a>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${statusColors[b.status]}`}>
                          {statusIcons[b.status]} {b.status}
                        </span>
                        {deleteConfirm === b.id ? (
                          <div className="flex gap-1">
                            <button onClick={() => handleDelete(b.id)} className="px-2 py-1 bg-red-600 text-white text-xs rounded-lg font-bold">Yes</button>
                            <button onClick={() => setDeleteConfirm(null)} className="px-2 py-1 bg-muted text-xs rounded-lg font-bold">No</button>
                          </div>
                        ) : (
                          <button onClick={() => setDeleteConfirm(b.id)} className="text-muted-foreground hover:text-red-600 transition-colors">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
                      <div className="flex items-center gap-1.5 text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> {b.village}</div>
                      <div className="flex items-center gap-1.5 text-muted-foreground"><Tractor className="h-3.5 w-3.5" /> {b.harvesterType}</div>
                      <div className="flex items-center gap-1.5 text-muted-foreground"><Calendar className="h-3.5 w-3.5" /> {b.date || "Not set"}</div>
                    </div>

                    <div className="text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">{b.acres} acres</span>
                      {b.paddyVariety && <> · {b.paddyVariety}</>}
                      {b.cropType && <> · {b.cropType}</>}
                    </div>

                    {b.createdAt && (
                      <div className="text-xs text-muted-foreground">
                        Booked: {b.createdAt.toDate?.()?.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) || "—"}
                      </div>
                    )}

                    {b.status === "pending" && (
                      <div className="flex gap-3 pt-2">
                        <button onClick={() => updateStatus(b, "confirmed")} className="flex-1 bg-green-600 text-white font-bold py-2.5 rounded-lg text-sm hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                          <CheckCircle className="h-4 w-4" /> Confirm
                        </button>
                        <button onClick={() => updateStatus(b, "cancelled")} className="flex-1 bg-red-600 text-white font-bold py-2.5 rounded-lg text-sm hover:bg-red-700 transition-colors flex items-center justify-center gap-2">
                          <XCircle className="h-4 w-4" /> Cancel
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Calendar Tab */}
        {activeTab === "calendar" && (
          <div className="bg-card rounded-xl border border-border p-6 shadow-sm space-y-4">
            {/* Month Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => {
                  if (calMonth === 0) { setCalMonth(11); setCalYear(calYear - 1); }
                  else setCalMonth(calMonth - 1);
                }}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <h3 className="font-heading font-bold text-lg text-primary">
                {MONTHS[calMonth]} {calYear}
              </h3>
              <button
                onClick={() => {
                  if (calMonth === 11) { setCalMonth(0); setCalYear(calYear + 1); }
                  else setCalMonth(calMonth + 1);
                }}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Day Labels */}
            <div className="grid grid-cols-7 gap-1">
              {DAYS.map((d) => (
                <div key={d} className="text-center text-xs font-bold text-muted-foreground py-1">{d}</div>
              ))}
              {renderCalendar()}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-3 pt-2 text-xs font-semibold">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-green-200 border border-green-400 inline-block" /> Available</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-red-200 border border-red-400 inline-block" /> Blocked</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-yellow-200 border border-yellow-400 inline-block" /> Has Booking</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-muted inline-block" /> Past</span>
            </div>

            <p className="text-xs text-muted-foreground text-center">Tap a date to block or unblock it</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;