import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// ❌ analytics hata do (abhi zarurat nahi)

const firebaseConfig = {
  apiKey: "AIzaSyCxqzbrNPbnuoyNG8lQbUQV5kLWr5NfZgE",
  authDomain: "pasteapp-d1a81.firebaseapp.com",
  projectId: "pasteapp-d1a81",
  storageBucket: "pasteapp-d1a81.firebasestorage.app",
  messagingSenderId: "409459793503",
  appId: "1:409459793503:web:9038476f609db5f7a405ea",
  measurementId: "G-S67FGK3Q41"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Auth setup
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();