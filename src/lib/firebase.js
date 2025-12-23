import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// TODO: Replace with your Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyArjnuyJgJLAspbR6xu0IN5Xc-ZpOtMUEM",
    authDomain: "resume-5659a.firebaseapp.com",
    projectId: "resume-5659a",
    storageBucket: "resume-5659a.firebasestorage.app",
    messagingSenderId: "15111007128",
    appId: "1:15111007128:web:0264e560bc2dae023a99ed"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
