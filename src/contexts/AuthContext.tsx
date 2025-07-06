import React, { createContext, useContext, useEffect, useState } from "react";
import {
  User,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithCredential,
  sendPasswordResetEmail,
} from "firebase/auth";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { auth } from "../config/firebase";

// Get Google client ID from environment or use placeholder
const GOOGLE_WEB_CLIENT_ID =
  process.env.GOOGLE_WEB_CLIENT_ID || "your_google_web_client_id_here";

// Type for auth object that can be either Firebase Auth or mock
type AuthType = any;

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Configure Google Sign-In if we have a valid client ID
        if (
          GOOGLE_WEB_CLIENT_ID &&
          GOOGLE_WEB_CLIENT_ID !== "your_google_web_client_id_here"
        ) {
          GoogleSignin.configure({
            webClientId: GOOGLE_WEB_CLIENT_ID,
          });
        }

        // Set up auth state listener only if Firebase is properly initialized
        if (auth && (auth as any).onAuthStateChanged) {
          const unsubscribe = onAuthStateChanged(auth as any, (user) => {
            setUser(user);
            setLoading(false);
          });
          return unsubscribe;
        } else {
          // If Firebase is not initialized, just set loading to false
          setLoading(false);
        }
      } catch (error) {
        console.error("Error initializing auth:", error);
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      if (!auth || !(auth as any).signInWithEmailAndPassword) {
        throw new Error(
          "Firebase not configured. Please set up your .env.local file."
        );
      }
      await signInWithEmailAndPassword(auth as any, email, password);
    } catch (error) {
      throw error;
    }
  };

  const signUp = async (email: string, password: string) => {
    try {
      if (!auth || !(auth as any).createUserWithEmailAndPassword) {
        throw new Error(
          "Firebase not configured. Please set up your .env.local file."
        );
      }
      await createUserWithEmailAndPassword(auth as any, email, password);
    } catch (error) {
      throw error;
    }
  };

  const signInWithGoogle = async () => {
    try {
      if (!auth || !(auth as any).signInWithCredential) {
        throw new Error(
          "Firebase not configured. Please set up your .env.local file."
        );
      }
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      const googleCredential = GoogleAuthProvider.credential(
        userInfo.data?.idToken
      );
      await signInWithCredential(auth as any, googleCredential);
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      if (auth && (auth as any).signOut) {
        await signOut(auth as any);
      }
      await GoogleSignin.signOut();
    } catch (error) {
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    try {
      if (!auth || !(auth as any).sendPasswordResetEmail) {
        throw new Error(
          "Firebase not configured. Please set up your .env.local file."
        );
      }
      await sendPasswordResetEmail(auth as any, email);
    } catch (error) {
      throw error;
    }
  };

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signInWithGoogle,
    logout,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
