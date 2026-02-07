import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration — values from environment variables
// Alex will fill these in with his Firebase project credentials
const firebaseConfig = {
    apiKey: import.meta.env.PUBLIC_FIREBASE_API_KEY || '',
    authDomain: import.meta.env.PUBLIC_FIREBASE_AUTH_DOMAIN || '',
    projectId: import.meta.env.PUBLIC_FIREBASE_PROJECT_ID || '',
    storageBucket: import.meta.env.PUBLIC_FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: import.meta.env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
    appId: import.meta.env.PUBLIC_FIREBASE_APP_ID || '',
};

// Initialize Firebase (only if config is provided)
let app: ReturnType<typeof initializeApp> | null = null;
let db: ReturnType<typeof getFirestore> | null = null;

if (firebaseConfig.apiKey && firebaseConfig.projectId) {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
}

export { db };
