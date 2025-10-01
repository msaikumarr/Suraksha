// Import the functions you need from the SDKs you need
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics"; // Removed for SSR compatibility
import { getFirestore, enableIndexedDbPersistence } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAWibNCBHp8wEW7Puk3_vL84EBIX7MPWlc",
  authDomain: "disaster-5b3b0.firebaseapp.com",
  projectId: "disaster-5b3b0",
  storageBucket: "disaster-5b3b0.firebasestorage.app",
  messagingSenderId: "549592340742",
  appId: "1:549592340742:web:f6060017976dce09896687",
  measurementId: "G-7B9C62LHXB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Only initialize analytics in the browser (client-side)
// let analytics;
// if (typeof window !== "undefined") {
//   analytics = getAnalytics(app);
// }

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Enable offline persistence
try {
  enableIndexedDbPersistence(db);
} catch (error: any) {
  if (error.code === 'failed-precondition') {
    // Multiple tabs open, persistence can only be enabled in one.
    // This is a normal scenario.
    console.warn('Firestore offline persistence could not be enabled, likely due to multiple open tabs.');
  } else if (error.code === 'unimplemented') {
    // The browser does not support all of the features required to enable persistence
    console.warn('The current browser does not support Firestore offline persistence.');
  }
}
