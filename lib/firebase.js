// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBffVZfbFOqsxutl5xgSnCkI88UdsU7UFo",
  authDomain: "cinelog-7e671.firebaseapp.com",
  projectId: "cinelog-7e671",
  storageBucket: "cinelog-7e671.firebasestorage.app",
  messagingSenderId: "495727761627",
  appId: "1:495727761627:web:86f742f075b26f3d1694fe",
  measurementId: "G-TQYT16VSRT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);