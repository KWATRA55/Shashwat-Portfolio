// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// PASTE YOUR FIREBASE CONFIG OBJECT HERE
const firebaseConfig = {
    apiKey: "AIzaSyDHKViLqZjhs1C-fRa7rge0LuQBDeVlXvc",
    authDomain: "stock-game-ab413.firebaseapp.com",
    projectId: "stock-game-ab413",
    storageBucket: "stock-game-ab413.firebasestorage.app",
    messagingSenderId: "909426141460",
    appId: "1:909426141460:web:e45717027c500a51b83a01"
  };
  
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export the Firestore database instance
export const db = getFirestore(app);