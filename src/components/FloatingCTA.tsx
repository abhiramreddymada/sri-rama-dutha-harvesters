import { Phone, MessageCircle } from "lucide-react";

const FloatingCTA = () => (
  <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3">
    <a
      href="https://wa.me/919848130980?text=Hello%2C%20I%20want%20to%20book%20a%20harvester"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center w-14 h-14 rounded-full bg-[hsl(142,70%,40%)] text-primary-foreground shadow-lg hover:scale-110 transition-transform"
      aria-label="WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
    <a
      href="tel:9848130980"
      className="flex items-center justify-center w-14 h-14 rounded-full gradient-harvest text-primary-foreground shadow-lg hover:scale-110 transition-transform"
      aria-label="Call Now"
    >
      <Phone className="h-7 w-7" />
    </a>
  </div>
);

export default FloatingCTA;
