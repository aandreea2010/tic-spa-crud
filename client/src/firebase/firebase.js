import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDt-m-226PH19Kz6t92d1N7s7uo7NCCW4s",
  authDomain: "tic-spa-crud.firebaseapp.com",
  projectId: "tic-spa-crud",
  storageBucket: "tic-spa-crud.firebasestorage.app",
  messagingSenderId: "134374575160",
  appId: "1:134374575160:web:bc2d940ff46e80cae6eacd"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
