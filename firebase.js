import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBMv6TKGX3iUvZ4ZVK04SMik1M4q1DjJD8",
  authDomain: "internhub-77a7d.firebaseapp.com",
  projectId: "internhub-77a7d",
  storageBucket: "internhub-77a7d.firebasestorage.app",
  messagingSenderId: "460976956222",
  appId: "1:460976956222:web:bd97d29bdd16e430d6826f"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);