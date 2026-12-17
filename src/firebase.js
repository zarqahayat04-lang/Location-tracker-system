import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey:"AIzaSyCs17M5c6vBDHORP-pC_u-EgqnihBvpeHA",
  authDomain: "location-tracker-system-bfcdd.firebaseapp.com",
  projectId: "location-tracker-system-bfcdd",
  storageBucket: "location-tracker-system-bfcdd.firebasestorage.app",
  messagingSenderId: "1061323327868",
  appId: "1:1061323327868:web:4de99b225a68ae35bc7cf9"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
