
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyBoCVCylPT__MKL31k-7tq5vWMHRXff8To",
  authDomain: "my-auth-f.firebaseapp.com",
  projectId: "my-auth-f",
  storageBucket: "my-auth-f.firebasestorage.app",
  messagingSenderId: "1078703173841",
  appId: "1:1078703173841:web:afd0d26ba12db93d84d5f0"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)