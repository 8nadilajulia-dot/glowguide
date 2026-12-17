import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
  type Auth,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  type Firestore,
} from 'firebase/firestore';
import type { UserProfile } from '../types';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (isFirebaseConfigured) {
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (error) {
    console.warn('Firebase gagal diinisialisasi, beralih ke mode lokal:', error);
  }
}

export { auth, db };

const LOCAL_USERS_KEY = 'glowguide_local_users_v1';
const LOCAL_ACTIVE_USER_KEY = 'glowguide_active_profile_v1';

interface LocalUserRecord {
  uid: string;
  name: string;
  email: string;
  password?: string;
  profile: UserProfile;
}

function getLocalUsers(): Record<string, LocalUserRecord> {
  try {
    const raw = localStorage.getItem(LOCAL_USERS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveLocalUsers(users: Record<string, LocalUserRecord>) {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

export function getSavedActiveProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(LOCAL_ACTIVE_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveActiveProfileLocally(profile: UserProfile | null) {
  if (!profile) {
    localStorage.removeItem(LOCAL_ACTIVE_USER_KEY);
    return;
  }
  localStorage.setItem(LOCAL_ACTIVE_USER_KEY, JSON.stringify(profile));
}

export async function registerUser(
  name: string,
  email: string,
  password: string
): Promise<UserProfile> {
  const cleanEmail = email.trim().toLowerCase();

  if (isFirebaseConfigured && auth && db) {
    const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
    await updateProfile(cred.user, { displayName: name });
    const newProfile: UserProfile = {
      uid: cred.user.uid,
      name,
      email: cleanEmail,
      skinConcerns: [],
      favorites: [],
      history: [],
    };
    await setDoc(doc(db, 'users', cred.user.uid), newProfile);
    saveActiveProfileLocally(newProfile);
    return newProfile;
  }

  // Fallback lokal ketika Firebase belum dikonfigurasi
  const users = getLocalUsers();
  if (users[cleanEmail]) {
    throw new Error('Email sudah terdaftar. Silakan masuk menggunakan akun Anda.');
  }
  const uid = `local_${Date.now()}`;
  const profile: UserProfile = {
    uid,
    name,
    email: cleanEmail,
    skinConcerns: [],
    favorites: [],
    history: [],
  };
  users[cleanEmail] = { uid, name, email: cleanEmail, password, profile };
  saveLocalUsers(users);
  saveActiveProfileLocally(profile);
  return profile;
}

export async function loginUser(
  email: string,
  password: string
): Promise<UserProfile> {
  const cleanEmail = email.trim().toLowerCase();

  if (isFirebaseConfigured && auth && db) {
    const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
    const snap = await getDoc(doc(db, 'users', cred.user.uid));
    if (snap.exists()) {
      const profile = snap.data() as UserProfile;
      saveActiveProfileLocally(profile);
      return profile;
    }
    const fallbackProfile: UserProfile = {
      uid: cred.user.uid,
      name: cred.user.displayName || 'Sahabat Glow',
      email: cleanEmail,
      skinConcerns: [],
      favorites: [],
      history: [],
    };
    await setDoc(doc(db, 'users', cred.user.uid), fallbackProfile);
    saveActiveProfileLocally(fallbackProfile);
    return fallbackProfile;
  }

  // Fallback lokal
  const users = getLocalUsers();
  const found = users[cleanEmail];
  if (!found || found.password !== password) {
    throw new Error('Email atau kata sandi tidak sesuai.');
  }
  saveActiveProfileLocally(found.profile);
  return found.profile;
}

export async function syncUserProfile(profile: UserProfile): Promise<void> {
  saveActiveProfileLocally(profile);

  if (!profile.isGuest && isFirebaseConfigured && db) {
    try {
      await setDoc(doc(db, 'users', profile.uid), profile, { merge: true });
    } catch (error) {
      console.warn('Gagal menyinkronkan profil ke Firestore:', error);
    }
  } else if (!profile.isGuest) {
    const users = getLocalUsers();
    if (users[profile.email]) {
      users[profile.email].profile = profile;
      users[profile.email].name = profile.name;
      saveLocalUsers(users);
    }
  }
}

export async function logoutUser(): Promise<void> {
  if (isFirebaseConfigured && auth) {
    try {
      await signOut(auth);
    } catch {
      // Abaikan jika sesi lokal
    }
  }
  saveActiveProfileLocally(null);
}
