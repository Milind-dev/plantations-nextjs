import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// These are the Firebase Web App configuration values supplied for this project.
// Firebase web config is designed to be used in client-side applications.
const firebaseConfig = {
  apiKey: "AIzaSyAuupPJQnbsiFYbU7VDq_ethav3e2jQ4yk",
  authDomain: "plantation-otp.firebaseapp.com",
  projectId: "plantation-otp",
  storageBucket: "plantation-otp.firebasestorage.app",
  messagingSenderId: "461668960393",
  appId: "1:461668960393:web:d8bd88866bbf539b475e58",
  measurementId: "G-52ZXKHP6W0"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);