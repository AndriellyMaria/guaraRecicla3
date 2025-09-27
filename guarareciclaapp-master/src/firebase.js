// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBz965wo9uARgvnynsSflhu5aCLxHn8YZA",
  authDomain: "guararecicla.firebaseapp.com",
  databaseURL: "https://guararecicla-default-rtdb.firebaseio.com",
  projectId: "guararecicla",
  storageBucket: "guararecicla.firebasestorage.app",
  messagingSenderId: "1012637024233",
  appId: "1:1012637024233:web:322ead4592e92d158e9578",
  measurementId: "G-Y6GYE49RE7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);