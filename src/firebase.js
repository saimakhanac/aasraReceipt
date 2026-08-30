// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDkQ0tvNPaOeJwrBjlWxyBE8knTUKng1x4",
  authDomain: "aasrareceipt.firebaseapp.com",
  projectId: "aasrareceipt",
  storageBucket: "aasrareceipt.firebasestorage.app",
  messagingSenderId: "565239332017",
  appId: "1:565239332017:web:09b87bb6d2892fdcdbb690",
  measurementId: "G-4QR89BWSRZ",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// Export Firestore so your receipt service can use it
export const db = getFirestore(app);
