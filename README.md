# Sri Rama Duthan Harvesters - Website

Professional paddy harvesting service website with Firebase backend and owner dashboard.

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS + shadcn/ui
- **Database**: Firebase Firestore (free tier)
- **Authentication**: Firebase Auth (email/password for owner)
- **Hosting**: Netlify (free tier) or any static host

## Features

- 🌾 Multi-language support (English, Telugu, Hindi)
- 📋 Farmer booking form → saves to Firestore + sends WhatsApp to owner
- 📊 Owner Dashboard (`/dashboard`) with booking management
- ✅ Confirm/Cancel bookings → auto WhatsApp notification to farmer
- 📱 Fully mobile responsive

---

## Firebase Setup (Step-by-Step)

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** → name it (e.g., `sri-rama-harvesters`)
3. Disable Google Analytics (optional) → Click **Create Project**

### 2. Enable Firestore Database

1. In Firebase Console → **Build** → **Firestore Database**
2. Click **"Create database"**
3. Choose **"Start in test mode"** (you can add rules later)
4. Select a region close to you (e.g., `asia-south1` for India)

### 3. Enable Authentication

1. Go to **Build** → **Authentication** → **Get Started**
2. Click **"Email/Password"** → Enable it → Save
3. Go to **Users** tab → Click **"Add user"**
4. Enter your owner email and password (this is your dashboard login)

### 4. Get Firebase Config

1. Go to **Project Settings** (gear icon) → **General**
2. Scroll to **"Your apps"** → Click **Web** icon (`</>`)
3. Register app (name: `harvesters-web`)
4. Copy the `firebaseConfig` object

### 5. Update Config in Code

Open `src/lib/firebase.ts` and replace the placeholder values:

```typescript
const firebaseConfig = {
  apiKey: "AIzaSy...",           // Your actual API key
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

### 6. Firestore Security Rules (Production)

Go to Firestore → **Rules** tab and set:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /bookings/{bookingId} {
      // Anyone can create a booking
      allow create: if true;
      // Only authenticated users (owner) can read, update, delete
      allow read, update, delete: if request.auth != null;
    }
  }
}
```

---

## Local Development

```sh
# Install dependencies
npm install

# Start dev server
npm run dev
```

Visit `http://localhost:8080`

## Build for Production

```sh
npm run build
```

Output will be in the `dist/` folder.

---

## Deploy to Netlify (Free)

### Option A: Drag & Drop

1. Run `npm run build`
2. Go to [Netlify](https://app.netlify.com/)
3. Drag the `dist/` folder to the deploy area

### Option B: Git-based Deploy

1. Push code to GitHub
2. In Netlify → **"Add new site"** → **"Import an existing project"**
3. Connect your GitHub repo
4. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click **Deploy**

### Important: Add `_redirects` file

Create `public/_redirects` with:
```
/*    /index.html   200
```
This ensures client-side routing works (e.g., `/dashboard` won't 404).

---

## URLs

- **Home page**: `/`
- **Owner Dashboard**: `/dashboard`
- **Dashboard Login**: `/dashboard/login`

## Owner Workflow

1. Farmer submits booking → saved to Firestore + WhatsApp sent to owner
2. Owner logs in at `/dashboard/login`
3. Owner sees all bookings with status filters
4. Owner clicks **Confirm** → booking updated + WhatsApp sent to farmer
5. Owner clicks **Cancel** → booking updated + WhatsApp sent to farmer
