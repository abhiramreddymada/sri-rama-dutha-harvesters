# 🌾 Sri Rama Dutha Harvesters

A full stack Progressive Web App (PWA) built for a real paddy harvesting business serving farmers across Telangana, India.

---

## 💡 About the Project

Farmers in rural Telangana had no digital way to book harvesters, check availability, or track their booking status — everything depended on phone calls. This app solves that by bringing the entire booking process online in 3 languages!

**Business:** Sri Rama Dutha Harvesters
**Owner:** Mada Raji Reddy
**Contact:** 6303739101

---

## 🌐 Live Demo

👉 [sri-rama-dutha-harvesters1.netlify.app](https://sri-rama-dutha-harvesters1.netlify.app)

📋 Booking Status: [sri-rama-dutha-harvesters1.netlify.app/status](https://sri-rama-dutha-harvesters1.netlify.app/status)

---

## ⚙️ Tech Stack

| Technology | Usage |
|-----------|-------|
| React + TypeScript | Frontend framework |
| Tailwind CSS | Styling |
| Firebase Firestore | Database |
| Firebase Auth | Owner authentication |
| Vite | Build tool |
| Netlify | Hosting |
| PWA | Mobile installable |

---

## ✨ Features

### For Farmers 🧑‍🌾
- 🌐 **Multilingual** — English, Telugu & Hindi support
- 📅 **Availability Calendar** — Check available dates before booking
- 💰 **Cost Calculator** — Get instant estimate before booking
- 📋 **Online Booking Form** — Book harvester in minutes
- 📱 **Booking Status Page** — Track booking via phone number
- 📲 **PWA** — Install as mobile app without Play Store

### For Owner 👨‍💼
- 🔒 **Secure Dashboard** — Firebase Auth protected login
- 📊 **Real-time Bookings** — View all bookings instantly
- ✅ **Confirm/Cancel** — Auto WhatsApp notification in farmer's language
- 📅 **Availability Management** — Block/unblock dates on calendar
- 🗑️ **Delete Bookings** — With confirmation popup
- 👁️ **Password Toggle** — Show/hide password on login

---

## 🚜 Harvester Details

| Harvester | Rate |
|-----------|------|
| GAM Chain Harvester | ₹3500/hour |
| John Deere Harvester | ₹2500/hour |

> 1 acre = 1.2 to 1.5 hours

---

## 🚀 How to Run Locally

```bash
# Clone the repository
git clone https://github.com/abhiramreddymada/sri-rama-dutha-harvesters.git

# Navigate to project folder
cd sri-rama-dutha-harvesters

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser ✅

---

## 📦 Build & Deploy

```bash
# Build for production
npm run build

# Deploy dist/ folder to Netlify
```

---

## 📱 Install as Mobile App

1. Open Chrome on Android
2. Visit the live link
3. Tap **"Add to Home Screen"**
4. App icon appears on your phone ✅

---

## 🔥 Firebase Setup

This project uses Firebase Firestore as the backend:

- **Database:** Cloud Firestore (asia-south1)
- **Auth:** Firebase Email/Password
- **Security Rules:** Configured for public booking creation and authenticated management

---

## 📁 Project Structure
src/

components/

Navbar.tsx          # Navigation with lock icon + My Bookings

BookingSection.tsx  # Booking form with calendar + validation

CostCalculator.tsx  # Standalone cost estimator

HeroSection.tsx

ServicesSection.tsx

AboutSection.tsx

ContactSection.tsx

Footer.tsx

pages/

Index.tsx           # Main landing page

Dashboard.tsx       # Owner dashboard + availability calendar

DashboardLogin.tsx  # Owner login with eye icon

BookingStatus.tsx   # Farmer booking status page

i18n/

translations.ts     # EN/TE/HI translations

LanguageContext.tsx

lib/

firebase.ts

public/

manifest.json         # PWA manifest

sw.js                 # Service worker

robots.txt            # SEO configuration

sitemap.xml           # Google sitemap

---

## 🌍 Languages Supported

- 🇬🇧 English
- 🇮🇳 Telugu (తెలుగు)
- 🇮🇳 Hindi (हिन्दी)

---

## 📄 License

This project is built for Sri Rama Dutha Harvesters business use.

---

*Built with ❤️ for farmers of Telangana 🌾*