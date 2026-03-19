import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDYF1FiWrO-sh_gvDw0znrevsgcJi7puyY",
  authDomain: "stocksense-ai-4170.firebaseapp.com",
  projectId: "stocksense-ai-4170",
  storageBucket: "stocksense-ai-4170.firebasestorage.app",
  messagingSenderId: "477891149420",
  appId: "1:477891149420:web:9e87f53370bbfcb40a6249",
  measurementId: "G-C5LTTZTCRN"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
