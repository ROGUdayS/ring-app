import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Import environment variables with fallbacks
const FIREBASE_API_KEY =
  process.env.FIREBASE_API_KEY || "your_firebase_api_key_here";
const FIREBASE_AUTH_DOMAIN =
  process.env.FIREBASE_AUTH_DOMAIN || "your_project_id.firebaseapp.com";
const FIREBASE_PROJECT_ID =
  process.env.FIREBASE_PROJECT_ID || "your_project_id_here";
const FIREBASE_STORAGE_BUCKET =
  process.env.FIREBASE_STORAGE_BUCKET || "your_project_id.appspot.com";
const FIREBASE_MESSAGING_SENDER_ID =
  process.env.FIREBASE_MESSAGING_SENDER_ID || "your_messaging_sender_id_here";
const FIREBASE_APP_ID = process.env.FIREBASE_APP_ID || "your_app_id_here";

const firebaseConfig = {
  apiKey: FIREBASE_API_KEY,
  authDomain: FIREBASE_AUTH_DOMAIN,
  projectId: FIREBASE_PROJECT_ID,
  storageBucket: FIREBASE_STORAGE_BUCKET,
  messagingSenderId: FIREBASE_MESSAGING_SENDER_ID,
  appId: FIREBASE_APP_ID,
};

// Only initialize Firebase if we have valid configuration
let app;
let auth;

try {
  // Check if we have at least the essential Firebase config
  if (FIREBASE_API_KEY && FIREBASE_API_KEY !== "your_firebase_api_key_here") {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
  } else {
    console.warn(
      "Firebase configuration not found. Please set up your .env.local file with Firebase credentials."
    );
    // Create a mock auth object to prevent crashes
    auth = {
      currentUser: null,
      onAuthStateChanged: (callback: any) => {
        callback(null);
        return () => {};
      },
      signInWithEmailAndPassword: async () => {
        throw new Error(
          "Firebase not configured. Please set up your .env.local file."
        );
      },
      createUserWithEmailAndPassword: async () => {
        throw new Error(
          "Firebase not configured. Please set up your .env.local file."
        );
      },
      signOut: async () => {
        throw new Error(
          "Firebase not configured. Please set up your .env.local file."
        );
      },
      sendPasswordResetEmail: async () => {
        throw new Error(
          "Firebase not configured. Please set up your .env.local file."
        );
      },
    };
  }
} catch (error) {
  console.error("Error initializing Firebase:", error);
  // Create a mock auth object to prevent crashes
  auth = {
    currentUser: null,
    onAuthStateChanged: (callback: any) => {
      callback(null);
      return () => {};
    },
    signInWithEmailAndPassword: async () => {
      throw new Error("Firebase initialization failed.");
    },
    createUserWithEmailAndPassword: async () => {
      throw new Error("Firebase initialization failed.");
    },
    signOut: async () => {
      throw new Error("Firebase initialization failed.");
    },
    sendPasswordResetEmail: async () => {
      throw new Error("Firebase initialization failed.");
    },
  };
}

export { auth };
export default app;
