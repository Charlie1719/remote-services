// Initialize Firebase
//const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);

import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  Auth,
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import { Firestore, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA-WXOaDFdimW_g-XmXfMPLEezSIYX0MRQ",
  authDomain: "la-quintuple-espada.firebaseapp.com",
  projectId: "la-quintuple-espada",
  storageBucket: "la-quintuple-espada.firebasestorage.app",
  messagingSenderId: "868853455030",
  appId: "1:868853455030:web:5f31ff9fd13dbd1e1b2e17",
  measurementId: "G-DFCX7L4TZZ",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

let auth: Auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch {
  auth = getAuth(app);
}

const db: Firestore = getFirestore(app);

export { app, auth, db };

