import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getFunctions } from 'firebase/functions'; // <-- add thi

 const firebaseConfig = {
  apiKey: "AIzaSyDvrLeyvXGTr2gzhd4Grld6ERhMcGut7pk",
  authDomain: "chloemall-dfe4d.firebaseapp.com",
  projectId: "chloemall-dfe4d",
  storageBucket: "chloemall-dfe4d.firebasestorage.app",
  messagingSenderId: "125370383955",
  appId: "1:125370383955:web:535248ddefc1fdd85e10a6"
}

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const functions = getFunctions(app);                 // Initialize functions

export { auth, db, storage, functions };