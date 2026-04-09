import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';

if (process.env.NODE_ENV === 'development') {
  connectAuthEmulator(auth, "http://localhost:9099");
  connectFirestoreEmulator(db, 'localhost', 8080);
}

// Firebase configuration - UPDATE WITH YOUR FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyAAm8YsDANufpesjeKfOwo-aX13M40QIaM",
  authDomain: "mamafuel-jesse.firebaseapp.com",
  databaseURL: "https://mamafuel-jesse-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "mamafuel-jesse",
  storageBucket: "mamafuel-jesse.firebasestorage.app",
  messagingSenderId: "932912277728",
  appId: "1:932912277728:web:b4f6e29d637bf5523c4885",
  measurementId: "G-RZ2TY5HPPS"
};

// Initialize Firebase (will be loaded via CDN in HTML)
let app, db, auth;

function initializeFirebase() {
  if (typeof firebase !== 'undefined') {
    app = firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
    auth = firebase.auth();
    console.log('Firebase initialized successfully');
  } else {
    console.error('Firebase SDK not loaded. Make sure to include the Firebase CDN scripts.');
  }
}

// Export for use in other scripts
window.FirebaseApp = { app, db, auth, initializeFirebase };