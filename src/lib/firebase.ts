import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyD6iZrCFX9nAFRTjt4wFzBsFJuQKxZngqI",
    authDomain: "coconot-f8e67.firebaseapp.com",
    projectId: "coconot-f8e67",
    storageBucket: "coconot-f8e67.firebasestorage.app",
    messagingSenderId: "350318758988",
    appId: "1:350318758988:web:4220a75d2a641f705a38e9"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
