import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBoGbMXnKC0Z853jyeSKiYWrJ8XXQfKnN4",
  authDomain: "blood-finder-657bc.firebaseapp.com",
  projectId: "blood-finder-657bc",
  storageBucket: "blood-finder-657bc.firebasestorage.app",
  messagingSenderId: "635588114977",
  appId: "1:635588114977:web:c250994acea2d70ec54160",
  measurementId: "G-SJJZ1JG7EZ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);