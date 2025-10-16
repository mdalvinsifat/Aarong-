
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyBiQ8LcrAqOrYxSeyyTczpIcJkTgdC6Xoo",
  authDomain: "aarong-dedf5.firebaseapp.com",
  projectId: "aarong-dedf5",
  storageBucket: "aarong-dedf5.firebasestorage.app",
  messagingSenderId: "1071380516701",
  appId: "1:1071380516701:web:8cec6b6ab133a1c8b862b4",
  measurementId: "G-5XBGTPJ6N1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)
