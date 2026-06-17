import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

const CostCalculator = () => {
  const { lang } = useLanguage();
  const [acres, setAcres] = useState("");
  const [harvester, setHarvester] = useState("");
  const [result, setResult] = useState<{ minTime: number; maxTime: number; minCost: number; maxCost: number } | null>(null);

  const labels = {
    en: {
      title: "Cost Calculator",
      subtitle: "Get an instant estimate before booking",
      acres: "Number of Acres",
      harvester: "Select Harvester",
      gam: "GAM Chain (₹3500/hr)",
      jd: "John Deere (₹2500/hr)",
      estimate: "Get Estimate",
      time: "Estimated Time",
      cost: "Estimated Cost",
      hours: "hours",
      note: "Final cost may vary based on field conditions",
      selectHarvester: "-- Select Harvester --",
    },
    te: {
      title: "ఖర్చు లెక్కింపు",
      subtitle: "బుకింగ్ చేయడానికి ముందు అంచనా పొందండి",
      acres: "ఎకరాల సంఖ్య",
      harvester: "హార్వెస్టర్ ఎంచుకోండి",
      gam: "GAM Chain (₹3500/గంట)",
      jd: "John Deere (₹2500/గంట)",
      estimate: "అంచనా పొందండి",
      time: "అంచనా సమయం",
      cost: "అంచనా ఖర్చు",
      hours: "గంటలు",
      note: "క్షేత్ర పరిస్థితుల ఆధారంగా తుది ఖర్చు మారవచ్చు",
      selectHarvester: "-- హార్వెస్టర్ ఎంచుకోండి --",
    },
    hi: {
      title: "लागत कैलकुलेटर",
      subtitle: "बुकिंग से पहले अनुमान प्राप्त करें",
      acres: "एकड़ की संख्या",
      harvester: "हार्वेस्टर चुनें",
      gam: "GAM Chain (₹3500/घंटा)",
      jd: "John Deere (₹2500/घंटा)",
      estimate: "अनुमान प्राप्त करें",
      time: "अनुमानित समय",
      cost: "अनुमानित लागत",
      hours: "घंटे",
      note: "अंतिम लागत क्षेत्र की स्थिति के आधार पर भिन्न हो सकती है",
      selectHarvester: "-- हार्वेस्टर चुनें --",
    },
  };

  const l = labels[lang];

  const rates: Record<string, number> = {
    gam: 3500,
    jd: 2500,
  };

  const handleCalculate = () => {
    if (!acres || !harvester) return;
    const a = parseFloat(acres);
    const rate = rates[harvester];
    const minTime = a * 1.2;
    const maxTime = a * 1.5;
    const minCost = minTime * rate;
    const maxCost = maxTime * rate;
    setResult({ minTime, maxTime, minCost, maxCost });
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="container max-w-2xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-heading font-900 text-primary">💰 {l.title}</h2>
          <p className="text-muted-foreground mt-2">{l.subtitle}</p>
        </div>

        <div className="bg-card rounded-xl border border-border p-6 shadow-sm space-y-4">
          {/* Acres Input */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1">{l.acres}</label>
            <input
              type="number"
              value={acres}
              onChange={(e) => { setAcres(e.target.value); setResult(null); }}
              placeholder="e.g. 5"
              min="0.5"
              step="0.5"
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-primary outline-none transition"
            />
          </div>

          {/* Harvester Select */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1">{l.harvester}</label>
            <select
              value={harvester}
              onChange={(e) => { setHarvester(e.target.value); setResult(null); }}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-primary outline-none transition"
            >
              <option value="">{l.selectHarvester}</option>
              <option value="gam">{l.gam}</option>
              <option value="jd">{l.jd}</option>
            </select>
          </div>

          {/* Calculate Button */}
          <button
            onClick={handleCalculate}
            disabled={!acres || !harvester}
            className="w-full gradient-gold text-secondary-foreground font-bold py-3 rounded-lg text-base hover:scale-[1.02] transition-transform shadow-md disabled:opacity-50 disabled:hover:scale-100"
          >
            💰 {l.estimate}
          </button>

          {/* Result */}
          {result && (
            <div className="mt-4 bg-primary/10 rounded-xl p-5 space-y-3 border border-primary/20">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground font-semibold">⏱️ {l.time}</div>
                  <div className="text-xl font-900 font-heading text-primary mt-1">
                    {result.minTime.toFixed(1)} - {result.maxTime.toFixed(1)}
                    <span className="text-sm font-normal ml-1">{l.hours}</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-muted-foreground font-semibold">💰 {l.cost}</div>
                  <div className="text-xl font-900 font-heading text-primary mt-1">
                    ₹{result.minCost.toLocaleString()} - ₹{result.maxCost.toLocaleString()}
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground text-center">* {l.note}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CostCalculator;