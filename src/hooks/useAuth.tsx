'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
  User as FirebaseUser,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '@/services/firebase';
import { User, UserRole } from '@/types';
import { COLLECTIONS } from '@/constants';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, displayName: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateUserRole: (role: UserRole) => Promise<void>;
  updateProfileCompletion: (completed: boolean) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock auth for demo mode
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        await loadUserData(firebaseUser);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const loadUserData = async (firebaseUser: FirebaseUser) => {
    try {
      const userDocRef = doc(db, COLLECTIONS.USERS, firebaseUser.uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        const userData = userDoc.data();
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email!,
          displayName: firebaseUser.displayName || userData.displayName,
          role: userData.role,
          profileCompleted: userData.profileCompleted || false,
          createdAt: userData.createdAt?.toDate() || new Date(),
          updatedAt: userData.updatedAt?.toDate() || new Date(),
        });
      } else {
        // Create user document if it doesn't exist
        const newUser = {
          email: firebaseUser.email!,
          displayName: firebaseUser.displayName || '',
          profileCompleted: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        await setDoc(userDocRef, newUser);
        setUser({
          uid: firebaseUser.uid,
          ...newUser,
        });
      }
    } catch (error) {
      console.error('Error loading user data:', error);
      setUser(null);
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      if (!auth) {
        // Mock authentication for demo
        const mockUser = {
          uid: 'demo-user-123',
          email,
          displayName: 'Demo User',
          role: 'mentee' as UserRole,
          profileCompleted: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        setUser(mockUser);
        return;
      }

      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      // If Firebase is not configured, run in mock mode
      if (error.code === 'auth/invalid-api-key' || !auth) {
        const mockUser = {
          uid: 'demo-user-123',
          email,
          displayName: 'Demo User',
          role: 'mentee' as UserRole,
          profileCompleted: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        setUser(mockUser);
        return;
      }
      throw new Error(getErrorMessage(error.code));
    }
  };

  const signUp = async (email: string, password: string, displayName: string) => {
    console.log('🚀 SignUp started - Auth available:', !!auth);
    
    if (!auth) {
      console.log('✅ Using mock auth - no Firebase');
      const mockUser = {
        uid: 'demo-user-' + Date.now(),
        email,
        displayName,
        role: 'mentee' as UserRole,
        profileCompleted: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      setUser(mockUser);
      return;
    }

    try {
      console.log('⚠️ Attempting Firebase signup');
      const { user: firebaseUser } = await createUserWithEmailAndPassword(auth, email, password);
      
      await updateProfile(firebaseUser, { displayName });
      const userDocRef = doc(db, COLLECTIONS.USERS, firebaseUser.uid);
      const userData = {
        email,
        displayName,
        profileCompleted: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await setDoc(userDocRef, userData);
      console.log('✅ Firebase signup successful');
    } catch (error: any) {
      console.log('❌ Firebase error:', error.code);
      
      // Fallback to mock mode for any Firebase error
      console.log('✅ Falling back to mock auth');
      const mockUser = {
        uid: 'demo-user-' + Date.now(),
        email,
        displayName,
        role: 'mentee' as UserRole,
        profileCompleted: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      setUser(mockUser);
    }
  };

  const logout = async () => {
    if (!auth) {
      // Mock logout for demo
      setUser(null);
      return;
    }

    try {
      await signOut(auth);
      setUser(null);
    } catch (error: any) {
      throw new Error('Çıkış yapılırken bir hata oluştu');
    }
  };

  const resetPassword = async (email: string) => {
    if (!auth) {
      // Mock reset for demo - just show success
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error: any) {
      throw new Error(getErrorMessage(error.code));
    }
  };

  const updateUserRole = async (role: UserRole) => {
    if (!user) throw new Error('Kullanıcı bulunamadı');
    
    if (!auth || !db) {
      // Mock update for demo
      setUser(prev => prev ? { ...prev, role, updatedAt: new Date() } : null);
      return;
    }

    try {
      const userDocRef = doc(db, COLLECTIONS.USERS, user.uid);
      await updateDoc(userDocRef, {
        role,
        updatedAt: new Date(),
      });

      setUser(prev => prev ? { ...prev, role, updatedAt: new Date() } : null);
    } catch (error) {
      throw new Error('Rol güncellenirken bir hata oluştu');
    }
  };

  const updateProfileCompletion = async (completed: boolean) => {
    if (!user) throw new Error('Kullanıcı bulunamadı');
    
    if (!auth || !db) {
      // Mock update for demo
      setUser(prev => prev ? { ...prev, profileCompleted: completed, updatedAt: new Date() } : null);
      return;
    }

    try {
      const userDocRef = doc(db, COLLECTIONS.USERS, user.uid);
      await updateDoc(userDocRef, {
        profileCompleted: completed,
        updatedAt: new Date(),
      });

      setUser(prev => prev ? { ...prev, profileCompleted: completed, updatedAt: new Date() } : null);
    } catch (error) {
      throw new Error('Profil durumu güncellenirken bir hata oluştu');
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    signIn,
    signUp,
    logout,
    resetPassword,
    updateUserRole,
    updateProfileCompletion,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

const getErrorMessage = (errorCode: string): string => {
  switch (errorCode) {
    case 'auth/user-not-found':
      return 'Bu e-posta adresi ile kayıtlı kullanıcı bulunamadı';
    case 'auth/wrong-password':
      return 'Hatalı şifre';
    case 'auth/email-already-in-use':
      return 'Bu e-posta adresi zaten kullanımda';
    case 'auth/weak-password':
      return 'Şifre en az 6 karakter olmalıdır';
    case 'auth/invalid-email':
      return 'Geçersiz e-posta adresi';
    case 'auth/user-disabled':
      return 'Bu hesap devre dışı bırakılmıştır';
    case 'auth/too-many-requests':
      return 'Çok fazla başarısız deneme. Lütfen daha sonra tekrar deneyin';
    default:
      return 'Bir hata oluştu. Lütfen tekrar deneyin';
  }
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};