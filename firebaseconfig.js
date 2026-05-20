import { initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore";

import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAILD2PGKD_m521LIXKN2S1tUEwVvR0sz8",
  authDomain: "xpawsure.firebaseapp.com",
  projectId: "xpawsure",
  storageBucket: "xpawsure.firebasestorage.app",
  messagingSenderId: "643637289680",
  appId: "1:643637289680:web:4b3bfed2ecb48e66f134d5",
  measurementId: "G-WRQT3065YK",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);