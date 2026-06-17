import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// ⚠️ REPLACE these values with your Firebase project config
// Go to Firebase Console → Project Settings → Your Apps → Web App → Config
const firebaseConfig = {
  apiKey: "AIzaSyDi4exNvVdVZFUpeRJqBAN1v5luCV0XlEE",
  authDomain: "sri-rama-duthan-harveste-de8e9.firebaseapp.com",
  projectId: "sri-rama-duthan-harveste-de8e9",
  storageBucket: "sri-rama-duthan-harveste-de8e9.firebasestorage.app",
  messagingSenderId: "480709048927",
  appId: "1:480709048927:web:4b6e5cfde330526764b9ea"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;
